import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Shield, Star, Clock, Award } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const features = [
  { icon: Shield, key: 'safety' },
  { icon: Star, key: 'luxury' },
  { icon: Clock, key: 'punctuality' },
  { icon: Award, key: 'excellence' },
];

const featureLabels = {
  'pt-BR': {
    safety: 'Segurança Total',
    luxury: 'Luxo Exclusivo',
    punctuality: 'Pontualidade',
    excellence: 'Excelência',
  },
  'es-AR': {
    safety: 'Seguridad Total',
    luxury: 'Lujo Exclusivo',
    punctuality: 'Puntualidad',
    excellence: 'Excelencia',
  },
  'es-CL': {
    safety: 'Seguridad Total',
    luxury: 'Lujo Exclusivo',
    punctuality: 'Puntualidad',
    excellence: 'Excelencia',
  },
  'es-UY': {
    safety: 'Seguridad Total',
    luxury: 'Lujo Exclusivo',
    punctuality: 'Puntualidad',
    excellence: 'Excelencia',
  },
  'en': {
    safety: 'Total Safety',
    luxury: 'Exclusive Luxury',
    punctuality: 'Punctuality',
    excellence: 'Excellence',
  },
};

const ValueProposition = () => {
  const { t, language } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="py-24 md:py-32 bg-background relative overflow-hidden">
      {/* Subtle Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, hsl(43, 45%, 59%) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div ref={ref} className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="divider-gold mx-auto mb-8" />
          <h2 className="font-display text-3xl md:text-5xl text-foreground mb-6">
            {t('value.title')}
          </h2>
          <p
            className="font-body text-lg text-foreground/70 leading-relaxed"
            dangerouslySetInnerHTML={{
              __html: t('value.description').replace(
                /(Santa Catarina, Rio Grande do Sul, Argentina, Chile e Uruguai|Santa Catarina, Rio Grande do Sul, Argentina, Chile y Uruguay|Santa Catarina, Rio Grande do Sul, Argentina, Chile and Uruguay)/g,
                '<span class="text-primary font-semibold">$1</span>'
              )
            }}
          />
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const labels = featureLabels[language as keyof typeof featureLabels];
            return (
              <motion.div
                key={feature.key}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center group"
              >
                <div className="relative inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 mb-4">
                  <div className="absolute inset-0 border border-primary/30 rotate-45 group-hover:border-primary/60 transition-colors duration-500" />
                  <Icon className="w-6 h-6 md:w-8 md:h-8 text-primary" />
                </div>
                <h3 className="font-display text-sm md:text-base uppercase tracking-[0.15em] text-foreground">
                  {labels[feature.key as keyof typeof labels]}
                </h3>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ValueProposition;
