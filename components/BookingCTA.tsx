import Link from "next/link";

const BookingCTA = () => {
  return (
    <section
      className="flex min-h-[450px] items-center bg-cover bg-center px-6 py-20"
      style={{
        backgroundImage: `
          linear-gradient(
            to right,
            rgba(28, 15, 10, 0.9),
            rgba(28, 15, 10, 0.65),
            rgba(28, 15, 10, 0.3)
          ),
          url('/booking-cta.png')
        `,
      }}
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="max-w-xl text-background">
          <p className="font-sans text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Book Your Visit
          </p>

          <h2 className="mt-4 font-serif text-4xl font-bold md:text-6xl">
            Ready for Your Next Cut?
          </h2>

          <p className="mt-5 font-sans text-base leading-relaxed md:text-lg">
            Experience precision grooming and timeless style.
            Reserve your appointment at Noir Barbershop today.
          </p>

          <Link
            href="/booking"
            className="mt-8 inline-flex items-center gap-3 border border-background bg-text px-6 py-3 font-sans font-semibold text-background transition-all duration-200 hover:scale-105 hover:bg-accent hover:text-background hover:border-accent"
          >
            Book Appointment
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BookingCTA;