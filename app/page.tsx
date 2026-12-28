import Image from "next/image";
import Link from "next/link";
import MeetBarbers from "@/components/MeetBarbers";
import { home as homeData } from "@/app/datas/home";
import { headings, services as servicesData } from "@/app/datas/services";

export default function Home() {
  const { hero, about, bookingcta } = homeData;
  const services = servicesData;

  return (
    <main>
      <section
        className="relative flex min-h-[75vh] w-full items-center bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(rgba(28, 15, 10, 0.6), rgba(28, 15, 10, 0.4)), url('${hero.background.image}')`,
        }}
      >
        <div className="mx-auto w-full max-w-7xl px-6 py-20 text-background">
          <h1 className="font-serif text-5xl font-bold md:text-7xl">
            {hero.heading}
          </h1>

          <p className="mt-5 max-w-lg font-sans text-lg">{hero.subheading}</p>

          <Link
            href="/services"
            className="mt-8 inline-block bg-background px-6 py-3 font-semibold text-text transition-all hover:scale-105 hover:border-accent hover:bg-accent"
          >
            {hero.button}
          </Link>
        </div>
      </section>

      <section className="bg-background px-6 py-20 text-text md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="font-sans text-sm font-semibold uppercase tracking-[0.2em]">
              {headings.heading}
            </p>

            <h2 className="mt-3 font-serif text-4xl font-bold md:text-5xl">
              {headings.subheading}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {services.slice(0, 3).map((service) => (
              <article
                key={service.name}
                className="overflow-hidden border border-text/20"
              >
                <div className="relative aspect-4/3 overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.name}
                    fill
                    sizes="(max-width: 767px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>

                <div className="p-6">
                  <h3 className="font-serif text-2xl font-bold">
                    {service.name}
                  </h3>
                  <p className="mt-2 font-sans leading-relaxed">
                    {service.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-text/20 pt-4">
                    <span className="font-sans text-xl font-semibold">
                      ${service.price}
                    </span>
                    <span className="font-sans text-sm">
                      {service.duration}
                    </span>
                  </div>

                  <Link
                    href="/booking"
                    className="mt-6 inline-flex items-center gap-2 bg-text px-5 py-3 font-sans font-semibold text-background transition-colors duration-200 hover:bg-accent hover:text-text"
                  >
                    Book Appointment
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/services"
              className="inline-block border border-text px-6 py-3 font-sans font-semibold transition-colors duration-200 hover:bg-text hover:text-background"
            >
              View All Services â†’
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-text px-6 py-20 text-background md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2 md:gap-16">
          <div className="relative aspect-4/3 overflow-hidden">
            <Image
              src={about.left.image}
              alt="Interior of Noir Barbershop"
              fill
              sizes="(max-width: 767px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div>
            <p className="font-sans text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              {about.section}
            </p>

            <h2 className="mt-4 font-serif text-4xl font-bold md:text-5xl">
              {about.heading}
            </h2>

            <p className="mt-6 max-w-xl font-sans text-base leading-relaxed md:text-lg">
              {about.subheading.verse1}
            </p>
            <p className="mt-4 max-w-xl font-sans text-base leading-relaxed md:text-lg">
              {about.subheading.verse2}
            </p>

            <Link
              href="/barbers"
              className="mt-8 inline-flex items-center gap-2 border border-background px-6 py-3 font-sans font-semibold transition-all duration-200 ease-in hover:scale-105 hover:border-accent hover:bg-accent hover:text-text"
            >
              {about.button}
            </Link>
          </div>
        </div>
      </section>

      <MeetBarbers />

      <section
        className="flex min-h-112.5 items-center bg-cover bg-center px-6 py-20"
        style={{
          backgroundImage: `
            linear-gradient(
              to right,
              rgba(28, 15, 10, 0.9),
              rgba(28, 15, 10, 0.65),
              rgba(28, 15, 10, 0.3)
            ),
            url('${bookingcta.background.image}')
          `,
        }}
      >
        <div className="mx-auto w-full max-w-7xl">
          <div className="max-w-xl text-background">
            <p className="font-sans text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              {bookingcta.section}
            </p>

            <h2 className="mt-4 font-serif text-4xl font-bold md:text-6xl">
              {bookingcta.heading}
            </h2>

            <p className="mt-5 font-sans text-base leading-relaxed md:text-lg">
              {bookingcta.subheading}
            </p>

            <Link
              href="/booking"
              className="mt-8 inline-flex items-center gap-3 border border-background bg-text px-6 py-3 font-sans font-semibold text-background transition-all duration-200 hover:scale-105 hover:border-accent hover:bg-accent hover:text-background"
            >
              {bookingcta.button}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
