import { Nav } from '@/components/Nav';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Offerings } from '@/components/sections/Offerings';
import { Story } from '@/components/sections/Story';
import { Reel } from '@/components/sections/Reel';
import { Voices } from '@/components/sections/Voices';
import { Book } from '@/components/sections/Book';
import { Footer } from '@/components/sections/Footer';
import { SectionDivider } from '@/components/SectionDivider';

export default function Page() {
  return (
    <main className="relative">
      <Nav />
      <Hero />
      <SectionDivider />
      <About />
      <SectionDivider />
      <Offerings />
      <SectionDivider />
      <Story />
      <SectionDivider />
      <Reel />
      <SectionDivider />
      <Voices />
      <SectionDivider />
      <Book />
      <Footer />
    </main>
  );
}
