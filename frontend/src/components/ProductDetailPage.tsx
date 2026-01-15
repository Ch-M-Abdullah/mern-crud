import { useNavigate, useParams } from "react-router-dom";
import Header from "./Header";
import { useProducts } from "../context/ProductContext";
import { useEffect, useState } from "react";
import { type Product } from "../context/ProductContext";

const ProductDetailPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { getProductById } = useProducts();
  const [displayItem, setDisplayItem] = useState<Product | undefined>({
    name: "Not Found",
    description: "Not Found",
    img: "",
    id: "Not Found",
  });

  useEffect(() => {
    if (!id) {
      console.log("Id not present in url");
      return;
    }

    const fetchProduct = async () => {
      try {
        const product = await getProductById(id);
        console.log("Item Fetched: ", product);
        setDisplayItem(product);
      } catch (err) {
        console.error(err);
      }
    };

    fetchProduct();
  }, [id]);

  function onBack() {
    navigate("/");
  }

  function onEdit() {
    navigate(`/edit/${id}`);
  }

  return (
    <div className="bg-background-light dark:bg-background-dark text-[#101719] dark:text-slate-200 transition-colors duration-300 font-display">
      <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
        <Header />

        <main className="flex-1 flex flex-col items-center justify-start py-12 md:py-20 px-6">
          <div className="w-full max-w-2xl bg-white dark:bg-slate-900/50 rounded-3xl p-8 md:p-12 shadow-[0_10px_50px_-12px_rgba(0,0,0,0.05)] border border-[#f1f4f5] dark:border-slate-800">
            <div className="flex flex-col items-center text-center">
              <div className="w-full h-80 rounded-2xl bg-[#f9fbfb] dark:bg-slate-800 flex items-center justify-center mb-10 overflow-hidden border border-[#f1f4f5] dark:border-slate-800">
                <img
                  alt={displayItem?.name}
                  className="w-full h-full object-cover"
                  src={displayItem?.img || undefined}
                />
              </div>

              <h1 className="text-[#101719] dark:text-white tracking-tight text-4xl md:text-5xl font-extrabold leading-tight mb-6">
                {displayItem?.name}
              </h1>

              <div className="max-w-lg mb-12">
                <p className="text-[#4a5568] dark:text-slate-400 text-lg md:text-xl font-light leading-relaxed">
                  {displayItem?.description}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 w-full">
                <button
                  onClick={onEdit}
                  className="flex-1 group relative flex items-center justify-center overflow-hidden rounded-xl h-14 bg-primary text-white text-base font-bold transition-all hover:bg-[#1a5a70] active:scale-[0.98]"
                >
                  <span className="material-symbols-outlined mr-2 text-[20px] transition-transform group-hover:rotate-12">
                    edit
                  </span>
                  Edit Item
                </button>
                <button
                  onClick={onBack}
                  className="flex-1 flex items-center justify-center rounded-xl h-14 bg-[#e9eff1] dark:bg-slate-800 text-[#101719] dark:text-white text-base font-bold transition-all hover:bg-[#dee5e8] dark:hover:bg-slate-700 active:scale-[0.98]"
                >
                  <span className="material-symbols-outlined mr-2 text-[20px]">
                    arrow_back
                  </span>
                  Back to List
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default ProductDetailPage;
