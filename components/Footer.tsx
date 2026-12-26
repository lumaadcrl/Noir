import Link from "next/link"
import Image from "next/image"
import { Suspense } from "react";
import { io } from "next/cache";

async function CurrentYear() {
  await io();
  return new Date().getFullYear();
}

type props = {
  branding: string;
};

const navigationLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/barbers", label: "Barbers" },
  { href: "/booking", label: "Booking" },
  { href: "/contact", label: "Contact" },
];

const Footer = ({branding}: props) => {
  return (
    <footer className="relative left-1/2 mt-10 w-screen -translate-x-1/2 bg-[#1C0F0A] p-6 text-[#FDE7D3] sm:p-8 lg:p-16">
        <div className="mb-6 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:flex lg:justify-between">
            <div className="flex flex-col gap-2.5">
                <Link href="/" className="flex items-center gap-2.5">
                    <Image
                        src={branding}
                        alt="noir"
                        width={40}
                        height={40}
                        className="w-auto h-10"
                        style={{ filter: "brightness(0) saturate(100%) invert(88%) sepia(11%) saturate(253%) hue-rotate(337deg) brightness(104%) contrast(101%)" }}
                    />
                    <h2 className="font-serif font-bold text-3xl">Noir</h2>
                </Link>
                <span>
                    A premium neighborhood barbershop offering precision cuts, <br className="hidden sm:block" />
                    classic grooming, and timeless style.
                </span>
            </div>
            <div className="flex flex-col gap-3.5">
                <h1 className="font-bold mb-2 text-2xl">Explore</h1>
                {navigationLinks.map(({ href, label }) => (
                <Link
                    key={href}
                    href={href}
                    className="border-b-2 border-transparent transition-colors duration-200 ease-in hover:border-[#1C0F0A]"
                >
                    {label}
                </Link>
                ))}
            </div>
            <div className="flex flex-col gap-3.5">
                <h3 className="font-bold mb-2 text-2xl">Visit Us</h3>
                <p className="flex items-center gap-2"><i className="bx bx-time-five" aria-hidden="true" />Mon–Fri: 9 AM – 7 PM</p>
                <p className="flex items-center gap-2"><i className="bx bx-time-five" aria-hidden="true" />Sat–Sun: 10 AM – 5 PM</p>
            </div>
            <div className="flex flex-col gap-2">
                <h4 className="font-bold mb-2 text-2xl">Contact</h4>
                <p className="flex items-center gap-2"><i className="bx bx-map" aria-hidden="true" />123 Main Street</p>
                <p className="flex items-center gap-2"><i className="bx bx-phone" aria-hidden="true" />+1 555 123 4567</p>
            </div>
        </div>
        <hr className="py-4"/>
        <p>
            ©{" "}
            <Suspense fallback="2026">
                <CurrentYear />
            </Suspense>{" "}
            Noir Barbershop. All rights reserved.
        </p>
    </footer>
  )
}

export default Footer
