
import { Link, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faBars,
  faXmark,
  faCompass,
  faRightFromBracket,
} from "@fortawesome/free-solid-svg-icons";

import { useAuth } from "../../context/AuthContext";

export default function Header({ sidebarOpen, onToggleSidebar }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  const firstLetter = user?.name?.trim()?.charAt(0)?.toUpperCase() || "U";

  return (
    <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-[#E9DFCE] bg-[#FFFCF8]/95 px-3 shadow-sm backdrop-blur-md transition-colors duration-300 dark:border-[#34463B] dark:bg-[#17211D]/95 sm:px-5 lg:px-7">

      {/* Left section */}
      <div className="flex min-w-0 items-center gap-3">

        {/* Sidebar toggle */}
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label={sidebarOpen ? "Close sidebar" : "Open sidebar"}
          aria-expanded={sidebarOpen}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[#176B45] transition hover:bg-[#E9DFCE] dark:text-[#D6B98C] dark:hover:bg-[#26382E]"
        >
          <FontAwesomeIcon
            icon={sidebarOpen ? faXmark : faBars}
            className="text-xl"
          />
        </button>

        {/* Rwando branding */}
        <Link
          to="/"
          className="flex min-w-0 items-center gap-2"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#176B45] text-white">
            <FontAwesomeIcon icon={faCompass} className="text-lg" />
          </span>

          <div className="min-w-0">
            <h1 className="truncate text-lg font-bold leading-tight text-[#26382E] dark:text-[#F1E9DA] sm:text-xl">
              Rwando
            </h1>

            <p className="hidden text-[10px] text-[#8A968C] sm:block">
              Discover Rwanda
            </p>
          </div>
        </Link>
      </div>

      {/* Right section */}
      <div className="flex shrink-0 items-center gap-2 sm:gap-4">

        {/* User avatar */}
        {user && (
          <div
            title={user.name}
            aria-label={`Logged in as ${user.name}`}
            className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#D6B98C] bg-[#176B45] text-base font-bold text-white shadow-sm transition hover:scale-105 dark:border-[#D6B98C] dark:bg-[#23875B]"
          >
            {firstLetter}
          </div>
        )}

        {/* Logout button */}
        <button
          type="button"
          onClick={handleLogout}
          className="flex items-center gap-2 rounded-xl bg-[#F8E9E5] px-3 py-2.5 text-sm font-semibold text-[#A33D32] transition hover:bg-[#F2D8D2] active:scale-95 dark:bg-[#482B28] dark:text-[#F2B8AE] dark:hover:bg-[#59332E] sm:px-4"
        >
          <FontAwesomeIcon icon={faRightFromBracket} />

          <span className="hidden sm:inline">
            Logout
          </span>
        </button>
      </div>
    </header>
  );
}
