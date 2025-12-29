import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import { Star, Quote } from "lucide-react";

const reviews = [
  { name: "Chioma Adeyemi", role: "Food Blogger", rating: 5, content: "The Jollof Rice at Taste Voyage is simply divine! It transported me straight back to my grandmother's kitchen.", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150" },
  { name: "Emmanuel Okonkwo", role: "Regular Customer", rating: 5, content: "I've been searching for authentic Nigerian food for years, and Taste Voyage exceeded all my expectations.", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150" },
  { name: "Fatima Ibrahim", role: "Event Planner", rating: 5, content: "We hired Taste Voyage for our wedding reception and they delivered an unforgettable culinary experience.", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150" },
  { name: "David Mensah", role: "Business Executive", rating: 5, content: "Perfect for business lunches. The ambiance is elegant and the food is always consistently excellent.", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150" },
  { name: "Amaka Nwosu", role: "Chef", rating: 5, content: "As a chef myself, I appreciate the attention to detail and authenticity in every dish they serve.", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=150" },
  { name: "Tunde Bakare", role: "Food Critic", rating: 5, content: "Taste Voyage has set a new standard for Nigerian cuisine. Every dish is a work of art.", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150" },
];

const Reviews = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <main className="pt-20">
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <p className="font-script text-3xl text-gold-light mb-2">What People Say</p>
          <h1 className="font-display text-4xl md:text-6xl font-bold">Reviews</h1>
        </div>
      </section>
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reviews.map((r) => (
              <div key={r.name} className="bg-card p-6 rounded-lg elegant-shadow gold-border relative">
                <Quote className="absolute top-4 right-4 w-8 h-8 text-accent/30" />
                <div className="flex gap-1 mb-4">{[...Array(r.rating)].map((_, i) => <Star key={i} className="w-5 h-5 fill-accent text-accent" />)}</div>
                <p className="text-muted-foreground italic mb-6">"{r.content}"</p>
                <div className="flex items-center gap-4"><img src={r.image} alt={r.name} className="w-12 h-12 rounded-full object-cover border-2 border-accent" /><div><p className="font-display font-semibold">{r.name}</p><p className="text-sm text-muted-foreground">{r.role}</p></div></div>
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

export default Reviews;