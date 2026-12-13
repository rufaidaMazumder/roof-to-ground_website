"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

// items: [{ title, text }]. Only one item is open at a time.
export default function Accordion({ items, numbered = false, defaultOpen = null }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="space-y-4">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.title} className="rounded-xl bg-white shadow-sm ring-1 ring-gray-100">
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
            >
              <span className="text-base font-semibold text-[#0B1F33] md:text-lg">
                {numbered && <span className="mr-3 text-[#E8692D]">{i + 1}.</span>}
                {item.title}
              </span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-gray-500 transition-transform ${isOpen ? "rotate-180" : ""}`}
              />
            </button>
            {isOpen && <p className="px-6 pb-5 text-sm leading-relaxed text-gray-600">{item.text}</p>}
          </div>
        );
      })}
    </div>
  );
}