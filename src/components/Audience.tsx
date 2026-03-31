import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Building2, User } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const Audience = () => {
  const { t } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const audiences = [
    {
      icon: Building2,
      title: t('audience.b2b.title'),
      description: t('audience.b2b.desc'),
      type: 'B2B',
    },
    {
      icon: User,
      title: t('audience.b2c.title'),
      description: t('audience.b2c.desc'),
      type: 'B2C',
    },
  ];

  return (
    <section className="py-24 md:py-32 bg-gradient-dark relative overflow-hidden">
      <div ref={ref} className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="divider-gold mx-auto mb-8" />
          <h2 className="font-display text-3xl md:text-5xl text-foreground">
            {t('audience.title')}
          </h2>
        </motion.div>

        {/* Audience Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {audiences.map((audience, index) => {
            const Icon = audience.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="card-luxury p-10 text-center group"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 border border-primary/30 mb-6 group-hover:border-primary/60 transition-colors duration-300">
                  <Icon className="w-7 h-7 text-primary" />
                </div>
                <p className="font-body text-xs uppercase tracking-[0.3em] text-primary mb-2">
                  {audience.type}
                </p>
                <h3 className="font-display text-2xl text-foreground mb-4">
                  {audience.title}
                </h3>
                <p className="font-body text-foreground/70 leading-relaxed">
                  {audience.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Coverage with Flags */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-16"
        >
          <p className="font-body text-sm uppercase tracking-[0.3em] text-primary mb-6">
            {t('coverage.title')}
          </p>
          
          {/* Country Flags */}
          <div className="flex justify-center items-center gap-6 mb-6">
            {[
              { flag: '🇧🇷', name: 'Brasil' },
              { flag: '🇦🇷', name: 'Argentina' },
              { flag: '🇨🇱', name: 'Chile' },
              { flag: '🇺🇾', name: 'Uruguai' },
            ].map((country, index) => (
              <motion.div
                key={country.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                className="flex flex-col items-center gap-2 group"
              >
                <span className="text-4xl md:text-5xl group-hover:scale-110 transition-transform duration-300">
                  {country.flag}
                </span>
                <span className="font-body text-xs uppercase tracking-[0.15em] text-foreground/50">
                  {country.name}
                </span>
              </motion.div>
            ))}
          </div>
          
          <p className="font-display text-lg text-foreground/70">
            {t('coverage.countries')}
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Audience;
