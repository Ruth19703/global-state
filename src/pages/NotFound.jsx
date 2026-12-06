
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCompass,
  faHouse,
  faArrowLeft,
} from "@fortawesome/free-solid-svg-icons";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F7F4ED] px-4 py-10">
      <section className="w-full max-w-lg rounded-3xl border border-[#E9DFCE] bg-white p-7 text-center shadow-sm sm:p-10">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#E9DFCE] text-[#164B36]">
          <FontAwesomeIcon icon={faCompass} size="3x" />
        </div>

        <p className="mt-7 text-sm font-bold tracking-widest text-[#A17B3E]">
          PAGE NOT FOUND
        </p>

        <h1 className="mt-2 text-6xl font-extrabold text-[#164B36]">
          404
        </h1>

        <h2 className="mt-3 text-xl font-bold text-[#35483B]">
          Looks like you've taken a wrong turn!
        </h2>

        <p className="mt-3 text-sm leading-6 text-[#778078]">
          The page you're looking for doesn't exist or may have
          been moved. Let's get you back to exploring Rwanda.
        </p>

        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#D9D1C2] px-5 py-3 font-semibold text-[#526158] transition hover:bg-[#F7F4ED] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B36]"
          >
            <FontAwesomeIcon icon={faArrowLeft} />
            Go back
          </button>

          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#164B36] px-5 py-3 font-semibold text-white transition hover:bg-[#176B45] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B36]"
          >
            <FontAwesomeIcon icon={faHouse} />
            Back to home
          </Link>
        </div>
      </section>
    </main>
  );
}
