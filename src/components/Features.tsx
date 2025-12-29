import { ChefHat, Clock, Leaf, Award } from "lucide-react";

const features = [
  {
    icon: ChefHat,
    title: "Master Chefs",
    description: "Our culinary artisans bring decades of experience crafting authentic Nigerian dishes with passion and precision.",
  },
  {
    icon: Leaf,
    title: "Fresh Ingredients",
    description: "We source only the finest, freshest ingredients to ensure every dish bursts with authentic Nigerian flavors.",
  },
  {
    icon: Clock,
    title: "Swift Delivery",
    description: "Enjoy restaurant-quality Nigerian cuisine delivered hot and fresh to your doorstep within 45 minutes.",
  },
  {
    icon: Award,
    title: "Award Winning",
    description: "Recognized for culinary excellence, our dishes have earned acclaim from food critics and patrons alike.",
  },
];

const Features = () => {
  return (
    <section className="py-24 bg-muted/50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="font-script text-3xl text-accent mb-2">Why Choose Us</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            The Taste Voyage Promise
          </h2>
          <div className="flex items-center justify-center gap-4">
            <div className="h-px w-12 bg-accent" />
            <div className="w-2 h-2 bg-accent rotate-45" />
            <div className="h-px w-12 bg-accent" />
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group bg-card rounded-lg p-8 text-center hover-lift gold-border elegant-shadow"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-8 h-8 text-primary" />
              </div>

              {/* Title */}
              <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;