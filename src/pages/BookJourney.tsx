import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar as CalendarIcon, Users, Send, MapPin } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import Layout from "@/components/Layout";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } },
};

const experienceOptions = [
  "Live with Locals",
  "Culinary Journeys",
  "Artisan & Craft Trails",
  "Rural Immersion",
  "Heritage Walks",
  "Festival Travel",
  "Custom Itinerary",
];

const BookJourney = () => {
  const [date, setDate] = useState<Date>();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [guests, setGuests] = useState("");
  const [experience, setExperience] = useState("");
  const [message, setMessage] = useState("");
  const { toast } = useToast();

  const buildWhatsAppMessage = () => {
    let msg = `📩 *New Booking Inquiry — Teal Tourism*\n\n`;
    msg += `👤 *Name:* ${name || "Not provided"}\n`;
    msg += `📧 *Email:* ${email || "Not provided"}\n`;
    if (phone) msg += `📱 *Phone:* ${phone}\n`;
    if (guests) msg += `👥 *Guests:* ${guests}\n`;
    if (experience) msg += `🌿 *Experience:* ${experience}\n`;
    if (date) msg += `📅 *Preferred Date:* ${format(date, "PPP")}\n`;
    if (message) msg += `\n💬 *Message:*\n${message}\n`;
    return msg;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !experience) {
      toast({ title: "Please fill in all required fields", variant: "destructive" });
      return;
    }
    const whatsappMsg = buildWhatsAppMessage();
    const url = `https://wa.me/919650660136?text=${encodeURIComponent(whatsappMsg)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    toast({
      title: "Redirecting to WhatsApp!",
      description: "Your inquiry details have been pre-filled. Just hit send!",
    });
  };

  const quickWhatsappUrl = `https://wa.me/919650660136?text=${encodeURIComponent(
    `Hi! I'd like to book a ${experience || "journey"} experience${date ? ` around ${format(date, "PPP")}` : ""}${guests ? ` for ${guests} guests` : ""}. My name is ${name || "[your name]"}.`
  )}`;

  return (
    <Layout>
      <SEO title="Book Your Journey" description="Tell us about your dream journey. We'll craft a personalized itinerary connecting you with the soul of India." path="/book" />
      {/* Hero */}
      <section className="py-20 md:py-28 bg-secondary text-center">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.p variants={fadeInUp} className="text-primary text-sm tracking-[0.2em] uppercase font-sans mb-4">
              Begin Here
            </motion.p>
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-6xl font-serif font-bold text-foreground mb-6">
              Book Your <span className="italic text-primary">Journey</span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-muted-foreground text-lg font-sans max-w-2xl mx-auto leading-relaxed">
              Tell us about your dream journey. We'll craft a personalized itinerary 
              that connects you with the soul of India.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Form */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.form
              variants={fadeInUp}
              onSubmit={handleSubmit}
              className="bg-secondary rounded-2xl p-8 md:p-12 shadow-sm space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name */}
                <div>
                  <label className="block text-sm font-sans font-medium text-foreground mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-background border border-border text-foreground font-sans text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 transition-shadow"
                    placeholder="Your full name"
                    maxLength={100}
                    required
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-sans font-medium text-foreground mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-background border border-border text-foreground font-sans text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 transition-shadow"
                    placeholder="your@email.com"
                    maxLength={255}
                    required
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-sans font-medium text-foreground mb-2">
                    Phone / WhatsApp
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-background border border-border text-foreground font-sans text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 transition-shadow"
                    placeholder="+91 XXXXX XXXXX"
                    maxLength={20}
                  />
                </div>

                {/* Guest Count */}
                <div>
                  <label className="block text-sm font-sans font-medium text-foreground mb-2">
                    Number of Guests
                  </label>
                  <Select value={guests} onValueChange={setGuests}>
                    <SelectTrigger className="w-full h-12 rounded-xl bg-background border-border font-sans text-sm">
                      <SelectValue placeholder="Select guests" />
                    </SelectTrigger>
                    <SelectContent>
                      {["1", "2", "3", "4", "5", "6", "7", "8+"].map((n) => (
                        <SelectItem key={n} value={n}>{n} {n === "1" ? "Guest" : "Guests"}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Experience */}
                <div>
                  <label className="block text-sm font-sans font-medium text-foreground mb-2">
                    Experience Type *
                  </label>
                  <Select value={experience} onValueChange={setExperience}>
                    <SelectTrigger className="w-full h-12 rounded-xl bg-background border-border font-sans text-sm">
                      <SelectValue placeholder="Choose experience" />
                    </SelectTrigger>
                    <SelectContent>
                      {experienceOptions.map((opt) => (
                        <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Date */}
                <div>
                  <label className="block text-sm font-sans font-medium text-foreground mb-2">
                    Preferred Date
                  </label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full h-12 rounded-xl bg-background border-border font-sans text-sm justify-start text-left",
                          !date && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {date ? format(date, "PPP") : "Pick a date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        disabled={(d) => d < new Date()}
                        initialFocus
                        className={cn("p-3 pointer-events-auto")}
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-sans font-medium text-foreground mb-2">
                  Tell Us About Your Dream Journey
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl bg-background border border-border text-foreground font-sans text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 transition-shadow resize-none"
                  placeholder="Tell us what kind of experience you're looking for, any special interests, dietary needs, or anything else..."
                  maxLength={2000}
                />
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-primary text-primary-foreground font-sans font-medium hover:opacity-90 transition-opacity"
                >
                  <Send size={18} />
                  Submit via WhatsApp
                </button>
                <a
                  href={quickWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-olive text-accent-foreground font-sans font-medium hover:opacity-90 transition-opacity"
                >
                  Quick Chat on WhatsApp
                </a>
              </div>
            </motion.form>

            {/* Contact Info */}
            <motion.div variants={fadeInUp} className="mt-12 text-center space-y-3">
              <p className="text-muted-foreground font-sans text-sm">
                Prefer to reach out directly?
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center text-sm font-sans">
                <a href="mailto:tealtourism.connect@gmail.com" className="text-primary hover:underline">
                  tealtourism.connect@gmail.com
                </a>
                <span className="hidden sm:inline text-border">|</span>
                <a href="tel:+919650660136" className="text-primary hover:underline">
                  +91 9650660136
                </a>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default BookJourney;
