import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";

const images = [
  { src: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?q=80&w=800", alt: "Jollof Rice" },
  { src: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=800", alt: "Suya" },
  { src: "https://images.unsplash.com/photo-1547592180-85f173990554?q=80&w=800", alt: "Egusi Soup" },
  { src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=800", alt: "Nigerian Cuisine" },
  { src: "https://images.unsplash.com/photo-1476718406336-bb5a9690ee2a?q=80&w=800", alt: "Pepper Soup" },
  { src: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=800", alt: "Plantain" },
  { src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800", alt: "Food Display" },
  { src: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?q=80&w=800", alt: "Chapman" },
  { src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=800", alt: "Restaurant Interior" },
];

const Gallery = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <main className="pt-20">
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <p className="font-script text-3xl text-gold-light mb-2">Our</p>
          <h1 className="font-display text-4xl md:text-6xl font-bold">Gallery</h1>
        </div>
      </section>
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {images.map((img, i) => (
              <div key={i} className="group relative overflow-hidden rounded-lg aspect-square hover-lift">
                <img src={img.src} alt={img.alt} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" loading="lazy" />
                <div className="absolute inset-0 bg-primary/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <p className="font-display text-xl text-primary-foreground">{img.alt}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
    <Footer />
    <FloatingButtons />
  </div>
);

export default Gallery;