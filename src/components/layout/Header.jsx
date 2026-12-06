
import { useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBars,
  faCompass,
  faUser,
  faRightFromBracket,
  faArrowRight,
} from "@fortawesome/free-solid-svg-icons";

import { useAuth } from "../../context/AuthContext";

export default function Header({ onMenuClick }) {
  const { user, login, logout } = useAuth();

  const [showLogin, setShowLogin] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  function handleLogin(event) {
    event.preventDefault();

    if (!name.trim() || !email.trim()) {
      return;
    }

    login({ name, email });
    setName("");
    setEmail("");
    setShowLogin(false);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[#E9DFCE] bg-[#FFFCF8]">
      <div className="mx-auto flex h-[72px] max-w-[1600px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onMenuClick}
            aria-label="Open navigation menu"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[#164B36] transition hover:bg-[#E9DFCE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B36]"
          >
            <FontAwesomeIcon icon={faBars} size="lg" />
          </button>

          <Link
            to="/"
            className="flex min-w-0 items-center gap-2"
            aria-label="Rwando home"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#164B36] text-[#D6B98C]">
              <FontAwesomeIcon icon={faCompass} size="lg" />
            </span>

            <span className="min-w-0">
              <span className="block text-xl font-extrabold tracking-tight text-[#164B36]">
                Rwando
              </span>
              <span className="hidden text-[10px] font-medium text-[#8A9189] sm:block">
                Discover Rwanda. Plan Your Journey.
              </span>
            </span>
          </Link>
        </div>

        <div className="relative flex shrink-0 items-center gap-2">
          {user ? (
            <>
              <div className="hidden items-center gap-2 rounded-xl bg-[#F1EBDD] px-3 py-2 sm:flex">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#164B36] text-sm font-bold text-white">
                  {user.name.charAt(0).toUpperCase()}
                </span>
                <div className="max-w-32">
                  <p className="truncate text-sm font-semibold text-[#35483B]">
                    {user.name}
                  </p>
                  <p className="text-xs text-[#8A9189]">Traveller</p>
                </div>
              </div>

              <button
                type="button"
                onClick={logout}
                className="flex h-10 items-center gap-2 rounded-xl border border-[#E9DFCE] px-3 text-sm font-semibold text-[#526158] transition hover:bg-[#F1EBDD] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B36]"
              >
                <FontAwesomeIcon icon={faRightFromBracket} />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => setShowLogin((current) => !current)}
              aria-expanded={showLogin}
              className="flex items-center gap-2 rounded-xl bg-[#164B36] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#176B45] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B36]"
            >
              <FontAwesomeIcon icon={faUser} />
              <span>Sign in</span>
            </button>
          )}

          {showLogin && !user && (
            <form
              onSubmit={handleLogin}
              className="absolute right-0 top-14 z-50 w-[min(320px,calc(100vw-32px))] rounded-2xl border border-[#E9DFCE] bg-white p-5 shadow-xl"
            >
              <h2 className="text-lg font-bold text-[#164B36]">
                Welcome to Rwando
              </h2>
              <p className="mt-1 text-sm text-[#778078]">
                Enter your details to start planning your journey.
              </p>

              <label
                htmlFor="login-name"
                className="mt-4 block text-sm font-semibold text-[#35483B]"
              >
                Full name
              </label>
              <input
                id="login-name"
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Your name"
                autoComplete="name"
                required
                className="mt-1 w-full rounded-xl border border-[#D9D1C2] px-3 py-2.5 text-sm text-[#35483B] outline-none focus:border-[#164B36] focus:ring-2 focus:ring-[#164B36]/15"
              />

              <label
                htmlFor="login-email"
                className="mt-3 block text-sm font-semibold text-[#35483B]"
              >
                Email address
              </label>
              <input
                id="login-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
                required
                className="mt-1 w-full rounded-xl border border-[#D9D1C2] px-3 py-2.5 text-sm text-[#35483B] outline-none focus:border-[#164B36] focus:ring-2 focus:ring-[#164B36]/15"
              />

              <button
                type="submit"
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#164B36] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#176B45] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B36]"
              >
                Continue
                <FontAwesomeIcon icon={faArrowRight} />
              </button>
            </form>
          )}
        </div>
      </div>
    </header>
  );
}
