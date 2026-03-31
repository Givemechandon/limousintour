import { LanguageProvider } from '@/contexts/LanguageContext';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import ValueProposition from '@/components/ValueProposition';
import InstitutionalVideo from '@/components/InstitutionalVideo';
import Vehicle from '@/components/Vehicle';
import Experiences from '@/components/Experiences';
import Audience from '@/components/Audience';
import ContactCTA from '@/components/ContactCTA';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

const Index = () => {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <Hero />
          <ValueProposition />
          <InstitutionalVideo />
          <Vehicle />
          <Experiences />
          <Audience />
          <ContactCTA />
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </LanguageProvider>
  );
};

export default Index;
