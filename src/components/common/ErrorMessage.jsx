
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTriangleExclamation,
  faRotateRight,
} from "@fortawesome/free-solid-svg-icons";

export default function ErrorMessage({
  title = "Something went wrong",
  message = "We couldn't complete your request. Please try again.",
  onRetry,
}) {
  return (
    <div
      role="alert"
      className="mx-auto flex w-full max-w-xl flex-col items-center rounded-2xl border border-red-200 bg-red-50 px-5 py-8 text-center transition-colors duration-300 dark:border-red-900/60 dark:bg-[#2B2222]"
    >
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-red-100 text-red-600 dark:bg-red-900/40 dark:text-red-300">
        <FontAwesomeIcon icon={faTriangleExclamation} size="xl" />
      </span>

      <h2 className="mt-4 text-lg font-bold text-red-800 dark:text-red-300">
        {title}
      </h2>

      <p className="mt-2 max-w-md text-sm leading-6 text-red-700 dark:text-red-200/80">
        {message}
      </p>

      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#164B36] px-5 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#176B45] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B36] dark:bg-[#176B45] dark:hover:bg-[#23875B] dark:focus-visible:outline-[#D6B98C]"
        >
          <FontAwesomeIcon icon={faRotateRight} />
          Try again
        </button>
      )}
    </div>
  );
}
