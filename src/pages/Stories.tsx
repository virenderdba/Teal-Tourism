import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Calendar, ArrowRight } from "lucide-react";
import Layout from "@/components/Layout";
import SEO from "@/components/SEO";

import culinaryImg from "@/assets/experience-culinary.jpg";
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

const posts = [
  {
    slug: "forgotten-recipe-malabar",
    title: "The Forgotten Recipe of Malabar: A Grandmother's Gift",
    category: "Cultural Insights",
    date: "February 12, 2025",
    excerpt: "In a quiet kitchen in Kerala, 83-year-old Meera Bai stirs a clay pot with the same wooden ladle her grandmother used. The recipe she's preparing has no written record — it exists only in memory, touch, and taste.",
    image: culinaryImg,
    readTime: "6 min read",
  },
  {
    slug: "forgotten-lanes-lucknow",
    title: "Walking the Forgotten Lanes of Lucknow",
    category: "Travel Reflections",
    date: "January 28, 2025",
    excerpt: "Beyond the bustling modern city lies a labyrinth of Nawabi-era streets where every doorway tells a story. Our heritage walk revealed a Lucknow few tourists ever see — and the historians fighting to preserve it.",
    image: heritageImg,
    readTime: "8 min read",
  },
  {
    slug: "week-in-rice-paddies",
    title: "A Week in the Rice Paddies: Finding Stillness",
    category: "Guest Experiences",
    date: "January 15, 2025",
    excerpt: "Guest writer Sarah Chen reflects on her five-day rural immersion in Uttarakhand — and how the simple act of planting rice changed her perspective on time, purpose, and connection.",
    image: ruralImg,
    readTime: "5 min read",
  },
  {
    slug: "holi-in-village",
    title: "Holi in a Village: Color Beyond the Crowd",
    category: "Festival Stories",
    date: "December 30, 2024",
    excerpt: "While the world watches Holi celebrations in Mathura on TV, we joined a small village community for a celebration rooted in prayer, unity, and colors made from flowers, not chemicals.",
    image: festivalImg,
    readTime: "7 min read",
  },
];

const Stories = () => {
  return (
    <Layout>
      <SEO
        title="Stories & Reflections"
        description="Cultural insights, travel reflections, and voices from the communities we partner with. Every story deepens the journey."
        path="/stories"
      />
      {/* Hero */}
      <section className="py-20 md:py-28 bg-secondary text-center">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.p variants={fadeInUp} className="text-primary text-sm tracking-[0.2em] uppercase font-sans mb-4">
              From the Road
            </motion.p>
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-6xl font-serif font-bold text-foreground mb-6">
              Stories & <span className="italic text-primary">Reflections</span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-muted-foreground text-lg font-sans max-w-2xl mx-auto leading-relaxed">
              Cultural insights, travel reflections, and voices from the communities we 
              partner with. Every story deepens the journey.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 gap-10"
          >
            {posts.map((post) => (
              <motion.article
                key={post.slug}
                variants={fadeInUp}
                className="group"
              >
                <Link to={`/stories/${post.slug}`}>
                  <div className="overflow-hidden rounded-2xl mb-5">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full aspect-[16/10] object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex items-center gap-3 text-sm font-sans text-muted-foreground mb-3">
                    <span className="text-primary font-medium">{post.category}</span>
                    <span>·</span>
                    <span className="flex items-center gap-1"><Calendar size={14} />{post.date}</span>
                    <span>·</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h2 className="font-serif text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-muted-foreground font-sans text-sm leading-relaxed mb-4">
                    {post.excerpt}
                  </p>
                  <span className="inline-flex items-center gap-1 text-primary text-sm font-sans font-medium">
                    Read More <ArrowRight size={14} />
                  </span>
                </Link>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Stories;