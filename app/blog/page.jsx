import { getPosts, formatDate } from "../../data/posts";

export const metadata = { title: "blog - Ishaan Mehta" };

export default function Blog() {
  const posts = getPosts();
  return (
    <main className="project-page">
      <a className="back" href="/">← back</a>
      <h1>blog</h1>
      <p className="project-summary">Stuff I&apos;m into and things I&apos;ve been thinking about.</p>
      <div className="post-list">
        {posts.length ? posts.map((post) => (
          <a key={post.slug} className="post-link" href={`/blog/${post.slug}`}>
            <h3>{post.title}{post.draft && <span className="pr-status">draft</span>}</h3>
            {post.summary && <p>{post.summary}</p>}
            <small>{formatDate(post.date)}</small>
          </a>
        )) : <p className="post-empty">nothing here yet.</p>}
      </div>
    </main>
  );
}
