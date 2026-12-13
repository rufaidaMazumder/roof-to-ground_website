import { Package, Layers, BrickWall, Mountain, House, Wrench, Zap, PaintRoller, Hammer, PanelTop } from "lucide-react";

const categories = [
  { icon: Package, name: "Cement" },
  { icon: Layers, name: "Steel & rods" },
  { icon: BrickWall, name: "Bricks & blocks" },
  { icon: Mountain, name: "Sand & aggregates" },
  { icon: House, name: "Roofing" },
  { icon: Wrench, name: "Plumbing" },
  { icon: Zap, name: "Electrical" },
  { icon: PaintRoller, name: "Paint" },
  { icon: Hammer, name: "Tools" },
  { icon: PanelTop, name: "Glass" },
];

export default function SellCategories() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-center text-3xl font-bold text-[#0B1F33] md:text-4xl">What you can sell</h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-gray-500">
          List products in any of these categories and reach buyers looking for them.
        </p>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {categories.map(({ icon: Icon, name }) => (
            <div
              key={name}
              className="rounded-xl border border-gray-200 p-6 text-center transition hover:border-[#E8692D] hover:shadow-md"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#E8692D]/10">
                <Icon className="h-7 w-7 text-[#E8692D]" />
              </div>
              <p className="mt-4 text-sm font-semibold text-[#0B1F33]">{name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}