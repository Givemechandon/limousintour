import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import institutionalVideo from '@/assets/intitucionallimousin.mp4';

const InstitutionalVideo = () => {
  const { t } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="institutional-video" className="py-24 md:py-32 bg-gradient-to-b from-background via-background/80 to-background relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute -top-40 -right-32 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-32 w-80 h-80 bg-primary/15 rounded-full blur-3xl" />
      </div>

      <div ref={ref} className="container mx-auto px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-14 md:mb-16"
        >
          <div className="divider-gold mx-auto mb-6 md:mb-8" />
          {/* <p className="font-body text-xs md:text-sm uppercase tracking-[0.3em] text-primary mb-3 md:mb-4">
            {t('nav.home')}
          </p> */}
          <h2 className="font-display text-3xl md:text-5xl text-foreground mb-3 md:mb-4">
            Veja o nosso vídeo institucional
          </h2>
          <p className="max-w-2xl mx-auto font-body text-sm md:text-base text-foreground/70">
            Conheça a essência da Limousin em um vídeo institucional que traduz nosso compromisso com excelência,
            sofisticação e experiências inesquecíveis.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="relative max-w-5xl mx-auto"
        >
          <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-primary/40 via-primary/10 to-primary/40 opacity-60 blur-xl" />

          <div className="relative rounded-2xl bg-gradient-to-br from-background/95 via-background/90 to-background/95 border border-primary/20 shadow-elegant overflow-hidden">
            <div className="aspect-video w-full flex items-center justify-center bg-black/80">
              <video
                src={institutionalVideo}
                controls
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default InstitutionalVideo;

