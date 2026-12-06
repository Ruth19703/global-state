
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
      className="mx-auto w-full max-w-2xl rounded-2xl border border-[#E9DFCE] bg-white p-6 text-center shadow-sm sm:p-10"
    >
      <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#E7F2E9] text-[#176B45]">
        <FontAwesomeIcon icon={faCircleCheck} size="3x" />
      </div>

      <p className="mt-6 text-sm font-semibold uppercase tracking-wider text-[#A17B3E]">
        Booking confirmed
      </p>

      <h1 className="mt-2 text-2xl font-bold text-[#164B36] sm:text-3xl">
        Your Rwanda adventure is booked!
      </h1>

      <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#778078]">
        Thank you, {travellerName}. Your simulated booking has been
        successfully completed. Keep your booking reference for your records.
      </p>

      <div className="mt-8 rounded-2xl border border-dashed border-[#CBB98F] bg-[#FFFCF7] p-5">
        <div className="flex items-center justify-center gap-2 text-sm font-medium text-[#778078]">
          <FontAwesomeIcon icon={faTicket} className="text-[#A17B3E]" />
          Booking reference
        </div>

        <p className="mt-3 break-all text-2xl font-bold tracking-wider text-[#164B36] sm:text-3xl">
          {bookingReference}
        </p>
      </div>

      <div className="mt-6 space-y-4 rounded-xl bg-[#F7F4ED] p-5 text-left">
        <div className="flex items-start gap-3">
          <FontAwesomeIcon
            icon={faEnvelope}
            className="mt-1 text-[#A17B3E]"
          />

          <div>
            <p className="text-xs text-[#899189]">
              Traveller email
            </p>

            <p className="break-all text-sm font-semibold text-[#35483B]">
              {bookingDetails?.traveller?.email || "Not provided"}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <FontAwesomeIcon
            icon={faCompass}
            className="mt-1 text-[#A17B3E]"
          />

          <div>
            <p className="text-xs text-[#899189]">
              Estimated trip cost
            </p>

            <p className="text-sm font-semibold text-[#35483B]">
              {formatCurrency(bookingDetails?.totalAmount)} RWF
            </p>
          </div>
        </div>
      </div>

      <p className="mt-6 text-xs leading-5 text-[#899189]">
        This is a demonstration booking. No real payment has been
        processed and no travel reservation has been made.
      </p>
    </section>
  );
}
