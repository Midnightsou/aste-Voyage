import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import FoodGallery from "@/components/FoodGallery";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <FoodGallery />
        <Testimonials />
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
};

export default Index;