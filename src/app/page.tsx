import HeroBanner from "@/components/HeroBanner";
import FilterBar from "@/components/FilterBar";

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <FilterBar />
      </div>
    </>
  );
}
