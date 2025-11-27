import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import PlatformFeatures from '@/components/PlatformFeatures';
import SocialProof from '@/components/SocialProof';
import Testimonials from '@/components/Testimonials';
import UseCases from '@/components/UseCases';
import Analytics from '@/components/Analytics';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <PlatformFeatures />
      <SocialProof />
      <Testimonials />
      <UseCases />
      <Analytics />
      <CTA />
      <Footer />
    </main>
  );
}
