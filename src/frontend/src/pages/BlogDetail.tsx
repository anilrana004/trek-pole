import { SEOMeta } from "@/components/SEOMeta";
import { getBlogPostBySlug } from "@/data/blog";
import { Link, useParams } from "react-router-dom";

export default function BlogDetail() {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getBlogPostBySlug(slug) : undefined;

  if (!post) {
    return (
      <div className="max-w-7xl mx-auto px-8 py-20">
        <h1 className="font-display text-4xl text-foreground">
          Article Not Found
        </h1>
        <Link to="/blog" className="text-primary mt-4 inline-block">
          ← Back to blog
        </Link>
      </div>
    );
  }

  return (
    <>
      <SEOMeta title={post.title} description={post.excerpt} />
      <article className="max-w-4xl mx-auto px-8 py-20">
        <span className="font-mono text-xs text-primary">{post.category}</span>
        <h1 className="font-display text-4xl lg:text-6xl text-foreground mt-2 mb-4">
          {post.title}
        </h1>
        <div className="flex items-center gap-4 mb-8 text-muted-foreground font-mono text-sm">
          <span>{post.author}</span>
          <span>·</span>
          <span>{post.readTime}</span>
          <span>·</span>
          <span>{post.date}</span>
        </div>
        <div className="w-full h-[400px] bg-muted mb-12" />
        <div
          className="prose prose-lg max-w-none prose-headings:font-display prose-headings:text-foreground prose-p:text-foreground prose-strong:text-foreground prose-a:text-primary"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: blog content is static author-controlled HTML
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </article>
    </>
  );
}
