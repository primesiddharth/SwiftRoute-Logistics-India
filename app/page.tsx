import { Navbar } from '@/components/site/navbar';
import { Hero } from '@/components/site/hero';
import { Stats } from '@/components/site/stats';
import { About } from '@/components/site/about';
import { Services } from '@/components/site/services';
import { WhyChooseUs } from '@/components/site/why-choose-us';
import { Process } from '@/components/site/process';
import { Fleet } from '@/components/site/fleet';
import { Testimonials } from '@/components/site/testimonials';
import { CTA } from '@/components/site/cta';
import { Contact } from '@/components/site/contact';
import { Footer } from '@/components/site/footer';
import { ScrollToTop } from '@/components/site/scroll-to-top';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <About />
        <Services />
        <WhyChooseUs />
        <Process />
        <Fleet />
        <Testimonials />
        <CTA />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}
