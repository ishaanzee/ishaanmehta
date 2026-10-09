import { notFound } from "next/navigation";
import { getPosts, getPost, formatDate } from "../../../data/posts";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  return post ? { title: `${post.title} - Ishaan Mehta`, description: post.summary || undefined } : {};
}

export default async function Post({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <main className="project-page">
      <a className="back" href="/blog">← blog</a>
      <h1>{post.title}</h1>
      <p className="post-date">{formatDate(post.date)}{post.draft && " · draft (only visible locally)"}</p>
      <article className="post-body" dangerouslySetInnerHTML={{ __html: post.html }} />
    </main>
  );
}
