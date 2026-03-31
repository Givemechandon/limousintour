import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Compass, Sunset, Car, Globe } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import sunsetImage from '@/assets/limousinexperiencia.png';
import corporateImage from '@/assets/viagensinternacionais.jpeg';
import excursionImage from '@/assets/experience-excursion.jpg';
import transferImage from '@/assets/experience-transfer.jpg';

const Experiences = () => {
  const { t } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' }); 

  const experiences = [
    {
      icon: Compass,
      title: t('experiences.excursions.title'),
      description: t('experiences.excursions.desc'),
      image: excursionImage,
    },
    {
      icon: Sunset,
      title: t('experiences.sunset.title'),
      subtitle: t('experiences.sunset.subtitle'),
      description: t('experiences.sunset.desc'),
      image: sunsetImage,
    },
    {
      icon: Car,
      title: t('experiences.transfers.title'),
      description: t('experiences.transfers.desc'),
      image: transferImage,
    },
    {
      icon: Globe,
      title: t('experiences.international.title'),
      description: t('experiences.international.desc'),
      image: corporateImage,
    },
  ];

  return (
    <section id="experiences" className="py-24 md:py-32 bg-background relative overflow-hidden">
      <div ref={ref} className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="divider-gold mx-auto mb-8" />
          <h2 className="font-display text-3xl md:text-5xl text-foreground mb-4">
            {t('experiences.title')}
          </h2>
          <p className="font-body text-lg text-foreground/70 max-w-2xl mx-auto">
            {t('experiences.subtitle')}
          </p>
        </motion.div>

        {/* Experiences Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {experiences.map((exp, index) => {
            const Icon = exp.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="card-luxury group"
              >
                <div className="relative h-96 overflow-hidden">
                  <img
                    src={exp.image}
                    alt={exp.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                </div>
                
                <div className="p-8">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 flex items-center justify-center border border-primary/30 group-hover:border-primary/60 transition-colors duration-300">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl text-foreground">
                        {exp.title}
                      </h3>
                      {exp.subtitle && (
                        <span className="font-body text-xs text-primary/80 italic">
                          {exp.subtitle}
                        </span>
                      )}
                    </div>
                  </div>
                  <p className="font-body text-foreground/70 leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experiences;
