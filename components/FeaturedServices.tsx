import Link from "next/link";
import ServiceCard from "@/components/ServiceCard";
import { services } from "@/app/datas/services";

const FeaturedServices = () => {
  return (
    <section className="bg-background px-6 py-20 text-text md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <p className="font-sans text-sm font-semibold uppercase tracking-[0.2em]">
            Our Services
          </p>

          <h2 className="mt-3 font-serif text-4xl font-bold md:text-5xl">
            Featured Services
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {services.slice(0, 3).map((service) => (
            <ServiceCard key={service.name} service={service} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/services"
            className="inline-block border border-text px-6 py-3 font-sans font-semibold transition-colors duration-200 hover:bg-text hover:text-background"
          >
            View All Services →
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedServices;
