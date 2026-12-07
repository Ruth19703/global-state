
import { useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons";

export default function Modal({
  isOpen,
  onClose,
  title,
  children,
}) {
  useEffect(() => {
    if (!isOpen) return undefined;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 px-4 py-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-[#FFFCF8] text-[#26382E] shadow-2xl transition-colors duration-300 dark:bg-[#202E26] dark:text-[#F1E9DA]"
      >
        <div className="flex items-center justify-between border-b border-[#E9DFCE] px-5 py-4 dark:border-[#465B4E]">
          <h2
            id="modal-title"
            className="text-lg font-bold text-[#164B36] dark:text-[#E8D4AD]"
          >
            {title}
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-[#526158] transition-colors duration-300 hover:bg-[#E9DFCE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B36] dark:text-[#C3C9C1] dark:hover:bg-[#34483D] dark:focus-visible:outline-[#D6B98C]"
          >
            <FontAwesomeIcon icon={faXmark} />
          </button>
        </div>

        <div className="p-5">
          {children}
        </div>
      </section>
    </div>
  );
}
