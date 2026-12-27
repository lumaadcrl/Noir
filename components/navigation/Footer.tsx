import Link from "next/link";
import Image from "next/image";
import {
  branding as navigationBranding,
  metadatas,
  navigations,
} from "@/app/datas/navigation";

const Footer = () => {
  const visitMetadata = metadatas.filter(({ section }) => section === "Visit Us");
  const contactMetadata = metadatas.filter(({ section }) => section === "Contact");
  const logoSrc = navigationBranding.logo.light || navigationBranding.logo.dark;

  return (
    <footer className="relative mt-32 w-full bg-[#1C0F0A] p-6 text-[#FDE7D3] sm:p-8 lg:p-16">
      <div className="mb-6 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:flex lg:justify-between">
        <div className="flex flex-col gap-2.5">
          <Link href="/" className="flex items-center gap-2.5">
            <Image
              src={logoSrc}
              alt={navigationBranding.logo.alt}
              width={40}
              height={40}
              className="h-10 w-auto"
              style={{
                filter:
                  "brightness(0) saturate(100%) invert(88%) sepia(11%) saturate(253%) hue-rotate(337deg) brightness(104%) contrast(101%)",
              }}
            />
            <h2 className="font-serif text-3xl font-bold">{navigationBranding.name}</h2>
          </Link>
          <span>{navigationBranding.tagline}</span>
        </div>

        <div className="flex flex-col gap-3.5">
          <h2 className="mb-2 text-2xl font-bold">Explore</h2>
          {navigations.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="border-b-2 border-transparent transition-colors duration-200 ease-in hover:border-[#FDE7D3]"
            >
              {label}
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-3.5">
          <h3 className="mb-2 text-2xl font-bold">{visitMetadata[0]?.section}</h3>
          {visitMetadata.map(({ label, value }) => (
            <p key={label} className="flex items-center gap-2">
              <i className="bx bx-time-five" aria-hidden="true" />
              {label}: {value}
            </p>
          ))}
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="mb-2 text-2xl font-bold">{contactMetadata[0]?.section}</h3>
          {contactMetadata.map(({ label, value, href }) => (
            <p key={label} className="flex items-center gap-2">
              <i
                className={`bx ${label === "Address" ? "bx-map" : "bx-phone"}`}
                aria-hidden="true"
              />
              {href ? <a href={href}>{value}</a> : value}
            </p>
          ))}
        </div>
      </div>

      <hr className="py-4" />
      <p>{navigationBranding.copyright}</p>
    </footer>
  );
};

export default Footer;
