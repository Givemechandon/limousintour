import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, Phone, Star } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { useLanguage } from '@/contexts/LanguageContext';

const ctaContent = {
  'pt-BR': {
    badge: 'Vagas Limitadas',
    headline: 'Sua Próxima Experiência de Luxo Está a Um Clique',
    subheadline: 'Não seja apenas mais um passageiro. Seja um convidado VIP.',
    description: 'Cada viagem é uma experiência exclusiva. Cada detalhe, pensado para você.',
    cta: 'Quero Minha Experiência',
    ctaSecondary: 'Ligar Agora',
    urgency: 'Atendimento 24h',
  },
  'es-AR': {
    badge: 'Cupos Limitados',
    headline: 'Tu Próxima Experiencia de Lujo Está a Un Clic',
    subheadline: 'No seas solo un pasajero más. Sé un invitado VIP.',
    description: 'Cada viaje es una experiencia exclusiva. Cada detalle, pensado para vos.',
    cta: 'Quiero Mi Experiencia',
    ctaSecondary: 'Llamar Ahora',
    urgency: 'Atención 24h',
  },
  'es-CL': {
    badge: 'Cupos Limitados',
    headline: 'Tu Próxima Experiencia de Lujo Está a Un Clic',
    subheadline: 'No seas solo un pasajero más. Sé un invitado VIP.',
    description: 'Cada viaje es una experiencia exclusiva. Cada detalle, pensado para ti.',
    cta: 'Quiero Mi Experiencia',
    ctaSecondary: 'Llamar Ahora',
    urgency: 'Atención 24h',
  },
  'es-UY': {
    badge: 'Cupos Limitados',
    headline: 'Tu Próxima Experiencia de Lujo Está a Un Clic',
    subheadline: 'No seas solo un pasajero más. Sé un invitado VIP.',
    description: 'Cada viaje es una experiencia exclusiva. Cada detalle, pensado para vos.',
    cta: 'Quiero Mi Experiencia',
    ctaSecondary: 'Llamar Ahora',
    urgency: 'Atención 24h',
  },
  'en': {
    badge: 'Limited Spots',
    headline: 'Your Next Luxury Experience Is Just a Click Away',
    subheadline: "Don't be just another passenger. Be a VIP guest.",
    description: 'Every trip is an exclusive experience. Every detail, designed for you.',
    cta: 'I Want My Experience',
    ctaSecondary: 'Call Now',
    urgency: '24h Service',
  },
};

const ContactCTA = () => {
  const { language } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const content = ctaContent[language as keyof typeof ctaContent];

  return (
    <section id="contact" className="py-24 md:py-32 relative overflow-hidden">
      {/* Background with gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card to-background" />
      
      {/* Gold accent lines */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      
      {/* Radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl" />

      <div ref={ref} className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full mb-8"
          >
            <Star className="w-4 h-4 text-primary fill-primary" />
            <span className="font-body text-sm uppercase tracking-[0.2em] text-primary">
              {content.badge}
            </span>
            <Star className="w-4 h-4 text-primary fill-primary" />
          </motion.div>

          {/* Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground leading-tight mb-6"
          >
            {content.headline}
          </motion.h2>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-display text-xl md:text-2xl text-primary italic mb-4"
          >
            {content.subheadline}
          </motion.p>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="font-body text-lg text-foreground/60 mb-12 max-w-2xl mx-auto"
          >
            {content.description}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8"
          >
            {/* Primary CTA */}
            <motion.a
              href="https://wa.me/5511934847878?text=Ol%C3%A1!%20Quero%20saber%20mais%20sobre%20as%20experi%C3%AAncias%20da%20Limousin."
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group relative overflow-hidden px-10 py-5 bg-gradient-to-r from-primary via-gold-light to-primary bg-[length:200%_100%] hover:bg-right transition-all duration-500 shadow-gold"
            >
              <span className="relative z-10 flex items-center gap-3 font-display text-sm font-bold uppercase tracking-[0.2em] text-primary-foreground">
                <FaWhatsapp className="w-5 h-5" />
                {content.cta}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </motion.a>

            {/* Secondary CTA */}
            <motion.a
              href="tel:+5511934847878"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-3 px-8 py-5 border border-primary/50 hover:border-primary hover:bg-primary/10 transition-all duration-300"
            >
              <Phone className="w-5 h-5 text-primary" />
              <span className="font-display text-sm uppercase tracking-[0.15em] text-primary">
                {content.ctaSecondary}
              </span>
            </motion.a>
          </motion.div>

          {/* Urgency text */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="font-body text-sm text-foreground/40 uppercase tracking-[0.1em]"
          >
            {content.urgency}
          </motion.p>
        </div>
      </div>
    </section>
  );
};

export default ContactCTA;
