---
title: "SheetChat — Generación de chatbots a partir de hojas de cálculo"
author: "Haritz Medina"
document_type: summary
language: es
pages: 69
source_pdf: https://haritzmedina.com/assets/MasterThesis.pdf
canonical_page: https://haritzmedina.com/research/
---

# SheetChat — Generación de chatbots a partir de hojas de cálculo — Resumen ejecutivo

**Autor:** Haritz Medina  
**Director:** Óscar Díaz  
**Titulación:** Máster en Sistemas Informáticos Avanzados (Sistemas distribuidos y web)  
**Año:** 2016

## Enlaces

- **Texto completo (Markdown):** [master-thesis.md](https://haritzmedina.com/assets/docs/master-thesis.md)
- **PDF original:** [MasterThesis.pdf](https://haritzmedina.com/assets/MasterThesis.pdf)
- **Diapositivas (Markdown):** [master-slides.md](https://haritzmedina.com/assets/docs/master-slides.md)
- **Diapositivas PDF:** [MasterPPT.pdf](https://haritzmedina.com/assets/MasterPPT.pdf)
- **Código:** https://github.com/haritzmedina/SheetBot

## Resumen (español, extraído de la tesis)

Las hojas de cálculo son herramientas que tienen un uso extendido con más de 750 millones de usuarios a lo largo del mundo. Permiten crear complejas simulaciones, modelar situaciones financieras o analizar y mostrar datos a clientes. Sin embargo son herramientas que dentro del mundo móvil son muy demandadas pero complejas de utilizar. Recientes estudios afirman que cerca de un 80% de los usuarios de hojas de cálculo no disponen de un ordenador cuando necesitan consultar datos almacenados en hojas de cálculo. En este trabajo se ha definido un DSL y una aplicación llamada SheetChat que permite a un usuario definir y generar sus propios chatbots que le ayuden a consultar datos de su hoja de datos en una configuración móvil. Se han desarrollado tres casos de uso en tres contextos diferentes donde se evalúa la herramienta.

**Palabras clave (extraídas del PDF):** SpreadSheets, Chatbot, Mobile Setting

## Contexto en inglés

Spreadsheets are widely used tools (over 750 million users worldwide), but consulting them on mobile devices is difficult. Recent studies indicate that around 80% of spreadsheet users do not have a computer at hand when they need to query spreadsheet data. This master's thesis defines a DSL and an application called SheetChat that lets users define and generate their own chatbots to query spreadsheet data in a mobile setting. Three use cases in three different contexts evaluate the tool.

## Aportaciones principales

- **DSL específico de dominio y aplicación SheetChat:** permite definir hojas de cálculo, *intents*, entidades, respuestas y humanización para generar chatbots que consultan datos de hojas de cálculo desde el móvil.
- **Análisis y diseño:** requisitos, modelo de características (Sheet y Chat), metamodelo y sintaxis concreta del DSL.
- **Implementación:** Botkit sobre Slack, JavaScript (ECMAScript 2015 / Node.js) y el motor SQL AlaSQL para traducir las consultas del DSL a SQL.
- **Tres casos de estudio:** notas de asignaturas impartidas por un profesor, calendario de sesiones de un congreso científico y búsqueda de restaurantes de Tripadvisor.
- **Trabajo futuro y conclusiones:** mejoras en el diseño del DSL, usabilidad de los chatbots generados, ecosistema de plataformas y actualización de hojas de cálculo.

## Índice (extraído de la TOC del PDF)

Los números de página son páginas del PDF tal y como figuran en el índice embebido (`doc.get_toc()`).

- Resumen (PDF p. 3)
- Índice de capítulos (PDF p. 5)
- Índice de figuras (PDF p. 9)
- Introducción (PDF p. 13)
- Introducción a los chatbots (PDF p. 17)
  - Definición y contexto de uso (PDF p. 17)
  - Plataformas para desarrollo de agentes conversacionales (PDF p. 19)
- Análisis y diseño de la solución (PDF p. 23)
  - Requisitos (PDF p. 23)
  - Modelo de características (PDF p. 24)
    - Sheet (PDF p. 24)
    - Chat (PDF p. 26)
  - Modelo de datos (PDF p. 29)
    - Metamodelo (PDF p. 29)
    - Sintaxis concreta (PDF p. 30)
- Implementación (PDF p. 33)
  - Botkit (PDF p. 34)
  - Lenguaje de implementación (PDF p. 36)
  - Motor SQL para consultas. AlaSQL (PDF p. 36)
- Casos de estudio (PDF p. 39)
  - Ejemplo 1: Notas de asignaturas impartidas por un profesor (PDF p. 40)
    - Hoja de cálculo con los datos (PDF p. 40)
    - Análisis de preguntas (PDF p. 41)
    - Definición del DSL (PDF p. 41)
    - Ejemplo de uso del chatbot (PDF p. 43)
  - Ejemplo 2: Calendario de sesiones en un congreso científico (PDF p. 45)
    - Hoja de cálculo con los datos (PDF p. 45)
    - Análisis de preguntas (PDF p. 45)
    - Definicion del DSL (PDF p. 46)
    - Ejemplo de uso del chatbot (PDF p. 47)
  - Ejemplo 3: Búsqueda de restaurantes de Tripadvisor (PDF p. 47)
    - Hoja de cálculo con los datos (PDF p. 48)
    - Análisis de preguntas (PDF p. 49)
    - Definicion del DSL (PDF p. 50)
    - Ejemplo de uso del chatbot (PDF p. 51)
- Trabajo Futuro y Conclusiones (PDF p. 55)
  - Trabajo futuro (PDF p. 55)
    - Diseño del DSL (PDF p. 56)
    - Usabilidad de los Chatbot generados (PDF p. 56)
    - Ecosistema de plataformas (PDF p. 57)
    - Hojas de cálculo (PDF p. 57)
  - Conclusiones (PDF p. 58)
- Import.io: Extracción de datos tabulares a partir de la web (PDF p. 61)
- Wit.ai: Procesamiento del lenguaje natural orientado a bots conversacionales (PDF p. 63)
- Bibliografía (PDF p. 67)
- Agradecimientos (PDF p. 69)
