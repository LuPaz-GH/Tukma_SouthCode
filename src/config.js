/*
  ================  CONFIGURACIÓN DE TUKMA  ================
  Datos de contacto y servicios externos.
*/
export const config = {
  // WhatsApp de Tukma: código de país + 9 + característica + número, sin "+", espacios ni guiones.
  // 381 214 1092 (Tucumán) → 54 9 381 2141092
  whatsapp: '5493812141092',
  whatsappVisible: '+54 9 381 214-1092',

  // Email al que llegan los mensajes del formulario (se envían con FormSubmit, gratis y sin cuenta).
  // ⚠ La PRIMERA vez que alguien envía el formulario, FormSubmit manda a este email un mensaje
  //   "Activate Form": hay que abrirlo y tocar el botón. Desde ahí, llegan todos los mensajes.
  // Tip: después de activarlo, FormSubmit da un código (ej.: 'a1b2c3d4...') que se puede poner acá
  //   en "formsubmitId" para que el email no quede visible en el código de la página.
  email: 'tukmasouthcode@gmail.com',
  formsubmitId: '',

  // Automatización de WhatsApp (bot + confirmación al cliente + aviso al equipo).
  // Poner en true SOLO cuando esté configurada en Netlify (ver AUTOMATIZACION-WHATSAPP.md).
  whatsappAutomatico: false,

  // ⚠ Revisar que esta cuenta exista antes de publicar (si no, dejarlo vacío: '')
  instagram: 'tukmasouthcode',
}

export const linkWhatsapp = (mensaje) =>
  `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(mensaje)}`
