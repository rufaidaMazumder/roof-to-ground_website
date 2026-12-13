"use client";
import { useRef, useState } from "react";
import { Package, Upload, X, Send, Info } from "lucide-react";
import { categories, units } from "@/app/lib/constants";

const input =
  "w-full rounded-md border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#E8692D] focus:ring-2 focus:ring-[#E8692D]/20";
const ALLOWED = ["image/jpeg", "image/png", "image/webp"];
const MAX_SIZE = 5 * 1024 * 1024; // 5 MB
const MAX_IMAGES = 5;

function Label({ children, required }) {
  return (
    <span className="mb-1.5 block text-sm font-medium text-[#0B1F33]">
      {children} {required && <span className="text-red-500">*</span>}
    </span>
  );
}

export default function AddProductForm() {
  const [images, setImages] = useState([]); // [{ file, url }]
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const fileInput = useRef(null);

  const addFiles = (fileList) => {
    setError("");
    const files = Array.from(fileList);
    const valid = files.filter((f) => ALLOWED.includes(f.type) && f.size <= MAX_SIZE);
    if (valid.length < files.length) setError("Some files were skipped. Use JPG, PNG or WEBP under 5 MB.");
    const next = valid.map((file) => ({ file, url: URL.createObjectURL(file) }));
    setImages((prev) => [...prev, ...next].slice(0, MAX_IMAGES));
  };

  const removeImage = (index) => {
    URL.revokeObjectURL(images[index].url);
    setImages(images.filter((_, i) => i !== index));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (images.length === 0) {
      setError("Please add at least one product image.");
      return;
    }
    // UI only for now: saving is connected in the product API step
    setMessage("Form looks good! Saving products will be connected in the next step.");
  };

  return (
    <section id="add-product" className="scroll-mt-20 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
      <h2 className="flex items-center gap-3 text-xl font-bold text-[#0B1F33]">
        <Package className="h-6 w-6 text-[#E8692D]" /> Add new product
      </h2>

      <form onSubmit={onSubmit} className="mt-6 grid gap-6 lg:grid-cols-[300px_1fr]">
        {/* image drop zone */}
        <div>
          <div
            onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => { e.preventDefault(); setDragging(false); addFiles(e.dataTransfer.files); }}
            className={`flex flex-col items-center justify-center rounded-xl border-2 border-dashed px-4 py-10 text-center transition ${
              dragging ? "border-[#E8692D] bg-[#E8692D]/5" : "border-gray-300"
            }`}
          >
            <Upload className="h-10 w-10 text-[#0B1F33]" />
            <p className="mt-3 font-medium text-[#0B1F33]">Drag & drop product images here</p>
            <p className="my-2 text-xs text-gray-400">or</p>
            <button
              type="button"
              onClick={() => fileInput.current?.click()}
              className="rounded-md bg-[#0B1F33] px-5 py-2.5 text-sm font-semibold text-white"
            >
              Browse files
            </button>
            <input
              ref={fileInput}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              multiple
              hidden
              onChange={(e) => { addFiles(e.target.files); e.target.value = ""; }}
            />
            <p className="mt-4 text-xs text-gray-500">JPG, PNG or WEBP · max 5 MB · up to {MAX_IMAGES} images</p>
          </div>

          {images.length > 0 && (
            <div className="mt-3 grid grid-cols-3 gap-2">
              {images.map((img, i) => (
                <div key={img.url} className="relative aspect-square overflow-hidden rounded-lg ring-1 ring-gray-200">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img.url} alt={`Product image ${i + 1}`} className="h-full w-full object-cover" />
                  <button
                    type="button"
                    onClick={() => removeImage(i)}
                    aria-label="Remove image"
                    className="absolute right-1 top-1 rounded-full bg-black/60 p-1 text-white"
                  >
                    <X className="h-3 w-3" />
                  </button>
                  {i === 0 && (
                    <span className="absolute bottom-1 left-1 rounded bg-[#E8692D] px-1.5 text-[10px] font-semibold text-white">
                      Cover
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* product details */}
        <div className="grid content-start gap-4 sm:grid-cols-2">
          <label>
            <Label required>Product name</Label>
            <input name="name" required placeholder="e.g. Portland Cement (50 kg bag)" className={input} />
          </label>
          <label>
            <Label required>Category</Label>
            <select name="category" required defaultValue="" className={input}>
              <option value="" disabled>Select category</option>
              {categories.map((c) => <option key={c}>{c}</option>)}
            </select>
          </label>
          <label>
            <Label>Brand</Label>
            <input name="brand" placeholder="e.g. Shah Cement" className={input} />
          </label>
          <label>
            <Label required>Unit</Label>
            <select name="unit" required defaultValue="" className={input}>
              <option value="" disabled>Select unit</option>
              {units.map((u) => <option key={u}>{u}</option>)}
            </select>
          </label>
          <label>
            <Label required>Price per unit (BDT)</Label>
            <input name="price" type="number" min="1" required placeholder="e.g. 550" className={input} />
          </label>
          <label>
            <Label required>Stock quantity</Label>
            <input name="stock" type="number" min="0" required placeholder="e.g. 100" className={input} />
          </label>
          <label className="sm:col-span-2">
            <Label required>Description</Label>
            <textarea
              name="description"
              required
              rows={3}
              placeholder="Grade, size, quality and anything buyers should know..."
              className={input}
            />
          </label>

          {error && <p className="text-sm text-red-600 sm:col-span-2">{error}</p>}
          {message && <p className="text-sm text-green-700 sm:col-span-2">{message}</p>}

          <div className="flex flex-wrap items-center justify-between gap-4 sm:col-span-2">
            <div className="flex items-center gap-6 text-sm text-[#0B1F33]">
              <label className="flex items-center gap-2">
                <input type="checkbox" name="featured" className="h-4 w-4 accent-[#E8692D]" />
                Featured product
                <Info className="h-4 w-4 text-gray-400" title="Shown in Best-selling on the home page" />
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" name="inStock" defaultChecked className="h-4 w-4 accent-[#E8692D]" />
                In stock
              </label>
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-md bg-[#E8692D] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#d35a20]"
            >
              <Send className="h-4 w-4" /> Upload product
            </button>
          </div>
        </div>
      </form>
    </section>
  );
}