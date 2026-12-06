
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faSliders,
  faPalette,
  faCoins,
} from "@fortawesome/free-solid-svg-icons";

import PreferencesPanel from "../features/preferences/PreferencesPanel";

export default function Preferences() {
  return (
    <main className="min-h-screen bg-[#F7F4ED] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <div className="mx-auto w-full max-w-5xl">
        <section className="mb-7 rounded-2xl bg-[#164B36] p-6 text-white sm:p-8">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#D6B98C]">
            <FontAwesomeIcon icon={faSliders} />
            PERSONALIZE YOUR EXPERIENCE
          </div>

          <h1 className="mt-3 text-2xl font-bold sm:text-3xl">
            App Preferences
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-white/75">
            Customize how Rwando looks and choose the currency
            you want to use when planning your Rwanda adventure.
          </p>
        </section>

        <div className="mb-5 grid gap-4 sm:grid-cols-2">
          <div className="flex items-center gap-4 rounded-2xl border border-[#E9DFCE] bg-white p-5">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E9DFCE] text-[#164B36]">
              <FontAwesomeIcon icon={faPalette} size="lg" />
            </span>
            <div>
              <h2 className="font-bold text-[#35483B]">Appearance</h2>
              <p className="text-sm text-[#8A9189]">
                Choose your preferred theme
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-[#E9DFCE] bg-white p-5">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E9DFCE] text-[#164B36]">
              <FontAwesomeIcon icon={faCoins} size="lg" />
            </span>
            <div>
              <h2 className="font-bold text-[#35483B]">Currency</h2>
              <p className="text-sm text-[#8A9189]">
                Switch between RWF and USD
              </p>
            </div>
          </div>
        </div>

        <PreferencesPanel />
      </div>
    </main>
  );
}
