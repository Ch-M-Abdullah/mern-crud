import { Link, useNavigate } from "react-router-dom";
import AuthHeader from "./AuthHeader";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

const RegisterPage: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleRegister = async (
    e: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:3000/auth/register", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        // Automatically log the user in after successful registration
        login({ id: data.id, email: data.email });
        navigate("/");
      } else {
        alert(data.message || "Registration failed");
      }
    } catch (error) {
      console.error("Registration error:", error);
    }
  };
  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col font-display selection:bg-primary/30">
      <AuthHeader />

      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-110 flex flex-col items-center">
          <div className="text-center mb-10">
            <h1 className="text-[#0f181a] dark:text-white tracking-tight text-[32px] font-bold leading-tight pb-2">
              Create Account
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-base">
              Join us to start organizing your life.
            </p>
          </div>

          <form
            className="w-full space-y-5"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="flex flex-col gap-2">
              <label className="text-[#0f181a] dark:text-gray-200 text-sm font-semibold leading-normal">
                Email Address
              </label>
              <div className="relative group">
                <input
                  className="form-input flex w-full rounded-lg text-[#0f181a] dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/20 border border-[#d1e2e5] dark:border-gray-600 bg-white dark:bg-[#2d3238] focus:border-primary h-12 px-4 text-base font-normal transition-all"
                  placeholder="name@example.com"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[#0f181a] dark:text-gray-200 text-sm font-semibold leading-normal">
                Password
              </label>
              <div className="relative group">
                <input
                  className="form-input flex w-full rounded-lg text-[#0f181a] dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/20 border border-[#d1e2e5] dark:border-gray-600 bg-white dark:bg-[#2d3238] focus:border-primary h-12 px-4 text-base font-normal transition-all"
                  placeholder="Create a strong password"
                  type={"password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[#0f181a] dark:text-gray-200 text-sm font-semibold leading-normal">
                Confirm Password
              </label>
              <div className="relative group">
                <input
                  className="form-input flex w-full rounded-lg text-[#0f181a] dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/20 border border-[#d1e2e5] dark:border-gray-600 bg-white dark:bg-[#2d3238] focus:border-primary h-12 px-4 text-base font-normal transition-all"
                  placeholder="Repeat your password"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="pt-4">
              <button
                onClick={handleRegister}
                type="submit"
                className="w-full h-12 bg-primary hover:bg-primary/90 text-white font-bold rounded-lg transition-colors shadow-lg shadow-primary/10"
              >
                Register
              </button>
            </div>

            <div className="text-center pt-4">
              <p className="text-gray-500 dark:text-gray-400 text-sm">
                Already have an account?{" "}
                <Link
                  className="text-primary font-bold hover:underline decoration-2 underline-offset-4"
                  to="/login"
                >
                  Login
                </Link>
              </p>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};

export default RegisterPage;
