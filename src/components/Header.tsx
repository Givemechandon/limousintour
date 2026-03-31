import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Globe } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import logo from '@/assets/logo-limousin.png';

const languages = [
  { code: 'pt-BR', label: 'Português (BR)', flag: '🇧🇷' },
  { code: 'es-AR', label: 'Español (AR)', flag: '🇦🇷' },
  { code: 'es-CL', label: 'Español (CL)', flag: '🇨🇱' },
  { code: 'es-UY', label: 'Español (UY)', flag: '🇺🇾' },
  { code: 'en', label: 'English', flag: '🇺🇸' },
] as const;

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  const currentLang = languages.find(l => l.code === language);

  const navItems = [
    { href: '#home', label: t('nav.home') },
    { href: '#vehicle', label: t('nav.vehicle') },
    { href: '#experiences', label: t('nav.experiences') },
    { href: '#contact', label: t('nav.contact') },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3 group">
            <img src={logo} alt="Limousin" className="h-24 w-auto" />
            <span className="font-brand text-3xl text-primary tracking-wider">
              Limousin
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-body text-sm uppercase tracking-[0.15em] text-foreground/70 hover:text-primary transition-colors duration-300"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Language Selector & CTA */}
          <div className="hidden md:flex items-center gap-6">
            {/* Language Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsLangOpen(!isLangOpen)}
                className="flex items-center gap-2 px-3 py-2 text-sm text-foreground/70 hover:text-primary transition-colors"
              >
                <Globe className="w-4 h-4" />
                <span>{currentLang?.flag}</span>
              </button>

              <AnimatePresence>
                {isLangOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute right-0 top-full mt-2 bg-card border border-border rounded-sm shadow-elegant overflow-hidden"
                  >
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          setLanguage(lang.code);
                          setIsLangOpen(false);
                        }}
                        className={`flex items-center gap-3 w-full px-4 py-3 text-left text-sm hover:bg-muted transition-colors ${
                          language === lang.code ? 'text-primary' : 'text-foreground/70'
                        }`}
                      >
                        <span>{lang.flag}</span>
                        <span className="font-body">{lang.label}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <a href="#contact" className="btn-luxury text-xs">
              {t('hero.cta')}
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-foreground"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden overflow-hidden"
            >
              <nav className="flex flex-col gap-4 py-6">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="font-body text-sm uppercase tracking-[0.15em] text-foreground/70 hover:text-primary transition-colors"
                  >
                    {item.label}
                  </a>
                ))}

                {/* Mobile Language Selector */}
                <div className="flex gap-2 pt-4 border-t border-border">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setLanguage(lang.code);
                        setIsMenuOpen(false);
                      }}
                      className={`px-3 py-2 text-xl ${
                        language === lang.code ? 'opacity-100' : 'opacity-50'
                      }`}
                    >
                      {lang.flag}
                    </button>
                  ))}
                </div>

                <a
                  href="#contact"
                  onClick={() => setIsMenuOpen(false)}
                  className="btn-luxury text-xs text-center mt-4"
                >
                  {t('hero.cta')}
                </a>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Header;
