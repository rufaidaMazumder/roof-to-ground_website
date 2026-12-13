import { Search, Bell, ChevronDown } from "lucide-react";

export default function VendorTopbar({ name, shopName }) {
  const displayName = shopName || name;
  const initial = (displayName || "V").charAt(0).toUpperCase();

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-gray-200 bg-white px-6 py-3">
      <div className="relative w-full max-w-md">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
        <input
          placeholder="Search your products..."
          className="w-full rounded-lg border border-gray-200 bg-[#F5F7F9] py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#E8692D]"
        />
      </div>

      <div className="flex items-center gap-5">
        <button type="button" aria-label="Notifications" className="relative text-[#0B1F33]">
          <Bell className="h-5 w-5" />
          <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-[#E8692D]" />
        </button>
        <span className="h-8 w-px bg-gray-200" />
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0B1F33] font-semibold text-white">
            {initial}
          </span>
          <div className="hidden leading-tight sm:block">
            <p className="text-sm font-semibold text-[#0B1F33]">{displayName}</p>
            <p className="text-xs text-gray-500">Vendor</p>
          </div>
          <ChevronDown className="h-4 w-4 text-gray-500" />
        </div>
      </div>
    </header>
  );
}
