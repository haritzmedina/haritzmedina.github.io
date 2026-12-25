import type { Locale } from './i18n'

export interface AboutContent {
  heading: string
  paragraphs: string[]
  contactIntro: string
}

export const ABOUT_CONTENT: Record<Locale, AboutContent> = {
  en: {
    heading: 'About me',
    paragraphs: [
      `I am a software engineer at
  <a href="https://www.elecnor.com/" target="_blank" rel="noopener noreferrer">Elecnor</a>,
  a company that develops projects related to electrical engineering and energy,
  where my task is the development of applications and information systems in
  projects of different nature.`,
      `After finishing High School at Uni Eibar-Ermua, I started my computer science
  studies. First, I studied something similar to an Associate Degree (known in
  Spain as <em>Ciclo de Formación Profesional de Grado Superior</em>) focused on
  Software Development at the same institute. Then, I finished a 4-year
  <a href="https://www.ehu.eus/en/web/informatika-fakultatea/grado-en-ingenieria-informatica" target="_blank" rel="noopener noreferrer">Bachelor's Degree in Computer Science</a>
  at the University of the Basque Country with specialization in Software
  Engineering. It is the same place where I completed a
  <a href="https://www.ehu.eus/en/web/informatika-fakultatea/masterrak" target="_blank" rel="noopener noreferrer">Master's Degree in Advanced Computer Systems</a>
  oriented to research. Finally, I finished my PhD Thesis at the same university.
  My research topic is the adoption of
  <a href="https://www.w3.org/annotation/" target="_blank" rel="noopener noreferrer">web annotation</a>
  techniques in domain-specific settings.`,
      `During my studies I have worked in five companies, always with web
  technologies in mind, but I have also worked as a back-end developer. My
  favourite technologies are front-end languages and tools. I am not an expert
  programming in JavaScript, HTML or CSS, but they are the languages I use the
  most. For example, I did my Bachelor's Degree Thesis in pure client-side
  JavaScript and my Master's Thesis in JavaScript over Node.js.`
    ],
    contactIntro: 'You can connect with me on:'
  },
  es: {
    heading: 'Sobre mí',
    paragraphs: [
      `Actualmente soy ingeniero informático y trabajo en
  <a href="https://www.elecnor.com/" target="_blank" rel="noopener noreferrer">Elecnor</a>,
  una empresa de desarrollo de proyectos relacionados con la ingeniería
  eléctrica y las energías, donde mi cometido es el desarrollo de aplicaciones y
  sistemas informáticos en proyectos de distinta índole.`,
      `Tras finalizar bachillerato en el instituto Uni Eibar-Ermua, comencé mis
  estudios en el área de la informática. En primer lugar estudié en el mismo
  instituto un ciclo de formación profesional de grado superior enfocado en el
  desarrollo de software. Después, realicé un
  <a href="https://www.ehu.eus/en/web/informatika-fakultatea/grado-en-ingenieria-informatica" target="_blank" rel="noopener noreferrer">Grado en Ingeniería Informática</a>
  con especialización en el área de Ingeniería del Software. En la misma
  universidad he finalizado un máster en
  <a href="https://www.ehu.eus/en/web/informatika-fakultatea/masterrak" target="_blank" rel="noopener noreferrer">Sistemas Informáticos Avanzados</a>.
  Por último, finalicé mi tesis doctoral en la
  <a href="https://www.ehu.eus/en" target="_blank" rel="noopener noreferrer"><span itemprop="alumniOf">Universidad del País Vasco (UPV/EHU)</span></a>
  en la Facultad de Informática. Mi área de investigación se centra en la
  aplicación de las
  <a href="https://www.w3.org/annotation/" target="_blank" rel="noopener noreferrer">anotaciones web</a>
  en diferentes dominios.`,
      `A lo largo de mis estudios he estado trabajando en cinco empresas, en
  labores relacionadas con las tecnologías web, ya sean front-end o back-end;
  sin embargo, las relacionadas con la interfaz de usuario son más de mi agrado.
  No me considero un experto en JavaScript, HTML o CSS, pero son los lenguajes
  que más utilizo. Por poner un ejemplo, tanto mi tesis de Grado, Máster y
  Doctorado están desarrolladas en puro JavaScript.`
    ],
    contactIntro: 'Puedes contactar conmigo mediante:'
  },
  eu: {
    heading: 'Niri buruz',
    paragraphs: [
      `Gaur egun ingeniari informatikoa naiz eta
  <a href="https://www.elecnor.com/" target="_blank" rel="noopener noreferrer">Elecnor</a>
  enpresan egiten dut lan, ingeniaritza elektrikoko eta energiako proiektuak
  garatzen dituen konpainia batean; nire lana mota askotako proiektuetan
  aplikazio eta sistema informatikoak garatzea da.`,
      `Uni Eibar-Ermua institutuan batxilergoa amaitu ondoren, informatikako
  ikasketak hasi nituen. Lehenik eta behin, software garapenean zentratutako
  goi-mailako lanbide heziketako zikloa egin nuen institutuan bertan. Ondoren,
  <a href="https://www.ehu.eus/en/web/informatika-fakultatea/grado-en-ingenieria-informatica" target="_blank" rel="noopener noreferrer">Ingeniaritza Informatikoko Gradua</a>
  egin nuen, Software Ingeniaritzan espezializatuta. Unibertsitate berean,
  <a href="https://www.ehu.eus/en/web/informatika-fakultatea/masterrak" target="_blank" rel="noopener noreferrer">Sistema Informatiko Aurreratuak</a>
  masterra osatu nuen. Azkenik,
  <a href="https://www.ehu.eus/en" target="_blank" rel="noopener noreferrer"><span itemprop="alumniOf">Euskal Herriko Unibertsitatean (UPV/EHU)</span></a>
  doktoretza bukatu nuen Informatika Fakultatean. Nire ikerketa eremua
  <a href="https://www.w3.org/annotation/" target="_blank" rel="noopener noreferrer">web-eko anotazioak</a>
  hainbat domeinutan aplikatzean oinarritzen da.`,
      `Ikasketak egin bitartean bost enpresatan aritu naiz web teknologiei lotutako
  lanetan, front-end zein back-end; hala ere, erabiltzailearen interfazearekin
  zerikusia dutenak gustatzen zaizkit gehien. Ez naiz JavaScript, HTML edo CSS
  hizkuntzetan aditua, baina gehien erabiltzen ditudan tresnak dira. Adibidez,
  Graduko, Masterreko eta Doktorego tesiek JavaScript hutsean daude garatuta.`
    ],
    contactIntro: 'Nirekin harremanetan jar zaitezke honako hauen bidez:'
  }
}

export function getAboutContent(locale: Locale): AboutContent {
  return ABOUT_CONTENT[locale]
}
