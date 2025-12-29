import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import { Clock, Percent, Gift } from "lucide-react";

const offers = [
  { title: "Family Feast Deal", description: "Get 20% off when you order for 4 or more people. Perfect for family gatherings!", discount: "20% OFF", icon: Gift, validUntil: "Ongoing" },
  { title: "Lunch Special", description: "Enjoy any main dish with a drink for a special price between 12pm-3pm on weekdays.", discount: "₦500 OFF", icon: Clock, validUntil: "Mon-Fri, 12-3pm" },
  { title: "First Order Discount", description: "New to Taste Voyage? Get 15% off your first order when you sign up for our newsletter.", discount: "15% OFF", icon: Percent, validUntil: "First order only" },
  { title: "Weekend Brunch", description: "Special weekend brunch menu with complimentary Chapman for every main course ordered.", discount: "FREE DRINK", icon: Gift, validUntil: "Sat-Sun, 10am-2pm" },
];

const Offers = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <main className="pt-20">
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <p className="font-script text-3xl text-gold-light mb-2">Special</p>
          <h1 className="font-display text-4xl md:text-6xl font-bold">Offers</h1>
        </div>
      </section>
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            {offers.map((o) => (
              <div key={o.title} className="bg-card p-8 rounded-lg elegant-shadow gold-border hover-lift">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center"><o.icon className="w-7 h-7 text-primary" /></div>
                  <div className="flex-1"><h3 className="font-display text-xl font-bold">{o.title}</h3><span className="inline-block bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-bold mt-2">{o.discount}</span></div>
                </div>
                <p className="text-muted-foreground mb-4">{o.description}</p>
                <p className="text-sm text-muted-foreground mb-6">Valid: {o.validUntil}</p>
                <Button asChild className="bg-primary hover:bg-burgundy-light"><Link to="/order">Order Now</Link></Button>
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

export default Offers;