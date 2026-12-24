import Link from "next/link"

const Header = () => {
  return (
    <header>
        <Link href="/">
            <img src="" alt="noir"/>
            <h2>Noir</h2>
        </Link>
        <nav>
            <Link href="/">Home</Link>
            <Link href="/services">Services</Link>
            <Link href="/barbers">Barbers</Link>
            <Link href="/booking">Booking</Link>
            <Link href="/contact">Contact</Link>
        </nav>
        <button>
            Book Reservations
        </button>
    </header>
  )
}

export default Header