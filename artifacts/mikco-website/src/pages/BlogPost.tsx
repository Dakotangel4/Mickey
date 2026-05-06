import { Head } from "@/components/seo/Head";
import { Link, useParams } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar, User, ChevronRight } from "lucide-react";
import { useGetBlogPost, useListBlogPosts } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import React from "react";

export function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  
  // Need to handle when slug is undefined or empty for some reason, though router protects it
  const { data: post, isLoading, isError } = useGetBlogPost(slug || "", {
    query: { enabled: !!slug }
  });

  const { data: recentPosts } = useListBlogPosts(undefined, {
    query: { enabled: !!post }
  });

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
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

  // Simple Markdown Parser
  const renderMarkdown = (content: string) => {
    const blocks = content.split('\n\n');
    return blocks.map((block, index) => {
      // Heading 2
      if (block.startsWith('## ')) {
        return <h2 key={index} className="text-2xl font-bold text-secondary mt-10 mb-4 font-serif">{block.replace('## ', '')}</h2>;
      }
      
      // List
      if (block.startsWith('- ')) {
        const items = block.split('\n').filter(item => item.startsWith('- '));
        return (
          <ul key={index} className="list-disc pl-6 mb-6 space-y-2 text-gray-700 leading-relaxed">
            {items.map((item, i) => {
              let text = item.substring(2);
              // Handle bold text in list items
              const parts = text.split(/(\*\*.*?\*\*)/g);
              return (
                <li key={i}>
                  {parts.map((part, j) => {
                    if (part.startsWith('**') && part.endsWith('**')) {
                      return <strong key={j} className="font-semibold text-secondary">{part.slice(2, -2)}</strong>;
                    }
                    return part;
                  })}
                </li>
              );
            })}
          </ul>
        );
      }

      // Simple Table (pipe separated)
      if (block.includes('|') && block.split('\n').length > 1) {
        const rows = block.split('\n').filter(row => row.includes('|'));
        if (rows.length > 2) { // needs at least header, separator, and data row
          const headers = rows[0].split('|').filter(c => c.trim()).map(c => c.trim());
          const dataRows = rows.slice(2).map(row => row.split('|').filter(c => c.trim()).map(c => c.trim()));
          
          return (
            <div key={index} className="overflow-x-auto mb-8 mt-4 rounded-lg border border-gray-200 shadow-sm">
              <table className="w-full text-left border-collapse">
                <thead className="bg-gray-50">
                  <tr>
                    {headers.map((h, i) => (
                      <th key={i} className="px-4 py-3 font-semibold text-secondary text-sm border-b border-gray-200">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  {dataRows.map((row, i) => (
                    <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                      {row.map((cell, j) => (
                        <td key={j} className="px-4 py-3 text-sm text-gray-700">{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }
      }

      // Paragraph with bold text support
      const parts = block.split(/(\*\*.*?\*\*)/g);
      return (
        <p key={index} className="mb-6 text-gray-700 leading-relaxed text-lg">
          {parts.map((part, j) => {
            if (part.startsWith('**') && part.endsWith('**')) {
              return <strong key={j} className="font-semibold text-secondary">{part.slice(2, -2)}</strong>;
            }
            return part;
          })}
        </p>
      );
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white pt-24 pb-16">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-4xl">
          <Skeleton className="h-4 w-48 mb-8" />
          <Skeleton className="h-8 w-32 mb-6 rounded-full" />
          <Skeleton className="h-12 md:h-16 w-full mb-6" />
          <Skeleton className="h-12 md:h-16 w-3/4 mb-8" />
          <div className="flex gap-6 mb-12">
            <Skeleton className="h-6 w-32" />
            <Skeleton className="h-6 w-32" />
          </div>
          <Skeleton className="h-4 w-full mb-4" />
          <Skeleton className="h-4 w-full mb-4" />
          <Skeleton className="h-4 w-full mb-4" />
          <Skeleton className="h-4 w-5/6 mb-8" />
          
          <Skeleton className="h-8 w-48 mb-6" />
          <Skeleton className="h-4 w-full mb-4" />
          <Skeleton className="h-4 w-full mb-4" />
          <Skeleton className="h-4 w-4/5 mb-8" />
        </div>
      </div>
    );
  }

  if (isError || !post) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-gray-50 px-4">
        <Head title="Post Not Found | Mikco Corporate Services Ltd" />
        <div className="text-center max-w-md">
          <h1 className="text-4xl font-bold text-secondary mb-4 font-serif">Article Not Found</h1>
          <p className="text-gray-600 mb-8 text-lg">The article you're looking for doesn't exist or has been removed.</p>
          <Link 
            href="/blog" 
            className="inline-flex h-12 items-center justify-center rounded-md bg-primary px-8 text-sm font-medium text-white transition-colors hover:bg-primary/90"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  // Filter out current post for recent posts sidebar
  const sidebarPosts = recentPosts?.filter(p => p.id !== post.id).slice(0, 4) || [];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-gray-50 pt-24 pb-20"
    >
      <Head 
        title={`${post.title} | Blog | Mikco`} 
        description={post.excerpt} 
      />

      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center text-sm text-gray-500 mb-8 overflow-x-auto whitespace-nowrap pb-2" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <ChevronRight className="mx-2 h-4 w-4 shrink-0" />
          <Link href="/blog" className="hover:text-primary transition-colors">Blog</Link>
          <ChevronRight className="mx-2 h-4 w-4 shrink-0" />
          <span className="text-gray-800 font-medium truncate max-w-[200px] sm:max-w-xs md:max-w-sm">{post.title}</span>
        </nav>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          {/* Main Article */}
          <motion.article 
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="lg:w-2/3 bg-white rounded-2xl p-6 sm:p-10 shadow-sm border border-gray-100"
          >
            <header className="mb-10 pb-10 border-b border-gray-100">
              <div className="mb-6">
                <Badge className={`${getCategoryColor(post.category)} border-none`} variant="outline">
                  {post.category}
                </Badge>
              </div>
              
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-secondary mb-6 font-serif leading-tight">
                {post.title}
              </h1>
              
              <div className="flex flex-wrap items-center gap-y-4 gap-x-8 text-sm font-medium text-gray-600 bg-gray-50 py-3 px-5 rounded-lg w-fit">
                <div className="flex items-center gap-2">
                  <User size={16} className="text-primary" />
                  <span className="text-secondary">{post.author}</span>
                </div>
                <div className="w-1 h-1 rounded-full bg-gray-300 hidden sm:block"></div>
                <div className="flex items-center gap-2">
                  <Calendar size={16} className="text-primary" />
                  <span>
                    {new Date(post.publishedAt || post.createdAt).toLocaleDateString("en-US", {
                      weekday: 'long',
                      month: "long",
                      day: "numeric",
                      year: "numeric"
                    })}
                  </span>
                </div>
              </div>
            </header>

            <div className="prose prose-lg max-w-none prose-headings:font-serif prose-a:text-primary hover:prose-a:text-primary/80 prose-strong:text-secondary">
              {renderMarkdown(post.content)}
            </div>

            <footer className="mt-12 pt-8 border-t border-gray-100 flex justify-between items-center">
              <Link 
                href="/blog" 
                className="inline-flex h-12 items-center justify-center rounded-md border border-gray-200 bg-white px-6 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 hover:text-secondary"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Blog
              </Link>
            </footer>
          </motion.article>

          {/* Sidebar */}
          <aside className="lg:w-1/3">
            <div className="sticky top-28 space-y-8">
              {/* Category List */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <h3 className="text-xl font-bold text-secondary mb-4 font-serif pb-2 border-b border-gray-100">Categories</h3>
                <ul className="space-y-3">
                  {["Tax Compliance", "Company Formation", "Taxation", "Auditing"].map((cat) => (
                    <li key={cat}>
                      <Link 
                        href="/blog" 
                        className="flex items-center justify-between text-gray-600 hover:text-primary transition-colors group"
                      >
                        <span>{cat}</span>
                        <ChevronRight className="h-4 w-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-primary" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Recent Posts */}
              {sidebarPosts.length > 0 && (
                <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                  <h3 className="text-xl font-bold text-secondary mb-6 font-serif pb-2 border-b border-gray-100">Recent Posts</h3>
                  <div className="space-y-6">
                    {sidebarPosts.map((sp) => (
                      <div key={sp.id} className="group">
                        <Link href={`/blog/${sp.slug}`}>
                          <h4 className="font-semibold text-secondary group-hover:text-primary transition-colors mb-1 line-clamp-2 leading-snug">
                            {sp.title}
                          </h4>
                          <span className="text-xs text-gray-500 font-medium flex items-center gap-1.5 mt-2">
                            <Calendar size={12} />
                            {new Date(sp.publishedAt || sp.createdAt).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric"
                            })}
                          </span>
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Call to Action */}
              <div className="bg-secondary text-white rounded-xl p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-2xl"></div>
                <div className="relative z-10">
                  <h3 className="text-xl font-bold mb-3 font-serif">Need Professional Advice?</h3>
                  <p className="text-white/80 mb-6 text-sm leading-relaxed">
                    Our team of experts is ready to help you navigate Nigeria's complex corporate regulatory environment.
                  </p>
                  <Link 
                    href="/contact" 
                    className="inline-flex w-full h-10 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-white transition-colors hover:bg-primary/90"
                  >
                    Contact Us
                  </Link>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </motion.div>
  );
}
