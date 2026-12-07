
import { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faEnvelope,
  faLock,
  faEye,
  faEyeSlash,
  faUser,
  faMoon,
  faSun,
  faCompass,
} from "@fortawesome/free-solid-svg-icons";

import { useAuth } from "../context/AuthContext";
import { themeChanged } from "../features/preferences/preferencesSlice";
import { selectTheme } from "../features/preferences/preferencesSelectors";

import backgroundImage from "../images/background.png";

export default function Login() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const { login, isAuthenticated } = useAuth();

  const dispatch = useDispatch();
  const theme = useSelector(selectTheme);

  const location = useLocation();
  const navigate = useNavigate();

  const previousPage = location.state?.from?.pathname || "/";

  if (isAuthenticated) {
    return <Navigate to={previousPage} replace />;
  }

  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");

    if (!name.trim() || !email.trim() || !password.trim()) {
      setError("Please fill in all fields.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    login(name, email);
    navigate(previousPage, { replace: true });
  };

  const toggleTheme = () => {
    dispatch(themeChanged(theme === "dark" ? "light" : "dark"));
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#17211D] px-4 py-6 sm:px-6">

      {/* Animated background image */}
      <img
        src={backgroundImage}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full scale-110 object-cover blur-[1px] motion-safe:animate-pulse motion-safe:[animation-duration:18s]"
      />

      {/* Light black overlay */}
      <div className="absolute inset-0 bg-black/20" />

      {/* Very subtle green overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#061B12]/20 via-transparent to-black/10" />

      {/* Theme toggle */}
      <button
        type="button"
        onClick={toggleTheme}
        aria-label="Toggle theme"
        className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-black/30 text-white backdrop-blur-md transition duration-300 hover:rotate-12 hover:bg-black/50 sm:right-6 sm:top-6 sm:h-11 sm:w-11"
      >
        <FontAwesomeIcon icon={theme === "dark" ? faSun : faMoon} />
      </button>

      {/* Small responsive login card */}
      <section className="relative z-10 w-full max-w-[360px] rounded-2xl border border-white/30 bg-[#FFFCF8]/95 p-5 shadow-2xl shadow-black/30 backdrop-blur-xl transition duration-300 hover:shadow-black/50 dark:bg-[#202E26]/95 sm:p-7">

        {/* Logo */}
        <div className="mb-6 flex flex-col items-center">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[#176B45] text-white shadow-lg shadow-[#176B45]/20">
            <FontAwesomeIcon icon={faCompass} className="text-xl" />
          </div>

          <h1 className="text-2xl font-bold text-[#26382E] dark:text-[#F1E9DA]">
            Sign In
          </h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Full name */}
          <div>
            <label
              htmlFor="name"
              className="mb-2 block text-sm font-semibold text-[#26382E] dark:text-[#F1E9DA]"
            >
              Full name
            </label>

            <div className="relative">
              <FontAwesomeIcon
                icon={faUser}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8A968C]"
              />

              <input
                id="name"
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Your name"
                autoComplete="name"
                className="w-full rounded-xl border border-[#E5DDCE] bg-white py-3 pl-11 pr-4 text-sm text-[#26382E] outline-none transition focus:border-[#176B45] focus:ring-2 focus:ring-[#176B45]/15 dark:border-[#405448] dark:bg-[#17211D] dark:text-white"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-semibold text-[#26382E] dark:text-[#F1E9DA]"
            >
              Email address
            </label>

            <div className="relative">
              <FontAwesomeIcon
                icon={faEnvelope}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8A968C]"
              />

              <input
                id="email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Your email"
                autoComplete="email"
                className="w-full rounded-xl border border-[#E5DDCE] bg-white py-3 pl-11 pr-4 text-sm text-[#26382E] outline-none transition focus:border-[#176B45] focus:ring-2 focus:ring-[#176B45]/15 dark:border-[#405448] dark:bg-[#17211D] dark:text-white"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-semibold text-[#26382E] dark:text-[#F1E9DA]"
            >
              Password
            </label>

            <div className="relative">
              <FontAwesomeIcon
                icon={faLock}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8A968C]"
              />

              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Your password"
                autoComplete="current-password"
                className="w-full rounded-xl border border-[#E5DDCE] bg-white py-3 pl-11 pr-12 text-sm text-[#26382E] outline-none transition focus:border-[#176B45] focus:ring-2 focus:ring-[#176B45]/15 dark:border-[#405448] dark:bg-[#17211D] dark:text-white"
              />

              <button
                type="button"
                onClick={() => setShowPassword((previous) => !previous)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8A968C] transition hover:text-[#176B45] dark:hover:text-[#D6B98C]"
              >
                <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} />
              </button>
            </div>
          </div>

          {/* Error message */}
          {error && (
            <p
              role="alert"
              className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-300"
            >
              {error}
            </p>
          )}

          {/* Sign in button */}
          <button
            type="submit"
            className="w-full rounded-xl bg-[#176B45] py-3.5 font-semibold text-white shadow-md transition duration-300 hover:-translate-y-0.5 hover:bg-[#105638] active:scale-[0.98] dark:bg-[#23875B] dark:hover:bg-[#176B45]"
          >
            Sign In
          </button>
        </form>
      </section>
    </main>
  );
}
