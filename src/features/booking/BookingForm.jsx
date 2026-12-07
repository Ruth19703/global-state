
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

  const inputClasses =
    "w-full rounded-xl border border-[#E9DFCE] bg-[#FFFCF7] py-3 pl-11 pr-4 text-[#26382E] outline-none transition-colors duration-300 placeholder:text-[#A3A79F] focus:border-[#164B36] focus:ring-2 focus:ring-[#164B36]/10 dark:border-[#465B4E] dark:bg-[#17211D] dark:text-[#F1E9DA] dark:placeholder:text-[#89968C] dark:focus:border-[#D6B98C] dark:focus:ring-[#D6B98C]/10";

  const labelClasses =
    "mb-2 block text-sm font-semibold text-[#35483B] dark:text-[#E1E6DF]";

  return (
    <section className="rounded-2xl border border-[#E9DFCE] bg-white p-5 transition-colors duration-300 dark:border-[#465B4E] dark:bg-[#202E26] sm:p-7">
      <div className="mb-6">
        <p className="text-sm font-medium text-[#A17B3E] dark:text-[#D6B98C]">
          Booking information
        </p>

        <h2 className="mt-1 text-xl font-bold text-[#164B36] dark:text-[#E8D4AD] sm:text-2xl">
          Traveller details
        </h2>

        <p className="mt-2 text-sm leading-6 text-[#778078] dark:text-[#B8C5BB]">
          Enter your contact details so we can prepare your trip booking.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label
            htmlFor="traveller-name"
            className={labelClasses}
          >
            Full name
          </label>

          <div className="relative">
            <FontAwesomeIcon
              icon={faUser}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A17B3E] dark:text-[#D6B98C]"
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
              className={inputClasses}
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="traveller-email"
            className={labelClasses}
          >
            Email address
          </label>

          <div className="relative">
            <FontAwesomeIcon
              icon={faEnvelope}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A17B3E] dark:text-[#D6B98C]"
            />

            <input
              id="traveller-email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="example@email.com"
              className={inputClasses}
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="traveller-phone"
            className={labelClasses}
          >
            Phone number
          </label>

          <div className="relative">
            <FontAwesomeIcon
              icon={faPhone}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A17B3E] dark:text-[#D6B98C]"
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
              className={inputClasses}
            />
          </div>
        </div>

        <button
          type="submit"
          className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#164B36] px-5 py-3 font-semibold text-white transition-colors duration-300 hover:bg-[#176B45] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B36] dark:bg-[#176B45] dark:hover:bg-[#23875B] dark:focus-visible:outline-[#D6B98C]"
        >
          Continue to review
          <FontAwesomeIcon icon={faArrowRight} />
        </button>
      </form>
    </section>
  );
}
