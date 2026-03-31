import { Instagram, Facebook } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { useLanguage } from "@/contexts/LanguageContext";
import logo from "@/assets/logo-limousin.png";

const Footer = () => {
  const { t } = useLanguage();

  const socialLinks = [
    {
      icon: Instagram,
      href: "https://www.instagram.com/limousin.tur/",
      label: "Instagram",
    },
    {
      icon: Facebook,
      href: "https://www.facebook.com/ls.limas.2025",
      label: "Facebook",
    },
    {
      icon: FaWhatsapp,
      href: "https://wa.me/5511934847878",
      label: "WhatsApp",
    },
  ];

  return (
    <footer className="py-16 bg-card border-t border-border relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center text-center">
          {/* Logo */}
          <img src={logo} alt="Limousin" className="h-32 w-auto mb-4" />

          {/* Brand Name */}
          <h3 className="font-brand text-3xl text-primary tracking-wider mb-2">
            Limousin
          </h3>

          {/* Slogan */}
          <p className="font-body text-sm text-foreground/60 italic mb-8">
            {t("hero.slogan")}
          </p>

          {/* Social Links */}
          <div className="flex gap-6 mb-8">
            {socialLinks.map((social, index) => {
              const Icon = social.icon;
              return (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-10 h-10 flex items-center justify-center border border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                >
                  <Icon className="w-4 h-4" />
                </a>
              );
            })}
          </div>

          {/* Divider */}
          <div className="divider-gold mb-8" />

          {/* Copyright */}
          <p className="font-body text-xs text-foreground/40 uppercase tracking-[0.15em]">
            © {new Date().getFullYear()} Limousin. {t("footer.rights")}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
