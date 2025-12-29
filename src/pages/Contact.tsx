import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import { useToast } from "@/hooks/use-toast";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const message = `📩 *CONTACT MESSAGE - Taste Voyage*

*From:* ${formData.name}
*Email:* ${formData.email}

*Message:*
${formData.message}`;

    const whatsappUrl = `https://wa.me/2349059378225?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    toast({ title: "Opening WhatsApp", description: "Complete sending your message there." });
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <p className="font-script text-3xl text-gold-light mb-2">Get in Touch</p>
            <h1 className="font-display text-4xl md:text-6xl font-bold">Contact Us</h1>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12">
              <div>
                <h2 className="font-display text-2xl font-bold mb-6">Send us a Message</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div><Label htmlFor="name">Name *</Label><Input id="name" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} /></div>
                  <div><Label htmlFor="email">Email *</Label><Input id="email" type="email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} /></div>
                  <div><Label htmlFor="message">Message *</Label><Textarea id="message" rows={5} required value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} /></div>
                  <Button type="submit" className="w-full bg-primary hover:bg-burgundy-light">Send via WhatsApp</Button>
                </form>
              </div>
              <div className="space-y-8">
                <h2 className="font-display text-2xl font-bold">Visit Us</h2>
                <div className="space-y-4">
                  {[{ icon: MapPin, title: "Address", text: "123 Victoria Island, Lagos, Nigeria" },
                    { icon: Phone, title: "Phone", text: "+234 801 234 5678" },
                    { icon: Mail, title: "Email", text: "hello@tastevoyage.com" },
                    { icon: Clock, title: "Hours", text: "Mon-Fri: 11am-10pm | Sat-Sun: 12pm-11pm" }]
                    .map(({ icon: Icon, title, text }) => (
                      <div key={title} className="flex gap-4"><div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center"><Icon className="w-5 h-5 text-primary" /></div><div><p className="font-semibold">{title}</p><p className="text-muted-foreground">{text}</p></div></div>
                  ))}
                </div>
                <div className="rounded-lg overflow-hidden h-64"><iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.7286354182666!2d3.4219369!3d6.4280556!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103bf53aec4dd92d%3A0x5e34fe6d!2sVictoria%20Island%2C%20Lagos!5e0!3m2!1sen!2sng!4v1" width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" /></div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
};

export default Contact;