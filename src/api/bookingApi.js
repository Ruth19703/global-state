function generateBookingReference() {
  const randomPart = Math.random()
    .toString(36)
    .substring(2, 8)
    .toUpperCase();

  return `RWN-${randomPart}`;
}

export function createBookingRequest(bookingDetails) {
  return new Promise((resolve, reject) => {
    const delay = Math.floor(Math.random() * 1001) + 500;

    setTimeout(() => {
      const shouldFail = Math.random() < 0.2;

      if (shouldFail) {
        reject(
          new Error(
            "Booking could not be completed. Please try again."
          )
        );
        return;
      }

      resolve({
        bookingReference: generateBookingReference(),
        traveller: bookingDetails.traveller,
        totalAmount: bookingDetails.totalAmount,
        bookedAt: new Date().toISOString(),
        status: "confirmed",
      });
    }, delay);
  });
}