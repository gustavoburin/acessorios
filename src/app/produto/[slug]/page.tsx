import { notFound } from "next/navigation";
import accessories from "@/data/accessories";
import ProductDetailClient from "./ProductDetailClient";

export async function generateStaticParams() {
  return accessories.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const accessory = accessories.find((a) => a.slug === slug);
  if (!accessory) return {};
  return {
    title: `${accessory.shortName} — Spark EUV Acessórios`,
    description: accessory.description,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const accessory = accessories.find((a) => a.slug === slug);
  if (!accessory) notFound();

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
      <a
        href="/"
        className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-900 mb-6 transition-colors"
      >
        ← Voltar ao catálogo
      </a>
      <ProductDetailClient accessory={accessory} />
    </div>
  );
}
