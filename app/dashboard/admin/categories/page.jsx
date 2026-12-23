"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { categoryApi, unwrapList } from "@/app/lib/api";

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    description: "",
    image: "",
    isActive: true,
  });

  const loadCategories = async () => {
    setLoading(true);
    try {
      const res = await categoryApi.getAll();
      setCategories(unwrapList(res));
    } catch (err) {
      toast.error(err.message || "Failed to load categories");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const resetForm = () => {
    setForm({ name: "", description: "", image: "", isActive: true });
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      toast.error("Category name is required");
      return;
    }

    try {
      if (editingId) {
        await categoryApi.update(editingId, form);
        toast.success("Category updated");
      } else {
        await categoryApi.create(form);
        toast.success("Category created");
      }
      resetForm();
      loadCategories();
    } catch (err) {
      toast.error(err.message || "Operation failed");
    }
  };

  const handleEdit = (cat) => {
    setEditingId(cat._id);
    setForm({
      name: cat.name || "",
      description: cat.description || "",
      image: cat.image || "",
      isActive: cat.isActive !== undefined ? Boolean(cat.isActive) : true,
    });
  };

  const handleDelete = async (id) => {
    try {
      await categoryApi.remove(id);
      toast.success("Category deleted");
      loadCategories();
    } catch (err) {
      toast.error(err.message || "Could not delete category");
    }
  };

  return (
    <div>
      <div className="mb-5">
        <h1 className="text-2xl font-black text-[#0b132b] sm:text-3xl">
          Manage Categories
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Create, update, or remove marketplace categories.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-4"
        >
          <h2 className="text-base font-extrabold text-[#0b132b]">
            {editingId ? "Edit Category" : "Add New Category"}
          </h2>

          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700">Name</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g. Electronics"
              required
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-[#157a47]"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700">Description</label>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Short description..."
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-[#157a47]"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700">Image URL</label>
            <input
              type="url"
              value={form.image}
              onChange={(e) => setForm({ ...form, image: e.target.value })}
              placeholder="https://..."
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-[#157a47]"
            />
          </div>

          <label className="flex items-center gap-2 text-sm font-semibold text-slate-700">
            <input
              type="checkbox"
              checked={form.isActive}
              onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
              className="h-4 w-4 accent-[#157a47]"
            />
            Active
          </label>

          <div className="flex gap-2">
            <button
              type="submit"
              className="flex-1 rounded-xl bg-[#157a47] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#11633a]"
            >
              {editingId ? "Update" : "Create"}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-bold text-slate-700"
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        {/* List */}
        <div className="lg:col-span-8">
          {loading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((n) => (
                <div key={n} className="h-20 animate-pulse rounded-2xl bg-white" />
              ))}
            </div>
          ) : categories.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-600">
              No categories yet. Add one from the form.
            </div>
          ) : (
            <div className="space-y-3">
              {categories.map((cat) => (
                <div
                  key={cat._id}
                  className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-base font-extrabold text-[#0b132b]">
                        {cat.name}
                      </p>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                          cat.isActive
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-slate-200 text-slate-600"
                        }`}
                      >
                        {cat.isActive ? "Active" : "Inactive"}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-600">
                      {cat.description || "No description"}
                    </p>
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => handleEdit(cat)}
                      className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-bold text-slate-700 hover:border-[#157a47]"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(cat._id)}
                      className="rounded-lg border border-red-300 px-3 py-1.5 text-xs font-bold text-red-600 hover:bg-red-50"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}