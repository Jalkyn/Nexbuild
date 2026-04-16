import {About} from '@/components/About';
import {Awards} from '@/components/Awards';
import {Clients} from '@/components/Clients';
import {Contact} from '@/components/Contact';
import {Hero} from '@/components/Hero';
import {Projects} from '@/components/Projects';
import {Services} from '@/components/Services';
import {Team} from '@/components/Team';

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Projects />
      <Team />
      <Clients />
      <Awards />
      <Contact />
    </>
  );
}
