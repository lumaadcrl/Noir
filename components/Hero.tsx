import Link from "next/link";

const Hero = () => {
  return (
    <section
      className="relative left-1/2 flex min-h-[75vh] w-screen -translate-x-1/2 items-center bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage:
          "linear-gradient(rgba(28, 15, 10, 0.6), rgba(28, 15, 10, 0.4)), url('/hero-barbershop.png')",
      }}
    >
      <div className="mx-auto w-full max-w-7xl px-6 py-20 text-background">
        <h1 className="font-serif text-5xl font-bold md:text-7xl">
          Precision Cuts.
          <br />
          Timeless Style.
        </h1>

        <p className="mt-5 max-w-lg font-sans text-lg">
          Experience premium barbering and refined grooming at Noir
          Barbershop.
        </p>

        <Link
          href="/services"
          className="mt-8 inline-block bg-background px-6 py-3 font-semibold text-text transition-all hover:bg-accent hover:scale-105 hover:border-accent"
        >
          Explore Services
        </Link>
      </div>
    </section>
  );
};

export default Hero;
