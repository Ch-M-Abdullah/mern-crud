import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Header from "./Header";
import { useProducts } from "../context/ProductContext";
import { ProductsAPI } from "../api/products";

const ProductEditPage = () => {
  const { getProductById, refreshProducts } = useProducts();
  const navigate = useNavigate();
  const { id } = useParams();
  const [itemName, setItemName] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (!id) {
      console.log("Id not present in url");
      navigate("/");
      return;
    }

    const fetchProduct = async () => {
      try {
        console.log("Product Fetched: ", await getProductById(id));
        const product = await getProductById(id);
        setItemName(product?.name || "");
        setImageUrl(product?.img || "");
        setDescription(product?.description || "");
      } catch (err) {
        console.error(err);
      }
    };

    fetchProduct();
  }, [id]);

  const handleSave = async (e: any) => {
    e.preventDefault();
    console.log("Saving Changes:", { itemName, imageUrl, description });
    if (id) {
      await ProductsAPI.update(id, {
        name: itemName,
        img: imageUrl,
        description: description,
      });
      await refreshProducts();
      navigate(`/product/${id}`);
    }
  };

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen transition-colors duration-200 font-display">
      <div className="relative flex h-full min-h-screen w-full flex-col overflow-x-hidden">
        <Header />

        <main className="flex-1 flex justify-center py-8 md:py-16 px-4">
          <div className="w-full max-w-150 flex flex-col gap-6">
            <nav className="flex flex-wrap items-center gap-2 px-1">
              <Link
                className="text-primary hover:underline text-sm font-medium leading-normal flex items-center gap-1"
                to="/"
              >
                <span className="material-symbols-outlined text-sm">
                  inventory_2
                </span>
                Items
              </Link>
              <span className="text-[#538893] dark:text-gray-500 text-sm">
                /
              </span>
              <span className="text-[#538893] dark:text-gray-400 text-sm font-medium">
                Edit Item
              </span>
            </nav>

            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] border border-[#e5e7eb] dark:border-gray-700 overflow-hidden">
              <div className="p-8 border-b border-[#f3f4f6] dark:border-gray-700">
                <h1 className="text-[#0f181a] dark:text-white text-3xl font-extrabold leading-tight tracking-tight">
                  Edit Item
                </h1>
                <p className="text-[#538893] dark:text-gray-400 text-base mt-2">
                  Adjust details for your inventory item below.
                </p>
              </div>

              <form onSubmit={handleSave} className="p-8 space-y-8">
                <div className="flex flex-col gap-2">
                  <label
                    className="text-[#0f181a] dark:text-gray-200 text-sm font-semibold tracking-wide uppercase"
                    htmlFor="item-name"
                  >
                    Item Name
                  </label>
                  <div className="relative group">
                    <input
                      className="form-input flex w-full rounded-lg text-[#0f181a] dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/20 border border-[#d1e2e5] dark:border-gray-600 bg-white dark:bg-gray-700 focus:border-primary h-14 placeholder:text-[#94a3b8] dark:placeholder:text-gray-500 px-4 text-base font-normal transition-all"
                      id="item-name"
                      type="text"
                      value={itemName}
                      onChange={(e) => setItemName(e.target.value)}
                      placeholder="e.g., Fujifilm X-T5 Mirrorless Camera"
                    />
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors">
                      <span className="material-symbols-outlined">edit</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    className="text-[#0f181a] dark:text-gray-200 text-sm font-semibold tracking-wide uppercase"
                    htmlFor="image-url"
                  >
                    Image URL
                  </label>
                  <div className="relative group">
                    <input
                      className="form-input flex w-full rounded-lg text-[#0f181a] dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/20 border border-[#d1e2e5] dark:border-gray-600 bg-white dark:bg-gray-700 focus:border-primary h-14 placeholder:text-[#94a3b8] dark:placeholder:text-gray-500 px-4 text-base font-normal transition-all"
                      id="image-url"
                      type="text"
                      value={imageUrl}
                      onChange={(e) => {
                        console.log("image url: ", e.target.value);

                        setImageUrl(e.target.value);
                      }}
                      placeholder="https://example.com/image.jpg"
                    />
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors">
                      <span className="material-symbols-outlined text-xl">
                        image
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    className="text-[#0f181a] dark:text-gray-200 text-sm font-semibold tracking-wide uppercase"
                    htmlFor="item-notes"
                  >
                    Notes
                  </label>
                  <textarea
                    className="form-input flex w-full rounded-lg text-[#0f181a] dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/20 border border-[#d1e2e5] dark:border-gray-600 bg-white dark:bg-gray-700 focus:border-primary min-h-40 placeholder:text-[#94a3b8] dark:placeholder:text-gray-500 p-4 text-base font-normal leading-relaxed transition-all"
                    id="item-notes"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Add condition, serial numbers, or location info..."
                  />
                </div>

                <div className="flex items-center justify-between pt-4">
                  <button
                    onClick={() => navigate("/")}
                    type="button"
                    className="text-[#538893] dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 text-sm font-bold transition-colors flex items-center gap-1 group"
                  >
                    <span className="material-symbols-outlined text-lg group-hover:-translate-x-0.5 transition-transform">
                      arrow_back
                    </span>
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-primary hover:bg-[#1a8298] text-white px-8 py-3.5 rounded-lg font-bold text-base shadow-lg shadow-primary/20 transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center gap-2"
                  >
                    <span className="material-symbols-outlined text-lg">
                      check_circle
                    </span>
                    Save Changes
                  </button>
                </div>
              </form>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default ProductEditPage;
