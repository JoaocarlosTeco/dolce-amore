import { getContent } from "@/lib/content";
import { Hero } from "@/sections/Hero";
import { Statement } from "@/sections/Statement";
import { About } from "@/sections/About";
import { Experiences } from "@/sections/Experiences";
import { Gallery } from "@/sections/Gallery";
import { Videos } from "@/sections/Videos";
import { Repertoire } from "@/sections/Repertoire";
import { Testimonials } from "@/sections/Testimonials";
import { Contact } from "@/sections/Contact";

export default async function Home() {
  const c = await getContent();
  return (
    <>
      <Hero hero={c.hero} contact={c.contact} occasions={c.occasions} />
      <Statement text={c.statement} />
      <About about={c.about} />
      <Experiences moments={c.moments} steps={c.steps} occasions={c.occasions} />
      <Gallery items={c.gallery} limit={6} />
      <Videos videos={c.videos} />
      <Repertoire repertoire={c.repertoire} />
      <Testimonials items={c.testimonials} />
      <Contact contact={c.contact} occasions={c.occasions} />
    </>
  );
}
