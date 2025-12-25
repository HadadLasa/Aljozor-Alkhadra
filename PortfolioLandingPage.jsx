import React, { useState } from 'react';
import { Globe, Sprout, Droplets, ShieldCheck, Package, Mail, MessageCircle, ChevronDown, Menu, X } from 'lucide-react';

const PortfolioLandingPage = () => {
  const [isArabic, setIsArabic] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const content = {
    en: {
      nav: {
        home: 'Home',
        about: 'About',
        products: 'Products',
        services: 'Services',
        contact: 'Contact'
      },
      hero: {
        title: 'ALjozor ALkhadra',
        subtitle: 'For Import and Export',
        tagline: 'Cultivating Growth Through Quality Agricultural Solutions',
        cta: 'Explore Our Products'
      },
      about: {
        title: 'About Us',
        description: 'ALjozor ALkhadra is a leading provider of premium agricultural products, specializing in the import and export of seeds, fertilizers, and pesticides. With operations spanning Sudan and international markets, we are committed to supporting sustainable agriculture and empowering farmers with the highest quality products.',
        mission: 'Our mission is to bridge global agricultural markets, delivering excellence in every shipment and fostering growth for farming communities worldwide.'
      },
      products: {
        title: 'Our Products',
        seeds: {
          title: 'Premium Seeds',
          description: 'High-quality seeds for various crops, carefully selected for optimal yield and disease resistance.'
        },
        fertilizers: {
          title: 'Advanced Fertilizers',
          description: 'Nutrient-rich fertilizers designed to enhance soil fertility and maximize crop productivity.'
        },
        pesticides: {
          title: 'Effective Pesticides',
          description: 'Safe and efficient pest control solutions that protect crops while maintaining environmental standards.'
        }
      },
      services: {
        title: 'Our Services',
        import: 'Global Import Services',
        export: 'Reliable Export Solutions',
        consulting: 'Agricultural Consulting',
        logistics: 'End-to-End Logistics'
      },
      contact: {
        title: 'Get In Touch',
        subtitle: 'Ready to grow your business with us?',
        whatsapp: 'WhatsApp',
        email: 'Email',
        location: 'Serving Sudan and Global Markets'
      },
      footer: {
        rights: '© 2024 ALjozor ALkhadra. All rights reserved.',
        tagline: 'Growing Together, Harvesting Success'
      }
    },
    ar: {
      nav: {
        home: 'الرئيسية',
        about: 'من نحن',
        products: 'المنتجات',
        services: 'الخدمات',
        contact: 'اتصل بنا'
      },
      hero: {
        title: 'الجزور الخضراء',
        subtitle: 'للتصدير والإستيراد',
        tagline: 'نزرع النمو من خلال حلول زراعية عالية الجودة',
        cta: 'استكشف منتجاتنا'
      },
      about: {
        title: 'من نحن',
        description: 'الجزور الخضراء هي شركة رائدة في توفير المنتجات الزراعية عالية الجودة، متخصصة في استيراد وتصدير البذور والأسمدة والمبيدات الحشرية. مع عملياتنا التي تمتد عبر السودان والأسواق الدولية، نحن ملتزمون بدعم الزراعة المستدامة وتمكين المزارعين بأفضل المنتجات.',
        mission: 'مهمتنا هي ربط أسواق الزراعة العالمية، وتقديم التميز في كل شحنة وتعزيز النمو للمجتمعات الزراعية في جميع أنحاء العالم.'
      },
      products: {
        title: 'منتجاتنا',
        seeds: {
          title: 'بذور ممتازة',
          description: 'بذور عالية الجودة لمختلف المحاصيل، مختارة بعناية للحصول على أفضل إنتاجية ومقاومة للأمراض.'
        },
        fertilizers: {
          title: 'أسمدة متطورة',
          description: 'أسمدة غنية بالمغذيات مصممة لتعزيز خصوبة التربة وزيادة إنتاجية المحاصيل.'
        },
        pesticides: {
          title: 'مبيدات فعالة',
          description: 'حلول آمنة وفعالة لمكافحة الآفات تحمي المحاصيل مع الحفاظ على المعايير البيئية.'
        }
      },
      services: {
        title: 'خدماتنا',
        import: 'خدمات الاستيراد العالمية',
        export: 'حلول التصدير الموثوقة',
        consulting: 'الاستشارات الزراعية',
        logistics: 'الخدمات اللوجستية الشاملة'
      },
      contact: {
        title: 'تواصل معنا',
        subtitle: 'هل أنت مستعد لتنمية عملك معنا؟',
        whatsapp: 'واتساب',
        email: 'البريد الإلكتروني',
        location: 'نخدم السودان والأسواق العالمية'
      },
      footer: {
        rights: '© 2024 الجزور الخضراء. جميع الحقوق محفوظة.',
        tagline: 'ننمو معاً، نحصد النجاح'
      }
    }
  };

  const t = content[isArabic ? 'ar' : 'en'];
  const dir = isArabic ? 'rtl' : 'ltr';

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-pink-50`} dir={dir}>
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <Sprout className="w-8 h-8 text-green-600" />
              <div className={`font-bold text-lg ${isArabic ? 'text-right' : 'text-left'}`}>
                <div className="text-green-700">{isArabic ? 'الجزور الخضراء' : 'ALjozor ALkhadra'}</div>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-6">
              <button onClick={() => scrollToSection('home')} className="text-gray-700 hover:text-green-600 transition">{t.nav.home}</button>
              <button onClick={() => scrollToSection('about')} className="text-gray-700 hover:text-green-600 transition">{t.nav.about}</button>
              <button onClick={() => scrollToSection('products')} className="text-gray-700 hover:text-green-600 transition">{t.nav.products}</button>
              <button onClick={() => scrollToSection('services')} className="text-gray-700 hover:text-green-600 transition">{t.nav.services}</button>
              <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-green-600 transition">{t.nav.contact}</button>
              <button 
                onClick={() => setIsArabic(!isArabic)}
                className="flex items-center gap-1 px-4 py-2 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-full hover:shadow-lg transition"
              >
                <Globe className="w-4 h-4" />
                {isArabic ? 'EN' : 'AR'}
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 space-y-3">
              <button onClick={() => scrollToSection('home')} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-green-50 rounded">{t.nav.home}</button>
              <button onClick={() => scrollToSection('about')} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-green-50 rounded">{t.nav.about}</button>
              <button onClick={() => scrollToSection('products')} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-green-50 rounded">{t.nav.products}</button>
              <button onClick={() => scrollToSection('services')} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-green-50 rounded">{t.nav.services}</button>
              <button onClick={() => scrollToSection('contact')} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-green-50 rounded">{t.nav.contact}</button>
              <button 
                onClick={() => { setIsArabic(!isArabic); setMobileMenuOpen(false); }}
                className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-full"
              >
                <Globe className="w-4 h-4" />
                {isArabic ? 'English' : 'العربية'}
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-block mb-6 px-6 py-3 bg-white/80 backdrop-blur-sm rounded-full shadow-lg">
            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-green-600 via-blue-600 to-pink-500 bg-clip-text text-transparent">
              {t.hero.title}
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mt-2">{t.hero.subtitle}</p>
          </div>
          <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-3xl mx-auto">
            {t.hero.tagline}
          </p>
          <button 
            onClick={() => scrollToSection('products')}
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-green-500 via-blue-500 to-pink-500 text-white rounded-full text-lg font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300"
          >
            {t.hero.cta}
            <ChevronDown className="w-5 h-5 animate-bounce" />
          </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-white/60 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
            {t.about.title}
          </h2>
          <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
            <p className="text-center max-w-4xl mx-auto">{t.about.description}</p>
            <div className="mt-8 p-6 bg-gradient-to-r from-green-100 to-blue-100 rounded-2xl shadow-lg">
              <p className="text-center italic font-medium">{t.about.mission}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
            {t.products.title}
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Seeds Card */}
            <div className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105">
              <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform">
                <Sprout className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">{t.products.seeds.title}</h3>
              <p className="text-gray-600">{t.products.seeds.description}</p>
            </div>

            {/* Fertilizers Card */}
            <div className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform">
                <Droplets className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">{t.products.fertilizers.title}</h3>
              <p className="text-gray-600">{t.products.fertilizers.description}</p>
            </div>

            {/* Pesticides Card */}
            <div className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-400 to-pink-600 rounded-full flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform">
                <ShieldCheck className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">{t.products.pesticides.title}</h3>
              <p className="text-gray-600">{t.products.pesticides.description}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 bg-white/60 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
            {t.services.title}
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex items-center gap-4 p-6 bg-gradient-to-r from-green-100 to-green-50 rounded-xl shadow hover:shadow-lg transition">
              <Package className="w-12 h-12 text-green-600" />
              <span className="text-xl font-semibold text-gray-800">{t.services.import}</span>
            </div>
            <div className="flex items-center gap-4 p-6 bg-gradient-to-r from-blue-100 to-blue-50 rounded-xl shadow hover:shadow-lg transition">
              <Globe className="w-12 h-12 text-blue-600" />
              <span className="text-xl font-semibold text-gray-800">{t.services.export}</span>
            </div>
            <div className="flex items-center gap-4 p-6 bg-gradient-to-r from-pink-100 to-pink-50 rounded-xl shadow hover:shadow-lg transition">
              <Sprout className="w-12 h-12 text-pink-600" />
              <span className="text-xl font-semibold text-gray-800">{t.services.consulting}</span>
            </div>
            <div className="flex items-center gap-4 p-6 bg-gradient-to-r from-purple-100 to-purple-50 rounded-xl shadow hover:shadow-lg transition">
              <ShieldCheck className="w-12 h-12 text-purple-600" />
              <span className="text-xl font-semibold text-gray-800">{t.services.logistics}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
            {t.contact.title}
          </h2>
          <p className="text-xl text-gray-600 mb-12">{t.contact.subtitle}</p>
          
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <a 
              href="https://wa.me/971562938111"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 p-6 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300"
            >
              <MessageCircle className="w-6 h-6" />
              <div className={isArabic ? 'text-right' : 'text-left'}>
                <div className="font-semibold">{t.contact.whatsapp}</div>
                <div className="text-sm opacity-90">+971562938111</div>
              </div>
            </a>

            <a 
              href="mailto:aljozorkhad@gmail.com"
              className="flex items-center justify-center gap-3 p-6 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300"
            >
              <Mail className="w-6 h-6" />
              <div className={isArabic ? 'text-right' : 'text-left'}>
                <div className="font-semibold">{t.contact.email}</div>
                <div className="text-sm opacity-90">aljozorkhad@gmail.com</div>
              </div>
            </a>
          </div>

          <p className="text-gray-600 flex items-center justify-center gap-2">
            <Globe className="w-5 h-5" />
            {t.contact.location}
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-green-800 via-blue-800 to-pink-800 text-white py-8 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sprout className="w-8 h-8" />
            <span className="text-xl font-bold">{isArabic ? 'الجزور الخضراء' : 'ALjozor ALkhadra'}</span>
          </div>
          <p className="text-sm opacity-90 mb-2">{t.footer.tagline}</p>
          <p className="text-xs opacity-75">{t.footer.rights}</p>
        </div>
      </footer>
    </div>
  );
};

export default PortfolioLandingPage;