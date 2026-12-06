
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCompass,
  faArrowRight,
} from "@fortawesome/free-solid-svg-icons";

export default function EmptyState({
  title = "Nothing to show yet",
  message = "There is no information available here right now.",
  actionLabel,
  onAction,
}) {
  return (
    <div className="flex min-h-64 flex-col items-center justify-center rounded-2xl border border-dashed border-[#D9D1C2] bg-white px-5 py-10 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#E9DFCE] text-[#164B36]">
        <FontAwesomeIcon icon={faCompass} size="2x" />
      </span>

      <h2 className="mt-4 text-lg font-bold text-[#35483B]">
        {title}
      </h2>

      <p className="mt-2 max-w-md text-sm leading-6 text-[#8A9189]">
        {message}
      </p>

      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#164B36] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#176B45] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B36]"
        >
          {actionLabel}
          <FontAwesomeIcon icon={faArrowRight} />
        </button>
      )}
    </div>
  );
}
