import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function PostCard({ post }) {
  return (
    <Link href={`/posts/${post.slug}`} className="post-preview">
      <div className="project-image h-56">
        <Image
          src={post.image}
          alt=""
          fill
          sizes="(max-width: 760px) 94vw, 380px"
          style={{ objectFit: post.imagePos, objectPosition: "top" }}
        />
      </div>
      <div>
        <p className="text-sm text-purple-200">{post.timeAgo} · {post.readTime} read</p>
        <h3>{post.title} <ArrowUpRight size={21} /></h3>
        <p className="project-description">{post.excerpt}</p>
      </div>
    </Link>
  );
}
