---
title: "Editor específico para extensiones de aumentación web"
author: "Haritz Medina Camacho"
document_type: summary
language: es
pages: 113
source_pdf: https://haritzmedina.com/assets/BachelorThesis.pdf
canonical_page: https://haritzmedina.com/research/
---

# Editor específico para extensiones de aumentación web — Resumen ejecutivo

**Autor:** Haritz Medina Camacho  
**Titulación:** Grado en Ingeniería Informática — Ingeniería del Software  
**Centro:** Facultad de Informática, Universidad del País Vasco (UPV/EHU)  
**Fecha:** Junio de 2014

## Enlaces

- **Texto completo (Markdown):** [bachelor-thesis.md](https://haritzmedina.com/assets/docs/bachelor-thesis.md)
- **PDF original:** [BachelorThesis.pdf](https://haritzmedina.com/assets/BachelorThesis.pdf)
- **Diapositivas (Markdown):** [bachelor-slides.md](https://haritzmedina.com/assets/docs/bachelor-slides.md)
- **Diapositivas PDF:** [BachelorPPT.pdf](https://haritzmedina.com/assets/BachelorPPT.pdf)

## Resumen (español, extraído de la tesis)

No todos los usuarios interaccionan de la misma manera con el mismo sitio web. Tienen diferentes necesidades, objetivos, costumbres y conocimientos. Esto suele derivar en una navegación en la web bastante pobre.

Una navegación pobre hace que el usuario deje de ser productivo. No consigue focalizarse en la tarea que quiere realizar, dedica excesivo tiempo, o incluso, es incapaz de realizarla.

De ahí la necesidad de hacer adaptaciones de los sitios web a diferentes usuarios. Por desgracia, el desarrollador del sitio puede carecer del tiempo, los recursos, o la visión para soportar esta personalización. Esto avala el interés de que sean los propios usuarios quienes adapten el sitio web. El principal inconveniente de esto, es los conocimientos que se le exigen al usuario para realizar esta adaptación.

Este proyecto se enmarca en el desarrollo de un editor gráfico para soportar la adaptación por parte de usuarios finales. A este tipo de técnica se le conoce como Web Augmentation (a partir de ahora WA).

El termino WA hace referencia a cambios en un sitio web ofreciendo una realidad (el sitio web original) pero aumentada (con modificaciones hechas por el usuario sobre esa realidad), con las que este puede ser más productivo o sentirse más cómodo.

En este proyecto se han trabajado en tres áreas. El primer área, relacionado con la investigación sobre editores utilizados en el mercado. El segundo, relacionado con el desarrollo de animaciones de widgets de un sitio web concreto. Finalmente, el tercero, orientado a la generación automática de una WA a partir de un modelo generado por WebMakeUp, un editor de WAs para usuarios finales.

**Palabras clave (extraídas del PDF):** Aumentación web, Programación de usuario final, Javascript

## Contexto en inglés

Web users differ in their needs, goals, habits and knowledge, which often leads to poor navigation and reduced productivity. Adapting websites to each user is costly for developers, which motivates end-user Web Augmentation (WA). This final degree project develops a graphical editor for end-user web augmentation, covering three areas: (1) a study of editors used in the market, (2) an interaction model for augmentations with animations (state-transition diagrams and blinks patterns), and (3) automatic generation of a Web Augmentation / Chrome extension from a model produced by WebMakeUp, an end-user WA editor.

## Aportaciones principales

- **Estudio de editores de retoque** (audio, vídeo, imágenes y web) para extraer patrones de interacción aplicables a la aumentación web.
- **Modelo de interacciones de aumentación:** diagramas de transición de estados (con GoJS) y modelo de *blinks* con patrones (OR, AND, Choice, Gradual, Domino y Self-Erasable) para animaciones de widgets.
- **Transformación de modelos a extensiones de Google Chrome:** Platform Independent Model (PIM) y Platform Specific Model (PSM), descripción de la transformación, generación del manifest y de la extensión, ejemplos y validación.
- **Gestión del proyecto:** planificación inicial (EDT, GANTT e hitos), metodología de trabajo, calidad, riesgos, seguimiento y control, y resultados.
- **Conclusiones:** conclusiones generales, líneas de trabajo futuras y lecciones aprendidas.

## Índice (extraído de la TOC del PDF)

Los números de página son páginas del PDF tal y como figuran en el índice embebido (`doc.get_toc()`).

- Resumen (PDF p. 3)
- Índice general (PDF p. 5)
- Índice de figuras (PDF p. 9)
- Indice de tablas (PDF p. 13)
- Introducción (PDF p. 15)
  - Sobre las aumentaciones (PDF p. 15)
  - Sobre WebMakeUp (PDF p. 17)
  - Sobre el proyecto (PDF p. 18)
    - Estructura de la memoria (PDF p. 19)
- Antecedentes (PDF p. 21)
  - Marco de conocimiento (PDF p. 21)
  - Marco instrumental (PDF p. 22)
    - Javascript (PDF p. 22)
    - Google Chrome (PDF p. 23)
    - WebMakeUp (PDF p. 23)
  - Marco laboral (PDF p. 24)
- Documento de Objetivos del Proyecto (PDF p. 25)
- Modelo para las interacciones de aumentación (PDF p. 27)
  - Editores de retoque (PDF p. 28)
  - Modelo de diagramas de transición de estados (PDF p. 30)
    - GoJS - Librería de gráficas HTML5 (PDF p. 35)
  - Modelo de blinks (PDF p. 38)
    - Patrones de blinks (PDF p. 41)
- Creación de extensiones Chrome a partir del modelo de aumentación (PDF p. 45)
  - Platform Independent Model - Modelo independiente de la plataforma (PDF p. 46)
  - Platform Specific Model - Modelo especifico de la plataforma (PDF p. 47)
    - Google Chrome (PDF p. 48)
  - Descripción de la transformación de la extensión (PDF p. 53)
    - Creación de la extensión de Chrome (PDF p. 53)
    - Ejecución de la extensión (PDF p. 55)
  - Ejemplos (PDF p. 60)
  - Validación (PDF p. 63)
- Gestión del Proyecto (PDF p. 65)
  - Planificación inicial (PDF p. 65)
    - Estructura de desglose de trabajo - EDT (PDF p. 66)
    - Diagrama de GANTT e Hitos (PDF p. 66)
  - Metodología de trabajo (PDF p. 70)
    - Metodología de trabajo en equipo (PDF p. 70)
    - Metodología de trabajo individual (PDF p. 73)
  - Calidad (PDF p. 75)
    - Orientado al PFG (PDF p. 75)
    - Orientado al desarrollo de WebMakeUp (PDF p. 75)
    - Orientado a la adquisición de conocimientos (PDF p. 76)
  - Riesgos (PDF p. 77)
  - Seguimiento y control (PDF p. 77)
    - Re-planificación en base al congreso ICWE 2014 (PDF p. 80)
    - Re-planificación en base a realización de prácticas en empresa (PDF p. 80)
  - Resultados (PDF p. 83)
- Conclusiones (PDF p. 87)
  - Conclusiones generales (PDF p. 87)
  - Líneas de trabajo futuras (PDF p. 88)
  - Lecciones aprendidas (PDF p. 89)
- Ejemplo de acta de reunión (PDF p. 93)
- Herramientas de Gestión (PDF p. 97)
  - Asana (PDF p. 97)
  - Wiki (PDF p. 98)
  - Gestión de tareas en Access (PDF p. 99)
  - LaTeX (PDF p. 101)
  - GIT (PDF p. 101)
  - Google Code (PDF p. 102)
  - BitBucket (PDF p. 102)
  - Dropbox (PDF p. 103)
  - GoJS (PDF p. 103)
- Breve manual de WebMakeUp (PDF p. 105)
- ConstraintJS (PDF p. 109)
- Bibliografía (PDF p. 111)
- Agradecimientos (PDF p. 113)
