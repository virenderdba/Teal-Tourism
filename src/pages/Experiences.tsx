import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Clock, Users, MapPin, ArrowRight, Heart } from "lucide-react";
import Layout from "@/components/Layout";
import SEO from "@/components/SEO";

import localsImg from "@/assets/experience-locals.jpg";
import culinaryImg from "@/assets/experience-culinary.jpg";
import artisanImg from "@/assets/experience-artisan.jpg";
import ruralImg from "@/assets/experience-rural.jpg";
import heritageImg from "@/assets/experience-heritage.jpg";
import festivalImg from "@/assets/experience-festival.jpg";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } },
};

const experiences = [
  {
    id: "live-with-locals",
    title: "Live with Locals",
    image: localsImg,
    intro: "Step through the doorway of a family home and become part of their world. Share meals cooked over open flames, hear stories passed through generations, and discover the warmth that exists beyond the guidebook.",
    host: { name: "Kamala Devi", role: "Host Mother, Udaipur", story: "Kamala has welcomed over 200 guests into her home, teaching them the art of Rajasthani hospitality." },
    duration: "2–4 days",
    price: "From ₹8,500/person",
    groupSize: "2–6 guests",
    impact: "100% of homestay fees go directly to the host family, supporting their livelihoods and children's education.",
  },
  {
    id: "culinary-journeys",
    title: "Culinary Journeys",
    image: culinaryImg,
    intro: "From grandmother's secret spice blends to the slow art of fermentation, every dish tells a story of land, season, and tradition. Cook alongside local matriarchs and taste recipes that have never been written down.",
    host: { name: "Meera Bai", role: "Home Chef, Kerala", story: "Meera's kitchen has been a classroom for travelers seeking the authentic flavors of Malabar cuisine." },
    duration: "1–3 days",
    price: "From ₹5,500/person",
    groupSize: "2–8 guests",
    impact: "Supports preservation of traditional recipes and funds local organic farming cooperatives.",
  },
  {
    id: "artisan-craft-trails",
    title: "Artisan & Craft Trails",
    image: artisanImg,
    intro: "Watch centuries of tradition flow through the hands of master craftspeople. From pottery wheels spinning at dawn to looms weaving stories in silk, witness the living art that defines India's creative soul.",
    host: { name: "Raju Kumbhar", role: "Master Potter, Kutch", story: "A fifth-generation potter, Raju transforms earth into art using techniques unchanged for 500 years." },
    duration: "1–2 days",
    price: "From ₹4,500/person",
    groupSize: "2–6 guests",
    impact: "Revenue directly supports artisan families and helps apprentice young craftspeople in dying arts.",
  },
  {
    id: "rural-immersion",
    title: "Rural Immersion",
    image: ruralImg,
    intro: "Wake to birdsong, walk through emerald rice paddies, and learn the rhythms of a life connected to the earth. Rural immersion is a journey back to what matters — community, simplicity, and presence.",
    host: { name: "Gopal Singh", role: "Village Elder, Uttarakhand", story: "Gopal leads guests through his mountain village, sharing the wisdom of sustainable highland living." },
    duration: "3–5 days",
    price: "From ₹7,000/person",
    groupSize: "2–8 guests",
    impact: "Funds clean water projects and school supplies for village children.",
  },
  {
    id: "heritage-walks",
    title: "Heritage Walks",
    image: heritageImg,
    intro: "Every stone has a story. Walk through ancient lanes where Mughal poets once recited verse, trace the footsteps of freedom fighters, and discover the hidden histories that shaped a civilization.",
    host: { name: "Dr. Farah Khan", role: "Historian & Guide, Lucknow", story: "A passion for preserving Nawabi heritage drives Farah to bring history alive for every visitor." },
    duration: "Half day – 1 day",
    price: "From ₹3,000/person",
    groupSize: "2–12 guests",
    impact: "Proceeds support heritage conservation and documentation of oral histories.",
  },
  {
    id: "festival-travel",
    title: "Festival Travel",
    image: festivalImg,
    intro: "Be more than a spectator — become part of the celebration. From Holi's riot of color to the quiet devotion of Diwali in a village temple, experience India's festivals from within the community.",
    host: { name: "Community Collective", role: "Various Locations", story: "Our festival experiences are co-created with local communities to ensure authentic, respectful participation." },
    duration: "2–5 days",
    price: "From ₹9,000/person",
    groupSize: "4–10 guests",
    impact: "Festival travel funds community celebrations and preserves traditional cultural practices.",
  },
];

const Experiences = () => {
  return (
    <Layout>
      <SEO title="Curated Experiences" description="Discover immersive journeys — from culinary trails and artisan workshops to rural homestays and heritage walks across India." path="/experiences" />
      {/* Hero */}
      <section className="py-20 md:py-28 bg-secondary text-center">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.p variants={fadeInUp} className="text-primary text-sm tracking-[0.2em] uppercase font-sans mb-4">
              Curated Experiences
            </motion.p>
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-6xl font-serif font-bold text-foreground mb-6">
              Journeys That <span className="italic text-primary">Transform</span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-muted-foreground text-lg font-sans max-w-2xl mx-auto leading-relaxed">
              Each experience is a carefully curated encounter — designed to connect you 
              with the soul of a place and the hearts of its people.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Experience List */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-6xl mx-auto px-4 space-y-24">
          {experiences.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={stagger}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                idx % 2 === 1 ? "lg:direction-rtl" : ""
              }`}
            >
              <motion.div variants={fadeInUp} className={idx % 2 === 1 ? "lg:order-2" : ""}>
                <img
                  src={exp.image}
                  alt={exp.title}
                  className="rounded-2xl w-full object-cover aspect-[4/3] shadow-lg"
                  loading="lazy"
                />
              </motion.div>
              <motion.div variants={fadeInUp} className={idx % 2 === 1 ? "lg:order-1" : ""}>
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
                  {exp.title}
                </h2>
                <p className="text-muted-foreground text-base font-sans leading-relaxed mb-6">
                  {exp.intro}
                </p>

                {/* Host */}
                <div className="bg-secondary rounded-xl p-5 mb-6">
                  <p className="text-xs tracking-[0.15em] uppercase text-primary font-sans mb-2">Meet Your Host</p>
                  <p className="font-serif font-semibold text-foreground">{exp.host.name}</p>
                  <p className="text-muted-foreground text-sm font-sans">{exp.host.role}</p>
                  <p className="text-muted-foreground text-sm font-sans mt-2 italic">{exp.host.story}</p>
                </div>

                {/* Details */}
                <div className="flex flex-wrap gap-4 mb-6 text-sm font-sans">
                  <span className="flex items-center gap-1.5 text-foreground">
                    <Clock size={16} className="text-primary" /> {exp.duration}
                  </span>
                  <span className="flex items-center gap-1.5 text-foreground">
                    <Users size={16} className="text-primary" /> {exp.groupSize}
                  </span>
                  <span className="flex items-center gap-1.5 font-semibold text-foreground">
                    {exp.price}
                  </span>
                </div>

                {/* Impact */}
                <div className="flex items-start gap-2 bg-olive/10 rounded-lg p-4 mb-6">
                  <Heart size={16} className="text-olive mt-0.5 flex-shrink-0" />
                  <p className="text-sm font-sans text-olive">{exp.impact}</p>
                </div>

                <Link
                  to="/book"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-sans font-medium text-sm hover:opacity-90 transition-opacity"
                >
                  Book This Experience <ArrowRight size={16} />
                </Link>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </section>
    </Layout>
  );
};

export default Experiences;
