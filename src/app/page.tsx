import { SiteChrome } from '@/components/chrome/SiteChrome';
import { Hero } from '@/components/sections/Hero';
import { Ticker } from '@/components/sections/Ticker';
import { Manifiesto } from '@/components/sections/Manifiesto';
import { Proceso } from '@/components/sections/Proceso';
import { Servicios } from '@/components/sections/Servicios';
import { Trabajo } from '@/components/sections/Trabajo';
import { Foco } from '@/components/sections/Foco';
import { Contacto } from '@/components/sections/Contacto';
import { Footer } from '@/components/sections/Footer';

export default function Home() {
  return (
    <SiteChrome>
      <main>
        <Hero />
        <Trabajo />
        <Ticker />
        <Servicios />
        <Manifiesto />
        <Proceso />
        <Foco />
        <Contacto />
      </main>
      <Footer />
    </SiteChrome>
  );
}
