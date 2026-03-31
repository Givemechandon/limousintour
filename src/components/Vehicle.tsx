import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Armchair, Music, Tv, Lightbulb, Sparkles, Crown, Refrigerator, CookingPot, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import vehicleExt1 from '@/assets/vehicle-exterior-1.jpeg';
import vehicleExt2 from '@/assets/vehicle-exterior-2.jpeg';
import vehicleExt3 from '@/assets/vehicle-exterior-3.jpeg';
import vehicleExt4 from '@/assets/vehicle-exterior-4.jpeg';
import vehicleInt1 from '@/assets/vehicle-interior-1.png';
import vehicleInt2 from '@/assets/vehicle-interior-2.png';
import vehicleInt3 from '@/assets/vehicle-interior-3.png';

const Vehicle = () => {
  const { t } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [currentSlide, setCurrentSlide] = useState(0);

  const images = [
    { src: vehicleExt1, alt: 'Limousin - Evento Premium' },
    { src: vehicleExt2, alt: 'Limousin - Sunset na Praia' },
    { src: vehicleExt3, alt: 'Limousin - Noite Elegante' },
    { src: vehicleExt4, alt: 'Limousin - Casamento' },
    { src: vehicleInt1, alt: 'Limousin - Interior Bancos e Iluminação' },
    { src: vehicleInt2, alt: 'Limousin - Interior Teto LED' },
    { src: vehicleInt3, alt: 'Limousin - Interior Telão e Som' },
  ];

  const features = [
    { icon: Armchair, label: t('vehicle.leather') },
    { icon: Music, label: t('vehicle.sound') },
    { icon: Tv, label: t('vehicle.screen') },
    { icon: Lightbulb, label: t('vehicle.lighting') },
    //{ icon: Sparkles, label: t('vehicle.carpet') },
    { icon: Crown, label: t('vehicle.finish') },
    { icon: Refrigerator, label: t('vehicle.minibar') },
    { icon: CookingPot, label: t('vehicle.microwave') },
  ];

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % images.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + images.length) % images.length);

  return (
    <section id="vehicle" className="py-24 md:py-32 bg-gradient-dark relative overflow-hidden">
      <div ref={ref} className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="divider-gold mx-auto mb-8" />
          <p className="font-body text-sm uppercase tracking-[0.3em] text-primary mb-4 flex items-center justify-center gap-2">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" xmlns="http://www.w3.org/2000/svg">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 2 L14.5 17 L12 12 Z" fill="currentColor" />
              <path d="M12 2 L9.5 17 L12 12 Z" fill="currentColor" />
              <path d="M2.7 16.5 L12 12 L9.5 17 Z" fill="currentColor" />
              <path d="M21.3 16.5 L12 12 L14.5 17 Z" fill="currentColor" />
            </svg>
            {t('vehicle.title')}
          </p>
          <h2 className="font-display text-3xl md:text-5xl text-foreground mb-4">
            {t('vehicle.subtitle')}
          </h2>
          <p className="font-display text-lg text-primary">
            {t('vehicle.capacity')}
          </p>
        </motion.div>

        {/* Vehicle Showcase */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image Carousel */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-sm shadow-elegant aspect-[16/10]">
              {images.map((image, index) => (
                <img
                  key={index}
                  src={image.src}
                  alt={image.alt}
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                    index === currentSlide ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              ))}
              <div className="absolute inset-0 border border-primary/20 rounded-sm" />

              {/* Navigation Arrows */}
              <button
                onClick={prevSlide}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-background/60 backdrop-blur-sm border border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 rounded-sm"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-background/60 backdrop-blur-sm border border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 rounded-sm"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Dots */}
            <div className="flex justify-center gap-2 mt-4">
              {images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentSlide ? 'bg-primary w-6' : 'bg-primary/30'
                  }`}
                />
              ))}
            </div>
          </motion.div>

          {/* Features */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="pt-12 lg:pt-0"
          >
            <div className="grid grid-cols-2 gap-6">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                    className="card-luxury p-6 group"
                  >
                    <Icon className="w-6 h-6 text-primary mb-3 group-hover:scale-110 transition-transform duration-300" />
                    <p className="font-body text-sm text-foreground/80 leading-relaxed">
                      {feature.label}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Vehicle;
