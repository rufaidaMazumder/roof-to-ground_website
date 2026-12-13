import { Package, Layers, BrickWall, Mountain, Pencil, Eye, Trash2, ChevronLeft, ChevronRight, ChevronDown } from "lucide-react";

// sample data: replaced with real products from the database later
const products = [
  { name: "Portland Cement (50 kg bag)", category: "Cement", price: 550, unit: "bag", stock: 100 },
  { name: "TMT Steel Rod 60 Grade (12 mm)", category: "Steel & rods", price: 95, unit: "kg", stock: 2000 },
  { name: "First Class Red Bricks", category: "Bricks & blocks", price: 14, unit: "piece", stock: 5000 },
  { name: "Sylhet Coarse Sand", category: "Sand & aggregates", price: 55, unit: "cft", stock: 0 },
];

const categoryStyle = {
  "Cement": { badge: "bg-blue-50 text-blue-700", icon: Package },
  "Steel & rods": { badge: "bg-purple-50 text-purple-700", icon: Layers },
  "Bricks & blocks": { badge: "bg-orange-50 text-orange-700", icon: BrickWall },
  "Sand & aggregates": { badge: "bg-yellow-50 text-yellow-700", icon: Mountain },
};

export default function MyProductsTable() {
  return (
    <section id="my-products" className="scroll-mt-20 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
      <div className="flex items-center justify-between">
        <h2 className="flex items-center gap-3 text-xl font-bold text-[#0B1F33]">
          <Package className="h-6 w-6 text-[#E8692D]" /> My products
        </h2>
        <button type="button" className="flex items-center gap-2 rounded-md border border-gray-300 px-3 py-2 text-sm text-[#0B1F33]">
          All products <ChevronDown className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead>
            <tr className="bg-[#F5F7F9] text-gray-600">
              <th className="rounded-l-lg px-4 py-3 font-medium">Product</th>
              <th className="px-4 py-3 font-medium">Category</th>
              <th className="px-4 py-3 font-medium">Price</th>
              <th className="px-4 py-3 font-medium">Stock</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="rounded-r-lg px-4 py-3 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => {
              const style = categoryStyle[p.category];
              const Icon = style.icon;
              const inStock = p.stock > 0;
              return (
                <tr key={p.name} className="border-b border-gray-100 last:border-0">
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#F5F7F9]">
                        <Icon className="h-6 w-6 text-[#0B1F33]" />
                      </span>
                      <span className="font-medium text-[#0B1F33]">{p.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <span className={`rounded-full px-3 py-1 text-xs font-medium ${style.badge}`}>{p.category}</span>
                  </td>
                  <td className="px-4 py-4 text-[#0B1F33]">
                    ৳{p.price.toLocaleString()} <span className="text-xs text-gray-500">/ {p.unit}</span>
                  </td>
                  <td className="px-4 py-4 text-[#0B1F33]">{p.stock.toLocaleString()}</td>
                  <td className="px-4 py-4">
                    <span className={`rounded-full px-3 py-1 text-xs font-medium ${inStock ? "bg-green-50 text-green-700" : "bg-red-50 text-red-600"}`}>
                      {inStock ? "Active" : "Out of stock"}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex justify-end gap-2">
                      <button type="button" aria-label="Edit" className="rounded-md border border-gray-200 p-2 text-[#0B1F33] hover:border-[#E8692D] hover:text-[#E8692D]">
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button type="button" aria-label="View" className="rounded-md border border-gray-200 p-2 text-[#0B1F33] hover:border-[#E8692D] hover:text-[#E8692D]">
                        <Eye className="h-4 w-4" />
                      </button>
                      <button type="button" aria-label="Delete" className="rounded-md border border-gray-200 p-2 text-red-500 hover:border-red-400">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex items-center justify-between text-sm text-gray-600">
        <span>Showing 1–{products.length} of {products.length} products</span>
        <div className="flex gap-2">
          <button type="button" aria-label="Previous page" className="rounded-md border border-gray-200 p-2"><ChevronLeft className="h-4 w-4" /></button>
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-[#0B1F33] font-semibold text-white">1</span>
          <button type="button" aria-label="Next page" className="rounded-md border border-gray-200 p-2"><ChevronRight className="h-4 w-4" /></button>
        </div>
      </div>
    </section>
  );
}