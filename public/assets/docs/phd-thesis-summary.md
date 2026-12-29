---
title: "Harnessing customization in Web Annotation: A Software Product Line approach"
author: "Haritz Medina Camacho"
document_type: summary
language: en
pages: 222
source_pdf: https://haritzmedina.com/assets/PhD_Thesis.pdf
canonical_page: https://haritzmedina.com/research/
---

# Harnessing customization in Web Annotation: A Software Product Line approach — Executive Summary

**Author:** Haritz Medina Camacho  
**Supervisors:** Prof. Dr. Oscar Díaz García, Dr. Maider Azanza Sesé  
**Institution:** University of the Basque Country (UPV/EHU), Department of Computer Languages and Systems, San Sebastián, Spain  
**Year:** 2022  
**Degree:** Doctor of Philosophy (international mention)

## Links

- **Full text (Markdown):** [phd-thesis.md](https://haritzmedina.com/assets/docs/phd-thesis.md)
- **Original PDF:** [PhD_Thesis.pdf](https://haritzmedina.com/assets/PhD_Thesis.pdf)
- **Dissertation slides (Markdown):** [phd-dissertation-slides.md](https://haritzmedina.com/assets/docs/phd-dissertation-slides.md)
- **Dissertation slides PDF:** [PhD_Dissertation_ppt.pdf](https://haritzmedina.com/assets/PhD_Dissertation_ppt.pdf)

## Abstract (English, extracted from the thesis)

Web annotation is a common and social behavior that helps to mediate reading-writing interaction by conveying information, adding comments, and inspiring conversation in web documents. It is used in areas from Social Sciences and Humanities, Journalism Investigation, Biological Sciences or Education, just to name a few. Annotation activities are heterogeneous, where end-users (students, journalists, data curators, researchers, and so on) have very different requirements for creating, modifying, and reusing annotations. This resulted in a large amount of web annotation tools and different ways to represent and store web annotations. To facilitate reuse and interoperability, several attempts have been made during the last decades to standardize web annotations (e.g., Annotea or Open Annotation) resulting in the W3C Annotation recommendations published in 2017. W3C recommendations provide a framework for annotation representation (data model and vocabulary) and transportation (protocol). However, there is still a gap in how annotation clients (tools and user interfaces) are developed, making developers reimplement common functionalities (i.e., highlighting, commenting, storing,...) to create their customized annotation tool.

This thesis aims to provide a reuse platform for the development of web annotation tools for review. To this end, we operationalize this vision through a Software Product Line called WACline. WACline is a family of annotation products that allow developers to create custom web annotation browser extensions, facilitating the reusability of core assets and their adaptation to their specific review context. It was created following a knowledge accumulation process where each annotation product learns from previously created annotation products. Finally, we reach a family of annotation clients that gives support for three reviewing practices: systematic literature review data extraction (Highlight&Go), students' assignments review in higher education (Mark&Go), and conference and journals peer-review (Review&Go). For each of the review contexts, an evaluation with real stakeholders has been conducted to validate efficiency and effectiveness improvements brought by customized annotation tools in their practice.

## Resumen (Spanish, opening of the extended abstract)

Las anotaciones permiten proporcionar información extra asociada a un fragmento en particular de un documento o pieza de información. Esas notas se suelen utilizar para dar comentarios, inspirar el debate o facilitar el proceso de aprendizaje. Las anotaciones se llevan utilizando durante siglos en formato físico, como puede ser en papel o en libros. A medida que toda la información se está digitalizando, y más en concreto, trasladando a la web, surge la necesidad de realizar anotaciones también en la web. Desde la creación de la web, Tim Berners-Lee concibió las anotaciones como una capa sobre la web donde los usuarios podían complementar la web con sus propias notas. Desde la creación de la primera herramienta de anotación en 1994 se han creado cientos de aplicaciones, desde herramientas de propósito general (como Hypothes.is o Diigo) hasta herramientas de anotación especializadas para abordar tareas más específicas dentro de contextos como la biomedicina, educación o ciencias sociales.

> The full Spanish *Resumen* (PDF pp. 4–10) is preserved in [phd-thesis.md](https://haritzmedina.com/assets/docs/phd-thesis.md).

## Topics & Keywords

- Web Annotation (W3C Web Annotation Data Model, Vocabulary and Protocol)
- Software Product Line Engineering (SPLE) and systematic software reuse
- Action Design Research (ADR) / Design Science Research (DSR)
- Systematic Literature Review (SLR) data extraction — Highlight&Go
- Assignment marking and e-feedback in higher education — Mark&Go
- Academic peer review — Review&Go
- WACline (Web Annotation Client-line), the resulting Software Product Line

## Key Contributions

- **WACline (Web Annotation Client-line).** A Software Product Line for creating customized web annotation browser extensions in the review domain. At release v0.3 (mid-2021) WACline accounted for 16,179 SLOC (9,700 in the core and 6,479 in variability). It supported the three thesis products (Highlight&Go, Mark&Go and Review&Go) and third-party tools (Concept&Go, Docal and Fival). Reuse rates reported in Chapter 7: 57.62% of LOCs reused by three products, 11.11% by two, 27.39% by one, and 3.88% planned for new products.
- **Highlight&Go (Chapter 3).** Web annotation tool for data extraction in Systematic Literature Reviews (SLRs), combining a browser extension with a Google Sheets script. It supports data portability through W3C Web Annotations and addresses efficiency and effectiveness (codebook-based color-coded highlighting, transparent persistence to Google Sheets, in-context navigation and metadata capture). Evaluated qualitatively (diary studies and a confirmatory focus group) and quantitatively (comparison with Garousi's standalone spreadsheets).
- **Mark&Go (Chapter 4).** Assignment marking tool integrated with Moodle to provide timely, specific, contextualized and personal feedback at scale in higher education, evaluated with lecturers in real courses.
- **Review&Go (Chapter 5).** Peer-review annotation tool with a color-coded highlighter, canvas view and automatic report drafting based on review frameworks (including ACM Empirical Standards in the second BIE cycle), with a preliminary evaluation with researchers.
- **Design knowledge accumulation through SPLs (Chapter 6).** Extends Action Design Research with a "fitness cycle" to systematically reuse software and design knowledge across projects, evolving Highlight&Go into Mark&Go and Review&Go and refactoring them into WACline.
- **Main research question (Chapter 8).** "How to design a platform to systematically reuse features (ARTIFACT) that satisfies heterogeneity and extensibility (REQUIREMENT) so that developers reduce the development and maintenance cost (STAKEHOLDER GOAL) in the creation of web annotation extensions for reviewing? (CONTEXT)"
- **Dissemination.** WACline was published in *SoftwareX* 18 (2022), article 101090, DOI: 10.1016/j.softx.2022.101090; open-source code at https://github.com/onekin/wacline. Related publications include EASE'19, DESRIST'19, HICSS'21, PEERE'20, JISBD'18, IAnnotate'18 and IAnnotate'19.

## Table of Contents (from PDF outline)

Page numbers are PDF page numbers as stored in the embedded outline (`doc.get_toc()`).

- Introduction (PDF p. 26)
  - Overview (PDF p. 26)
  - Context (PDF p. 26)
  - Looking for an interesting Research Question (PDF p. 27)
  - Looking for an important Research Question (PDF p. 29)
    - The context: annotation for review (PDF p. 29)
    - The goal: reduce the development and maintenance cost of annotation tools for review (PDF p. 31)
  - Research approach: Action Design Research (PDF p. 33)
  - Outline (PDF p. 35)
  - Conclusion (PDF p. 37)
- Web Annotation: Theme & Variations (PDF p. 38)
  - Overview (PDF p. 38)
  - The Theme: Web Annotation (PDF p. 38)
  - The variations in the reviewing process (PDF p. 42)
    - Systematic literature review data extraction (PDF p. 42)
    - Providing Quality feedback at scale in Higher Education (PDF p. 44)
    - Quality feedback in Peer Review (PDF p. 44)
  - The variations in the implementation support (PDF p. 45)
  - The journey towards Software Product Lines (PDF p. 46)
  - Conclusion (PDF p. 49)
- Web annotation for Data extraction in SLR (PDF p. 50)
  - Introduction (PDF p. 50)
  - Problem formulation (PDF p. 51)
    - Practice-inspired research (PDF p. 51)
    - Theory-ingrained artifact (PDF p. 55)
  - Building, Intervention, and Evaluation process (PDF p. 57)
  - Building: data extraction portability (PDF p. 58)
    - Classifying (PDF p. 59)
    - CodebookDevelopment (PDF p. 61)
    - Assessing (PDF p. 61)
    - Categorization (PDF p. 61)
  - Building: DE efficiency and effectiveness (PDF p. 62)
    - Write: Highlighter (PDF p. 62)
    - Read: Spreadsheets (PDF p. 67)
  - Intervention (PDF p. 71)
  - Evaluation (PDF p. 73)
    - Impact on the tool (PDF p. 73)
    - Impact on the data extraction process (PDF p. 75)
    - Qualitative evaluation: confirmatory focus group (PDF p. 75)
    - Quantitative evaluation: comparison with Garousi's standalone spreadsheets (PDF p. 80)
    - Threats to validity (PDF p. 81)
  - Formalization of Learning (PDF p. 82)
    - Generalization of the Problem Instance (PDF p. 83)
    - Generalization of the Solution Instance (PDF p. 83)
    - Derivation of design principles (PDF p. 84)
  - Summary of the ADR process (PDF p. 84)
  - Conclusion (PDF p. 84)
- Web annotation for assignment marking (PDF p. 88)
  - Introduction (PDF p. 88)
  - Problem formulation (PDF p. 89)
    - Feedback dilemma (PDF p. 89)
    - Practice-inspired research (PDF p. 91)
    - Theory-Ingrained Artifact (PDF p. 96)
  - Building, Intervention, and Evaluation process (PDF p. 97)
  - Building (PDF p. 98)
    - Acting upon specific & contextualized feedback (PDF p. 98)
    - Acting upon personal feedback (PDF p. 99)
    - Acting upon timely feedback (PDF p. 102)
  - Intervention (PDF p. 104)
  - Evaluation (PDF p. 105)
    - Impact on the tool (PDF p. 105)
    - Impact on the marking process (PDF p. 107)
    - Threats to validity (PDF p. 112)
  - Formalization of Learning (PDF p. 113)
    - Generalization of the problem (PDF p. 113)
    - Generalization of the solution (PDF p. 114)
    - Derivation of design principles (PDF p. 115)
  - Conclusion (PDF p. 116)
- Web Annotation for peer review (PDF p. 120)
  - Introduction (PDF p. 120)
  - Problem formulation (PDF p. 121)
    - Practice-inspired research (PDF p. 121)
    - Theory-ingrained artifact (PDF p. 122)
  - Building, Intervention, and Evaluation process (PDF p. 126)
  - BIE1: Acting upon performant peer review (PDF p. 127)
    - Build (PDF p. 127)
    - Intervention and evaluation (PDF p. 131)
  - BIE2: Review Quality based on Empirical Standards (PDF p. 134)
    - Build (PDF p. 134)
    - Intervention and evaluation (PDF p. 137)
  - Formalization of Learning (PDF p. 137)
    - Generalization of the problem (PDF p. 137)
    - Generalization of the solution (PDF p. 139)
  - Conclusion (PDF p. 140)
- DK accumulation using SPL (PDF p. 144)
  - Introduction (PDF p. 144)
  - Background (PDF p. 146)
  - Fit design as a Continuous Improvement practice (PDF p. 147)
  - Pilot study: Highlight&Go (PDF p. 150)
  - The fitness cycle (PDF p. 152)
  - From Highlight&Go to WACline (PDF p. 154)
    - Domain Engineering (PDF p. 154)
    - Application engineering (PDF p. 155)
  - Conclusion (PDF p. 157)
- WACline (PDF p. 158)
  - Introduction (PDF p. 158)
  - The annotation model (PDF p. 159)
  - Software description (PDF p. 161)
    - Architecture (PDF p. 163)
    - Functionalities (PDF p. 163)
  - Evaluation (PDF p. 166)
    - Third-party examples (PDF p. 166)
    - Gains in development and maintenance (PDF p. 170)
    - Threats to validity (PDF p. 171)
  - Impact (PDF p. 174)
  - Conclusion (PDF p. 175)
- Conclusions (PDF p. 176)
  - Overview (PDF p. 176)
  - Results (PDF p. 176)
  - Publications (PDF p. 178)
  - Practical impact (PDF p. 179)
  - Future work (PDF p. 181)
    - SLR support using web annotation and Highlight&Go (PDF p. 181)
    - Support for assessment in education using web annotation and Mark&Go (PDF p. 182)
    - Supporting peer-reviewing using web annotation and Review&Go (PDF p. 182)
    - WACline (PDF p. 183)
    - Third-party created annotation tools evaluation (PDF p. 184)
  - Research stage (PDF p. 184)
  - Conclusion (PDF p. 184)
- Highlight&Go's focus group (PDF p. 186)
- Mark&Go's focus group (PDF p. 190)
- Variants configuration (PDF p. 194)
- Review&Go draft (PDF p. 196)
