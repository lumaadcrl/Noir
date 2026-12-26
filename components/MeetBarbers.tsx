import Image from "next/image";
import Link from "next/link";

const barbers = [
  {
    name: "Marcus Reyes",
    specialty: "Master Barber",
    image: "/barbers/marcus.jpeg",
  },
  {
    name: "Daniel Cruz",
    specialty: "Fade Specialist",
    image: "/barbers/daniel.jpg",
  },
  {
    name: "Ethan Santos",
    specialty: "Beard Specialist",
    image: "/barbers/ethan.jpg",
  },
];

const MeetBarbers = () => {
  return (
    <section className="bg-background px-6 py-20 text-text md:py-28">
      <div className="mx-auto max-w-7xl">

        <div className="mb-12 text-center">
          <p className="font-sans text-sm font-semibold uppercase tracking-[0.2em]">
            Our Team
          </p>

          <h2 className="mt-3 font-serif text-4xl font-bold md:text-5xl">
            Meet the Barbers
          </h2>

          <p className="mt-4 font-sans text-base md:text-lg">
            Skilled hands. Individual styles. Meet the craftsmen behind Noir.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
          {barbers.map((barber) => (
            <article key={barber.name} className="group">
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src={barber.image}
                  alt={barber.name}
                  fill
                  sizes="(max-width: 639px) 100vw, (max-width: 767px) 50vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <div className="border-b border-text/20 py-5">
                <h3 className="font-serif text-2xl font-bold">
                  {barber.name}
                </h3>

                <p className="mt-1 font-sans text-sm">
                  {barber.specialty}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/barbers"
            className="inline-block border border-text px-6 py-3 font-sans font-semibold transition-all duration-200 hover:text-text hover:scale-105 hover:bg-accent hover:border-accent"
          >
            View All Barbers →
          </Link>
        </div>

      </div>
    </section>
  );
};

export default MeetBarbers;