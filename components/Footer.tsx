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

const Footer = ({branding}: props) => {
  return (
    <footer className="relative left-1/2 mt-10 w-screen -translate-x-1/2 bg-[#1C0F0A] text-[#FDE7D3] p-16">
        <div className="flex justify justify-between mb-6">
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
                    A premium neighborhood barbershop offering precision cuts, <br/>
                    classic grooming, and timeless style.
                </span>
            </div>
            <div className="flex flex-col gap-3.5">
                <h1 className="font-bold mb-2 text-2xl">Explore</h1>
                <Link href="/" className="hover:font-semibold transition-all duration-200 ease-in">Home</Link>
                <Link href="/services" className="hover:font-semibold transition-all duration-200 ease-in">Services</Link>
                <Link href="/barbers" className="hover:font-semibold transition-all duration-200 ease-in">Barbers</Link>
                <Link href="/booking" className="hover:font-semibold transition-all duration-200 ease-in">Booking</Link>
                <Link href="/contact" className="hover:font-semibold transition-all duration-200 ease-in">Contact</Link>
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
