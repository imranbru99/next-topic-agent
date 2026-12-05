import { ActionForm } from "@/components/forms";
import { savePost } from "@/server/admin-actions";

export function PostEditor({
  post,
}: {
  post?: { id: string; title: string; slug: string; excerpt: string; content: string; authorName: string; published: boolean };
}) {
  return (
    <ActionForm action={savePost}>
      {post ? <input type="hidden" name="id" value={post.id} /> : null}
      <label>
        Title
        <input name="title" required defaultValue={post?.title || ""} />
      </label>
      <label>
        Slug
        <input name="slug" defaultValue={post?.slug || ""} />
      </label>
      <label>
        Excerpt
        <textarea name="excerpt" defaultValue={post?.excerpt || ""} />
      </label>
      <label>
        Body
        <textarea name="content" defaultValue={post?.content || ""} style={{ minHeight: "16rem" }} />
      </label>
      <label>
        Author
        <input name="authorName" defaultValue={post?.authorName || ""} />
      </label>
      <label className="check">
        <input type="checkbox" name="published" defaultChecked={post ? post.published : false} />
        Published
      </label>
      <button className="btn btn-ink" type="submit">
        Save post
      </button>
    </ActionForm>
  );
}
