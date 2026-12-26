import Image from "next/image";
import Link from "next/link";

const AboutNoir = () => {
  return (
    <section className="bg-text px-6 py-20 text-background md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2 md:gap-16">

        {/* Shop Image */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src="/about-noir.png"
            alt="Interior of Noir Barbershop"
            fill
            sizes="(max-width: 767px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        {/* About Content */}
        <div>
          <p className="font-sans text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            About Noir
          </p>

          <h2 className="mt-4 font-serif text-4xl font-bold md:text-5xl">
            The Art of Barbering
          </h2>

          <p className="mt-6 max-w-xl font-sans text-base leading-relaxed md:text-lg">
            At Noir Barbershop, we blend traditional craftsmanship
            with modern style. From precision haircuts to expertly
            shaped beards, every service is tailored to your
            personal look.
          </p>

          <p className="mt-4 max-w-xl font-sans text-base leading-relaxed md:text-lg">
            Step into a welcoming space where attention to detail,
            quality grooming, and personal style come together.
          </p>

          <Link
            href="/barbers"
            className="mt-8 inline-flex items-center gap-2 border border-background px-6 py-3 font-sans font-semibold transition-all duration-200 ease-in hover:text-text hover:scale-105 hover:bg-accent hover:border-accent"
          >
            Meet Our Barbers
            <span aria-hidden="true">→</span>
          </Link>
        </div>

      </div>
    </section>
  );
};

export default AboutNoir;