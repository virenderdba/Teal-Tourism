import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Heart, Users, Compass, Leaf, Star, ArrowRight } from "lucide-react";
import Layout from "@/components/Layout";
import SEO from "@/components/SEO";

import heroBg from "@/assets/hero-tl-2.jpg";
import culinaryImg from "@/assets/experience-culinary.jpg";
import artisanImg from "@/assets/experience-artisan.jpg";
import ruralImg from "@/assets/experience-rural.jpg";
import heritageImg from "@/assets/experience-heritage.jpg";
import festivalImg from "@/assets/experience-festival.jpg";
import localsImg from "@/assets/experience-locals.jpg";
import communityImg from "@/assets/community-impact.jpg";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } },
};

const experiences = [
  { title: "Live with Locals", image: localsImg, desc: "Share meals, stories, and life with families who open their hearts and homes." },
  { title: "Culinary Journeys", image: culinaryImg, desc: "From family kitchens to ancient recipes — taste culture at its most intimate." },
  { title: "Artisan & Craft Trails", image: artisanImg, desc: "Watch masters at work and try your hand at centuries-old craft traditions." },
  { title: "Rural Immersion", image: ruralImg, desc: "Step into the rhythm of village life, where every sunrise tells a story." },
  { title: "Heritage Walks", image: heritageImg, desc: "Wander through living history with guides who breathe these streets." },
  { title: "Festival Travel", image: festivalImg, desc: "Celebrate with communities during their most vibrant, sacred moments." },
];

const whyUs = [
  { icon: Heart, title: "Soulful Connections", desc: "Every journey is an encounter — with people, cultures, and yourself." },
  { icon: Users, title: "Community First", desc: "Tourism that uplifts. Every rupee stays with the families and artisans you meet." },
  { icon: Compass, title: "Beyond Tourist Trails", desc: "We bypass the crowds. Our paths lead to doorsteps, not ticket counters." },
  { icon: Leaf, title: "Sustainable & Responsible", desc: "Low-footprint travel that protects the places and traditions we love." },
];

const testimonials = [
  { name: "Priya Sharma", location: "Delhi", quote: "I didn't just visit Rajasthan — I was adopted by a family there. This is the only way to travel.", rating: 5 },
  { name: "Marco Rossi", location: "Italy", quote: "Teal Tourism showed me an India no guidebook could ever capture. Pure magic.", rating: 5 },
  { name: "Ananya Patel", location: "Mumbai", quote: "The culinary journey in Kerala changed how I see food, community, and connection forever.", rating: 5 },
];

const Index = () => {
  return (
    <Layout>
      <SEO title="Travel Deeper, Live Local" description="Experience India through the eyes of those who call it home. Purpose-driven travel connecting you with local families, artisans, and communities." path="/" />
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroBg})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/70 via-foreground/50 to-foreground/80" />
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="relative z-10 text-center px-4 max-w-4xl mx-auto"
        >
          <motion.p
            variants={fadeInUp}
            className="text-terracotta-light text-sm md:text-base tracking-[0.3em] uppercase font-sans mb-4"
          >
            Purpose-Driven Travel
          </motion.p>
          <motion.h1
            variants={fadeInUp}
            className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-warm-white leading-tight mb-6"
          >
            Travel Deeper,
            <br />
            <span className="italic text-terracotta-light">Live Local.</span>
          </motion.h1>
          <motion.p
            variants={fadeInUp}
            className="text-sand/90 text-lg md:text-xl font-sans max-w-2xl mx-auto mb-8 leading-relaxed"
          >
            We bridge the gap between being a visitor and being a guest. 
            Experience India through the eyes of those who call it home.
          </motion.p>
          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/experiences"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-primary text-primary-foreground font-sans font-medium text-base hover:opacity-90 transition-opacity"
            >
              Explore Experiences
              <ArrowRight size={18} />
            </Link>
            <Link
              to="/philosophy"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border border-sand/40 text-sand font-sans font-medium text-base hover:bg-sand/10 transition-colors"
            >
              Our Story
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Brand Story */}
      <section className="py-20 md:py-28 bg-background">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
          >
            <motion.p variants={fadeInUp} className="text-primary text-sm tracking-[0.2em] uppercase font-sans mb-4">
              Our Belief
            </motion.p>
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-8">
              Not a trip. <span className="italic text-primary">A homecoming.</span>
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-muted-foreground text-lg md:text-xl leading-relaxed font-sans">
              By bypassing tourist traps, we curate intimate encounters — from family kitchens to artisan studios — 
              ensuring every journey leaves a lasting mark on your soul and the communities you visit.
              We believe travel should be an act of love, not consumption.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Why Travel With Us */}
      <section className="py-20 md:py-28 bg-secondary">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.p variants={fadeInUp} className="text-primary text-sm tracking-[0.2em] uppercase font-sans mb-4">
              The Difference
            </motion.p>
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-5xl font-serif font-bold text-foreground">
              Why Travel With Us
            </motion.h2>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {whyUs.map((item) => (
              <motion.div
                key={item.title}
                variants={fadeInUp}
                className="bg-background rounded-2xl p-8 text-center shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5">
                  <item.icon size={24} className="text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-3">{item.title}</h3>
                <p className="text-muted-foreground text-sm font-sans leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Experiences */}
      <section className="py-20 md:py-28 bg-background">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.p variants={fadeInUp} className="text-primary text-sm tracking-[0.2em] uppercase font-sans mb-4">
              Curated For You
            </motion.p>
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-5xl font-serif font-bold text-foreground">
              Featured Experiences
            </motion.h2>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {experiences.map((exp) => (
              <motion.div
                key={exp.title}
                variants={fadeInUp}
                className="group cursor-pointer"
              >
                <Link to="/experiences">
                  <div className="relative overflow-hidden rounded-2xl aspect-[4/5]">
                    <img
                      src={exp.image}
                      alt={exp.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h3 className="font-serif text-2xl font-bold text-warm-white mb-2">{exp.title}</h3>
                      <p className="text-sand/80 text-sm font-sans leading-relaxed">{exp.desc}</p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
          <div className="text-center mt-12">
            <Link
              to="/experiences"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-primary-foreground font-sans font-medium hover:opacity-90 transition-opacity"
            >
              View All Experiences
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Community Impact */}
      <section className="py-20 md:py-28 bg-deep-blue overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={stagger}
            >
              <motion.p variants={fadeInUp} className="text-terracotta-light text-sm tracking-[0.2em] uppercase font-sans mb-4">
                Our Impact
              </motion.p>
              <motion.h2 variants={fadeInUp} className="text-3xl md:text-5xl font-serif font-bold text-sand mb-6">
                Tourism That <span className="italic">Gives Back</span>
              </motion.h2>
              <motion.p variants={fadeInUp} className="text-sand-dark text-lg font-sans leading-relaxed mb-8">
                Every journey with Teal Tourism directly supports local families, preserves traditional 
                crafts, and funds community development. We don't just visit — we invest in the places 
                and people that make these experiences possible.
              </motion.p>
              <motion.div variants={fadeInUp} className="grid grid-cols-3 gap-6">
                <div>
                  <p className="text-3xl md:text-4xl font-serif font-bold text-terracotta-light">50+</p>
                  <p className="text-sand-dark text-sm font-sans mt-1">Local Families</p>
                </div>
                <div>
                  <p className="text-3xl md:text-4xl font-serif font-bold text-terracotta-light">12</p>
                  <p className="text-sand-dark text-sm font-sans mt-1">Communities</p>
                </div>
                <div>
                  <p className="text-3xl md:text-4xl font-serif font-bold text-terracotta-light">100%</p>
                  <p className="text-sand-dark text-sm font-sans mt-1">Direct Impact</p>
                </div>
              </motion.div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <img
                src={communityImg}
                alt="Community members of Teal Tourism"
                className="rounded-2xl w-full object-cover aspect-square shadow-2xl"
                loading="lazy"
              />
              <div className="absolute -bottom-4 -left-4 w-24 h-24 rounded-full bg-primary/20 blur-2xl" />
              <div className="absolute -top-4 -right-4 w-32 h-32 rounded-full bg-olive/20 blur-2xl" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 md:py-28 bg-secondary">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.p variants={fadeInUp} className="text-primary text-sm tracking-[0.2em] uppercase font-sans mb-4">
              Traveler Stories
            </motion.p>
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-5xl font-serif font-bold text-foreground">
              Words From the Heart
            </motion.h2>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {testimonials.map((t) => (
              <motion.div
                key={t.name}
                variants={fadeInUp}
                className="bg-background rounded-2xl p-8 shadow-sm"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={16} className="fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-foreground font-sans text-base leading-relaxed mb-6 italic">
                  "{t.quote}"
                </p>
                <div>
                  <p className="font-serif font-semibold text-foreground">{t.name}</p>
                  <p className="text-muted-foreground text-sm font-sans">{t.location}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 md:py-28 bg-primary text-primary-foreground text-center">
        <div className="max-w-3xl mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
          >
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-5xl font-serif font-bold mb-6">
              Ready to Travel <span className="italic">Differently?</span>
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-primary-foreground/80 text-lg font-sans mb-8 leading-relaxed">
              Your next journey isn't just a trip — it's an invitation into someone's world. 
              Let us help you find where you truly belong.
            </motion.p>
            <motion.div variants={fadeInUp}>
              <Link
                to="/book"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-background text-foreground font-sans font-medium text-base hover:opacity-90 transition-opacity"
              >
                Book Your Journey
                <ArrowRight size={18} />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
