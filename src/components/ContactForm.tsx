import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Send } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useToast } from '@/hooks/use-toast';

const ContactForm = () => {
  const { t } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: '',
    whatsapp: '',
    email: '',
    service: '',
  });

  const services = [
    { value: 'excursion', label: t('contact.service.excursion') },
    { value: 'sunset', label: t('contact.service.sunset') },
    { value: 'transfer', label: t('contact.service.transfer') },
    { value: 'international', label: t('contact.service.international') },
    { value: 'corporate', label: t('contact.service.corporate') },
    { value: 'private', label: t('contact.service.private') },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate inputs
    if (!formData.name.trim() || formData.name.length > 100) {
      toast({
        title: 'Erro',
        description: 'Por favor, insira um nome válido.',
        variant: 'destructive',
      });
      return;
    }

    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      toast({
        title: 'Erro',
        description: 'Por favor, insira um e-mail válido.',
        variant: 'destructive',
      });
      return;
    }

    // Build WhatsApp message
    const message = encodeURIComponent(
      `Olá! Meu nome é ${formData.name}.\n\n` +
      `E-mail: ${formData.email}\n` +
      `WhatsApp: ${formData.whatsapp}\n` +
      `Serviço de interesse: ${services.find(s => s.value === formData.service)?.label || 'Não especificado'}\n\n` +
      `Gostaria de saber mais sobre as experiências da Limousin.`
    );

    window.open(`https://wa.me/5511934847878?text=${message}`, '_blank');

    toast({
      title: 'Redirecionando para WhatsApp',
      description: 'Você será redirecionado para iniciar a conversa.',
    });
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-background relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      
      <div ref={ref} className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <div className="divider-gold mx-auto mb-8" />
            <h2 className="font-display text-3xl md:text-5xl text-foreground mb-4">
              {t('contact.title')}
            </h2>
            <p className="font-body text-lg text-foreground/70">
              {t('contact.subtitle')}
            </p>
          </motion.div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            <div>
              <label className="block font-body text-sm uppercase tracking-[0.15em] text-foreground/70 mb-2">
                {t('contact.name')}
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="input-luxury"
                required
                maxLength={100}
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block font-body text-sm uppercase tracking-[0.15em] text-foreground/70 mb-2">
                  {t('contact.whatsapp')}
                </label>
                <input
                  type="tel"
                  value={formData.whatsapp}
                  onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                  className="input-luxury"
                  placeholder="+55 11 99999-9999"
                  maxLength={20}
                />
              </div>

              <div>
                <label className="block font-body text-sm uppercase tracking-[0.15em] text-foreground/70 mb-2">
                  {t('contact.email')}
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="input-luxury"
                  required
                  maxLength={255}
                />
              </div>
            </div>

            <div>
              <label className="block font-body text-sm uppercase tracking-[0.15em] text-foreground/70 mb-2">
                {t('contact.service')}
              </label>
              <select
                value={formData.service}
                onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                className="input-luxury appearance-none cursor-pointer"
              >
                <option value="">{t('contact.service.select')}</option>
                {services.map((service) => (
                  <option key={service.value} value={service.value}>
                    {service.label}
                  </option>
                ))}
              </select>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="btn-luxury w-full flex items-center justify-center gap-3"
            >
              <span>{t('contact.cta')}</span>
              <Send className="w-4 h-4" />
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
