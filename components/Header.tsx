import Link from "next/link"

type props = {
  branding: string;
};

const Header = ({branding}: props) => {
  return (
    <header className="flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
            <img src={branding} alt="noir" className="w-auto h-10"/>
            <h2 className="font-serif font-[700] text-3xl">Noir</h2>
        </Link>
        <nav className="flex items-center gap-10">
            <Link href="/" className="border-b-2 border-transparent hover:border-[#1C0F0A] transition-colors duration-200 ease-in">Home</Link>
            <Link href="/services" className="border-b-2 border-transparent hover:border-[#1C0F0A] transition-colors duration-200 ease-in">Services</Link>
            <Link href="/barbers" className="border-b-2 border-transparent hover:border-[#1C0F0A] transition-colors duration-200 ease-in">Barbers</Link>
            <Link href="/booking" className="border-b-2 border-transparent hover:border-[#1C0F0A] transition-colors duration-200 ease-in">Booking</Link>
            <Link href="/contact" className="border-b-2 border-transparent hover:border-[#1C0F0A] transition-colors duration-200 ease-in">Contact</Link>
        </nav>
        <Link
        href="/booking"
        className="flex items-center gap-2 border border-text px-3.5 py-2 font-semibold bg-transparent text-text transition-all duration-200 ease-in hover:scale-105 hover:bg-text hover:text-background"
        >
        Book Reservations

        <span
            aria-hidden="true"
            className="inline-block h-5 w-5 bg-current"
            style={{
            maskImage: "url('/icons/arrow-up-right.svg')",
            maskSize: "contain",
            maskRepeat: "no-repeat",
            }}
        />
        </Link>
    </header>
  )
}

export default Header