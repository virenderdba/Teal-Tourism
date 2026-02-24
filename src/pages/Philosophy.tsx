import { motion } from "framer-motion";
import { Heart, Leaf, Users, Globe, Shield, Eye } from "lucide-react";
import Layout from "@/components/Layout";
import SEO from "@/components/SEO";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } },
};

const pillars = [
  {
    icon: Heart,
    title: "Purposeful Travel",
    desc: "Every journey has intention. We design experiences that connect you to meaning — not just destinations. Travel becomes an act of understanding, not consumption.",
  },
  {
    icon: Leaf,
    title: "Sustainability",
    desc: "Low-footprint travel that respects ecosystems, reduces waste, and preserves the natural beauty of the places we visit. We tread lightly so others can follow.",
  },
  {
    icon: Users,
    title: "Community First",
    desc: "Tourism that uplifts. Every experience directly benefits local families, artisans, and communities. We believe prosperity should flow to those who create the magic.",
  },
  {
    icon: Globe,
    title: "Cultural Preservation",
    desc: "We partner with communities to document, preserve, and celebrate traditions that are at risk of fading. Your journey helps keep these stories alive.",
  },
  {
    icon: Shield,
    title: "Responsible Impact",
    desc: "We measure success not by numbers, but by the quality of connections made and the positive change left behind. Every interaction is designed for mutual respect.",
  },
  {
    icon: Eye,
    title: "Authentic Encounters",
    desc: "No staged performances. No tourist traps. Just real people sharing their real lives. What you experience with us is as genuine as the soil beneath your feet.",
  },
];

const Philosophy = () => {
  return (
    <Layout>
      <SEO title="Our Philosophy" description="We believe travel can be a force for good — a bridge between worlds, a celebration of difference, and a pathway to understanding." path="/philosophy" />
      {/* Hero */}
      <section className="py-20 md:py-28 bg-secondary text-center">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.p variants={fadeInUp} className="text-primary text-sm tracking-[0.2em] uppercase font-sans mb-4">
              What We Believe
            </motion.p>
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-6xl font-serif font-bold text-foreground mb-6">
              Our <span className="italic text-primary">Philosophy</span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-muted-foreground text-lg font-sans max-w-2xl mx-auto leading-relaxed">
              We exist because we believe travel can be a force for good — a bridge 
              between worlds, a celebration of difference, and a pathway to understanding.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Main Statement */}
      <section className="py-20 md:py-28 bg-background">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.blockquote variants={fadeInUp} className="text-2xl md:text-4xl font-serif italic text-foreground leading-relaxed mb-8">
              "The best journeys don't take you away from yourself — 
              they bring you closer to who you've always been."
            </motion.blockquote>
            <motion.p variants={fadeInUp} className="text-muted-foreground font-sans">
              — The Teal Tourism Manifesto
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Pillars */}
      <section className="py-20 md:py-28 bg-secondary">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.p variants={fadeInUp} className="text-primary text-sm tracking-[0.2em] uppercase font-sans mb-4">
              Our Pillars
            </motion.p>
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-5xl font-serif font-bold text-foreground">
              Built on Purpose
            </motion.h2>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {pillars.map((pillar) => (
              <motion.div
                key={pillar.title}
                variants={fadeInUp}
                className="bg-background rounded-2xl p-8 shadow-sm"
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-5">
                  <pillar.icon size={22} className="text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-3">{pillar.title}</h3>
                <p className="text-muted-foreground text-sm font-sans leading-relaxed">{pillar.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Promise */}
      <section className="py-20 md:py-28 bg-deep-blue text-center">
        <div className="max-w-3xl mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-5xl font-serif font-bold text-sand mb-6">
              Our Promise
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-sand-dark text-lg font-sans leading-relaxed">
              We promise that every journey will leave both you and the community you visit 
              richer — not in material wealth, but in understanding, connection, and shared humanity. 
              This isn't tourism. This is a movement.
            </motion.p>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Philosophy;
