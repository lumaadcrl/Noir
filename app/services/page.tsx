import type { Metadata } from "next";
import ServiceCard from "@/components/ServiceCard";
import { services } from "@/app/datas/services";

export const metadata: Metadata = {
  title: "Services | Noir",
  description: "Explore Noir Barbershop's haircut and grooming services.",
};

export default function ServicesPage() {
  return (
    <main className="bg-background text-text">
      <section className="bg-text px-6 py-20 text-background md:py-28">
        <div className="mx-auto max-w-7xl">
          <p className="font-sans text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Noir Grooming
          </p>

          <h1 className="mt-4 font-serif text-5xl font-bold md:text-7xl">
            Our Services
          </h1>

          <p className="mt-5 max-w-xl font-sans text-lg leading-relaxed">
            Discover our signature grooming services, crafted
            with precision and tailored to your personal style.
          </p>
        </div>
      </section>

      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-10 font-serif text-3xl font-bold md:text-4xl">
            Service Menu
          </h2>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {services.map((service) => (
              <ServiceCard
                key={service.name}
                service={service}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
