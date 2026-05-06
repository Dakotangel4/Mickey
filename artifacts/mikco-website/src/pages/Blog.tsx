import { Head } from "@/components/seo/Head";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, User } from "lucide-react";
import { useListBlogPosts } from "@workspace/api-client-react";
import { useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";

const CATEGORIES = ["All", "Tax Compliance", "Company Formation", "Taxation", "Auditing"];

export function Blog() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  
  // Use the generated hook. The API expects category filter if provided.
  const { data: posts, isLoading } = useListBlogPosts(
    selectedCategory === "All" ? undefined : { category: selectedCategory }
  );

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Tax Compliance": return "bg-primary/10 text-primary hover:bg-primary/20";
      case "Company Formation": return "bg-secondary/10 text-secondary hover:bg-secondary/20";
      case "Taxation": return "bg-chart-2/10 text-chart-2 hover:bg-chart-2/20";
      case "Auditing": return "bg-chart-3/10 text-chart-3 hover:bg-chart-3/20";
      default: return "bg-gray-100 text-gray-800 hover:bg-gray-200";
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-gray-50"
    >
      <Head 
        title="Blog | Mikco Corporate Services Ltd" 
        description="News, updates, and professional insights on tax compliance, company formation, taxation, and auditing in Nigeria." 
      />

      {/* Hero Strip */}
      <section className="bg-secondary py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml,%3Csvg%20width=%2220%22%20height=%2220%22%20viewBox=%220%200%2020%2020%22%20xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg%20fill=%22%23ffffff%22%20fill-opacity=%221%22%20fill-rule=%22evenodd%22%3E%3Ccircle%20cx=%223%22%20cy=%223%22%20r=%223%22/%3E%3Ccircle%20cx=%2213%22%20cy=%2213%22%20r=%223%22/%3E%3C/g%3E%3C/svg%3E')]"></div>
        <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 font-serif">
              Insights & Updates
            </h1>
            <p className="text-white/80 text-lg max-w-2xl mx-auto">
              Expert commentary, regulatory updates, and practical advice for navigating Nigeria's corporate landscape.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          {/* Filters */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === cat 
                    ? "bg-primary text-white shadow-md" 
                    : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Loading State */}
          {isLoading && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm p-6">
                  <Skeleton className="h-6 w-24 mb-4 rounded-full" />
                  <Skeleton className="h-8 w-full mb-3" />
                  <Skeleton className="h-8 w-3/4 mb-4" />
                  <Skeleton className="h-4 w-full mb-2" />
                  <Skeleton className="h-4 w-5/6 mb-6" />
                  <div className="flex justify-between items-center mt-auto pt-4 border-t border-gray-50">
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-4 w-24" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Error / Empty State */}
          {!isLoading && (!posts || posts.length === 0) && (
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="text-center py-20 bg-white rounded-xl border border-gray-100 shadow-sm"
            >
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 text-gray-400 mb-4">
                <Calendar size={32} />
              </div>
              <h3 className="text-2xl font-bold text-secondary mb-2 font-serif">No posts found</h3>
              <p className="text-gray-600 max-w-md mx-auto mb-6">
                We couldn't find any articles matching the "{selectedCategory}" category. Please try selecting a different category.
              </p>
              <button 
                onClick={() => setSelectedCategory("All")}
                className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-6 text-sm font-medium text-white transition-colors hover:bg-primary/90"
              >
                View All Posts
              </button>
            </motion.div>
          )}

          {/* Posts Grid */}
          {!isLoading && posts && posts.length > 0 && (
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {posts.map((post) => (
                <motion.article 
                  key={post.id} 
                  variants={fadeUp}
                  className="bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex flex-col h-full"
                >
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="mb-4">
                      <Badge className={`${getCategoryColor(post.category)} border-none`} variant="outline">
                        {post.category}
                      </Badge>
                    </div>
                    
                    <Link href={`/blog/${post.slug}`}>
                      <h2 className="text-xl font-bold text-secondary mb-3 font-serif hover:text-primary transition-colors line-clamp-2">
                        {post.title}
                      </h2>
                    </Link>
                    
                    <p className="text-gray-600 mb-6 line-clamp-3 text-sm leading-relaxed flex-grow">
                      {post.excerpt}
                    </p>
                    
                    <div className="mt-auto pt-4 border-t border-gray-50 flex items-center justify-between text-sm text-gray-500">
                      <div className="flex items-center gap-4">
                        <span className="flex items-center gap-1.5">
                          <User size={14} className="text-primary" />
                          {post.author}
                        </span>
                      </div>
                      <span className="flex items-center gap-1.5">
                        <Calendar size={14} className="text-primary" />
                        {new Date(post.publishedAt || post.createdAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric"
                        })}
                      </span>
                    </div>
                  </div>
                  
                  <div className="px-6 pb-6 pt-0 mt-auto">
                    <Link 
                      href={`/blog/${post.slug}`}
                      className="text-primary font-semibold flex items-center hover:underline group text-sm"
                    >
                      Read full article <ArrowRight className="ml-1.5 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          )}
        </div>
      </section>
    </motion.div>
  );
}
