import Link from "next/link"

type props = {
  branding: string;
};

const Header = ({branding}: props) => {
  return (
    <header>
        <Link href="/">
            <img src={branding} alt="noir"/>
            <h2>Noir</h2>
        </Link>
        <nav>
            <Link href="/">Home</Link>
            <Link href="/services">Services</Link>
            <Link href="/barbers">Barbers</Link>
            <Link href="/booking">Booking</Link>
            <Link href="/contact">Contact</Link>
        </nav>
        <Link href="/booking">
            Book Reservations
        </Link>
    </header>
  )
}

export default Header