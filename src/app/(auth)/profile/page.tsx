import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { SignOutButton } from "../_component/sign-out-button";
import { redirect } from "next/navigation";
import prisma from "@/lib/prisma";
import { ReturnButton } from "../_component/return-button";

const ProfilePage = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/auth/login");
  }

  const user = await prisma.user.findUnique({
    where: { id: session?.user?.id },
    select: { employeeId: true },
  });

  if (!user?.employeeId) {
    // redirect("/setup-employee-id");
  }

  return (
    <div className="px-8 py-16 container mx-auto max-w-screen-lg space-y-8">
      <div className="space-y-4">
        <ReturnButton href="/" label="Home" />

        <h1 className="text-3xl font-bold">Profile</h1>
      </div>

      <SignOutButton />

      <pre className="text-sm overflow-clip">
        {JSON.stringify(session, null, 2)}
      </pre>
    </div>
  );
};

export default ProfilePage;
