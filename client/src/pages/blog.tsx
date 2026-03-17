import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { X, Loader2, ArrowRight } from "lucide-react";

interface BlogPost {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  image: string;
  content: string;
}

function ArticleModal({ post, onClose }: { post: BlogPost; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="relative bg-white rounded-[3rem] shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden z-10 flex flex-col"
      >
        <button
          onClick={onClose}
          className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/90 hover:bg-gray-100 flex items-center justify-center transition-colors z-20 shadow-md"
        >
          <X className="w-6 h-6 text-gray-600" />
        </button>

        <div className="overflow-y-auto flex-1">
          {post.image && (
            <div className="w-full h-72 overflow-hidden">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="p-8 md:p-12">
            <span className="inline-block px-4 py-1.5 bg-[#1D428A]/10 text-[#1D428A] text-xs font-bold uppercase tracking-wider rounded-full mb-4">
              {post.category}
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-[#1D428A] mb-4 leading-tight">
              {post.title}
            </h2>
            <p className="text-gray-500 text-lg mb-6 italic">{post.subtitle}</p>
            <div
              className="prose prose-lg max-w-none text-gray-700 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </div>
        </div>

        <div className="p-6 border-t border-gray-100 text-center">
          <Button
            onClick={onClose}
            className="h-12 px-8 rounded-full bg-[#C82333] hover:bg-[#a91d2a] text-white font-semibold"
          >
            Close
          </Button>
        </div>
      </motion.div>
    </div>
  );
}

export default function Blog() {
  const { language } = useLanguage();
  const isEn = language === "en";
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  useEffect(() => {
    async function fetchPosts() {
      try {
        const res = await fetch(
          "https://script.google.com/macros/s/AKfycbzG9Y_Mswtj1NZnhmSNvIWxqlGKCMfuTMTd-Q9m54PcBJNL12GgfXyOKYdYbr9QB3ZV/exec",
          { method: "GET" }
        );
        const data = await res.json();
        const mapped = (Array.isArray(data) ? data : []).map((item: any, i: number) => ({
          id: String(i),
          title: item.Title || "",
          subtitle: item.Subtitle || "",
          category: item.Category || "",
          image: item.Image_URL || "",
          content: item.Content || "",
        }));
        setPosts(mapped);
      } catch (err) {
        console.error("Error fetching blog posts:", err);
        setPosts([]);
      } finally {
        setLoading(false);
      }
    }
    fetchPosts();
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <section className="relative min-h-[55vh] md:min-h-[65vh] md:min-h-[500px] overflow-hidden flex flex-col items-center justify-center">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1545194445-dddb8f4487c6?w=1920')] bg-cover bg-bottom md:bg-[center_10%]" />
        <div className="absolute inset-0 bg-[#1D428A]/80" />
        
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl relative z-10 pt-44 md:pt-32 pb-16 sm:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <h1 data-testid="text-blog-title" className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight mb-4 sm:mb-6 drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]" style={{ textShadow: "0 2px 10px rgba(0,0,0,0.8)" }}>
              {isEn ? "Our Blog" : "Nuestro Blog"}
            </h1>
            <p className="text-base sm:text-2xl text-white/80 drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]" style={{ textShadow: "0 2px 10px rgba(0,0,0,0.8)" }}>
              {isEn
                ? "Insights, tips, and news to help you protect what matters most."
                : "Consejos, tips y noticias para ayudarte a proteger lo que más importa."}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-20 bg-[#F8F9FA]">
        <div className="container mx-auto px-6 max-w-7xl">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-32 gap-4">
              <Loader2 className="w-10 h-10 text-[#1D428A] animate-spin" />
              <p className="text-gray-500 text-lg">
                {isEn ? "Loading articles..." : "Cargando artículos..."}
              </p>
            </div>
          ) : posts.length === 0 ? (
            <div className="text-center py-32">
              <p className="text-2xl font-semibold text-[#1D428A] mb-2">
                {isEn ? "No articles yet" : "Aún no hay artículos"}
              </p>
              <p className="text-gray-500">
                {isEn ? "Check back soon for new content!" : "¡Vuelve pronto para nuevo contenido!"}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post, index) => (
                <motion.div
                  key={post.id || index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  data-testid={`card-blog-${post.id || index}`}
                  className="bg-white rounded-[3rem] shadow-lg overflow-hidden flex flex-col hover:shadow-xl transition-shadow"
                >
                  {/* Blue title header */}
                  <div className="bg-[#0F2A5C] py-4 px-6">
                    <h3 className="text-white font-bold text-center text-lg leading-snug line-clamp-2">
                      {post.title}
                    </h3>
                  </div>
                  <div className="h-1 bg-[#C82333]/60" />

                  {/* Image */}
                  {post.image && (
                    <div className="w-full h-52 overflow-hidden">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  {/* Card body */}
                  <div className="p-6 flex flex-col flex-1 text-center">
                    <span className="inline-block self-center px-4 py-1 bg-[#1D428A]/10 text-[#1D428A] text-xs font-bold uppercase tracking-wider rounded-full mb-3">
                      {post.category}
                    </span>
                    <p className="text-gray-600 text-sm leading-relaxed mb-6 line-clamp-3">
                      {post.subtitle}
                    </p>
                    <div className="mt-auto">
                      <Button
                        data-testid={`button-read-${post.id || index}`}
                        onClick={() => setSelectedPost(post)}
                        className="rounded-full bg-[#C82333] hover:bg-[#a91d2a] text-white font-semibold px-8 h-12 transition-all hover:scale-105"
                      >
                        {isEn ? "Read Article" : "Leer Artículo"} <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />

      <AnimatePresence>
        {selectedPost && (
          <ArticleModal post={selectedPost} onClose={() => setSelectedPost(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}
