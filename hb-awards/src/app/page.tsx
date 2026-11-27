import { SmoothScroll } from "@/components/SmoothScroll";
import { Loader } from "@/components/Loader";
import { Navbar } from "@/components/Navbar";
import { MobileBar } from "@/components/MobileBar";
import { LightboxProvider } from "@/components/ui/Lightbox";
import { Hero } from "@/components/sections/Hero";
import { Welcome } from "@/components/sections/Welcome";
import { WhyJoin } from "@/components/sections/WhyJoin";
import { Categories } from "@/components/sections/Categories";
import { Celebrities } from "@/components/sections/Celebrities";
import { ShowDirector } from "@/components/sections/ShowDirector";
import { GuestsOfHonour } from "@/components/sections/GuestsOfHonour";
import { Sponsors } from "@/components/sections/Sponsors";
import { Partner } from "@/components/sections/Partner";
import { AboutHB } from "@/components/sections/AboutHB";
import { EventCTA } from "@/components/sections/EventCTA";
import { Footer } from "@/components/sections/Footer";
import { EVENT } from "@/data/event";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: `${EVENT.name} – ${EVENT.edition}`,
  startDate: EVENT.dateISO,
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  location: { "@type": "Place", name: EVENT.venue, address: EVENT.venueAddress || EVENT.city },
  description: "An evening honouring excellence across 50+ categories with celebrity guests, elite networking and premium entertainment.",
  organizer: { "@type": "Organization", name: EVENT.organizer, telephone: EVENT.phone, email: EVENT.email },
};

export default function Home() {
  return (
    <LightboxProvider>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <SmoothScroll />
      <Loader />
      <Navbar />
      <main>
        <Hero />
        <Welcome />
        <WhyJoin />
        <Categories />
        <Celebrities />
        <ShowDirector />
        <GuestsOfHonour />
        <Sponsors />
        <Partner />
        <AboutHB />
        <EventCTA />
      </main>
      <Footer />
      <MobileBar />
    </LightboxProvider>
  );
}
