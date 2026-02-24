import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import Layout from "@/components/Layout";
import SEO from "@/components/SEO";

import communityImg from "@/assets/community-impact.jpg";
import culinaryImg from "@/assets/experience-culinary.jpg";
import artisanImg from "@/assets/experience-artisan.jpg";
import ruralImg from "@/assets/experience-rural.jpg";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } },
};

const locals = [
  {
    name: "Kamala Devi",
    location: "Udaipur, Rajasthan",
    role: "Homestay Host & Storyteller",
    image: communityImg,
    story: "For over fifteen years, Kamala has welcomed strangers and sent home family. Her courtyard kitchen has been the setting for countless shared meals, impromptu cooking lessons, and the kind of conversations that change how you see the world. 'Every guest brings a story,' she says, 'and leaves one behind.'",
    background: "Born into a family of traditional textile artisans, Kamala carries forward centuries of Rajasthani hospitality traditions.",
  },
  {
    name: "Meera Bai",
    location: "Kochi, Kerala",
    role: "Traditional Home Chef",
    image: culinaryImg,
    story: "Meera's kitchen is a temple of flavors. She learned to cook from her grandmother, who learned from hers — an unbroken chain of culinary wisdom stretching back generations. Her fish curry, made with coconut milk from trees she planted as a girl, has made grown travelers weep with joy.",
    background: "A keeper of over 200 traditional Malabar recipes, many of which exist nowhere else but in her memory.",
  },
  {
    name: "Raju Kumbhar",
    location: "Kutch, Gujarat",
    role: "Master Potter, 5th Generation",
    image: artisanImg,
    story: "Raju's hands have shaped more than clay — they've preserved an art form that once sustained entire communities. In his sunlit workshop, time moves at the pace of the potter's wheel. He teaches visitors not just to make pots, but to understand the patience and presence that craft demands.",
    background: "The Kumbhar family has practiced traditional pottery in Kutch for over 500 years, adapting their craft while preserving its soul.",
  },
  {
    name: "Gopal Singh",
    location: "Munsiari, Uttarakhand",
    role: "Mountain Guide & Village Elder",
    image: ruralImg,
    story: "Gopal knows every trail, every bird call, every plant that heals. As a village elder, he bridges the ancient wisdom of highland living with the curiosity of modern travelers. His walks aren't just treks — they're lessons in living with reverence for the earth.",
    background: "A retired schoolteacher who returned to his ancestral village to preserve its traditions and share them with the world.",
  },
];

const Locals = () => {
  return (
    <Layout>
      <SEO title="Meet the Locals" description="Meet the hosts, artisans, and guides who make Teal Tourism more than a company — they make it a family." path="/locals" />
      {/* Hero */}
      <section className="py-20 md:py-28 bg-secondary text-center">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.p variants={fadeInUp} className="text-primary text-sm tracking-[0.2em] uppercase font-sans mb-4">
              The Heartbeat
            </motion.p>
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-6xl font-serif font-bold text-foreground mb-6">
              Meet the <span className="italic text-primary">Locals</span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-muted-foreground text-lg font-sans max-w-2xl mx-auto leading-relaxed">
              Behind every experience is a person with a story. These are the hosts, artisans, and 
              guides who make Teal Tourism more than a company — they make it a family.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Locals Grid */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-6xl mx-auto px-4 space-y-20">
          {locals.map((local, idx) => (
            <motion.div
              key={local.name}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={stagger}
              className={`grid grid-cols-1 lg:grid-cols-5 gap-10 items-center`}
            >
              <motion.div
                variants={fadeInUp}
                className={`lg:col-span-2 ${idx % 2 === 1 ? "lg:order-2" : ""}`}
              >
                <img
                  src={local.image}
                  alt={local.name}
                  className="rounded-2xl w-full object-cover aspect-[3/4] shadow-lg"
                  loading="lazy"
                />
              </motion.div>
              <motion.div
                variants={fadeInUp}
                className={`lg:col-span-3 ${idx % 2 === 1 ? "lg:order-1" : ""}`}
              >
                <div className="flex items-center gap-2 text-primary text-sm font-sans mb-2">
                  <MapPin size={14} />
                  {local.location}
                </div>
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-1">
                  {local.name}
                </h2>
                <p className="text-muted-foreground font-sans text-sm mb-6">{local.role}</p>
                <p className="text-foreground font-sans text-base leading-relaxed mb-4">
                  {local.story}
                </p>
                <div className="bg-secondary rounded-xl p-5">
                  <p className="text-xs tracking-[0.15em] uppercase text-primary font-sans mb-2">
                    Cultural Background
                  </p>
                  <p className="text-muted-foreground text-sm font-sans italic">{local.background}</p>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </section>
    </Layout>
  );
};

export default Locals;
