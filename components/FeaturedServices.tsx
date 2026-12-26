import Image from "next/image";
import Link from "next/link";

const services = [
  {
    name: "Classic Cut",
    image: "/services/classic-cut.png",
    description: "A precision haircut tailored to your style.",
    price: 90,
    duration: "30 min",
  },
  {
    name: "Beard Trim",
    image: "/services/beard-trim.png",
    description: "Expert beard shaping and detailing.",
    price: 100,
    duration: "20 min",
  },
  {
    name: "Cut & Shave",
    image: "/services/cut-and-shave.png",
    description: "A complete haircut and traditional shave.",
    price: 150,
    duration: "60 min",
  },
];

const FeaturedServices = () => {
  return (
    <section className="bg-background px-6 py-20 text-text md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <p className="mb-2 font-sans text-sm font-semibold uppercase tracking-[0.2em]">
            Our Services
          </p>

          <h2 className="font-serif text-4xl font-bold md:text-5xl">
            Featured Services
          </h2>

          <p className="mt-4 font-sans text-base md:text-lg">
            Discover our signature grooming services.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.name}
              className="overflow-hidden border border-text/20 transition-shadow duration-300 hover:shadow-lg"
            >
              <div className="relative aspect-4/3 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.name}
                  fill
                  sizes="(max-width: 767px) 100vw, 33vw"
                  className="object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>

              <div className="p-6">
                <h3 className="font-serif text-2xl font-bold">
                  {service.name}
                </h3>

                <p className="mt-2 font-sans text-sm leading-relaxed">
                  {service.description}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-text/20 pt-4">
                  <span className="font-sans text-xl font-semibold">
                    ₱{service.price}
                  </span>

                  <span className="font-sans text-sm">
                    {service.duration}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>   

        <div className="mt-10 text-center">
          <Link
            href="/services"
            className="inline-block border border-text px-6 py-3 font-sans font-semibold transition-all duration-200 hover:bg-accent hover:text-text hover:scale-105 ease-in hover:border-accent"
          >
            View All Services →
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedServices;
