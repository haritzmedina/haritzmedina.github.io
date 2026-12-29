export const SIMPLE_BTC_LANGS = ['en', 'es', 'eu'] as const

export type SimpleBtcLang = (typeof SIMPLE_BTC_LANGS)[number]

export const SIMPLE_BTC_DEFAULT_LANG: SimpleBtcLang = 'en'

export const SIMPLE_BTC_LANG_OPTIONS: Array<{
  value: SimpleBtcLang
  label: string
}> = [
  { value: 'en', label: 'English' },
  { value: 'es', label: 'Español' },
  { value: 'eu', label: 'Euskara' }
]

export const SIMPLE_BTC_FEATURE_ICONS = ['⚡', '📱', '🛡️'] as const

export interface SimpleBtcFeature {
  title: string
  desc: string
}

export interface SimpleBtcTranslation {
  pageTitle: string
  pageDescription: string
  ogImageAlt: string
  brandAria: string
  navAria: string
  navProjects: string
  navGallery: string
  navFeatures: string
  navDownload: string
  navPrivacy: string
  navAbout: string
  menuOpenAria: string
  menuCloseAria: string
  langSelectAria: string
  footerNavAria: string
  footerPrivacy: string
  footerProjects: string
  footerContact: string
  footerAiNote: string
  carouselPrev: string
  carouselNext: string
  closePreview: string
  gallery: {
    title: string
    items: Array<{ title: string; desc: string; alt: string }>
  }
  hero: {
    badge: string
    titleStart: string
    titleAccent: string
    subtitle: string
    ctaPrimary: string
    ctaSecondary: string
    imageAlt: string
  }
  features: {
    kicker: string
    title: string
    items: SimpleBtcFeature[]
  }
  download: {
    kicker: string
    title: string
    subtitle: string
    statusLabel: string
    cardTitle: string
    cardDesc: string
    cta: string
  }
}

export const SIMPLE_BTC_TRANSLATIONS: Record<
  SimpleBtcLang,
  SimpleBtcTranslation
> = {
  en: {
    pageTitle: 'SimpleBTC - Seamless Bitcoin & Lightning Wallet',
    pageDescription:
      'SimpleBTC is a minimalist, non-custodial Bitcoin and Lightning Network wallet designed with the ease and simplicity of everyday mobile payment apps.',
    ogImageAlt:
      'SimpleBTC feature graphic showing the Bitcoin and Lightning wallet interface',
    brandAria: 'SimpleBTC, home',
    navAria: 'Main navigation',
    navProjects: 'Projects',
    navGallery: 'Screenshots',
    navFeatures: 'Features',
    navDownload: 'Download',
    navPrivacy: 'Privacy',
    navAbout: 'About',
    menuOpenAria: 'Open menu',
    menuCloseAria: 'Close menu',
    langSelectAria: 'Language',
    footerNavAria: 'Footer navigation',
    footerPrivacy: 'Privacy Policy',
    footerProjects: 'More projects by the developer',
    footerContact: 'Contact',
    footerAiNote: 'Translations made with AI.',
    carouselPrev: 'Previous screenshot',
    carouselNext: 'Next screenshot',
    closePreview: 'Close preview',
    gallery: {
      title: 'A clean wallet in every detail',
      items: [
        {
          title: 'Unified balance',
          desc: 'Check your balance in euros or satoshis with a single tap.',
          alt: 'SimpleBTC home screen with the unified balance in euros'
        },
        {
          title: 'Instant balance in sats',
          desc: 'Switch between EUR and satoshis instantly without losing context.',
          alt: 'SimpleBTC wallet balance displayed in satoshis'
        },
        {
          title: 'Send and receive instantly',
          desc: 'Pay with Lightning or on-chain from one clean, familiar interface.',
          alt: 'SimpleBTC screen with send and receive actions and recent transactions'
        },
        {
          title: 'Clear transaction history',
          desc: 'Recent payments show both fiat and satoshi amounts at a glance.',
          alt: 'SimpleBTC recent transactions list with fiat and satoshi amounts'
        }
      ]
    },
    hero: {
      badge: 'Next-Generation Mobile Wallet',
      titleStart: 'Bitcoin & Lightning with',
      titleAccent: 'Zero Friction',
      subtitle:
        'Send and receive Bitcoin and Lightning payments instantly with the simplicity of Bizum, Revolut, and Apple Pay. 100% non-custodial and secure.',
      ctaPrimary: 'Explore Features',
      ctaSecondary: 'About the Developer',
      imageAlt:
        'SimpleBTC feature graphic showing the Bitcoin and Lightning wallet interface'
    },
    features: {
      kicker: 'Core Features',
      title: 'Designed for everyday Bitcoin',
      items: [
        {
          title: 'Unified Currency',
          desc: 'Experience a clean, unified balance in Euros (€) with a one-tap toggle to satoshis. Technical complexities like channel balancing are completely abstracted.'
        },
        {
          title: 'Smart Polymorphic Pay',
          desc: 'Scan QR codes, paste addresses, or tap an NFC contactless card. Our parser intelligently discriminates BOLT-11, BOLT-12, Lightning Address, and On-chain (SegWit/Taproot).'
        },
        {
          title: 'Hardware Keystore Security',
          desc: 'Private keys are generated locally and guarded by hardware-backed Android Keystore and biometric authentication. You hold complete self-custody with BIP-39 backup.'
        }
      ]
    },
    download: {
      kicker: 'Download',
      title: 'Coming soon to Google Play',
      subtitle:
        'SimpleBTC is almost ready for Android. The first public release will be available on Google Play.',
      statusLabel: 'Coming soon',
      cardTitle: 'Android · Google Play',
      cardDesc:
        'A non-custodial Bitcoin and Lightning wallet built for everyday payments. The Google Play listing is on its way.',
      cta: 'Coming soon'
    }
  },
  es: {
    pageTitle: 'SimpleBTC - Monedero ágil de Bitcoin y Lightning',
    pageDescription:
      'SimpleBTC es un monedero minimalista y sin custodia para Bitcoin y Lightning Network, diseñado con la facilidad y sencillez de las apps de pago móvil cotidianas.',
    ogImageAlt:
      'Gráfico de SimpleBTC que muestra la interfaz del monedero de Bitcoin y Lightning',
    brandAria: 'SimpleBTC, inicio',
    navAria: 'Navegación principal',
    navProjects: 'Proyectos',
    navGallery: 'Capturas',
    navFeatures: 'Funciones',
    navDownload: 'Descargar',
    navPrivacy: 'Privacidad',
    navAbout: 'Sobre mí',
    menuOpenAria: 'Abrir menú',
    menuCloseAria: 'Cerrar menú',
    langSelectAria: 'Idioma',
    footerNavAria: 'Pie de página',
    footerPrivacy: 'Política de privacidad',
    footerProjects: 'Más proyectos del desarrollador',
    footerContact: 'Contacto',
    footerAiNote: 'Traducciones realizadas con IA.',
    carouselPrev: 'Captura anterior',
    carouselNext: 'Captura siguiente',
    closePreview: 'Cerrar vista previa',
    gallery: {
      title: 'Un monedero cuidado en cada detalle',
      items: [
        {
          title: 'Saldo unificado',
          desc: 'Consulta tu saldo en euros o satoshis con un solo toque.',
          alt: 'Pantalla de inicio de SimpleBTC con el saldo unificado en euros'
        },
        {
          title: 'Saldo instantáneo en sats',
          desc: 'Cambia entre euros y satoshis al instante sin perder el contexto.',
          alt: 'Saldo del monedero SimpleBTC mostrado en satoshis'
        },
        {
          title: 'Envía y recibe al instante',
          desc: 'Paga por Lightning o on-chain desde una interfaz limpia y familiar.',
          alt: 'Pantalla de SimpleBTC con acciones de enviar y recibir y movimientos recientes'
        },
        {
          title: 'Historial claro de movimientos',
          desc: 'Los pagos recientes muestran importes en fiat y en satoshis de un vistazo.',
          alt: 'Lista de movimientos recientes de SimpleBTC con importes en fiat y satoshis'
        }
      ]
    },
    hero: {
      badge: 'Monedero móvil de nueva generación',
      titleStart: 'Bitcoin y Lightning con',
      titleAccent: 'cero fricción',
      subtitle:
        'Envía y recibe pagos de Bitcoin y Lightning al instante con la sencillez de Bizum, Revolut y Apple Pay. 100 % sin custodia y seguro.',
      ctaPrimary: 'Explorar funciones',
      ctaSecondary: 'Sobre el desarrollador',
      imageAlt:
        'Gráfico de SimpleBTC que muestra la interfaz del monedero de Bitcoin y Lightning'
    },
    features: {
      kicker: 'Funciones principales',
      title: 'Pensado para el Bitcoin de cada día',
      items: [
        {
          title: 'Moneda unificada',
          desc: 'Disfruta de un saldo limpio y unificado en euros (€) con un cambio de un toque a satoshis. Las complejidades técnicas, como el equilibrado de canales, quedan totalmente ocultas.'
        },
        {
          title: 'Pago polimórfico inteligente',
          desc: 'Escanea códigos QR, pega direcciones o acerca una tarjeta NFC sin contacto. Nuestro analizador distingue de forma inteligente entre BOLT-11, BOLT-12, Lightning Address y On-chain (SegWit/Taproot).'
        },
        {
          title: 'Seguridad con almacén de claves de hardware',
          desc: 'Las claves privadas se generan localmente y están protegidas por el Android Keystore respaldado por hardware y la autenticación biométrica. Conservas la autocustodia completa con copia de seguridad BIP-39.'
        }
      ]
    },
    download: {
      kicker: 'Descarga',
      title: 'Muy pronto en Google Play',
      subtitle:
        'SimpleBTC está casi listo para Android. La primera versión pública estará disponible en Google Play.',
      statusLabel: 'Próximamente',
      cardTitle: 'Android · Google Play',
      cardDesc:
        'Un monedero de Bitcoin y Lightning sin custodia pensado para pagos cotidianos. La ficha de Google Play llegará próximamente.',
      cta: 'Próximamente'
    }
  },
  eu: {
    pageTitle: 'SimpleBTC - Bitcoin eta Lightning zorro erraza',
    pageDescription:
      'SimpleBTC zaintzarik gabeko (non-custodial) Bitcoin eta Lightning Network zorro minimalista da, eguneroko mugikorreko ordainketa-aplikazioen erraztasun eta sinpletasunarekin diseinatua.',
    ogImageAlt:
      'SimpleBTC-ren grafiko nagusia, Bitcoin eta Lightning zorroaren interfazea erakusten duena',
    brandAria: 'SimpleBTC, hasiera',
    navAria: 'Nabigazio nagusia',
    navProjects: 'Proiektuak',
    navGallery: 'Pantaila-argazkiak',
    navFeatures: 'Funtzioak',
    navDownload: 'Deskargatu',
    navPrivacy: 'Pribatutasuna',
    navAbout: 'Niri buruz',
    menuOpenAria: 'Ireki menua',
    menuCloseAria: 'Itxi menua',
    langSelectAria: 'Hizkuntza',
    footerNavAria: 'Orri-oina',
    footerPrivacy: 'Pribatutasun-politika',
    footerProjects: 'Garatzailearen beste proiektu batzuk',
    footerContact: 'Kontaktua',
    footerAiNote: 'Itzulpenak AA bidez eginak.',
    carouselPrev: 'Aurreko pantaila-argazkia',
    carouselNext: 'Hurrengo pantaila-argazkia',
    closePreview: 'Itxi aurrebista',
    gallery: {
      title: 'Zorro zaindua xehetasun guztietan',
      items: [
        {
          title: 'Saldo bateratua',
          desc: 'Ikusi zure saldoa eurotan edo satoshietan ukitu bakarrean.',
          alt: 'SimpleBTC hasierako pantaila, eurotako saldo bateratuarekin'
        },
        {
          title: 'Berehalako saldoa satoshietan',
          desc: 'Aldatu euroen eta satoshien artean berehala, testuingurua galdu gabe.',
          alt: 'SimpleBTC zorroaren saldoa satoshietan'
        },
        {
          title: 'Bidali eta jaso berehala',
          desc: 'Ordaindu Lightning edo on-chain bidez interfaze argi eta ezagun batean.',
          alt: 'SimpleBTC pantaila, bidali eta jaso ekintzekin eta azken mugimenduekin'
        },
        {
          title: 'Mugimenduen historia argia',
          desc: 'Azken ordainketek zenbatekoak fiat eta satoshietan erakusten dituzte begirada batean.',
          alt: 'SimpleBTC azken mugimenduen zerrenda, fiat eta satoshietako zenbatekoekin'
        }
      ]
    },
    hero: {
      badge: 'Belaunaldi berriko mugikorreko zorroa',
      titleStart: 'Bitcoin eta Lightning',
      titleAccent: 'marruskadurarik gabe',
      subtitle:
        'Bidali eta jaso Bitcoin eta Lightning ordainketak berehala, Bizum, Revolut eta Apple Pay-ren sinpletasunarekin. %100 zaintzarik gabea eta segurua.',
      ctaPrimary: 'Arakatu funtzioak',
      ctaSecondary: 'Garatzaileari buruz',
      imageAlt:
        'SimpleBTC-ren grafiko nagusia, Bitcoin eta Lightning zorroaren interfazea erakusten duena'
    },
    features: {
      kicker: 'Funtzio nagusiak',
      title: 'Eguneroko Bitcoinerako pentsatua',
      items: [
        {
          title: 'Moneta bateratua',
          desc: 'Gozatu eurotan (€) saldo argi eta bateratu batez, ukitu batekin satoshietara aldatzeko aukerarekin. Kanalen orekatzea bezalako konplexutasun teknikoak guztiz ezkutatuta geratzen dira.'
        },
        {
          title: 'Ordainketa polimorfiko adimentsua',
          desc: 'Eskaneatu QR kodeak, itsatsi helbideak edo hurbildu NFC ukimenerik gabeko txartela. Gure analizatzaileak BOLT-11, BOLT-12, Lightning Address eta On-chain (SegWit/Taproot) bereizten ditu modu adimentsuan.'
        },
        {
          title: 'Hardware-gakoen biltegiaren segurtasuna',
          desc: 'Gako pribatuak tokian bertan sortzen dira eta hardwareak babestutako Android Keystore eta autentifikazio biometrikoaren bidez gordetzen dira. Autozaintza osoa duzu BIP-39 segurtasun-kopiarekin.'
        }
      ]
    },
    download: {
      kicker: 'Deskarga',
      title: 'Laster Google Play-n',
      subtitle:
        'SimpleBTC ia prest dago Android-erako. Lehen argitalpen publikoa Google Play-n egongo da eskuragarri.',
      statusLabel: 'Laster',
      cardTitle: 'Android · Google Play',
      cardDesc:
        'Eguneroko ordainketetarako pentsatutako Bitcoin eta Lightning zorroa, zaintzarik gabea. Google Play-ko fitxa laster iritsiko da.',
      cta: 'Laster'
    }
  }
}

export function getSimpleBtcTranslation(
  lang: SimpleBtcLang
): SimpleBtcTranslation {
  return SIMPLE_BTC_TRANSLATIONS[lang]
}
