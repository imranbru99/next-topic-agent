import { notFound } from "next/navigation";
import { Flash } from "@/components/bits";
import { PostEditor } from "@/components/post-editor";
import { prisma } from "@/lib/db";
import { one } from "@/lib/types";
import { deletePost } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export default async function EditPostPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  await requirePermission("blog.write");
  const { id } = await params;
  const query = await searchParams;
  const post = await prisma.blogPost.findUnique({ where: { id } });
  if (!post) notFound();
  return (
    <>
      <h1>{post.title}</h1>
      <Flash saved={one(query.saved)} error={one(query.error)} />
      <PostEditor post={post} />
      <form action={deletePost} className="card stack">
        <input type="hidden" name="id" value={post.id} />
        <label className="check">
          <input type="checkbox" name="confirm" />
          Delete this post
        </label>
        <button className="btn btn-ghost" type="submit">
          Delete post
        </button>
      </form>
    </>
  );
}
