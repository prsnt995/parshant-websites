import { Hero } from "@/components/sections/Hero";
import { BusinessDivisions } from "@/components/sections/BusinessDivisions";
import { ImportExport } from "@/components/sections/ImportExport";
import { GlobalNetwork } from "@/components/sections/GlobalNetwork";
import { Projects } from "@/components/sections/Projects";
import { Services } from "@/components/sections/Services";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <BusinessDivisions />
      <ImportExport />
      <GlobalNetwork />
      <Projects />
      <Services />
      <About />
      <Contact />
    </>
  );
}
