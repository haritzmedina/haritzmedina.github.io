import { SITE_URL } from './site'

export const LOCALES = ['en', 'es', 'eu'] as const
export type Locale = (typeof LOCALES)[number]
export type PageKey = 'home' | 'about' | 'projects' | 'research' | 'cookies'

export type LinkType =
  | 'webpage'
  | 'github'
  | 'npm'
  | 'store'
  | 'telegram'
  | 'pdf'
  | 'powerpoint'
  | 'youtube'
  | 'chromeStore'

export interface PageMeta {
  title: string
  description: string
}

export interface CookieBannerCopy {
  ariaLabel: string
  text: string
  policy: string
  accept: string
  reject: string
}

export interface CookieSection {
  heading: string
  html: string
}

export interface LinkLabels {
  webpage: string
  github: string
  npm: string
  store: string
  telegram: string
  pdf: string
  powerpoint: string
  youtube: string
  chromeStore: string
  copyCitation: string
  citationCopied: string
}

export interface Translations {
  skipLink: string
  nav: {
    ariaLabel: string
    about: string
    projects: string
    research: string
    toggleLabel: string
    languageLabel: string
    currentLanguage: string
  }
  footer: {
    crafted: string
    sourceLabel: string
    sourceAriaLabel: string
    cookies: string
  }
  pages: Record<PageKey, PageMeta>
  headings: {
    projects: string
    research: string
  }
  home: {
    heading: string
    html: string
  }
  cookies: {
    heading: string
    sections: CookieSection[]
  }
  cookieBanner: CookieBannerCopy
  projectCard: {
    archived: string
  }
  linkLabels: LinkLabels
}

const PAGE_PATHS: Record<PageKey, string> = {
  home: '/',
  about: '/about/',
  projects: '/projects/',
  research: '/research/',
  cookies: '/cookies/'
}

export function isLocale(value: string | undefined): value is Locale {
  return value === 'en' || value === 'es' || value === 'eu'
}

export function getLocalizedPath(locale: Locale, page: PageKey): string {
  const basePath = PAGE_PATHS[page]
  if (locale === 'en') {
    return basePath
  }
  return basePath === '/' ? `/${locale}/` : `/${locale}${basePath}`
}

export interface AlternateLink {
  locale: Locale
  href: string
  path: string
}

export function getAlternateLinks(page: PageKey): AlternateLink[] {
  return LOCALES.map((locale) => {
    const path = getLocalizedPath(locale, page)
    return {
      locale,
      path,
      href: `${SITE_URL}${path}`
    }
  })
}

export interface LanguageOption {
  locale: Locale
  id: string
  cookieValue: string
  label: string
  shortLabel: string
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  {
    locale: 'es',
    id: 'es_ES',
    cookieValue: 'es_ES',
    label: 'ES — Español',
    shortLabel: 'ES'
  },
  {
    locale: 'en',
    id: 'en_GB',
    cookieValue: 'en_GB',
    label: 'EN — English',
    shortLabel: 'EN'
  },
  {
    locale: 'eu',
    id: 'eu_ES',
    cookieValue: 'eu_ES',
    label: 'EU — Euskara',
    shortLabel: 'EU'
  }
]

export const TRANSLATIONS: Record<Locale, Translations> = {
  en: {
    skipLink: 'Skip to content',
    nav: {
      ariaLabel: 'Main navigation',
      about: 'About me',
      projects: 'Projects',
      research: 'Research',
      toggleLabel: 'Toggle navigation',
      languageLabel: 'Select language',
      currentLanguage: 'EN'
    },
    footer: {
      crafted: 'GNU GPLv2 2026 — Crafted by Haritz Medina',
      sourceLabel: 'Source on',
      sourceAriaLabel: 'View source on GitHub',
      cookies: 'Cookies'
    },
    pages: {
      home: {
        title: 'Haritz Medina | Software Engineer & Researcher',
        description:
          'Haritz Medina is a software engineer and researcher focused on web development, distributed systems, and web annotation.'
      },
      about: {
        title: 'About me | Haritz Medina',
        description:
          'Background, studies, and contact information of Haritz Medina, software engineer at Elecnor and researcher in web annotation.'
      },
      projects: {
        title: 'Projects | Haritz Medina',
        description:
          'Open-source and personal software projects by Haritz Medina, including yex, EPlayer Nova, SimpleBTC, and zeroclaw_config.'
      },
      research: {
        title: 'Research & Contributions | Haritz Medina',
        description:
          'Scientific publications, conference presentations, and theses by Haritz Medina on web annotation and software product lines.'
      },
      cookies: {
        title: 'Cookies policy | Haritz Medina',
        description:
          'Cookies and privacy information for haritzmedina.com: strictly necessary preferences and optional analytics consent.'
      }
    },
    headings: {
      projects: 'Development projects',
      research: 'Scientific Contributions and Theses'
    },
    home: {
      heading: 'Welcome!',
      html: `<p itemscope itemtype="https://schema.org/Person">
  Hello, my name is <span itemprop="givenName">Haritz</span>
  <span itemprop="familyName">Medina</span> and this is my personal web page. I
  am a computer science enthusiast. My favourite areas are web developing and
  systems, but I consider myself an open-minded
  <span itemprop="jobTitle">computer scientist</span>.
</p>
<p>
  On this website you can find some information about me. So, welcome to my own
  web page — enjoy it.
</p>`
    },
    cookies: {
      heading: 'Cookies policy',
      sections: [
        {
          heading: 'What Are Cookies',
          html: `<p>
  Cookies are small text files stored in your browser to remember preferences
  or measure site usage. This website keeps cookie usage to a minimum.
</p>`
        },
        {
          heading: 'Strictly Necessary Cookies',
          html: `<p>
  <strong><code>lang</code></strong>: Stores your selected interface language
  (English, Spanish, or Basque) for 1 year so the site remembers your preference
  across visits. It does not track you across other websites.
</p>`
        },
        {
          heading: 'Optional Analytics Cookies',
          html: `<p>
  Only if you explicitly click <strong>Accept</strong> in the cookie consent
  banner, this site loads Google Tag Manager / Google Analytics to collect
  aggregated, anonymous usage statistics (pages visited, browser type, general
  location). If you click <strong>Reject</strong> or ignore the banner, no
  analytics scripts or third-party cookies are loaded.
</p>`
        },
        {
          heading: 'Managing Your Preferences',
          html: `<p>
  Your consent choice is stored locally in your browser
  (<code>localStorage</code>, key <code>hm_cookie_consent</code>). You can change
  or revoke your choice at any time by clearing site data or cookies in your
  browser settings.
</p>`
        }
      ]
    },
    cookieBanner: {
      ariaLabel: 'Cookie consent',
      text: 'This site uses a strictly necessary cookie for language preference and optional analytics cookies (Google Tag Manager).',
      policy: 'Cookies policy',
      accept: 'Accept',
      reject: 'Reject'
    },
    projectCard: {
      archived: 'Archived'
    },
    linkLabels: {
      webpage: 'Open website',
      github: 'View on GitHub',
      npm: 'View on npm',
      store: 'View on Microsoft Store',
      telegram: 'Open on Telegram',
      pdf: 'Open PDF',
      powerpoint: 'Open slides (PDF)',
      youtube: 'Watch on YouTube',
      chromeStore: 'View on Chrome Web Store',
      copyCitation: 'Copy citation',
      citationCopied: 'Citation copied to clipboard'
    }
  },
  es: {
    skipLink: 'Saltar al contenido',
    nav: {
      ariaLabel: 'Navegación principal',
      about: 'Sobre mí',
      projects: 'Proyectos',
      research: 'Investigación',
      toggleLabel: 'Alternar navegación',
      languageLabel: 'Seleccionar idioma',
      currentLanguage: 'ES'
    },
    footer: {
      crafted: 'GNU GPLv2 2026 — Creado por Haritz Medina',
      sourceLabel: 'Código en',
      sourceAriaLabel: 'Ver código en GitHub',
      cookies: 'Cookies'
    },
    pages: {
      home: {
        title: 'Haritz Medina | Ingeniero de Software e Investigador',
        description:
          'Haritz Medina es ingeniero de software e investigador centrado en desarrollo web, sistemas distribuidos y anotación web.'
      },
      about: {
        title: 'Sobre mí | Haritz Medina',
        description:
          'Formación, trayectoria y datos de contacto de Haritz Medina, ingeniero de software en Elecnor e investigador en anotación web.'
      },
      projects: {
        title: 'Proyectos | Haritz Medina',
        description:
          'Proyectos de software libre y personales de Haritz Medina, como yex, EPlayer Nova, SimpleBTC y zeroclaw_config.'
      },
      research: {
        title: 'Investigación y contribuciones | Haritz Medina',
        description:
          'Publicaciones científicas, presentaciones en congresos y tesis de Haritz Medina sobre anotación web y líneas de producto software.'
      },
      cookies: {
        title: 'Política de cookies | Haritz Medina',
        description:
          'Información sobre cookies y privacidad en haritzmedina.com: preferencias estrictamente necesarias y consentimiento opcional de analítica.'
      }
    },
    headings: {
      projects: 'Desarrollos personales',
      research: 'Contribuciones científicas y tesis'
    },
    home: {
      heading: '¡Bienvenido!',
      html: `<p itemscope itemtype="https://schema.org/Person">
  Buenas, mi nombre es <span itemprop="givenName">Haritz</span>
  <span itemprop="familyName">Medina</span> y este es mi sitio web personal.
  Soy entusiasta de la informática. Mis áreas favoritas son el desarrollo web y
  los sistemas, aunque me considero un
  <span itemprop="jobTitle">informático</span> al que le gustan la mayoría de
  ámbitos.
</p>
<p>
  En este sitio web puedes encontrar información sobre mí. Así que, siéntete
  como en casa y disfruta de la visita.
</p>`
    },
    cookies: {
      heading: 'Política de cookies',
      sections: [
        {
          heading: '¿Qué son las cookies?',
          html: `<p>
  Las cookies son pequeños archivos de texto que se almacenan en tu navegador
  para recordar preferencias o medir el uso del sitio. Esta web mantiene el uso
  de cookies al mínimo indispensable.
</p>`
        },
        {
          heading: 'Cookies estrictamente necesarias',
          html: `<p>
  <strong><code>lang</code></strong>: Guarda el idioma seleccionado (español,
  inglés o euskera) durante 1 año para recordar tu preferencia en futuras
  visitas. No realiza seguimiento en otros sitios web.
</p>`
        },
        {
          heading: 'Cookies opcionales de analítica',
          html: `<p>
  Solo si pulsas explícitamente <strong>Aceptar</strong> en el aviso de cookies,
  este sitio carga Google Tag Manager / Google Analytics para recoger
  estadísticas agregadas de uso. Si pulsas <strong>Rechazar</strong> o ignoras el
  aviso, no se carga ningún script de analítica ni cookie de terceros.
</p>`
        },
        {
          heading: 'Gestión de preferencias',
          html: `<p>
  Tu decisión se guarda localmente en tu navegador (<code>localStorage</code>,
  clave <code>hm_cookie_consent</code>). Puedes modificarla o revocarla en
  cualquier momento borrando las cookies y datos del sitio desde la configuración
  de tu navegador.
</p>`
        }
      ]
    },
    cookieBanner: {
      ariaLabel: 'Consentimiento de cookies',
      text: 'Este sitio usa una cookie técnica para recordar el idioma y cookies opcionales de analítica (Google Tag Manager).',
      policy: 'Política de cookies',
      accept: 'Aceptar',
      reject: 'Rechazar'
    },
    projectCard: {
      archived: 'Archivado'
    },
    linkLabels: {
      webpage: 'Abrir sitio web',
      github: 'Ver en GitHub',
      npm: 'Ver en npm',
      store: 'Ver en Microsoft Store',
      telegram: 'Abrir en Telegram',
      pdf: 'Abrir PDF',
      powerpoint: 'Abrir diapositivas (PDF)',
      youtube: 'Ver en YouTube',
      chromeStore: 'Ver en Chrome Web Store',
      copyCitation: 'Copiar cita',
      citationCopied: 'Cita copiada al portapapeles'
    }
  },
  eu: {
    skipLink: 'Edukira joan',
    nav: {
      ariaLabel: 'Nabigazio nagusia',
      about: 'Niri buruz',
      projects: 'Proiektuak',
      research: 'Ikerketa',
      toggleLabel: 'Nabigazioa txandakatu',
      languageLabel: 'Hizkuntza hautatu',
      currentLanguage: 'EU'
    },
    footer: {
      crafted: 'GNU GPLv2 2026 — Haritz Medinak egina',
      sourceLabel: 'Kodea hemen',
      sourceAriaLabel: 'Ikusi kodea GitHub-en',
      cookies: 'Cookieak'
    },
    pages: {
      home: {
        title: 'Haritz Medina | Software Ingeniaria eta Ikertzailea',
        description:
          'Haritz Medina software ingeniaria eta ikertzailea da, web garapenean, sistema banatuetan eta web anotazioan zentratua.'
      },
      about: {
        title: 'Niri buruz | Haritz Medina',
        description:
          'Haritz Medinaren prestakuntza, ibilbidea eta harremanetarako datuak: Elecnor-eko software ingeniaria eta web anotazioko ikertzailea.'
      },
      projects: {
        title: 'Proiektuak | Haritz Medina',
        description:
          'Haritz Medinaren kode irekiko eta proiektu pertsonalak: yex, EPlayer Nova, SimpleBTC eta zeroclaw_config.'
      },
      research: {
        title: 'Ikerketa eta ekarpenak | Haritz Medina',
        description:
          'Haritz Medinaren argitalpen zientifikoak, biltzarretako aurkezpenak eta tesiak, web anotazioari eta software produktu-lerroei buruz.'
      },
      cookies: {
        title: 'Cookie politika | Haritz Medina',
        description:
          'haritzmedina.com guneko cookie eta pribatutasun informazioa: beharrezko hobespenak eta analitika baimen aukerakoa.'
      }
    },
    headings: {
      projects: 'Proiektu pertsonalak',
      research: 'Ekarpen zientifikoak eta tesiak'
    },
    home: {
      heading: 'Ongi etorri!',
      html: `<p itemscope itemtype="https://schema.org/Person">
  Kaixo, nire izena <span itemprop="givenName">Haritz</span>
  <span itemprop="familyName">Medina</span> da eta hau nire webgune pertsonala
  da. Informatikaren zale amorratua naiz. Nire gogokoenak web garapena eta
  sistemak dira, nahiz eta arlo gehienak gustuko dituen
  <span itemprop="jobTitle">informatikaria</span> naizen.
</p>
<p>
  Webgune honetan nire berri aurkituko duzu. Beraz, etxean zaude; goza ezazu.
</p>`
    },
    cookies: {
      heading: 'Cookie politika',
      sections: [
        {
          heading: 'Zer dira cookieak?',
          html: `<p>
  Cookieak zure nabigatzailean gordetzen diren testu-fitxategi txikiak dira,
  hobespenak gogoratzeko edo gunearen erabilera neurtzeko. Webgune honek
  cookieen erabilera gutxienekora mugatzen du.
</p>`
        },
        {
          heading: 'Beharrezko cookieak',
          html: `<p>
  <strong><code>lang</code></strong>: Hautatutako hizkuntza (euskara, gaztelania
  edo ingelesa) gordetzen du urtebetez, hurrengo bisitetan zure hobespena
  gogoratzeko. Ez du jarraipenik egiten beste webguneetan.
</p>`
        },
        {
          heading: 'Aukerako analitika cookieak',
          html: `<p>
  Cookieen abisuan <strong>Onartu</strong> sakatzen baduzu soilik kargatzen dira
  Google Tag Manager / Google Analytics, erabilera-estatistika agregatuak
  jasotzeko. <strong>Baztertu</strong> sakatzen baduzu edo abisua jaramonik gabe
  uzten baduzu, ez da hirugarrenen cookie edo analitika-scriptik kargatuko.
</p>`
        },
        {
          heading: 'Hobespenak kudeatzea',
          html: `<p>
  Zure erabakia nabigatzailean bertan gordetzen da (<code>localStorage</code>,
  <code>hm_cookie_consent</code> gakoa). Edozein unetan alda edo ezezta dezakezu
  zure nabigatzailearen ezarpenetatik gunearen datuak eta cookieak ezabatuz.
</p>`
        }
      ]
    },
    cookieBanner: {
      ariaLabel: 'Cookie baimena',
      text: 'Gune honek hizkuntza gordetzeko beharrezko cookie bat eta aukerako analitika cookieak (Google Tag Manager) erabiltzen ditu.',
      policy: 'Cookie politika',
      accept: 'Onartu',
      reject: 'Baztertu'
    },
    projectCard: {
      archived: 'Artxibatua'
    },
    linkLabels: {
      webpage: 'Ireki webgunea',
      github: 'Ikusi GitHub-en',
      npm: 'Ikusi npm-en',
      store: 'Ikusi Microsoft Store-n',
      telegram: 'Ireki Telegram-en',
      pdf: 'Ireki PDFa',
      powerpoint: 'Ireki diapositibak (PDF)',
      youtube: 'Ikusi YouTube-n',
      chromeStore: 'Ikusi Chrome Web Store-n',
      copyCitation: 'Kopiatu aipamena',
      citationCopied: 'Aipamena arbelean kopiatu da'
    }
  }
}

export function getTranslations(locale: Locale): Translations {
  return TRANSLATIONS[locale]
}
