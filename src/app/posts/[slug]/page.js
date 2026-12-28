import posts from "@/data/posts";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { marked } from "marked";

export function generateStaticParams() {
  return posts.map(post => ({ slug: post.slug }));
}

export default function BlogPostPage({ params }) {
  const post = posts.find(post => post.slug === params.slug);
  if (!post) notFound();

  return (
    <main className="subpage">
      <article className="wrap max-w-3xl">
        <Link className="back-link" href="/#blog"><ArrowLeft size={17} /> Back to blog</Link>
        <h1 className="display">{post.title}</h1>
        <p className="text-purple-200 my-5">{post.timeAgo} · {post.readTime} read</p>
        <div className="relative h-64 my-8 overflow-hidden rounded-2xl">
          <Image
            src={post.image}
            alt=""
            priority
            fill
            sizes="(max-width: 800px) 95vw, 768px"
            style={{ objectFit: post.imagePos, objectPosition: "top" }}
          />
        </div>
        <div className="post-body prose prose-lg prose-invert max-w-none prose-headings:tracking-tight prose-a:text-purple-200"
          dangerouslySetInnerHTML={{ __html: marked(post.content) }} />
      </article>
    </main>
  );
}
