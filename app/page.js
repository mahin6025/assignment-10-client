import Image from "next/image";
import HeroBanner from "@/app/components/HeroBanner";
import CategoriesPage from "@/app/categories/page";
import GoodThingsAround from "@/app/components/GoodThingsAround"
import WhyChooseShopSphere from "@/app/components/WhyChooseShopSphere"

export default function Home() {
  return (
    <div >
      <HeroBanner />
      <CategoriesPage />
      <GoodThingsAround />
      <WhyChooseShopSphere />
    </div>
  );
}
