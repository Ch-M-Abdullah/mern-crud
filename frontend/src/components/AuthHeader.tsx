import { Link, useLocation } from "react-router-dom";

export default function AuthHeader() {
    const location = useLocation();
  return (
    <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-b-[#e0ebee] dark:border-b-[#1e2e33] px-6 py-4 bg-white dark:bg-background-dark">
      <div className="flex items-center gap-3 text-[#111618] dark:text-white">
        <div className="size-6 text-primary"></div>
        <h2 className="text-lg font-bold leading-tight tracking-[-0.015em]">
          Inventory Tracker
        </h2>
      </div>
      <button className="flex min-w-21 cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-opacity-90 transition-colors">
        <Link to={location.pathname === "/login" ? "/register" : "/login"} className="truncate">
          {location.pathname === "/login" ? "Register" : "Login"}
        </Link>
      </button>
    </header>
  );
}
