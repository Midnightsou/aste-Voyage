import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const dishes = [
  {
    name: "Jollof Rice",
    image: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?q=80&w=500&auto=format&fit=crop",
    category: "Signature Dish",
  },
  {
    name: "Suya Platter",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=500&auto=format&fit=crop",
    category: "Grills",
  },
  {
    name: "Egusi Soup",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?q=80&w=500&auto=format&fit=crop",
    category: "Soups",
  },
  {
    name: "Pounded Yam",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=500&auto=format&fit=crop",
    category: "Swallow",
  },
  {
    name: "Pepper Soup",
    image: "https://images.unsplash.com/photo-1476718406336-bb5a9690ee2a?q=80&w=500&auto=format&fit=crop",
    category: "Soups",
  },
  {
    name: "Fried Plantain",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=500&auto=format&fit=crop",
    category: "Sides",
  },
];

const FoodGallery = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="font-script text-3xl text-accent mb-2">Our Specialties</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Culinary Masterpieces
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Each dish is a celebration of Nigeria's rich culinary traditions, 
            prepared with love and served with pride.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {dishes.map((dish, index) => (
            <div
              key={dish.name}
              className="group relative overflow-hidden rounded-lg elegant-shadow hover-lift"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image */}
              <div className="aspect-square overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6 text-primary-foreground">
                  <p className="font-script text-lg text-gold-light mb-1">{dish.category}</p>
                  <h3 className="font-display text-2xl font-semibold">{dish.name}</h3>
                </div>
              </div>

              {/* Default Label */}
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background/90 to-transparent group-hover:opacity-0 transition-opacity duration-300">
                <h3 className="font-display text-lg font-semibold text-foreground">{dish.name}</h3>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button asChild size="lg" variant="outline" className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground">
            <Link to="/menu">View Full Menu</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FoodGallery;