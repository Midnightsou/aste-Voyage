import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Chioma Adeyemi",
    role: "Food Blogger",
    content: "The Jollof Rice at Taste Voyage is simply divine! It transported me straight back to my grandmother's kitchen. Authentic, flavorful, and made with so much love.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop",
  },
  {
    name: "Emmanuel Okonkwo",
    role: "Regular Customer",
    content: "I've been searching for authentic Nigerian food for years, and Taste Voyage exceeded all my expectations. The Egusi soup is a masterpiece!",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop",
  },
  {
    name: "Fatima Ibrahim",
    role: "Event Planner",
    content: "We hired Taste Voyage for our wedding reception and they delivered an unforgettable culinary experience. Every guest was impressed!",
    rating: 5,
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&auto=format&fit=crop",
  },
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="font-script text-3xl text-gold-light mb-2">Testimonials</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            What Our Guests Say
          </h2>
          <div className="flex items-center justify-center gap-4">
            <div className="h-px w-12 bg-gold" />
            <div className="w-2 h-2 bg-gold rotate-45" />
            <div className="h-px w-12 bg-gold" />
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              className="bg-primary-foreground/10 backdrop-blur-sm rounded-lg p-8 relative"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Quote Icon */}
              <Quote className="absolute top-4 right-4 w-8 h-8 text-gold/30" />

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-gold text-gold" />
                ))}
              </div>

              {/* Content */}
              <p className="text-primary-foreground/90 italic mb-6 leading-relaxed">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-gold"
                  loading="lazy"
                />
                <div>
                  <p className="font-display font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-gold-light">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;