import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/app/lib/auth";
import VendorSidebar from "@/app/components/vendor/VendorSidebar";
import VendorTopbar from "@/app/components/vendor/VendorTopbar";
import VendorBanner from "@/app/components/vendor/VendorBanner";
import AddProductForm from "@/app/components/vendor/AddProductForm";
import MyProductsTable from "@/app/components/vendor/MyProductsTable";

export default async function VendorDashboard() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/sign-in");
  if (session.user.role !== "vendor") redirect("/dashboard");

  const { name, shopName } = session.user;

  return (
    <div className="flex min-h-screen bg-[#F5F7F9]">
      <VendorSidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <VendorTopbar name={name} shopName={shopName} />
        <main className="mx-auto w-full max-w-6xl space-y-6 p-6">
          <VendorBanner name={name} />
          <AddProductForm />
          <MyProductsTable />
        </main>
      </div>
    </div>
  );
}