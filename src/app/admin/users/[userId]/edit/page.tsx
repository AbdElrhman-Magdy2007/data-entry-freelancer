import { getUser } from "@/app/server/db/users";
import EditUserForm from "@/components/edit-user-form";
import { Pages, Routes } from "@/constants/enums";
import { redirect } from "next/navigation";

// Force dynamic rendering to avoid build-time DB access
export const dynamic = "force-dynamic";
export const revalidate = 0;

// Edit user page
async function EditUserPage({
  params,
}: {
  params: { userId: string };
}) {
  const { userId } = params;

  // Fetch user data based on userId
  const user = await getUser(userId);

  // Redirect if user is not found
  if (!user) {
    redirect(`/${Routes.ADMIN}/${Pages.USERS}`);
  }

  return (
    <main className="min-h-screen bg-black">
      <section className="section-gap py-8">
        <div className="container max-w-4xl mx-auto px-4">
          <h1 className="text-2xl font-bold text-indigo-700 mb-6">
            Edit User - {user.name}
          </h1>
          <EditUserForm user={user as any} />
        </div>
      </section>
    </main>
  );
}

export default EditUserPage;