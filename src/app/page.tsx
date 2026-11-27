import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CategoryStrip from "@/components/CategoryStrip";
import FeaturedCollection from "@/components/FeaturedCollection";
import ShopByOccasion from "@/components/ShopByOccasion";
import BrandStory from "@/components/BrandStory";
import TrustBadges from "@/components/TrustBadges";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import SearchModal from "@/components/SearchModal";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex flex-col">
        <Hero />
        <CategoryStrip />
        <FeaturedCollection />
        <ShopByOccasion />
        <BrandStory />
        <TrustBadges />
      </main>
      <Footer />
      <CartDrawer />
      <SearchModal />
    </>
  );
}