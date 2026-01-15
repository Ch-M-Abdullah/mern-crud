import { useEffect, useState } from "react";
import Header from "./Header";
import { Link, useNavigate } from "react-router-dom";
import { useProducts } from "../context/ProductContext";
import { ProductsAPI } from "../api/products";

const IndexPage = () => {
  const { products, deleteProduct } = useProducts();

  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState("");

  // Filter items
  const filteredItems = products.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddItem = () => {
    navigate("/create");
  };

  const editItem = (id: any) => {
    navigate(`/edit/${id}`);
  };

  const deleteItem = async (id: string) => {
    console.log("Deleting item with id: ", id);
    console.log("All Items: ", filteredItems);
    

    await ProductsAPI.delete(id);
    deleteProduct(id);
  };

  useEffect(() => console.log("Products: ", products[0]), [products]);

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 min-h-screen">
      <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
        <Header />

        <main className="flex-1 px-4 py-12">
          <div className="mx-auto max-w-160 flex flex-col gap-12">
            <section>
              <div className="group relative">
                <div className="flex items-center gap-0 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 transition-all duration-200 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/10">
                  <div className="flex h-16 w-16 items-center justify-center text-slate-400">
                    <span className="material-symbols-outlined text-2xl">
                      search
                    </span>
                  </div>
                  <input
                    className="flex-1 border-none bg-transparent h-16 pr-6 text-lg focus:ring-0 placeholder:text-slate-400 dark:placeholder:text-slate-600 hover:outline-0"
                    placeholder="Search items..."
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery("")}
                      className="pr-4 text-slate-400 hover:text-primary transition-colors"
                    >
                      <span className="material-symbols-outlined">close</span>
                    </button>
                  )}
                </div>
              </div>
            </section>

            <section className="flex flex-col border-t border-slate-100 dark:border-slate-800">
              {filteredItems.length > 0 ? (
                filteredItems.map((item) => (
                  <div
                    key={item.id}
                    className="group flex items-center justify-between py-4 px-2 border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        alt={item.name}
                        className="h-10 w-10 rounded-lg object-cover bg-slate-100 dark:bg-slate-800"
                        src={item.img || undefined}
                      />
                      <Link
                        to={`product/${item.id}`}
                        className="text-lg font-medium text-slate-700 dark:text-slate-200 truncate"
                      >
                        {item.name}
                      </Link>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => editItem(item.id)}
                        className="flex items-center justify-center p-2 text-soft-blue hover:text-blue-600 dark:text-soft-blue/80 dark:hover:text-soft-blue transition-colors"
                      >
                        <span className="material-symbols-outlined text-xl">
                          edit
                        </span>
                      </button>
                      <button
                        onClick={() => deleteItem(item.id)}
                        className="flex items-center justify-center p-2 text-soft-red hover:text-red-600 dark:text-soft-red/80 dark:hover:text-soft-red transition-colors"
                      >
                        <span className="material-symbols-outlined text-xl">
                          delete
                        </span>
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="py-12 text-center text-slate-400">
                  No items match your search.
                </div>
              )}
            </section>

            <footer className="pt-4 flex justify-center items-center text-sm text-slate-400 dark:text-slate-600">
              <div>
                {filteredItems.length} items showing ({products.length} total)
              </div>
            </footer>
          </div>
        </main>

        <button
          onClick={handleAddItem}
          className="fixed bottom-12 right-8 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-white shadow-lg shadow-primary/30 hover:bg-primary/90 hover:scale-110 transition-all duration-200 z-50"
          title="Add new item"
        >
          <span className="material-symbols-outlined text-3xl">add</span>
        </button>
      </div>
    </div>
  );
};

export default IndexPage;
