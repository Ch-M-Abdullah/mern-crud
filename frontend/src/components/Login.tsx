import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthHeader from "./AuthHeader";
import { useAuth } from "../context/AuthContext";
import { useProducts } from "../context/ProductContext";

const LoginPage = () => {
  const { login } = useAuth();
  const {refreshProducts} = useProducts();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:3000/auth/login", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }), // Sending the state data
      });

      const data = await response.json();

      if (response.ok) {
        login({ id: data.user.id, email: data.user.email });
        await refreshProducts();
        navigate("/");
      } else {
        alert(data.message || "Login failed");
      }
    } catch (error) {
      console.error("Login error:", error);
    }
  };

  return (
    <div className="font-display bg-background-light dark:bg-background-dark min-h-screen flex flex-col selection:bg-primary selection:text-white">
      <div className="relative flex h-full w-full flex-col overflow-x-hidden">
        <div className="layout-container flex h-full grow flex-col">
          {/* Header */}
          <AuthHeader />
          {/* Main Content */}
          <main className="flex flex-1 items-center justify-center p-6">
            <div className="w-full max-w-110 bg-white dark:bg-[#1a2529] p-8 rounded-xl shadow-sm border border-[#e0ebee] dark:border-[#1e2e33]">
              <div className="mb-8">
                <h1 className="text-[#111618] dark:text-white tracking-tight text-[32px] font-bold leading-tight text-center">
                  Login
                </h1>
                <p className="text-[#516e75] dark:text-gray-400 text-center text-sm mt-2">
                  Manage your personal items with ease
                </p>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                {/* Email Field */}
                <div className="flex flex-col gap-2">
                  <label className="flex flex-col w-full">
                    <p className="text-[#111618] dark:text-gray-200 text-sm font-medium leading-normal pb-1">
                      Email
                    </p>
                    <div className="relative flex items-center">
                      {/* <span className="material-symbols-outlined absolute left-4 text-[#516e75] text-lg">mail</span> */}
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="form-input flex w-full min-w-0 flex-1 rounded-lg text-[#111618] dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/20 border border-[#e0ebee] dark:border-[#2c3e44] bg-white dark:bg-background-dark focus:border-primary h-14 placeholder:text-[#516e75] pl-11 pr-4 text-base font-normal transition-all"
                        placeholder="Enter your email"
                        required
                      />
                    </div>
                  </label>
                </div>

                {/* Password Field */}
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between items-center">
                    <p className="text-[#111618] dark:text-gray-200 text-sm font-medium leading-normal">
                      Password
                    </p>
                  </div>
                  <label className="flex flex-col w-full">
                    <div className="relative flex items-center">
                      {/* <span className="material-symbols-outlined absolute left-4 text-[#516e75] text-lg">lock</span> */}
                      <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="form-input flex w-full min-w-0 flex-1 rounded-lg text-[#111618] dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/20 border border-[#e0ebee] dark:border-[#2c3e44] bg-white dark:bg-background-dark focus:border-primary h-14 placeholder:text-[#516e75] pl-11 pr-4 text-base font-normal transition-all"
                        placeholder="Enter your password"
                        required
                      />
                    </div>
                  </label>
                </div>

                <div className="mt-4">
                  <button
                    type="submit"
                    className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em] hover:brightness-110 active:scale-[0.98] transition-all"
                  >
                    <span className="truncate">Login</span>
                  </button>
                </div>
              </form>

              <div className="mt-8 text-center">
                <p className="text-[#516e75] dark:text-gray-400 text-sm">
                  Don't have an account?
                  <Link
                    className="text-primary ml-1 font-bold hover:underline decoration-2 underline-offset-4"
                    to="/register"
                  >
                    Register
                  </Link>
                </p>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
