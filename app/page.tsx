import AboutNoir from "@/components/AboutNoir";
import FeaturedServices from "@/components/FeaturedServices";
import Hero from "@/components/Hero";
import MeetBarbers from "@/components/MeetBarbers";

export default function Home() {
  return (
    <main>
        <Hero />
        <FeaturedServices/>
        <AboutNoir/>
        <MeetBarbers/>
    </main>
  );
}
