import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { marked } from "marked";

const postsDir = path.join(process.cwd(), "posts");
const showDrafts = process.env.NODE_ENV !== "production";

// Each post is posts/<slug>.md with a small header between --- lines.
// Files starting with _ (like _template.md) are ignored.
function parse(file) {
  const raw = readFileSync(path.join(postsDir, file), "utf8");
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  const meta = {};
  if (match) {
    for (const line of match[1].split(/\r?\n/)) {
      const i = line.indexOf(":");
      if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^["']|["']$/g, "");
    }
  }
  const slug = file.replace(/\.md$/, "");
  return {
    slug,
    title: meta.title || slug,
    date: meta.date || "",
    summary: meta.summary || "",
    draft: meta.draft === "true",
    body: match ? match[2] : raw,
  };
}

export function getPosts() {
  let files = [];
  try { files = readdirSync(postsDir); } catch { return []; }
  return files
    .filter((file) => file.endsWith(".md") && !file.startsWith("_"))
    .map(parse)
    .filter((post) => showDrafts || !post.draft)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(slug) {
  const post = getPosts().find((p) => p.slug === slug);
  return post && { ...post, html: marked.parse(post.body) };
}

export function formatDate(date) {
  if (!date) return "";
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" }).toLowerCase();
}
