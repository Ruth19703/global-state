
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUser,
  faEnvelope,
  faPhone,
  faArrowRight,
} from "@fortawesome/free-solid-svg-icons";

import { travellerDetailsUpdated } from "./bookingSlice";
import { selectTravellerDetails } from "./bookingSelectors";

export default function BookingForm({ onContinue }) {
  const dispatch = useDispatch();
  const traveller = useSelector(selectTravellerDetails);

  const [fullName, setFullName] = useState(traveller.fullName || "");
  const [email, setEmail] = useState(traveller.email || "");
  const [phone, setPhone] = useState(traveller.phone || "");

  const handleSubmit = (event) => {
    event.preventDefault();

    const details = {
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
    };

    dispatch(travellerDetailsUpdated(details));
    onContinue(details);
  };

  return (
    <section className="rounded-2xl border border-[#E9DFCE] bg-white p-5 sm:p-7">
      <div className="mb-6">
        <p className="text-sm font-medium text-[#A17B3E]">
          Booking information
        </p>

        <h2 className="mt-1 text-xl font-bold text-[#164B36] sm:text-2xl">
          Traveller details
        </h2>

        <p className="mt-2 text-sm leading-6 text-[#778078]">
          Enter your contact details so we can prepare your trip booking.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label
            htmlFor="traveller-name"
            className="mb-2 block text-sm font-semibold text-[#35483B]"
          >
            Full name
          </label>

          <div className="relative">
            <FontAwesomeIcon
              icon={faUser}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A17B3E]"
            />

            <input
              id="traveller-name"
              type="text"
              autoComplete="name"
              required
              minLength={2}
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              placeholder="Enter your full name"
              className="w-full rounded-xl border border-[#E9DFCE] bg-[#FFFCF7] py-3 pl-11 pr-4 text-[#26382E] outline-none transition focus:border-[#164B36] focus:ring-2 focus:ring-[#164B36]/10"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="traveller-email"
            className="mb-2 block text-sm font-semibold text-[#35483B]"
          >
            Email address
          </label>

          <div className="relative">
            <FontAwesomeIcon
              icon={faEnvelope}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A17B3E]"
            />

            <input
              id="traveller-email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="example@email.com"
              className="w-full rounded-xl border border-[#E9DFCE] bg-[#FFFCF7] py-3 pl-11 pr-4 text-[#26382E] outline-none transition focus:border-[#164B36] focus:ring-2 focus:ring-[#164B36]/10"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="traveller-phone"
            className="mb-2 block text-sm font-semibold text-[#35483B]"
          >
            Phone number
          </label>

          <div className="relative">
            <FontAwesomeIcon
              icon={faPhone}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A17B3E]"
            />

            <input
              id="traveller-phone"
              type="tel"
              autoComplete="tel"
              required
              minLength={9}
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              placeholder="+250 7XX XXX XXX"
              className="w-full rounded-xl border border-[#E9DFCE] bg-[#FFFCF7] py-3 pl-11 pr-4 text-[#26382E] outline-none transition focus:border-[#164B36] focus:ring-2 focus:ring-[#164B36]/10"
            />
          </div>
        </div>

        <button
          type="submit"
          className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#164B36] px-5 py-3 font-semibold text-white transition hover:bg-[#176B45] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B36]"
        >
          Continue to review
          <FontAwesomeIcon icon={faArrowRight} />
        </button>
      </form>
    </section>
  );
}
