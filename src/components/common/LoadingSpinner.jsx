
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCompass } from "@fortawesome/free-solid-svg-icons";

export default function LoadingSpinner({
  message = "Loading your destinations...",
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-64 flex-col items-center justify-center gap-4 px-4 py-12"
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#E9DFCE] text-[#164B36]">
        <FontAwesomeIcon
          icon={faCompass}
          size="2x"
          className="animate-spin"
        />
      </div>

      <p className="text-sm font-medium text-[#526158]">
        {message}
      </p>
    </div>
  );
}
