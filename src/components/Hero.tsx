import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?q=80&w=2070&auto=format&fit=crop')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/50 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center pt-20">
        <div className="max-w-4xl mx-auto">
          {/* Script Accent */}
          <p className="font-script text-4xl md:text-5xl text-accent mb-4 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            Welcome to
          </p>

          {/* Main Heading */}
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-foreground mb-6 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            Taste Voyage
          </h1>

          {/* Tagline */}
          <p className="font-display text-xl md:text-2xl text-muted-foreground mb-4 italic animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            An Authentic Nigerian Culinary Experience
          </p>

          {/* Description */}
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
            Embark on a journey through Nigeria's rich culinary heritage. 
            Where traditional flavors meet elegant dining, every dish tells a story of culture, 
            passion, and generations of culinary mastery.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{ animationDelay: "0.5s" }}>
            <Button 
              asChild 
              size="lg"
              className="bg-primary hover:bg-burgundy-light text-primary-foreground px-8 py-6 text-lg font-semibold elegant-shadow"
            >
              <Link to="/order">
                Order Online
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
            <Button 
              asChild 
              variant="outline" 
              size="lg"
              className="border-2 border-accent text-accent hover:bg-accent hover:text-accent-foreground px-8 py-6 text-lg font-semibold"
            >
              <Link to="/menu">
                Explore Menu
              </Link>
            </Button>
          </div>

          {/* Gold Divider */}
          <div className="mt-16 flex items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: "0.6s" }}>
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-accent" />
            <span className="font-script text-2xl text-accent">Exquisite Flavors</span>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-accent" />
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-accent rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-accent rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default Hero;