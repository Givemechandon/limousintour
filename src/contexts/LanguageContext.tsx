import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'pt-BR' | 'es-AR' | 'es-CL' | 'es-UY' | 'en';

interface Translations {
  [key: string]: {
    [lang in Language]: string;
  };
}

const translations: Translations = {
  // Navigation
  'nav.home': {
    'pt-BR': 'Início',
    'es-AR': 'Inicio',
    'es-CL': 'Inicio',
    'es-UY': 'Inicio',
    'en': 'Home',
  },
  'nav.vehicle': {
    'pt-BR': 'O Veículo',
    'es-AR': 'El Vehículo',
    'es-CL': 'El Vehículo',
    'es-UY': 'El Vehículo',
    'en': 'The Vehicle',
  },
  'nav.experiences': {
    'pt-BR': 'Experiências',
    'es-AR': 'Experiencias',
    'es-CL': 'Experiencias',
    'es-UY': 'Experiencias',
    'en': 'Experiences',
  },
  'nav.contact': {
    'pt-BR': 'Contato',
    'es-AR': 'Contacto',
    'es-CL': 'Contacto',
    'es-UY': 'Contacto',
    'en': 'Contact',
  },
  
  // Hero
  'hero.slogan': {
    'pt-BR': 'Conduzindo experiências, Criando memórias.',
    'es-AR': 'Conduciendo experiencias, Creando memorias.',
    'es-CL': 'Conduciendo experiencias, Creando memorias.',
    'es-UY': 'Conduciendo experiencias, Creando memorias.',
    'en': 'Driving experiences, Creating memories.',
  },
  'hero.subtitle': {
    'pt-BR': 'Transporte executivo premium e experiências de luxo exclusivas em Santa Catarina, Rio Grande do Sul, Argentina, Chile e Uruguai.',
    'es-AR': 'Transporte ejecutivo premium y experiencias de lujo exclusivas en Santa Catarina, Rio Grande do Sul, Argentina, Chile y Uruguay.',
    'es-CL': 'Transporte ejecutivo premium y experiencias de lujo exclusivas en Santa Catarina, Rio Grande do Sul, Argentina, Chile y Uruguay.',
    'es-UY': 'Transporte ejecutivo premium y experiencias de lujo exclusivas en Santa Catarina, Rio Grande do Sul, Argentina, Chile y Uruguay.',
    'en': 'Premium executive transport and exclusive luxury experiences in Santa Catarina, Rio Grande do Sul, Argentina, Chile and Uruguay.',
  },
  'hero.cta': {
    'pt-BR': 'Agendar Experiência Premium',
    'es-AR': 'Agendar Experiencia Premium',
    'es-CL': 'Agendar Experiencia Premium',
    'es-UY': 'Agendar Experiencia Premium',
    'en': 'Book Premium Experience',
  },
  'hero.cta.secondary': {
  'pt-BR': 'Veja nosso vídeo institucional!',
  'es-AR': '¡Mira nuestro video institucional!',
  'es-CL': '¡Mira nuestro video institucional!',
  'es-UY': '¡Mira nuestro video institucional!',
  'en': 'Watch our institutional video!',
},

  // Value Proposition
  'value.title': {
    'pt-BR': 'A Excelência em Cada Detalhe',
    'es-AR': 'La Excelencia en Cada Detalle',
    'es-CL': 'La Excelencia en Cada Detalle',
    'es-UY': 'La Excelencia en Cada Detalle',
    'en': 'Excellence in Every Detail',
  },
  'value.description': {
    'pt-BR': 'A Limousin redefine o conceito de transporte executivo em Santa Catarina, Rio Grande do Sul, Argentina, Chile e Uruguai. Oferecemos mais do que deslocamento — proporcionamos experiências memoráveis com o mais alto padrão de conforto, segurança e sofisticação.',
    'es-AR': 'Limousin redefine el concepto de transporte ejecutivo en Santa Catarina, Rio Grande do Sul, Argentina, Chile y Uruguay. Ofrecemos más que traslado — proporcionamos experiencias memorables con el más alto estándar de confort, seguridad y sofisticación.',
    'es-CL': 'Limousin redefine el concepto de transporte ejecutivo en Santa Catarina, Rio Grande do Sul, Argentina, Chile y Uruguay. Ofrecemos más que traslado — proporcionamos experiencias memorables con el más alto estándar de confort, seguridad y sofisticación.',
    'es-UY': 'Limousin redefine el concepto de transporte ejecutivo en Santa Catarina, Rio Grande do Sul, Argentina, Chile y Uruguay. Ofrecemos más que traslado — proporcionamos experiencias memorables con el más alto estándar de confort, seguridad y sofisticación.',
    'en': 'Limousin redefines the concept of executive transport in Santa Catarina, Rio Grande do Sul, Argentina, Chile and Uruguay. We offer more than transportation — we provide memorable experiences with the highest standards of comfort, safety and sophistication.',
  },

  // Vehicle
  'vehicle.title': {
    'pt-BR': 'Mercedes Sprinter 517 CDI Executiva',
    'es-AR': 'Mercedes Sprinter 517 CDI Ejecutiva',
    'es-CL': 'Mercedes Sprinter 517 CDI Ejecutiva',
    'es-UY': 'Mercedes Sprinter 517 CDI Ejecutiva',
    'en': 'Mercedes Sprinter 517 CDI Executive',
  },
  'vehicle.subtitle': {
    'pt-BR': 'O Ápice do Conforto Sobre Rodas',
    'es-AR': 'El Ápice del Confort Sobre Ruedas',
    'es-CL': 'El Ápice del Confort Sobre Ruedas',
    'es-UY': 'El Ápice del Confort Sobre Ruedas',
    'en': 'The Pinnacle of Comfort on Wheels',
  },
  'vehicle.capacity': {
    'pt-BR': '17 Lugares',
    'es-AR': '17 Asientos',
    'es-CL': '17 Asientos',
    'es-UY': '17 Asientos',
    'en': '17 Seats',
  },
  'vehicle.leather': {
    'pt-BR': 'Bancos de Couro Premium',
    'es-AR': 'Asientos de Cuero Premium',
    'es-CL': 'Asientos de Cuero Premium',
    'es-UY': 'Asientos de Cuero Premium',
    'en': 'Premium Leather Seats',
  },
  'vehicle.sound': {
    'pt-BR': 'Sistema de Som de Alto Padrão',
    'es-AR': 'Sistema de Sonido de Alta Gama',
    'es-CL': 'Sistema de Sonido de Alta Gama',
    'es-UY': 'Sistema de Sonido de Alta Gama',
    'en': 'High-End Sound System',
  },
  'vehicle.screen': {
    'pt-BR': 'Telão Interno',
    'es-AR': 'Pantalla Interior',
    'es-CL': 'Pantalla Interior',
    'es-UY': 'Pantalla Interior',
    'en': 'Interior Screen',
  },
  'vehicle.lighting': {
    'pt-BR': 'Iluminação Ambiente Sofisticada',
    'es-AR': 'Iluminación Ambiental Sofisticada',
    'es-CL': 'Iluminación Ambiental Sofisticada',
    'es-UY': 'Iluminación Ambiental Sofisticada',
    'en': 'Sophisticated Ambient Lighting',
  },
  'vehicle.carpet': {
    'pt-BR': 'Tapete Premium',
    'es-AR': 'Alfombra Premium',
    'es-CL': 'Alfombra Premium',
    'es-UY': 'Alfombra Premium',
    'en': 'Premium Carpet',
  },
  'vehicle.finish': {
    'pt-BR': 'Acabamentos de Luxo',
    'es-AR': 'Acabados de Lujo',
    'es-CL': 'Acabados de Lujo',
    'es-UY': 'Acabados de Lujo',
    'en': 'Luxury Finishes',
  },
  'vehicle.minibar': {
    'pt-BR': 'Frigobar',
    'es-AR': 'Minibar',
    'es-CL': 'Minibar',
    'es-UY': 'Minibar',
    'en': 'Minibar',
  },
  'vehicle.microwave': {
    'pt-BR': 'Microondas',
    'es-AR': 'Microondas',
    'es-CL': 'Microondas',
    'es-UY': 'Microondas',
    'en': 'Microwave',
  },

  // Experiences
  'experiences.title': {
    'pt-BR': 'Experiências Exclusivas',
    'es-AR': 'Experiencias Exclusivas',
    'es-CL': 'Experiencias Exclusivas',
    'es-UY': 'Experiencias Exclusivas',
    'en': 'Exclusive Experiences',
  },
  'experiences.subtitle': {
    'pt-BR': 'Momentos que se Transformam em Memórias Eternas',
    'es-AR': 'Momentos que se Transforman en Memorias Eternas',
    'es-CL': 'Momentos que se Transforman en Memorias Eternas',
    'es-UY': 'Momentos que se Transforman en Memorias Eternas',
    'en': 'Moments that Become Eternal Memories',
  },
  'experiences.excursions.title': {
    'pt-BR': 'Excursões Premium',
    'es-AR': 'Excursiones Premium',
    'es-CL': 'Excursiones Premium',
    'es-UY': 'Excursiones Premium',
    'en': 'Premium Excursions',
  },
  'experiences.excursions.desc': {
    'pt-BR': 'Viagens exclusivas para destinos selecionados com todo o conforto que você merece.',
    'es-AR': 'Viajes exclusivos a destinos seleccionados con todo el confort que usted merece.',
    'es-CL': 'Viajes exclusivos a destinos seleccionados con todo el confort que usted merece.',
    'es-UY': 'Viajes exclusivos a destinos seleccionados con todo el confort que usted merece.',
    'en': 'Exclusive trips to selected destinations with all the comfort you deserve.',
  },
  'experiences.sunset.title': {
    'pt-BR': 'City Tour Floripa',
    'es-AR': 'City Tour Floripa',
    'es-CL': 'City Tour Floripa',
    'es-UY': 'City Tour Floripa',
    'en': 'City Tour Floripa',
  },
  'experiences.sunset.subtitle': {
    'pt-BR': 'Sunset Party',
    'es-AR': 'Sunset Party',
    'es-CL': 'Sunset Party',
    'es-UY': 'Sunset Party',
    'en': 'Sunset Party',
  },
  'experiences.sunset.desc': {
  'pt-BR': 'Descubra a magia de Floripa e aprecie o espetáculo de um sunset incrível com muita música eletrônica.',
  'es-AR': 'Descubra la magia de Floripa y disfrute del espectáculo de un atardecer increíble con mucha música electrónica.',
  'es-CL': 'Descubra la magia de Floripa y disfrute del espectáculo de un atardecer increíble con mucha música electrónica.',
  'es-UY': 'Descubra la magia de Floripa y disfrute del espectáculo de un atardecer increíble con mucha música electrónica.',
  'en': 'Discover the magic of Floripa and enjoy the spectacle of an incredible sunset with lots of electronic music.',
},
  'experiences.transfers.title': {
    'pt-BR': 'Transfers de Luxo',
    'es-AR': 'Transfers de Lujo',
    'es-CL': 'Transfers de Lujo',
    'es-UY': 'Transfers de Lujo',
    'en': 'Luxury Transfers',
  },
  'experiences.transfers.desc': {
    'pt-BR': 'Deslocamento executivo para aeroportos, eventos e compromissos importantes.',
    'es-AR': 'Traslado ejecutivo a aeropuertos, eventos y compromisos importantes.',
    'es-CL': 'Traslado ejecutivo a aeropuertos, eventos y compromisos importantes.',
    'es-UY': 'Traslado ejecutivo a aeropuertos, eventos y compromisos importantes.',
    'en': 'Executive transportation to airports, events and important appointments.',
  },
  'experiences.international.title': {
    'pt-BR': 'Viagens Internacionais',
    'es-AR': 'Viajes Internacionales',
    'es-CL': 'Viajes Internacionales',
    'es-UY': 'Viajes Internacionales',
    'en': 'International Trips',
  },
  'experiences.international.desc': {
    'pt-BR': 'Aventuras personalizadas pela Argentina, Chile e Uruguai com todo o suporte.',
    'es-AR': 'Aventuras personalizadas por Argentina, Chile y Uruguay con todo el soporte.',
    'es-CL': 'Aventuras personalizadas por Argentina, Chile y Uruguay con todo el soporte.',
    'es-UY': 'Aventuras personalizadas por Argentina, Chile y Uruguay con todo el soporte.',
    'en': 'Personalized adventures through Argentina, Chile and Uruguay with full support.',
  },

  // Audience
  'audience.title': {
    'pt-BR': 'Para Quem Valoriza o Extraordinário',
    'es-AR': 'Para Quienes Valoran lo Extraordinario',
    'es-CL': 'Para Quienes Valoran lo Extraordinario',
    'es-UY': 'Para Quienes Valoran lo Extraordinario',
    'en': 'For Those Who Value the Extraordinary',
  },
  'audience.b2b.title': {
    'pt-BR': 'Empresas & Executivos',
    'es-AR': 'Empresas & Ejecutivos',
    'es-CL': 'Empresas & Ejecutivos',
    'es-UY': 'Empresas & Ejecutivos',
    'en': 'Companies & Executives',
  },
  'audience.b2b.desc': {
    'pt-BR': 'Eventos corporativos, transporte de executivos e experiências empresariais de alto padrão.',
    'es-AR': 'Eventos corporativos, transporte de ejecutivos y experiencias empresariales de alto nivel.',
    'es-CL': 'Eventos corporativos, transporte de ejecutivos y experiencias empresariales de alto nivel.',
    'es-UY': 'Eventos corporativos, transporte de ejecutivos y experiencias empresariales de alto nivel.',
    'en': 'Corporate events, executive transport and high-end business experiences.',
  },
  'audience.b2c.title': {
    'pt-BR': 'Clientes Premium',
    'es-AR': 'Clientes Premium',
    'es-CL': 'Clientes Premium',
    'es-UY': 'Clientes Premium',
    'en': 'Premium Clients',
  },
  'audience.b2c.desc': {
    'pt-BR': 'Turismo de luxo, celebrações exclusivas e experiências privadas inesquecíveis.',
    'es-AR': 'Turismo de lujo, celebraciones exclusivas y experiencias privadas inolvidables.',
    'es-CL': 'Turismo de lujo, celebraciones exclusivas y experiencias privadas inolvidables.',
    'es-UY': 'Turismo de lujo, celebraciones exclusivas y experiencias privadas inolvidables.',
    'en': 'Luxury tourism, exclusive celebrations and unforgettable private experiences.',
  },

  // Contact Form
  'contact.title': {
    'pt-BR': 'Viva a Experiência',
    'es-AR': 'Viva la Experiencia',
    'es-CL': 'Viva la Experiencia',
    'es-UY': 'Viva la Experiencia',
    'en': 'Live the Experience',
  },
  'contact.subtitle': {
    'pt-BR': 'Entre em contato e descubra como podemos transformar sua próxima viagem.',
    'es-AR': 'Contáctenos y descubra cómo podemos transformar su próximo viaje.',
    'es-CL': 'Contáctenos y descubra cómo podemos transformar su próximo viaje.',
    'es-UY': 'Contáctenos y descubra cómo podemos transformar su próximo viaje.',
    'en': 'Get in touch and discover how we can transform your next trip.',
  },
  'contact.name': {
    'pt-BR': 'Nome Completo',
    'es-AR': 'Nombre Completo',
    'es-CL': 'Nombre Completo',
    'es-UY': 'Nombre Completo',
    'en': 'Full Name',
  },
  'contact.whatsapp': {
    'pt-BR': 'WhatsApp',
    'es-AR': 'WhatsApp',
    'es-CL': 'WhatsApp',
    'es-UY': 'WhatsApp',
    'en': 'WhatsApp',
  },
  'contact.email': {
    'pt-BR': 'E-mail',
    'es-AR': 'E-mail',
    'es-CL': 'E-mail',
    'es-UY': 'E-mail',
    'en': 'Email',
  },
  'contact.service': {
    'pt-BR': 'Tipo de Serviço',
    'es-AR': 'Tipo de Servicio',
    'es-CL': 'Tipo de Servicio',
    'es-UY': 'Tipo de Servicio',
    'en': 'Service Type',
  },
  'contact.service.select': {
    'pt-BR': 'Selecione o serviço desejado',
    'es-AR': 'Seleccione el servicio deseado',
    'es-CL': 'Seleccione el servicio deseado',
    'es-UY': 'Seleccione el servicio deseado',
    'en': 'Select the desired service',
  },
  'contact.service.excursion': {
    'pt-BR': 'Excursão Premium',
    'es-AR': 'Excursión Premium',
    'es-CL': 'Excursión Premium',
    'es-UY': 'Excursión Premium',
    'en': 'Premium Excursion',
  },
  'contact.service.sunset': {
    'pt-BR': 'Sunset Party',
    'es-AR': 'Sunset Party',
    'es-CL': 'Sunset Party',
    'es-UY': 'Sunset Party',
    'en': 'Sunset Party',
  },
  'contact.service.transfer': {
    'pt-BR': 'Transfer de Luxo',
    'es-AR': 'Transfer de Lujo',
    'es-CL': 'Transfer de Lujo',
    'es-UY': 'Transfer de Lujo',
    'en': 'Luxury Transfer',
  },
  'contact.service.international': {
    'pt-BR': 'Viagem Internacional',
    'es-AR': 'Viaje Internacional',
    'es-CL': 'Viaje Internacional',
    'es-UY': 'Viaje Internacional',
    'en': 'International Trip',
  },
  'contact.service.corporate': {
    'pt-BR': 'Evento Corporativo',
    'es-AR': 'Evento Corporativo',
    'es-CL': 'Evento Corporativo',
    'es-UY': 'Evento Corporativo',
    'en': 'Corporate Event',
  },
  'contact.service.private': {
    'pt-BR': 'Experiência Privada',
    'es-AR': 'Experiencia Privada',
    'es-CL': 'Experiencia Privada',
    'es-UY': 'Experiencia Privada',
    'en': 'Private Experience',
  },
  'contact.cta': {
    'pt-BR': 'Viva a Experiência Limousin',
    'es-AR': 'Viva la Experiencia Limousin',
    'es-CL': 'Viva la Experiencia Limousin',
    'es-UY': 'Viva la Experiencia Limousin',
    'en': 'Live the Limousin Experience',
  },

  // Footer
  'footer.rights': {
    'pt-BR': 'Todos os direitos reservados.',
    'es-AR': 'Todos los derechos reservados.',
    'es-CL': 'Todos los derechos reservados.',
    'es-UY': 'Todos los derechos reservados.',
    'en': 'All rights reserved.',
  },

  // Coverage
  'coverage.title': {
    'pt-BR': 'Cobertura',
    'es-AR': 'Cobertura',
    'es-CL': 'Cobertura',
    'es-UY': 'Cobertura',
    'en': 'Coverage',
  },
  'coverage.countries': {
    'pt-BR': 'Brasil • Argentina • Chile • Uruguai',
    'es-AR': 'Brasil • Argentina • Chile • Uruguay',
    'es-CL': 'Brasil • Argentina • Chile • Uruguay',
    'es-UY': 'Brasil • Argentina • Chile • Uruguay',
    'en': 'Brazil • Argentina • Chile • Uruguay',
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('pt-BR');

  const t = (key: string): string => {
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
