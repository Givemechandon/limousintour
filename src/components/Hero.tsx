import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import { useLanguage } from '@/contexts/LanguageContext';
import heroBackground from '@/assets/hero-background.png';
import heroBackgroundMobile from '@/assets/hero-background-mobile.png';
import logo from '@/assets/logo-limousin.png';
import { useIsMobile } from '@/hooks/use-mobile';

const Hero = () => {
  const { t } = useLanguage();
  const isMobile = useIsMobile();

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={isMobile ? heroBackgroundMobile : heroBackground}
          alt="Limousin Luxury Experience"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/55 to-black/95" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#C9A962]/10 via-transparent to-[#C9A962]/10" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 pt-24 pb-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
          className="max-w-4xl mx-auto"
        >
          {/* Decorative Element */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="divider-gold mx-auto mb-8"
          />

          {/* Brand Logo */}
          <motion.img
            src={logo}
            alt="Limousin"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-40 md:h-56 w-auto mx-auto mb-6"
          />

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="font-display text-4xl md:text-6xl lg:text-7xl text-foreground leading-tight mb-6"
          >
            {t('hero.slogan')}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="font-body text-lg md:text-xl text-foreground/70 max-w-2xl mx-auto mb-12 leading-relaxed"
            dangerouslySetInnerHTML={{
              __html: t('hero.subtitle').replace(
                /(Santa Catarina, Rio Grande do Sul, Argentina, Chile e Uruguai|Santa Catarina, Rio Grande do Sul, Argentina, Chile y Uruguay|Santa Catarina, Rio Grande do Sul, Argentina, Chile and Uruguay)/g,
                '<span class="text-primary font-semibold">$1</span>'
              )
            }}
          />

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <a href="#contact" className="btn-luxury flex items-center gap-3">
              <FaWhatsapp className="w-5 h-5" />
              {t('hero.cta')}
            </a>
            <a href="#institutional-video" className="btn-luxury-outline">
              {t('hero.cta.secondary')}
            </a>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <div className="w-px h-16 bg-gradient-to-b from-primary/50 to-transparent animate-pulse" />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
