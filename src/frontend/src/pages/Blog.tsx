import { SEOMeta } from "@/components/SEOMeta";
import { blogPosts } from "@/data/blog";
import { motion } from "motion/react";
import { Link } from "react-router-dom";

export default function Blog() {
  return (
    <>
      <SEOMeta
        title="Trail Tales"
        description="Stories from the Himalayas. Trekking guides, travelogues, and mountain wisdom from the Trek Pole team."
      />
      <div className="max-w-7xl mx-auto px-8 py-20">
        <div className="flex items-baseline gap-4 mb-2">
          <h1 className="font-display text-6xl lg:text-8xl text-foreground">
            TRAIL
          </h1>
          <h1
            className="font-display text-6xl lg:text-8xl text-transparent"
            style={{ WebkitTextStroke: "2px hsl(var(--primary))" }}
          >
            TALES
          </h1>
        </div>
        <p className="font-serif text-xl text-muted-foreground italic mb-12">
          Stories from the roof of the world.
        </p>

        <div className="space-y-0">
          {blogPosts.map((post, i) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Link
                to={`/blog/${post.id}`}
                className={`group flex border-b border-border hover:bg-primary transition-colors duration-300 ${
                  i % 2 === 0 ? "bg-background" : "bg-muted/30"
                }`}
              >
                <div className="w-[40%] bg-muted h-[280px] relative overflow-hidden">
                  <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors" />
                </div>
                <div className="w-[60%] flex flex-col justify-center px-8 py-6 border-l-4 border-primary">
                  <span className="font-mono text-xs text-primary mb-2">
                    {post.category}
                  </span>
                  <h3 className="font-display text-2xl lg:text-3xl text-foreground group-hover:text-primary-foreground transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground group-hover:text-primary-foreground/80 transition-colors mt-3 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center gap-4 mt-4">
                    <span className="font-mono text-xs text-muted-foreground group-hover:text-primary-foreground/70">
                      {post.author}
                    </span>
                    <span className="font-mono text-xs text-muted-foreground group-hover:text-primary-foreground/70">
                      {post.readTime}
                    </span>
                    <span className="font-mono text-xs text-muted-foreground group-hover:text-primary-foreground/70">
                      {post.date}
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </>
  );
}
