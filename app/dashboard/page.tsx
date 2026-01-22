import { auth, signOut } from "@/auth";

export default async function Dashboard() {
  const session = await auth();

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold">Dashboard</h1>
      <p className="mt-4 text-lg">Welcome back, {session?.user?.name}!</p>
      <p className="text-gray-500">Email: {session?.user?.email}</p>
      <p className="text-gray-500">Role: {session?.user?.role || "User"}</p>

      <form
        action={async () => {
          "use server";
          await signOut();
        }}
      >
        <button className="mt-6 rounded bg-red-500 px-4 py-2 text-white hover:bg-red-600">
          Sign Out
        </button>
      </form>
    </div>
  );
}