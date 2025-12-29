import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import { menuItems } from "@/data/menuData";
import { useToast } from "@/hooks/use-toast";
import { CheckCircle } from "lucide-react";

const Order = () => {
  const [searchParams] = useSearchParams();
  const { toast } = useToast();
  const [orderSuccess, setOrderSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    customerName: "",
    customerEmail: "",
    customerPhone: "",
    deliveryAddress: "",
    dishId: searchParams.get("dish") || "",
    quantity: 1,
    deliveryTime: "",
    specialInstructions: "",
  });

  const selectedDish = menuItems.find((item) => item.id === formData.dishId);
  const totalPrice = selectedDish ? selectedDish.price * formData.quantity : 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDish) {
      toast({ title: "Please select a dish", variant: "destructive" });
      return;
    }
    if (!formData.deliveryTime) {
      toast({ title: "Please select delivery time", variant: "destructive" });
      return;
    }

    const message = `🍽️ *NEW ORDER - Taste Voyage*

*Customer Details:*
• Name: ${formData.customerName}
• Phone: ${formData.customerPhone}
• Email: ${formData.customerEmail}

*Delivery Address:*
${formData.deliveryAddress}

*Order Details:*
• Dish: ${selectedDish.name}
• Quantity: ${formData.quantity}
• Unit Price: ₦${selectedDish.price.toLocaleString()}
• *Total: ₦${totalPrice.toLocaleString()}*

*Delivery Time:* ${formData.deliveryTime}
${formData.specialInstructions ? `\n*Special Instructions:*\n${formData.specialInstructions}` : ''}`;

    const whatsappUrl = `https://wa.me/2349059378225?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    setOrderSuccess(true);
  };

  if (orderSuccess) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="pt-20 min-h-[80vh] flex items-center justify-center">
          <div className="text-center p-8 max-w-md">
            <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-6" />
            <h1 className="font-display text-3xl font-bold text-foreground mb-4">Order Confirmed!</h1>
            <p className="text-muted-foreground mb-6">Thank you for your order. We'll contact you shortly to confirm delivery.</p>
            <Button onClick={() => setOrderSuccess(false)} className="bg-primary hover:bg-burgundy-light">Place Another Order</Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <p className="font-script text-3xl text-gold-light mb-2">Place Your</p>
            <h1 className="font-display text-4xl md:text-6xl font-bold">Order</h1>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="grid md:grid-cols-3 gap-8">
              <form onSubmit={handleSubmit} className="md:col-span-2 space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div><Label htmlFor="name">Full Name *</Label><Input id="name" required value={formData.customerName} onChange={(e) => setFormData({ ...formData, customerName: e.target.value })} /></div>
                  <div><Label htmlFor="phone">Phone *</Label><Input id="phone" type="tel" required value={formData.customerPhone} onChange={(e) => setFormData({ ...formData, customerPhone: e.target.value })} /></div>
                </div>
                <div><Label htmlFor="email">Email *</Label><Input id="email" type="email" required value={formData.customerEmail} onChange={(e) => setFormData({ ...formData, customerEmail: e.target.value })} /></div>
                <div><Label htmlFor="address">Delivery Address *</Label><Textarea id="address" required value={formData.deliveryAddress} onChange={(e) => setFormData({ ...formData, deliveryAddress: e.target.value })} /></div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div><Label>Select Dish *</Label><Select value={formData.dishId} onValueChange={(v) => setFormData({ ...formData, dishId: v })}><SelectTrigger><SelectValue placeholder="Choose a dish" /></SelectTrigger><SelectContent>{menuItems.map((item) => (<SelectItem key={item.id} value={item.id}>{item.name} - ₦{item.price.toLocaleString()}</SelectItem>))}</SelectContent></Select></div>
                  <div><Label>Quantity</Label><Select value={formData.quantity.toString()} onValueChange={(v) => setFormData({ ...formData, quantity: parseInt(v) })}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{[1,2,3,4,5,6,7,8,9,10].map((n) => (<SelectItem key={n} value={n.toString()}>{n}</SelectItem>))}</SelectContent></Select></div>
                </div>
                <div><Label>Preferred Delivery Time *</Label><Select value={formData.deliveryTime} onValueChange={(v) => setFormData({ ...formData, deliveryTime: v })}><SelectTrigger><SelectValue placeholder="Select time" /></SelectTrigger><SelectContent><SelectItem value="ASAP">As Soon As Possible</SelectItem><SelectItem value="12:00 PM">12:00 PM</SelectItem><SelectItem value="1:00 PM">1:00 PM</SelectItem><SelectItem value="2:00 PM">2:00 PM</SelectItem><SelectItem value="6:00 PM">6:00 PM</SelectItem><SelectItem value="7:00 PM">7:00 PM</SelectItem><SelectItem value="8:00 PM">8:00 PM</SelectItem></SelectContent></Select></div>
                <div><Label htmlFor="instructions">Special Instructions</Label><Textarea id="instructions" placeholder="Any dietary requirements or preferences..." value={formData.specialInstructions} onChange={(e) => setFormData({ ...formData, specialInstructions: e.target.value })} /></div>
                <Button type="submit" className="w-full bg-primary hover:bg-burgundy-light text-primary-foreground py-6 text-lg">Order via WhatsApp</Button>
              </form>

              <div className="bg-card p-6 rounded-lg elegant-shadow gold-border h-fit">
                <h3 className="font-display text-xl font-semibold mb-4">Order Summary</h3>
                {selectedDish ? (
                  <div className="space-y-3">
                    <img src={selectedDish.image} alt={selectedDish.name} className="w-full rounded-lg aspect-video object-cover" />
                    <p className="font-semibold">{selectedDish.name}</p>
                    <div className="flex justify-between text-muted-foreground"><span>Price</span><span>₦{selectedDish.price.toLocaleString()}</span></div>
                    <div className="flex justify-between text-muted-foreground"><span>Quantity</span><span>{formData.quantity}</span></div>
                    <div className="border-t pt-3 flex justify-between font-display text-xl font-bold"><span>Total</span><span className="text-primary">₦{totalPrice.toLocaleString()}</span></div>
                  </div>
                ) : (<p className="text-muted-foreground">Select a dish to see summary</p>)}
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

export default Order;