import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/db";
import { formatIsoDate } from "@/lib/dates";

export const metadata: Metadata = {
  title: "Journal",
  description: "Notes on how Next Topic files the next due topic.",
};

export default async function BlogPage() {
  const posts = await prisma.blogPost.findMany({
    where: { published: true },
    orderBy: { publishedAt: "desc" },
  });
  return (
    <div className="stack">
      <div className="prose">
        <p className="kicker">Journal</p>
        <h1>Notes from the grid</h1>
        <p>These posts explain the filing rule. They are not lesson plans and they do not grade a piece of work.</p>
      </div>
      {posts.map((post) => (
        <article key={post.id} className="card">
          <p className="kicker">{formatIsoDate(post.publishedAt)}</p>
          <h2>
            <Link href={`/blog/${post.slug}`}>{post.title}</Link>
          </h2>
          <p>{post.excerpt}</p>
          <p className="muted">{post.authorName}</p>
        </article>
      ))}
    </div>
  );
}
