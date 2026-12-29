import type { LinkType, Locale } from './i18n'

export interface ContributionLink {
  type: LinkType
  href: string
}

export interface Contribution {
  id: string
  header: Record<Locale, string>
  body: Record<Locale, string>
  links: ContributionLink[]
  citation?: string
}

const JISBD_PDF_URL =
  'https://biblioteca.sistedes.es/articulo/highlightgo-una-extension-para-automatizar-la-extraccion-de-datos-en-revisiones-sistematicas-de-la-literatura-utilizando-google-sheets/'

export const CONTRIBUTIONS: Contribution[] = [
  {
    id: 'phd-thesis',
    header: {
      en: `PhD thesis in
  <a href="https://www.ehu.eus/en/web/doktoregoa/doctorate-informatics-engineering" target="_blank" rel="noopener noreferrer">Computer Science</a>`,
      es: `Tesis doctoral en
  <a href="https://www.ehu.eus/es/web/doktoregoa/doctorado-ingenieria-informatica" target="_blank" rel="noopener noreferrer">Ingeniería Informática</a>`,
      eu: 'Ingeniaritza Informatikako doktoretza tesia'
    },
    body: {
      en: `Haritz Medina. "Harnessing heterogeneity in Web Annotation: A Software
  Product Line Approach".`,
      es: `Haritz Medina. "Harnessing heterogeneity in Web Annotation: A Software
  Product Line Approach".`,
      eu: `Haritz Medina. "Harnessing heterogeneity in Web Annotation: A Software
  Product Line Approach".`
    },
    links: [
      { type: 'pdf', href: '/assets/PhD_Thesis.pdf' },
      { type: 'powerpoint', href: '/assets/PhD_Dissertation_ppt.pdf' }
    ],
    citation:
      'Medina, H. (2022). Harnessing customization in Web Annotation: A Software Product Line approach [Doctoral dissertation, University of the Basque Country (UPV/EHU)].'
  },
  {
    id: 'softwarex-wacline',
    header: {
      en: `Publication at
  <a href="https://www.sciencedirect.com/journal/softwarex" target="_blank" rel="noopener noreferrer">Software X</a>`,
      es: `Publicación en
  <a href="https://www.sciencedirect.com/journal/softwarex" target="_blank" rel="noopener noreferrer">Software X</a>`,
      eu: `Argitalpena
  <a href="https://www.sciencedirect.com/journal/softwarex" target="_blank" rel="noopener noreferrer">Software X</a>
  aldizkarian`
    },
    body: {
      en: `Haritz Medina, Oscar Díaz and Xabier Garmendia. "Wacline: A Software
  Product Line to Harness Heterogeneity in Web Annotation".`,
      es: `Haritz Medina, Oscar Díaz and Xabier Garmendia. "Wacline: A Software
  Product Line to Harness Heterogeneity in Web Annotation".`,
      eu: `Haritz Medina, Oscar Díaz eta Xabier Garmendia. "Wacline: A Software
  Product Line to Harness Heterogeneity in Web Annotation".`
    },
    links: [
      {
        type: 'webpage',
        href: 'https://doi.org/10.1016/j.softx.2022.101090'
      },
      { type: 'github', href: 'https://github.com/onekin/wacline' }
    ],
    citation:
      'Medina, H., Díaz, O., & Garmendia, X. (2022). WACline: A Software Product Line to harness heterogeneity in Web Annotation. SoftwareX, 18, 101090.'
  },
  {
    id: 'hicss-21',
    header: {
      en: `Publication at
  <a href="https://hicss.hawaii.edu/" target="_blank" rel="noopener noreferrer">HICSS'21</a>`,
      es: `Publicación en
  <a href="https://hicss.hawaii.edu/" target="_blank" rel="noopener noreferrer">HICSS'21</a>`,
      eu: `Argitalpena
  <a href="https://hicss.hawaii.edu/" target="_blank" rel="noopener noreferrer">HICSS'21</a>
  biltzarrean`
    },
    body: {
      en: `Oscar Díaz, Haritz Medina and Jeremías P. Contell. "Promoting Design
  Knowledge Accumulation Through Systematic Reuse: The Case for Product Line
  Engineering".`,
      es: `Oscar Díaz, Haritz Medina and Jeremías P. Contell. "Promoting Design
  Knowledge Accumulation Through Systematic Reuse: The Case for Product Line
  Engineering".`,
      eu: `Oscar Díaz, Haritz Medina eta Jeremías P. Contell. "Promoting Design
  Knowledge Accumulation Through Systematic Reuse: The Case for Product Line
  Engineering".`
    },
    links: [
      {
        type: 'webpage',
        href: 'https://aisel.aisnet.org/hicss-54/os/design_science_research/6/'
      }
    ],
    citation:
      'Díaz, O., Medina, H., & Contell, J. P. (2021). Promoting Design Knowledge Accumulation Through Systematic Reuse: The Case for Product Line Engineering. Proceedings of the 54th Hawaii International Conference on System Sciences (HICSS 2021).'
  },
  {
    id: 'peere-20',
    header: {
      en: `Presentation at PEERE'20`,
      es: `Presentación en PEERE'20`,
      eu: `Aurkezpena PEERE'20 konferentzian`
    },
    body: {
      en: `Díaz, Oscar, Jeremías P. Contell, and Haritz Medina. "Software scaffolds
  for quality feedback in peer review".`,
      es: `Díaz, Oscar, Jeremías P. Contell, and Haritz Medina. "Software scaffolds
  for quality feedback in peer review".`,
      eu: `Oscar Díaz, Jeremías P. Contell eta Haritz Medina. "Software scaffolds for
  quality feedback in peer review".`
    },
    links: [
      {
        type: 'webpage',
        href: 'https://underline.io/events/25/sessions/411/lecture/2867-software-scaffolds-for-quality-feedback-in-peer-review'
      },
      { type: 'youtube', href: 'https://www.youtube.com/watch?v=j4RGS6K9Cwg' },
      {
        type: 'github',
        href: 'https://github.com/haritzmedina/reviewandgo'
      },
      {
        type: 'chromeStore',
        href: 'https://chrome.google.com/webstore/detail/highlightgo/bihmalipgnlomidlpekdnoohiejppfmo'
      }
    ],
    citation:
      'Díaz, O., Contell, J. P., & Medina, H. (2020). Software scaffolds for quality feedback in peer review. Proceedings of the International Conference on Peer Review (PEERE 2020), 1–4.'
  },
  {
    id: 'ease-19',
    header: {
      en: `Publication at EASE'19`,
      es: `Publicación en EASE'19`,
      eu: `Argitalpena EASE'19 biltzarrean`
    },
    body: {
      en: `Díaz, Oscar, Haritz Medina, and Felipe I. Anfurrutia. "Coding-Data
  Portability in Systematic Literature Reviews: a W3C's Open Annotation
  Approach." Proceedings of the Evaluation and Assessment on Software
  Engineering. ACM, 2019.`,
      es: `Oscar Díaz, Haritz Medina, and Felipe I. Anfurrutia. "Coding-Data
  Portability in Systematic Literature Reviews: a W3C's Open Annotation
  Approach." Proceedings of the Evaluation and Assessment on Software
  Engineering. ACM, 2019.`,
      eu: `Oscar Díaz, Haritz Medina eta Felipe I. Anfurrutia. "Coding-Data
  Portability in Systematic Literature Reviews: a W3C's Open Annotation
  Approach." Proceedings of the Evaluation and Assessment on Software
  Engineering. ACM, 2019.`
    },
    links: [
      {
        type: 'webpage',
        href: 'https://doi.org/10.1145/3319008.3319025'
      },
      {
        type: 'github',
        href: 'https://github.com/haritzmedina/highlightandgo'
      },
      {
        type: 'chromeStore',
        href: 'https://chrome.google.com/webstore/detail/highlightgo/bihmalipgnlomidlpekdnoohiejppfmo'
      }
    ],
    citation:
      "Díaz, O., Medina, H., & Anfurrutia, F. I. (2019). Coding-Data Portability in Systematic Literature Reviews: a W3C's Open Annotation Approach. Proceedings of the Evaluation and Assessment on Software Engineering (EASE 2019), ACM. https://doi.org/10.1145/3319008.3319025"
  },
  {
    id: 'desrist-19',
    header: {
      en: `Publication at DESRIST'19`,
      es: `Publicación en DESRIST'19`,
      eu: `Argitalpena DESRIST'19 biltzarrean`
    },
    body: {
      en: `Díaz, Oscar, Jeremías P. Contell, and Haritz Medina. "Performant Peer
  Review for Design Science Manuscripts: A Pilot Study on Dedicated
  Highlighters." International Conference on Design Science Research in
  Information Systems and Technology. Springer, Cham, 2019.`,
      es: `Oscar Díaz, Jeremías P. Contell, and Haritz Medina. "Performant Peer
  Review for Design Science Manuscripts: A Pilot Study on Dedicated
  Highlighters." International Conference on Design Science Research in
  Information Systems and Technology. Springer, Cham, 2019.`,
      eu: `Oscar Díaz, Jeremías P. Contell eta Haritz Medina. "Performant Peer Review
  for Design Science Manuscripts: A Pilot Study on Dedicated Highlighters."
  International Conference on Design Science Research in Information Systems
  and Technology. Springer, Cham, 2019.`
    },
    links: [
      {
        type: 'webpage',
        href: 'https://doi.org/10.1007/978-3-030-19504-5_5'
      },
      {
        type: 'github',
        href: 'https://github.com/haritzmedina/reviewandgo'
      },
      {
        type: 'chromeStore',
        href: 'https://chrome.google.com/webstore/detail/reviewgo/hgiannlbfceoomjmcgedbmkfeblbcogi'
      }
    ],
    citation:
      'Díaz, O., Contell, J. P., & Medina, H. (2019). Performant Peer Review for Design Science Manuscripts: A Pilot Study on Dedicated Highlighters. In DESRIST 2019 (pp. 68–82). Springer, Cham. https://doi.org/10.1007/978-3-030-19504-5_5'
  },
  {
    id: 'iannotate-19',
    header: {
      en: `Presentation at
  <a href="http://iannotate.org/2019/" target="_blank" rel="noopener noreferrer">IAnnotate19</a>`,
      es: `Presentación en el
  <a href="http://iannotate.org/2019/" target="_blank" rel="noopener noreferrer">IAnnotate19</a>`,
      eu: `Aurkezpena
  <a href="http://iannotate.org/2019/" target="_blank" rel="noopener noreferrer">IAnnotate19</a>
  ekitaldian`
    },
    body: {
      en: `Web annotations for assignments marking.`,
      es: `Anotaciones web para la corrección de trabajos.`,
      eu: `Web anotazioak lanen zuzenketarako.`
    },
    links: [
      { type: 'powerpoint', href: 'https://rebrand.ly/ianno19ehu' },
      {
        type: 'github',
        href: 'https://github.com/haritzmedina/markandgo'
      },
      {
        type: 'chromeStore',
        href: 'https://chrome.google.com/webstore/detail/markgo/kjedcndgienemldgjpjjnhjdhfoaocfa'
      }
    ],
    citation:
      'Medina, H., & Díaz, O. (2019). Web annotations for assignments marking. IAnnotate 2019 — 7th Annual Conference for Interoperable Annotation Technologies and Practices.'
  },
  {
    id: 'jisbd-18',
    header: {
      en: `Presentation at JISBD18`,
      es: `Presentación en las JISBD18`,
      eu: `Aurkezpena JISBD18 jardunaldietan`
    },
    body: {
      en: `Highlight&amp;Go: una extensión para automatizar la extracción de datos en
  revisiones sistemáticas de la literatura utilizando Google Sheets.`,
      es: `Highlight&amp;Go: una extensión para automatizar la extracción de datos en
  revisiones sistemáticas de la literatura utilizando Google Sheets.`,
      eu: `Highlight&amp;Go: datu-ateratzea automatizatzeko luzapena,
  literatura-berrikuspenean Google Sheets erabiliz.`
    },
    links: [
      { type: 'pdf', href: JISBD_PDF_URL },
      {
        type: 'powerpoint',
        href: 'https://rebrand.ly/jisbd18highlightandgo'
      },
      {
        type: 'github',
        href: 'https://github.com/haritzmedina/highlightAndGo'
      },
      {
        type: 'chromeStore',
        href: 'https://chrome.google.com/webstore/detail/highlightgo/bihmalipgnlomidlpekdnoohiejppfmo'
      }
    ],
    citation:
      'Medina, H., Díaz, O., & Anfurrutia, F. I. (2018). Highlight&Go: una extensión para automatizar la extracción de datos en revisiones sistemáticas de la literatura utilizando Google Sheets. Actas de las XXIII Jornadas de Ingeniería del Software y Bases de Datos (JISBD 2018).'
  },
  {
    id: 'iannotate-18',
    header: {
      en: `Presentation at
  <a href="http://iannotate.org/2018/" target="_blank" rel="noopener noreferrer">IAnnotate18</a>`,
      es: `Presentación en el
  <a href="http://iannotate.org/2018/" target="_blank" rel="noopener noreferrer">IAnnotate18</a>`,
      eu: `Aurkezpena
  <a href="http://iannotate.org/2018/" target="_blank" rel="noopener noreferrer">IAnnotate18</a>
  ekitaldian`
    },
    body: {
      en: `The Cold-star Challenge: Introducing annotation at the University of the
  Basque Country.`,
      es: `The Cold-star Challenge: Introducing annotation at the University of the
  Basque Country.`,
      eu: `The Cold-star Challenge: Introducing annotation at the University of the
  Basque Country.`
    },
    links: [{ type: 'powerpoint', href: 'https://rebrand.ly/ianno18ehu' }],
    citation:
      'Medina, H., Díaz, O., & Contell, J. P. (2018). The Cold-star Challenge: Introducing annotation at the University of the Basque Country. IAnnotate 2018 — 6th Annual Conference for Interoperable Annotation Technologies and Practices.'
  },
  {
    id: 'master-thesis',
    header: {
      en: `Thesis for Master's degree in Advanced Computer Systems`,
      es: `Tesis de Máster en Sistemas Informáticos Avanzados`,
      eu: `Sistema Informatiko Aurreratuen Master Amaierako Lana`
    },
    body: {
      en: `SheetChat - Generación de chatbots a partir de hojas de cálculo.`,
      es: `SheetChat - Generación de chatbots a partir de hojas de cálculo.`,
      eu: `SheetChat - Txatbotak sortzea kalkulu-orrietatik.`
    },
    links: [
      { type: 'pdf', href: '/assets/MasterThesis.pdf' },
      { type: 'powerpoint', href: '/assets/MasterPPT.pdf' },
      { type: 'github', href: 'https://github.com/haritzmedina/SheetBot' }
    ],
    citation:
      "Medina, H. (2016). SheetChat: Generación de chatbots a partir de hojas de cálculo [Master's thesis, University of the Basque Country (UPV/EHU)]."
  },
  {
    id: 'bachelor-thesis',
    header: {
      en: `Thesis for bachelor's degree in Computer Science`,
      es: `Tesis de Grado en Ingeniería Informática`,
      eu: `Ingeniaritza Informatikako Gradu Amaierako Lana`
    },
    body: {
      en: `Editor específico para extensiones de aumentación web.`,
      es: `Editor específico para extensiones de aumentación web.`,
      eu: `Web-eko gehigarri eta luzapenen editore espezifiko bat.`
    },
    links: [
      { type: 'pdf', href: '/assets/BachelorThesis.pdf' },
      { type: 'powerpoint', href: '/assets/BachelorPPT.pdf' }
    ],
    citation:
      "Medina, H. (2014). Editor específico para extensiones de aumentación web [Bachelor's thesis, University of the Basque Country (UPV/EHU)]."
  }
]

export function getContributions(): Contribution[] {
  return CONTRIBUTIONS
}
