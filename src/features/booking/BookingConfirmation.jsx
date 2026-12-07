
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCircleCheck,
  faTicket,
  faEnvelope,
  faCompass,
} from "@fortawesome/free-solid-svg-icons";

export default function BookingConfirmation({ bookingReference, bookingDetails }) {
  const travellerName =
    bookingDetails?.traveller?.fullName || "Traveller";

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-RW").format(Number(amount) || 0);

  return (
    <section
      aria-live="polite"
      className="mx-auto w-full max-w-2xl rounded-2xl border border-[#E9DFCE] bg-white p-6 text-center shadow-sm transition-colors duration-300 dark:border-[#465B4E] dark:bg-[#202E26] sm:p-10"
    >
      <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#E7F2E9] text-[#176B45] dark:bg-[#34483D] dark:text-[#7ED6A3]">
        <FontAwesomeIcon icon={faCircleCheck} size="3x" />
      </div>

      <p className="mt-6 text-sm font-semibold uppercase tracking-wider text-[#A17B3E] dark:text-[#D6B98C]">
        Booking confirmed
      </p>

      <h1 className="mt-2 text-2xl font-bold text-[#164B36] dark:text-[#E8D4AD] sm:text-3xl">
        Your Rwanda adventure is booked!
      </h1>

      <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#778078] dark:text-[#B8C5BB]">
        Thank you, {travellerName}. Your simulated booking has been
        successfully completed. Keep your booking reference for your records.
      </p>

      {/* Booking reference */}
      <div className="mt-8 rounded-2xl border border-dashed border-[#CBB98F] bg-[#FFFCF7] p-5 transition-colors duration-300 dark:border-[#806D4C] dark:bg-[#26382E]">
        <div className="flex items-center justify-center gap-2 text-sm font-medium text-[#778078] dark:text-[#B8C5BB]">
          <FontAwesomeIcon
            icon={faTicket}
            className="text-[#A17B3E] dark:text-[#D6B98C]"
          />
          Booking reference
        </div>

        <p className="mt-3 break-all text-2xl font-bold tracking-wider text-[#164B36] dark:text-[#E8D4AD] sm:text-3xl">
          {bookingReference}
        </p>
      </div>

      {/* Booking details */}
      <div className="mt-6 space-y-4 rounded-xl bg-[#F7F4ED] p-5 text-left transition-colors duration-300 dark:bg-[#26382E]">
        <div className="flex items-start gap-3">
          <FontAwesomeIcon
            icon={faEnvelope}
            className="mt-1 text-[#A17B3E] dark:text-[#D6B98C]"
          />

          <div className="min-w-0">
            <p className="text-xs text-[#899189] dark:text-[#AAB7AD]">
              Traveller email
            </p>

            <p className="break-all text-sm font-semibold text-[#35483B] dark:text-[#E1E6DF]">
              {bookingDetails?.traveller?.email || "Not provided"}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <FontAwesomeIcon
            icon={faCompass}
            className="mt-1 text-[#A17B3E] dark:text-[#D6B98C]"
          />

          <div>
            <p className="text-xs text-[#899189] dark:text-[#AAB7AD]">
              Estimated trip cost
            </p>

            <p className="text-sm font-semibold text-[#35483B] dark:text-[#E1E6DF]">
              {formatCurrency(bookingDetails?.totalAmount)} RWF
            </p>
          </div>
        </div>
      </div>

      <p className="mt-6 text-xs leading-5 text-[#899189] dark:text-[#AAB7AD]">
        This is a demonstration booking. No real payment has been
        processed and no travel reservation has been made.
      </p>
    </section>
  );
}
