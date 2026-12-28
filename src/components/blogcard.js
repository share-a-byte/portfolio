import posts from "@/data/posts";
import PostCard from "./postcard";

export default function BlogCards() {
  return (
    <ul className="mx-auto max-w-4xl space-y-8">
      {posts.filter(post => !post.hidden).map(post => (
        <li key={post.slug}><PostCard post={post} /></li>
      ))}
    </ul>
  );
}
