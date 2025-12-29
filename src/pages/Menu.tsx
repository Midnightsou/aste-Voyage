import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import { menuItems, categories, MenuItem } from "@/data/menuData";
import { Star } from "lucide-react";

const MenuCard = ({ item }: { item: MenuItem }) => (
  <div className="group bg-card rounded-lg overflow-hidden hover-lift elegant-shadow gold-border">
    {/* Image */}
    <div className="relative aspect-[4/3] overflow-hidden">
      <img
        src={item.image}
        alt={item.name}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        loading="lazy"
      />
      {item.isPopular && (
        <div className="absolute top-3 left-3 bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
          <Star className="w-4 h-4 fill-current" />
          Popular
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
    </div>

    {/* Content */}
    <div className="p-6">
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-display text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
          {item.name}
        </h3>
        <span className="font-display text-lg font-bold text-primary">
          ₦{item.price.toLocaleString()}
        </span>
      </div>
      <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
        {item.description}
      </p>
      <Button asChild size="sm" className="w-full bg-primary hover:bg-burgundy-light text-primary-foreground">
        <Link to={`/order?dish=${item.id}`}>Order Now</Link>
      </Button>
    </div>
  </div>
);

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredItems = activeCategory === "All"
    ? menuItems
    : menuItems.filter((item) => item.category === activeCategory);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <p className="font-script text-3xl text-gold-light mb-2">Discover</p>
            <h1 className="font-display text-4xl md:text-6xl font-bold mb-4">
              Our Menu
            </h1>
            <p className="text-primary-foreground/80 max-w-2xl mx-auto">
              Explore our carefully curated selection of authentic Nigerian dishes, 
              each prepared with love and the finest ingredients.
            </p>
          </div>
        </section>

        {/* Category Filter */}
        <section className="py-8 bg-muted/50 border-b border-border sticky top-20 z-40">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap justify-center gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    activeCategory === category
                      ? "bg-primary text-primary-foreground"
                      : "bg-card text-foreground hover:bg-accent hover:text-accent-foreground border border-border"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Menu Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            {/* Category Title */}
            {activeCategory !== "All" && (
              <div className="text-center mb-12">
                <h2 className="font-display text-3xl font-bold text-foreground">
                  {activeCategory}
                </h2>
                <div className="flex items-center justify-center gap-4 mt-4">
                  <div className="h-px w-12 bg-accent" />
                  <div className="w-2 h-2 bg-accent rotate-45" />
                  <div className="h-px w-12 bg-accent" />
                </div>
              </div>
            )}

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredItems.map((item) => (
                <MenuCard key={item.id} item={item} />
              ))}
            </div>

            {/* Empty State */}
            {filteredItems.length === 0 && (
              <div className="text-center py-16">
                <p className="text-muted-foreground text-lg">
                  No items found in this category.
                </p>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
      <FloatingButtons />
    </div>
  );
};

export default Menu;