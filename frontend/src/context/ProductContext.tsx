import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { ProductsAPI } from "../api/products";

export interface Product {
  id: any;
  name: string;
  img: string;
  description?: string;
}

interface ProductContextType {
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  deleteProduct: (id: any) => void;
  updateProduct: (updatedProduct: Product) => void;
  getProductById: (id: string) => Promise<Product | undefined>;
  refreshProducts: () => Promise<void>;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export const ProductProvider = ({ children }: { children: ReactNode }) => {
  const [products, setProducts] = useState<Product[]>([]);

  // Delete a product
  const deleteProduct = (id: any) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  // Update product (for ProductEditPage)
  const updateProduct = (updatedProduct: Product) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === updatedProduct.id ? updatedProduct : p))
    );
  };

  const getProductById = async (id: string) => {
    if (id === null || id === undefined) {
      return;
    }

    let product = products.find((p) => p.id === id);
    if (!product) product = (await ProductsAPI.getById(id)) as Product;

    return product;
  };

  const refreshProducts = async () => {
    const products = await ProductsAPI.getAll();
    setProducts(products);
  };

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        // Calling your backend endpoint
        const response = await fetch("http://localhost:3000/products", {
          credentials: "include",
        });

        if (!response.ok) {
          throw new Error(`Error: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();

        // Updating the context state with data from the database
        setProducts(data);
      } catch (error) {
        console.error("Failed to fetch products:", error);
      }
    };

    fetchProducts();
  }, []);

  return (
    <ProductContext.Provider
      value={{
        products,
        setProducts,
        deleteProduct,
        updateProduct,
        getProductById,
        refreshProducts,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error("useProducts must be used within a ProductProvider");
  }
  return context;
};
