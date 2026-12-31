import CompanyCta from "@/components/CompanyCta";
import Capabilities from "@/components/home/Capabilities";
import FactsAndLife from "@/components/home/FactsAndLife";
import FeaturedResult from "@/components/home/FeaturedResult";
import Hero from "@/components/home/Hero";
import PathSoFar from "@/components/home/PathSoFar";
import Principles from "@/components/home/Principles";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Capabilities />
      <FeaturedResult />
      <Principles />
      <PathSoFar />
      <FactsAndLife />
      <CompanyCta />
    </>
  );
}
