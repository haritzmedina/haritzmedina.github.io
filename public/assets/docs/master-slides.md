---
title: "SheetChat — Generación de chatbots a partir de hojas de cálculo — Master's Thesis Slides"
author: "Haritz Medina"
document_type: presentation
language: es
pages: 44
source_pdf: https://haritzmedina.com/assets/MasterPPT.pdf
canonical_page: https://haritzmedina.com/research/
---

# SheetChat — Generación de chatbots a partir de hojas de cálculo — Master's Thesis Slides

## Slide 1
SheetChat:
Generación de
chatbots a partir
de hojas de cálculo
Haritz Medina Camacho
Director: Óscar Díaz García
Máster en Sistemas Informáticos Avanzados

## Slide 2
Agenda
- Contexto y problema
- Chatbot
- SheetChat
- Casos de estudio
- Conclusiones

## Slide 3
Contexto y problema

[Slide 3 — visual/diagram slide]

## Slide 4
Contexto y problema
Smartphone
- El Smartphone ofrece movilidad, pero se reduce su usabilidad debido a:
  - El contexto móvil hace complejo su uso: calle, ruido
  - Conectividad limitada y poco fiable
  - Tamaño de pantalla reducido
  - Limitación de procesamiento
  - Entrada de datos mediante: teclado táctil, gestos o voz
- Hay tareas muy demandadas difíciles de llevar a cabo, como consultar hojas de cálculo.

## Slide 5
Contexto y problema
Hojas de cálculo
- Un estudio [Derek Flood, 2011] revela que el 79% de personas seleccionadas a través del European Spreadsheet Risk Interest Group requieren de consultas a hojas de cálculo en una configuración móvil:
  - Para consultas del día a día o cotidianas
  - Demostración de datos a clientes
  - Hojas de cálculo compartidas con compañeros de trabajo

## Slide 6
Contexto y problema
Hojas de cálculo
- El problema: son difíciles de consultar las hojas de cálculo:
  - No se pueden representar todos los datos en una pantalla
  - Hay que hacer scrolling vertical y horizontal para consultar datos

## Slide 7
Contexto y problema
SheetChat

[Slide 7 — visual/diagram slide]

## Slide 8
Chatbot

[Slide 8 — visual/diagram slide]

## Slide 9
Chatbot
Definición
- Chatbot o bot conversacional o agente conversacional.
- Es un software que trata de simular una conversación con un humano con tal de automatizar tareas que actualmente realizan los usuarios por si mismos:
  - Reservar un restaurante
  - Añadir un evento al calendario
  - Buscar información
Asistente
Chatbot personal

## Slide 10
Chatbot
Interacción

[Slide 10 — visual/diagram slide]

## Slide 11
Chatbot
¿Por qué chatbots?
- El chat es una interfaz sencilla ya que los seres humanos interactuamos mediante conversaciones:
  - Es mucho más intuitivo que clicar en botones con un mouse
- Los jóvenes, que coparán el mercado en el futuro, dedican más tiempo al chat que a las redes sociales

## Slide 12
Chatbot
¿Por qué chatbots?

[Slide 12 — visual/diagram slide]

## Slide 13
Chatbot
Plataformas
- Plataforma conversacional: el servicio donde el usuario chatea con el chatbot.
- Plataforma de desarrollo: el servicio o librería utilizada para crear el chatbot
  - Telegram Bot API
  - Microsoft Bot Framework
  - Botkit

## Slide 14
SheetChat

[Slide 14 — visual/diagram slide]

## Slide 15
SheetChat
Objetivo
- Qué: creación de chatbots
- Quién: dueños de hojas de cálculo
- Para qué: facilitar la interfaz de consulta de sus hojas de cálculo
- Cómo: mediante un DSL (Lenguaje Específico de Dominio)

## Slide 16
SheetChat
¿Qué es un DSL?
- Un DSL es un lenguaje de programación o especificación
- Está dedicado a resolver un problema concreto o a un dominio concreto
- Utiliza una notación y abstracciones concretas que permiten una expresividad más clara y fuerte
- En contraposición con los Lenguajes de Propósito General

## Slide 17
SheetChat
Research question
- ¿Cúales son las abstracciones necesarias para captar la esencia de un chatbot que se utilice para consultar hojas de cálculo?

## Slide 18
SheetChat
Modelo de características
SheetChat
<<1..n>>
Sheet Chat
<<1..n>>
SpreadSheetID Range Query Humanization
<<1..n>> Intent
Intent TargetEntity Response Greeting disambiguation
Response
Suggestion Customization

## Slide 19
SheetChat
Metamodelo
<<enumeration>> MaskType
=
!=
LIKE
>
Sheet
0..M >=
gSheetName: String gSheetRange: String <
<=
!>
SheetChat
1..M
!<
Intent
1..M ID: String Entities
inputColumn: String[]
1..M mask: MaskType
entityNotFoundMsg: String
entityMissingMsg: String
Chat
description: String
greetings: String
Response
outputColumn: String[]
numberOfResponses: Integer
customResponseStructure: String[]
notFoundMessage: String
showColumnName: boolean

## Slide 20
Casos de estudio

[Slide 20 — visual/diagram slide]

## Slide 21
Casos de estudio
@notasbot
- Un profesor dispone de las notas de sus alumnos almacenadas en hojas de cálculo: matemática y física
- Utiliza la evaluación continua:
  - Trabajos y exámenes parciales durante el curso
  - Un examen final para los suspensos en continua
- Las preguntas habituales que realiza sobre las notas:
  - ¿Qué nota ha sacado Adrian en un parcial concreto?
  - ¿Qué nota ha sacado Aurora en los exámenes?
  - ¿Qué nota media ponderada lleva Esther en los trabajos?
  - ¿Ha aprobado Alberto la evaluación continua de Matemática?

## Slide 22
Casos de estudio
@notasbot – Hoja de cálculo

[Slide 22 — visual/diagram slide]

## Slide 23
Casos de estudio
@notasbot – Consultas en el DSL
SheetChat
<<1..n>>
Sheet Chat
<<1..n>>
SpreadSheetID Range Query Humanization
<<1..n>> Intent
Intent TargetEntity Response Greeting disambiguation
Response
Suggestion Customization

## Slide 24
¿Ha aprobado Alberto la evaluación continua de Matemática?
…
SELECT ContAprobado, Alumno
FROM NotasMate
WHERE Alumno LIKE "%alberto%"

## Slide 25
Hojas de cálculo
Intent
Respuesta
Entidades

[Slide 25 — visual/diagram slide]

## Slide 26
Casos de estudio
@notasbot – Humanización en el DSL
SheetChat
<<1..n>>
Sheet Chat
<<1..n>>
SpreadSheetID Range Query Humanization
<<1..n>> Intent
Intent TargetEntity Response Greeting disambiguation
Response
Suggestion Customization

## Slide 27
Saludo
Respuesta personalizada

[Slide 27 — visual/diagram slide]

## Slide 28
Casos de estudio
@notasbot – Ejecución de la consulta
Saludo
Consulta

## Slide 29
Casos de estudio
@notasbot – Ejecución de la consulta
Sugerencias

## Slide 30
Casos de estudio
@conferencebot
- Un asistente al congreso WISE 2015 dispone de un calendario con las sesiones que desea consultar durante el congreso
- Algunas preguntas habituales durante el congreso son:
  - ¿Qué charlas hay hoy a las 15:00?
  - ¿Cuándo son las charlas sobre seguridad web?
  - ¿En qué sesiones participa una persona?

## Slide 31
Casos de estudio
@conferencebot – Hoja de cálculo

[Slide 31 — visual/diagram slide]

## Slide 32
Casos de estudio
@conferencebot – Definición DSL
Búsqueda en múltiples columnas

## Slide 33
Casos de estudio
@conferencebot – Ejecución de la consulta
Consulta

## Slide 34
Casos de estudio
@conferencebot
Demo

[Slide 34 — visual/diagram slide]

## Slide 35
Casos de estudio
@tripadvisor
- Consulta de restaurantes en Miami con Tripadvisor.
- Se utiliza import.io para extraer hojas de cálculo de una búsqueda de Tripadvisor.
- Preguntas habituales a la hora de buscar restaurantes:
  - ¿Puedes mostrarme restaurantes con comida vegana?
  - ¿Puedes darme información sobre restaurantes italianos más baratos de 15$?

## Slide 36
Casos de estudio
@tripadvisor – Hoja de cálculo

[Slide 36 — visual/diagram slide]

## Slide 37
Número de resultados a mostrar
Comparación de valores numéricos

## Slide 38
Casos de estudio
@tripadvisor

[Slide 38 — visual/diagram slide]

## Slide 39
Casos de estudio
@tripadvisor
Demo

[Slide 39 — visual/diagram slide]

## Slide 40
Conclusiones y trabajo futuro

[Slide 40 — visual/diagram slide]

## Slide 41
Trabajo futuro
- Evaluación de la herramienta
- Generación del DSL mediante una interfaz gráfica o web
- Proporcionar más recursos para mejorar la usabilidad de los chatbots generados
- Estudio del ecosistema de plataformas

## Slide 42
Conclusiones
- Definir patrones o buenas prácticas para la generación de chatbots ayuda a reducir el coste de aprendizaje de uso del bot
- Herramientas NLP y AI actuales como Wit.ai permiten desarrollar chatbots capaces de interpretar lenguaje natural con poco entrenamiento

## Slide 43
Bibliografía
- Flood, D., Harrison, R., & Daid, K. M. (2011). Spreadsheets on the Move : An Evaluation of Mobile Spreadsheets.
- Flood, D. (2010). Natural language processing for spreadsheet information retrieval. Natural Language Processing and Information Systems, 5723, 309–312. http://doi.org/10.1007/978-3-642-12550-8_32
- Montag, C., Błaszkiewicz, K., Sariyska, R., Lachmann, B., Andone, I., Trendafilov, B., … Markowetz, A. (2015). Smartphone usage in the 21st century: who is active on WhatsApp? BMC Research Notes, 8, 331. http://doi.org/10.1186/s13104-015-1280-z

## Slide 44
Preguntas

[Slide 44 — visual/diagram slide]
