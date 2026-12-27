import AboutNoir from "@/components/AboutNoir";
import FeaturedServices from "@/components/FeaturedServices";
import MeetBarbers from "@/components/MeetBarbers";
import Link from "next/link";
import { home as homeData } from "@/app/datas/home";


export default function Home() {

  const { hero, bookingcta } = homeData;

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

          <p className="mt-5 max-w-lg font-sans text-lg">
            {hero.subheading}
          </p>

          <Link
            href="/services"
            className="mt-8 inline-block bg-background px-6 py-3 font-semibold text-text transition-all hover:bg-accent hover:scale-105 hover:border-accent"
          >
            {hero.button}
          </Link>
        </div>
      </section>
      
        <FeaturedServices/>
        <AboutNoir/>
        <MeetBarbers/>
        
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
              className="mt-8 inline-flex items-center gap-3 border border-background bg-text px-6 py-3 font-sans font-semibold text-background transition-all duration-200 hover:scale-105 hover:bg-accent hover:text-background hover:border-accent"
            >
              {bookingcta.button}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
