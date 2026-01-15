import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useProducts } from "../context/ProductContext";

export default function Header() {
  const navigate = useNavigate();
  const { user, logout, isAuthenticated } = useAuth();
  const {refreshProducts} = useProducts();

  const handleLogout = async () => {
    try {
      const response = await fetch("http://localhost:3000/auth/logout", {
        method: "POST",
        credentials: "include",
      });

      const data = await response.json();

      console.log(data.message);

      // Update frontend
      logout();
      await refreshProducts();
      navigate("/login");
    } catch (err) {
      console.error("Logout error:", err);
    }
  };

  return (
    <header className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 px-8 py-4 bg-white dark:bg-background-dark">
      <div className="flex items-center gap-3">
        <h1 className="text-xl font-bold text-white tracking-tight">
          InventoryTracker
        </h1>
      </div>
      <div className="flex items-center gap-6">
        {isAuthenticated ? (
          <>
            <span className="text-sm font-medium text-slate-600 dark:text-slate-400 hidden sm:inline">
              {user?.email}
            </span>
            <button
              onClick={handleLogout}
              className="text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-primary transition-colors"
            >
              Logout
            </button>
          </>
        ) : null}
      </div>
    </header>
  );
}
