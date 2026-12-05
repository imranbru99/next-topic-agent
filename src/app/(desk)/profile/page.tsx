import { ActionForm } from "@/components/forms";
import { Flash } from "@/components/bits";
import { one } from "@/lib/types";
import { updateProfile } from "@/server/account-actions";
import { requireUser } from "@/server/session";

export default async function ProfilePage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const query = await searchParams;
  const user = await requireUser();
  return (
    <>
      <h1>Profile</h1>
      <Flash saved={one(query.saved)} />
      <p>
        {user.email} · {user.role}
      </p>
      <ActionForm action={updateProfile}>
        <label>
          Name
          <input name="name" required defaultValue={user.name} />
        </label>
        <label>
          Phone
          <input name="phone" defaultValue={user.phone} />
        </label>
        <label>
          Address
          <input name="address" defaultValue={user.address} />
        </label>
        <label className="check">
          <input type="checkbox" name="notifyOnFile" defaultChecked={user.notifyOnFile} />
          Notify me when NEXT_DUE files a new topic
        </label>
        <button className="btn btn-ink" type="submit">
          Save profile
        </button>
      </ActionForm>
    </>
  );
}
