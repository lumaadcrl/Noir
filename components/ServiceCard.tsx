import Image from "next/image";
import Link from "next/link";

type ServiceCardProps = {
  service: {
    name: string;
    image: string;
    description: string;
    price: number;
    duration: string;
  };
};

const ServiceCard = ({ service }: ServiceCardProps) => {
  return (
    <article className="overflow-hidden border border-text/20">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={service.image}
          alt={service.name}
          fill
          sizes="(max-width: 767px) 100vw, 33vw"
          className="object-cover"
        />
      </div>

      <div className="p-6">
        <h2 className="font-serif text-2xl font-bold">
          {service.name}
        </h2>

        <p className="mt-2 font-sans leading-relaxed">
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

        <Link
          href="/booking"
          className="mt-6 inline-flex items-center gap-2 bg-text px-5 py-3 font-sans font-semibold text-background transition-colors duration-200 hover:bg-accent hover:text-text"
        >
          Book Appointment →
        </Link>
      </div>
    </article>
  );
};

export default ServiceCard;