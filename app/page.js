import Image from "next/image";
import HeroBanner from "@/app/components/HeroBanner";
import CategoriesPage from "./categories/page";

export default function Home() {
  return (
    <div >
      <HeroBanner />
      <CategoriesPage />
    </div>
  );
}
