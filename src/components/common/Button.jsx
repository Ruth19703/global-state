
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const variants = {
  primary:
    "bg-[#164B36] text-white hover:bg-[#176B45] dark:bg-[#176B45] dark:hover:bg-[#23875B]",

  secondary:
    "border border-[#D9D1C2] bg-white text-[#35483B] hover:bg-[#F1EBDD] dark:border-[#465B4E] dark:bg-[#26382E] dark:text-[#F1E9DA] dark:hover:bg-[#34483D]",

  danger:
    "bg-red-600 text-white hover:bg-red-700 dark:bg-red-700 dark:hover:bg-red-600",

  gold:
    "bg-[#D6B98C] text-[#35483B] hover:bg-[#C8A875] dark:bg-[#B99A68] dark:text-[#17211D] dark:hover:bg-[#D6B98C]",
};

export default function Button({
  children,
  type = "button",
  variant = "primary",
  icon,
  disabled = false,
  loading = false,
  onClick,
  className = "",
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B36] dark:focus-visible:outline-[#D6B98C] disabled:cursor-not-allowed disabled:opacity-50 ${
        variants[variant] || variants.primary
      } ${className}`}
    >
      {icon && <FontAwesomeIcon icon={icon} />}
      {loading ? "Please wait..." : children}
    </button>
  );
}
