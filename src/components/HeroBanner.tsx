"use client";

import { useState } from "react";
import Image from "next/image";
import { categoryImages } from "@/lib/chevrolet-images-map";

export default function HeroBanner() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section className="relative overflow-hidden bg-gray-900 text-white">
      {/* Background: real CDN image or fallback pattern */}
      {!imgFailed ? (
        <div className="absolute inset-0">
          <Image
            src={categoryImages.hero}
            alt="Chevrolet Spark EUV"
            fill
            className="object-cover opacity-40"
            onError={() => setImgFailed(true)}
            priority
            unoptimized
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 via-gray-900/60 to-transparent" />
        </div>
      ) : (
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, #D1AD57 0, #D1AD57 1px, transparent 0, transparent 50%)",
            backgroundSize: "20px 20px",
          }}
        />
      )}

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="max-w-2xl">
          <p className="text-[#D1AD57] text-xs font-semibold uppercase tracking-[0.25em] mb-3">
            Chevrolet Spark EUV · Veículo Elétrico
          </p>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight mb-4">
            Personalize seu
            <br />
            <span className="text-[#D1AD57]">Spark EUV</span>
          </h1>
          <p className="text-gray-300 text-base sm:text-lg leading-relaxed max-w-xl">
            Explore a lista completa de acessórios disponíveis com preços,
            descrições e código de referência. Adicione ao carrinho e envie
            direto para a concessionária pelo WhatsApp.
          </p>
          <div className="mt-6 h-0.5 w-24 bg-gradient-to-r from-[#D1AD57] to-transparent" />
        </div>
      </div>
    </section>
  );
}
