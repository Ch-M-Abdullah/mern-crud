import { useState } from "react";
import { useProducts } from "../context/ProductContext";
import Header from "./Header";
import { useNavigate } from "react-router-dom";
import { ProductsAPI } from "../api/products";

const AddProductPage = () => {
  const { refreshProducts } = useProducts();
  const navigate = useNavigate();

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    imageUrl: "",
    description: "",
  });

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    await ProductsAPI.create({
      name: formData.name,
      img: formData.imageUrl,
      description: formData.description,
    });
    await refreshProducts();

    // redirect
    navigate("/");
  };

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen font-display transition-colors duration-300">
      <Header />

      <main className="flex-1 flex justify-center py-12 px-4">
        <div className="w-full max-w-160 flex flex-col gap-6">
          <div className="flex flex-col gap-1 px-4 md:px-0">
            <nav className="flex items-center gap-2 text-primary text-sm font-medium mb-2">
              <span className="material-symbols-outlined text-[18px]">
                arrow_back
              </span>
              <a className="hover:underline" href="/">
                Back to Inventory
              </a>
            </nav>
            <h2 className="text-[#121617] dark:text-white text-3xl font-bold tracking-tight">
              Add New Product
            </h2>
            <p className="text-[#658086] dark:text-white/60 text-base">
              Enter the details of the item to add it to your personal tracking
              system.
            </p>
          </div>

          <div className="bg-white dark:bg-white/5 border border-[#dce3e5] dark:border-white/10 rounded-xl p-6 md:p-8 shadow-sm">
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <label className="flex flex-col">
                  <span className="text-[#121617] dark:text-white text-base font-semibold pb-2">
                    Product Name
                  </span>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#658086] dark:text-white/40">
                      label
                    </span>
                    <input
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="flex w-full rounded-lg text-[#121617] dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/20 border border-[#dce3e5] dark:border-white/10 bg-white dark:bg-white/5 focus:border-primary h-14 pl-12 pr-4 placeholder:text-[#658086] text-base font-normal transition-all"
                      placeholder="e.g. Vintage Film Camera"
                      type="text"
                      required
                    />
                  </div>
                </label>
              </div>

              <div className="flex flex-col gap-2">
                <label className="flex flex-col">
                  <span className="text-[#121617] dark:text-white text-base font-semibold pb-2">
                    Image URL
                  </span>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#658086] dark:text-white/40">
                      image
                    </span>
                    <input
                      name="imageUrl"
                      value={formData.imageUrl}
                      onChange={handleChange}
                      className="flex w-full rounded-lg text-[#121617] dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/20 border border-[#dce3e5] dark:border-white/10 bg-white dark:bg-white/5 focus:border-primary h-14 pl-12 pr-4 placeholder:text-[#658086] text-base font-normal transition-all"
                      placeholder="https://example.com/product-image.jpg"
                      type="url"
                    />
                  </div>
                </label>
                <p className="text-xs text-[#658086] dark:text-white/40 flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">
                    info
                  </span>
                  Direct link to a high-quality image of the product.
                </p>
              </div>

              <div className="flex flex-col gap-2">
                <label className="flex flex-col">
                  <span className="text-[#121617] dark:text-white text-base font-semibold pb-2">
                    Description
                  </span>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    className="flex w-full rounded-lg text-[#121617] dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/20 border border-[#dce3e5] dark:border-white/10 bg-white dark:bg-white/5 focus:border-primary min-h-36 p-4 placeholder:text-[#658086] text-base font-normal transition-all resize-none"
                    placeholder="Write a few sentences about the item's condition, origin, or specific specs..."
                  />
                </label>
              </div>

              <div className="flex flex-col md:flex-row items-center gap-4 pt-4 border-t border-[#dce3e5] dark:border-white/10 mt-2">
                <button
                  className="w-full md:w-auto flex flex-1 items-center justify-center rounded-lg h-14 px-8 bg-primary text-white text-lg font-bold transition-all hover:bg-primary/90 shadow-md hover:shadow-lg active:scale-[0.98]"
                  type="submit"
                >
                  Add Product
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setFormData({ name: "", imageUrl: "", description: "" });
                    navigate("/");
                  }}
                  className="w-full md:w-auto flex items-center justify-center h-14 px-8 text-[#658086] dark:text-white/60 text-base font-semibold hover:text-[#121617] dark:hover:text-white transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AddProductPage;
