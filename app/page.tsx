import CompanyCta from "@/components/CompanyCta";
import Capabilities from "@/components/home/Capabilities";
import FeaturedResult from "@/components/home/FeaturedResult";
import Hero from "@/components/home/Hero";
import NextPages from "@/components/home/NextPages";
import Principles from "@/components/home/Principles";

/** Home is the pitch: what I do and the proof. The personal story lives on /about. */
export default function HomePage() {
  return (
    <>
      <Hero />
      <Capabilities />
      <FeaturedResult />
      <Principles />
      <NextPages />
      <CompanyCta />
    </>
  );
}
