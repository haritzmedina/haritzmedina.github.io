---
title: "Editor específico para extensiones de aumentación web — Bachelor's Thesis Slides"
author: "Haritz Medina Camacho"
document_type: presentation
language: es
pages: 52
source_pdf: https://haritzmedina.com/assets/BachelorPPT.pdf
canonical_page: https://haritzmedina.com/research/
---

# Editor específico para extensiones de aumentación web — Bachelor's Thesis Slides

## Slide 1
Editor específico para extensiones de aumentación web
Haritz Medina
Grado en Ingeniería Informática
Ingeniería del Software

## Slide 2
Índice
- Contexto
- Aumentación web con WebMakeUp
  - Edición
  - Generación
  - Ejecución
- Gestión del proyecto
- Conclusiones

## Slide 3
Índice
- Contexto
- Aumentación web con WebMakeUp
  - Edición
  - Generación
  - Ejecución
- Gestión del proyecto
- Conclusiones

## Slide 4
El ejemplo
Poca información de la película
Programación de hasta 30 canales!

## Slide 5
Edición
Editor WebMakeUp
- Ver vídeo

[Slide 5 — visual/diagram slide]

## Slide 6
Arquitectura World Wide Web

[Slide 6 — visual/diagram slide]

## Slide 7
El usuario
No tiene tiempo
Sólo
(re)conoce
widgets y algún
No sabe
programar evento (click)
QUEREMOS
algo rápido funcional, cómodo,
intuitivo, fácil

## Slide 8
Índice
- Contexto
- Aumentación web con WebMakeUp
  - Edición
  - Generación
  - Ejecución
- Gestión del proyecto
- Conclusiones

## Slide 9
WebMakeUp
- Es un editor de aumentaciones para usuarios finales.
- Crea extensiones de Chrome a partir de un DSL.
- Ha sido desarrollado por el grupo Onekin.

## Slide 10
Proceso
Edición
Generación
Ejecución

[Slide 10 — visual/diagram slide]

## Slide 11
Índice
- Contexto
- Aumentación web con WebMakeUp
Edición
Generación
Ejecución
- Gestión del proyecto
- Conclusiones

## Slide 12
Edición
Objetivo
Edición

[Slide 12 — visual/diagram slide]

## Slide 13
Edición
Animaciones
Diagrama de transición de estados
- Los widgets tienen estados y la suma conforma un estado global
Widget1 Widget2 Widget3 Estado A
Widget1 Widget2 Widget3 Estado B
Widget1 Widget2 Widget3 Estado C

## Slide 14
Edición
Animaciones
Diagrama de transición de estados
Widget Filmaffinity visible Widget Filmaffinity oculto

## Slide 15
Edición
Animaciones
Basado en Blinks
Problema del Diagrama de transición de estados
Solución adoptada en los blinks
El concepto de estado global no se entiende
Hacer que el usuario desconozca el estado global
Los Diagramas de Transición de Estados no son escalables
No representando estados globales, se consigue una mejor escalabilidad
El estado disable de los widgets no se usa
Se elimina el estado disable
La representación fuera del Canvas es confusa
Incluir dentro del Canvas mediante flechas que conectan los widgets

## Slide 16
Edición
Animaciones
Basado en Blinks
Basado en Diagramas de Basado en Blinks
Transición de Estados

## Slide 17
Edición
Animaciones
Funcionamiento de los Blinks
click

## Slide 18
Edición
Animaciones
Funcionamiento de los Blinks
mouseover mouseout

## Slide 19
Edición
Animaciones
Patrones basados en blinks
Patrón OR

## Slide 20
Edición
Animaciones
Patrones basados en blinks
Patrón AND

## Slide 21
Edición
Animaciones
Patrones basados en blinks
Patrón Choice

## Slide 22
Edición
Animaciones
Patrones basados en blinks
Patrón Gradual

## Slide 23
Edición
Animaciones
Patrones basados en blinks
Patrón Domino

## Slide 24
Edición
Animaciones
Patrones basados en blinks
Patrón Self- Erasable

## Slide 25
Edición
Editor WebMakeUp
- Ver vídeo

[Slide 25 — visual/diagram slide]

## Slide 26
Índice
- Contexto
- Aumentación web con WebMakeUp
Edición
Generación
Ejecución
- Gestión del proyecto
- Conclusiones

## Slide 27
Edición
Modelo de datos

[Slide 27 — visual/diagram slide]

## Slide 28
Edición
Modelo de datos

[Slide 28 — visual/diagram slide]

## Slide 29
Edición
Modelo de datos

[Slide 29 — visual/diagram slide]

## Slide 30
Edición
Resultado. Metamodelo

[Slide 30 — visual/diagram slide]

## Slide 31
Índice
- Contexto
- Aumentación web con WebMakeUp
Edición
Generación
Ejecución
- Gestión del proyecto
- Conclusiones

## Slide 32
Generación
Objetivo
Generación

[Slide 32 — visual/diagram slide]

## Slide 33
Generación
¿Por qué Chrome?

[Slide 33 — visual/diagram slide]

## Slide 34
Generación
Chrome. Desarrollo
CSS
HTML
JAVASCRIPT

[Slide 34 — visual/diagram slide]

## Slide 35
Generación
Chrome. Debugging
Consola Javascript
Estilos
Single
Window
DOM CSS

## Slide 36
Chrome. Extensiones
Generación
Estructura

[Slide 36 — visual/diagram slide]

## Slide 37
Chrome. Extensiones
Generación
Manifest
Versión
Nombre + Descripción
Content Script
Permisos

## Slide 38
Generación
Meta - modelo

[Slide 38 — visual/diagram slide]

## Slide 39
Generación
Adaptación manifest

[Slide 39 — visual/diagram slide]

## Slide 40
Generación
Resultado. Extensión
Librerías Javascript
Interprete de widgets
Interprete de animaciones
Interprete de la aumentación Modelo de datos
Manifest
Otros componentes

## Slide 41
Índice
- Contexto
- Aumentación web con WebMakeUp
Edición
Generación
Ejecución
- Gestión del proyecto
- Conclusiones

## Slide 42
Ejecución
Objetivo
Ejecución

[Slide 42 — visual/diagram slide]

## Slide 43
Ejecución
Interpretación
- Un Mod tiene una lista de widgets relacionados por blinks
- Por cada widget, se crea una FSM

## Slide 44
Ejecución
Interpretación
Añadir estados
Añadir
transiciones
Indicar estado inicial
Eventos en las transiciones

## Slide 45
Ejecución
Resultado. Aumentación

[Slide 45 — visual/diagram slide]

## Slide 46
Índice
- Contexto
- Aumentación web con WebMakeUp
  - Edición
  - Generación
  - Ejecución
- Gestión del proyecto
- Conclusiones

## Slide 47
Dedicación y desviaciones

[Slide 47 — visual/diagram slide]

## Slide 48
Dedicación y desviaciones
140,00
120,00
100,00
80,00
60,00 Planificado
Estimado
Realizado
40,00
20,00
0,00
Tiempo de dedicación por categoría en horas

## Slide 49
Índice
- Contexto
- Aumentación web con WebMakeUp
  - Edición
  - Generación
  - Ejecución
- Gestión del proyecto
- Conclusiones

## Slide 50
Limitaciones y trabajo futuro
- Disponible solo para Chrome
- Generación multiplataforma: userscripts

## Slide 51
Conclusiones
- Las herramientas Do-ItYourself permiten:
  - Cumplir con las especificaciones del usuario
  - El usuario es el responsable del desarrollo
  - Puede modificarlo
- El PFG ha permitido completar funcionalidades de WebMakeUp:
  - Pudiendo enviar un paper a las conferencias:

## Slide 52
Preguntas

[Slide 52 — visual/diagram slide]
