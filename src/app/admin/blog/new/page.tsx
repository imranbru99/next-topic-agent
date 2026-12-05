import { PostEditor } from "@/components/post-editor";
import { requirePermission } from "@/server/session";

export default async function NewPostPage() {
  await requirePermission("blog.write");
  return (
    <>
      <h1>New post</h1>
      <PostEditor />
    </>
  );
}
