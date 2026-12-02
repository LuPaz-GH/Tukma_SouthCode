import React from 'react'
import ReactDOM from 'react-dom/client'
import './bootstrap.scss' // solo las partes de Bootstrap que usa la web
import 'bootstrap-icons/font/bootstrap-icons.css'
import './index.css'
import './secciones.css'
import App from './App.jsx'
import { ProveedorIdioma } from './idioma.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ProveedorIdioma>
      <App />
    </ProveedorIdioma>
  </React.StrictMode>
)
