const url = "http://localhost:3000"

export const ProductsAPI = {
  getAll: async () => {
    const res = await fetch(`${url}/products`, {
      method: "GET",
      credentials: "include",
    });
    const data = await res.json();
    console.log("Recieved Data: ", data);
    
    if (!res.ok) throw new Error(data.message || "Failed to fetch products");
    return data;
  },

  getById: async (id: string) => {
    const res = await fetch(`${url}/products/${id}`, {
      method: "GET",
      credentials: "include",
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Failed to fetch product");
    return data;
  },

  create: async (product: { name: string; img: string; description?: string }) => {
    const res = await fetch(`${url}/products`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Failed to create product");
    return data;
  },

  update: async (
    id: string,
    product: Partial<{ name: string; img: string; description?: string }>
  ) => {
    const res = await fetch(`${url}/products/${id}`, {
      method: "PUT",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Failed to update product");
    return data;
  },

  delete: async (id: string) => {
    const res = await fetch(`${url}/products/${id}`, {
      method: "DELETE",
      credentials: "include",
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Failed to delete product");
    return data;
  },
};