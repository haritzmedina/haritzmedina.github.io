/**
 * Haritz Medina - Personal Website
 * Modern ES Module Application (Vite)
 */

import 'bootstrap/js/dist/collapse'
import 'bootstrap/js/dist/dropdown'
import './styles/main.scss'
import { Controller } from './js/Controller.js'

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
  const app = new Controller()
  app.initialize()
})
