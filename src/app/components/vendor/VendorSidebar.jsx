"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard, Package, ShoppingCart, FileText, MessageSquare,
  Wallet, Store, LifeBuoy, LogOut, Clock,
} from "lucide-react";
import { signOut } from "@/app/lib/auth-client";

// "#" links are pages we will build later
const links = [
  { href: "/vendor/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "#my-products", label: "My Products", icon: Package },
  { href: "#", label: "Orders", icon: ShoppingCart, badge: 3 },
  { href: "#", label: "Quotations", icon: FileText },
  { href: "#", label: "Messages", icon: MessageSquare },
  { href: "#", label: "Earnings", icon: Wallet },
  { href: "#", label: "Store settings", icon: Store },
  { href: "#", label: "Help centre", icon: LifeBuoy },
];

export default function VendorSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const logout = async () => {
    await signOut({
      fetchOptions: {
        onSuccess: () => {
          router.push("/sign-in");
          router.refresh();
        },
      },
    });
  };

  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col bg-[#0B1F33] px-4 py-6 text-white lg:flex">
      {/* logo */}
      <Link href="/" className="flex items-center gap-3 px-2">
        <span className="flex h-10 w-10 items-center justify-center rounded-md bg-[#E8692D] text-lg font-bold">R</span>
        <span>
          <span className="block text-lg font-semibold leading-tight">RoofToGround</span>
          <span className="block text-xs text-gray-400">Seller Centre</span>
        </span>
      </Link>

      {/* menu */}
      <nav className="mt-8 space-y-1">
        {links.map(({ href, label, icon: Icon, badge }) => {
          const active = pathname === href;
          return (
            <Link
              key={label}
              href={href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${
                active ? "bg-[#E8692D] font-semibold text-white" : "text-gray-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon className="h-5 w-5" />
              <span className="flex-1">{label}</span>
              {badge && (
                <span className="rounded-full bg-[#E8692D] px-2 py-0.5 text-xs font-semibold text-white">{badge}</span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="my-5 border-t border-white/10" />

      <button
        type="button"
        onClick={logout}
        className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-gray-300 transition hover:bg-white/10 hover:text-white"
      >
        <LogOut className="h-5 w-5" />
        Log out
      </button>

      {/* verification card (connected to admin approval later) */}
      <div className="mt-auto rounded-xl bg-white/5 p-4 ring-1 ring-white/10">
        <div className="flex items-center gap-2 text-sm font-semibold">
          <Clock className="h-4 w-4 text-[#E8692D]" />
          Verification pending
        </div>
        <p className="mt-2 text-xs leading-relaxed text-gray-400">
          Our team is reviewing your shop. Your products will be visible to buyers once you are approved.
        </p>
      </div>
    </aside>
  );
}