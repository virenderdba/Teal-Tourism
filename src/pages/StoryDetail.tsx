import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Calendar, ArrowLeft, Clock } from "lucide-react";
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

export const posts: Record<string, {
  title: string;
  category: string;
  date: string;
  image: string;
  readTime: string;
  excerpt: string;
  content: string[];
}> = {
  "forgotten-recipe-malabar": {
    title: "The Forgotten Recipe of Malabar: A Grandmother's Gift",
    category: "Cultural Insights",
    date: "February 12, 2025",
    image: culinaryImg,
    readTime: "6 min read",
    excerpt: "In a quiet kitchen in Kerala, 83-year-old Meera Bai stirs a clay pot with the same wooden ladle her grandmother used.",
    content: [
      "In a quiet kitchen in Kerala, 83-year-old Meera Bai stirs a clay pot with the same wooden ladle her grandmother used. The recipe she's preparing has no written record — it exists only in memory, touch, and taste.",
      "The aroma of freshly ground spices fills the air as Meera works with a precision born of decades of practice. Her hands move instinctively, adding a pinch of this, a handful of that — measurements that exist only in the muscle memory of generations.",
      "This is the Malabar fish curry that has sustained her family through monsoons and celebrations alike. The coconut milk comes from trees her mother planted. The tamarind was dried on the same stone roof where her children played.",
      "When Teal Tourism guests sit at her table, they don't just eat a meal — they participate in a living tradition. Meera teaches them to grind spices on a stone mortar, to judge the readiness of coconut oil by its shimmer, to taste with patience rather than haste.",
      "'Food is memory,' Meera says, wiping her hands on her cotton sari. 'When I cook my grandmother's recipe, she is here with me. When I teach it to others, she lives on.'",
      "In a world of instant recipes and food delivery apps, Meera's kitchen is a sanctuary of slowness. Here, time is measured not in minutes but in the bubbling of a pot, the browning of onions, the moment when the curry reaches the exact shade of gold that signals perfection.",
      "This is what we mean by traveling deeper. Not consuming culture, but being invited into its most intimate spaces — and leaving forever changed by the experience.",
    ],
  },
  "forgotten-lanes-lucknow": {
    title: "Walking the Forgotten Lanes of Lucknow",
    category: "Travel Reflections",
    date: "January 28, 2025",
    image: heritageImg,
    readTime: "8 min read",
    excerpt: "Beyond the bustling modern city lies a labyrinth of Nawabi-era streets where every doorway tells a story.",
    content: [
      "Beyond the bustling modern city lies a labyrinth of Nawabi-era streets where every doorway tells a story. Our heritage walk revealed a Lucknow few tourists ever see — and the historians fighting to preserve it.",
      "Dr. Farah Khan adjusts her spectacles and points to an archway so worn by time that its Mughal calligraphy is barely visible. 'This was the entrance to a poetry house,' she explains. 'Three hundred years ago, the greatest minds of the subcontinent gathered here to recite verse and debate philosophy.'",
      "We walk through lanes so narrow that the balconies above almost touch, creating tunnels of shadow and light. The architecture tells the story of a city that was once the cultural capital of South Asia — a place where Hindu, Muslim, and European traditions blended into something uniquely beautiful.",
      "Every few steps, Dr. Farah stops to greet someone. The chai-wallah who has served from the same corner for forty years. The calligrapher whose family has maintained the art of Urdu script for six generations. The elderly woman who remembers when these streets echoed with the sound of horse-drawn carriages.",
      "The walk takes us past crumbling havelis where families still live behind ornate facades, past mosques with courtyards of such perfect symmetry that they take your breath away, past schools where children learn the same poems that were written in this very neighborhood centuries ago.",
      "'Preservation is not about freezing time,' Dr. Farah says as we sit for chai at a centuries-old establishment. 'It's about understanding that these places are not relics — they are living, breathing communities. Our job is to ensure the world values them before they're lost.'",
      "As the afternoon light turns golden and the call to prayer echoes through the lanes, I understand why Teal Tourism chose to partner with historians like Dr. Farah. This is not sightseeing. This is witnessing.",
    ],
  },
  "week-in-rice-paddies": {
    title: "A Week in the Rice Paddies: Finding Stillness",
    category: "Guest Experiences",
    date: "January 15, 2025",
    image: ruralImg,
    readTime: "5 min read",
    excerpt: "Guest writer Sarah Chen reflects on her five-day rural immersion in Uttarakhand.",
    content: [
      "Guest writer Sarah Chen reflects on her five-day rural immersion in Uttarakhand — and how the simple act of planting rice changed her perspective on time, purpose, and connection.",
      "I arrived in Munsiari with a suitcase full of expectations and a mind full of noise. I left five days later with muddy feet, a quiet mind, and the strange feeling that I had come home to a place I'd never been.",
      "Gopal Singh, our host, woke us before dawn on the first morning. 'The mountains speak earliest,' he said, handing me a cup of tea brewed with herbs he'd picked from the hillside. We sat in silence as the Himalayas revealed themselves in layers of mist and gold.",
      "The days that followed blurred into a rhythm I'd forgotten existed. We planted rice in terraced paddies, the cold water reaching our ankles as we pushed seedlings into the earth. We cooked over wood fires. We walked trails where the only sound was birdsong and our own breathing.",
      "One evening, Gopal took us to a clearing where the entire village had gathered. There was no agenda, no entertainment — just people sitting together under stars so bright they seemed close enough to touch. Children ran between adults. Elders told stories. Someone played a flute.",
      "I thought about my life in Hong Kong — the meetings, the deadlines, the constant performance. Here, there was nothing to perform. Just existence, unhurried and unadorned.",
      "'You are not a visitor,' Gopal told me on my last morning, pressing a bundle of dried herbs into my hands. 'You are family now. Come back when the rice is ready to harvest.' I couldn't speak. I just nodded, knowing that something fundamental had shifted inside me.",
    ],
  },
  "holi-in-village": {
    title: "Holi in a Village: Color Beyond the Crowd",
    category: "Festival Stories",
    date: "December 30, 2024",
    image: festivalImg,
    readTime: "7 min read",
    excerpt: "While the world watches Holi celebrations in Mathura on TV, we joined a small village community for something deeper.",
    content: [
      "While the world watches Holi celebrations in Mathura on TV, we joined a small village community for a celebration rooted in prayer, unity, and colors made from flowers, not chemicals.",
      "The preparations began the day before. Women gathered marigolds, jasmine, and bougainvillea petals, grinding them with turmeric and sandalwood into powders of saffron, pink, and amber. 'These are the colors of the earth,' explained our host, Sunita. 'Why would we use anything else?'",
      "The morning of Holi started not with colors but with prayer. The village gathered at a small temple where the priest sang invocations to spring, to renewal, to the triumph of good over evil. Children fidgeted with anticipation. Elders swayed with the music. The air was thick with incense and devotion.",
      "And then, as if a dam had broken, the colors began. But this was nothing like the chaotic Holi I'd seen on television. Here, every application of color was personal — a grandmother gently pressing pink onto her grandchild's cheeks, friends embracing and leaving impressions of saffron on each other's clothes, a young man respectfully touching color to the feet of an elder.",
      "We were not spectators. Within minutes, hands reached for us — gentle, laughing, welcoming. A woman I'd never met pressed yellow onto my forehead and said something in Hindi that our guide translated: 'Now you are colored with our love. You cannot wash it off.'",
      "The celebration continued with music, dancing, and a communal meal that seemed to appear from nowhere — dozens of dishes laid out on banana leaves, cooked by families across the village. Everyone ate together, sitting on the ground, barriers of age and status dissolved in a riot of color.",
      "As the sun set on a village painted in every hue imaginable, I understood what Teal Tourism means by 'festival travel.' This wasn't tourism. This was belonging — brief, beautiful, and utterly transformative.",
    ],
  },
};

export const postSlugs = Object.keys(posts);

const StoryDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? posts[slug] : null;

  if (!post) {
    return (
      <Layout>
        <SEO title="Story Not Found" description="The story you're looking for doesn't exist." path="/stories" />
        <div className="py-32 text-center">
          <h1 className="text-3xl font-serif font-bold text-foreground mb-4">Story not found</h1>
          <Link to="/stories" className="text-primary hover:underline font-sans">← Back to Stories</Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <SEO
        title={post.title}
        description={post.excerpt}
        path={`/stories/${slug}`}
      />
      <article>
        {/* Hero image */}
        <div className="relative h-[50vh] md:h-[60vh] overflow-hidden">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/30 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 max-w-4xl mx-auto">
            <motion.div initial="hidden" animate="visible" variants={stagger}>
              <motion.span variants={fadeInUp} className="text-terracotta-light text-sm font-sans font-medium">
                {post.category}
              </motion.span>
              <motion.h1 variants={fadeInUp} className="text-3xl md:text-5xl font-serif font-bold text-warm-white mt-2 mb-4 leading-tight">
                {post.title}
              </motion.h1>
              <motion.div variants={fadeInUp} className="flex items-center gap-4 text-sand/80 text-sm font-sans">
                <span className="flex items-center gap-1"><Calendar size={14} /> {post.date}</span>
                <span className="flex items-center gap-1"><Clock size={14} /> {post.readTime}</span>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-3xl mx-auto px-4 py-12 md:py-20">
          <Link to="/stories" className="inline-flex items-center gap-1 text-primary text-sm font-sans mb-8 hover:underline">
            <ArrowLeft size={14} /> Back to Stories
          </Link>
          <div className="prose prose-lg max-w-none">
            {post.content.map((para, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="text-foreground font-sans text-base md:text-lg leading-relaxed mb-6"
              >
                {para}
              </motion.p>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-16 bg-secondary rounded-2xl p-8 text-center">
            <h3 className="font-serif text-2xl font-bold text-foreground mb-3">
              Inspired by this story?
            </h3>
            <p className="text-muted-foreground font-sans text-sm mb-6">
              Experience it yourself. Every journey with Teal Tourism is a story waiting to be lived.
            </p>
            <Link
              to="/book"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-sans font-medium text-sm hover:opacity-90 transition-opacity"
            >
              Book Your Journey
            </Link>
          </div>
        </div>
      </article>
    </Layout>
  );
};

export default StoryDetail;