# Automatización de WhatsApp de Tukma

Guía para activar el bot y los avisos automáticos. El código ya está hecho; solo falta configurar
las cuentas. Se hace **una sola vez** y lleva aproximadamente una tarde.

## Qué hace cuando está activo

| Cuándo | Qué pasa | Archivo |
|---|---|---|
| Un cliente escribe al WhatsApp de Tukma | Recibe la bienvenida y un menú: **Pedir presupuesto, Página web, Tienda online, Sistema de gestión, App móvil, Hablar con alguien**. Según lo que elige, el bot le pide los datos que hacen falta y le avisa que sigue una persona del equipo. Después se queda callado 24 h para no interrumpir. Si el cliente escribe **"menú"**, vuelven a aparecer las opciones. | `netlify/functions/whatsapp-bot.mjs` |
| Un cliente completa el formulario de la web | 1) Le llega a **su** WhatsApp: "¡Recibimos tu consulta!". 2) Al equipo le llega un aviso con nombre, teléfono y mensaje. (El email sigue llegando igual.) | `netlify/functions/nueva-consulta.mjs` |
| Un cliente elige una opción en el bot | El equipo recibe un aviso con la opción que eligió. | `whatsapp-bot.mjs` |

Los textos del bot se cambian en `TEXTOS`, al principio de `netlify/functions/whatsapp-bot.mjs`.

## Antes de empezar: dos cosas importantes

1. **El bot usa la API oficial de WhatsApp (de Meta), no la app.** La API permite menús y respuestas
   automáticas. Hay dos caminos para el número:
   - **Mismo número que la app (coexistencia):** Meta permite en muchos países conectar un número que ya
     usa WhatsApp Business a la API y seguir usando la app en el celular. Si al conectar el número en
     Meta les aparece esa opción, es la más cómoda.
   - **Número nuevo para el bot:** si no aparece la opción, usen un chip nuevo solo para la API, porque
     un número que pasa a la API deja de funcionar en la app.
2. **Costos:** responderle a alguien que escribió primero (el bot) **no tiene costo**. Los mensajes que
   inicia Tukma con plantilla (la confirmación del formulario y los avisos al equipo) tienen un costo
   chico por mensaje que cobra Meta. Para eso hay que cargar una tarjeta en el administrador comercial.
   Revisen los precios actuales en la página de precios de WhatsApp Business de Meta.

## Paso 1 · Publicar la web en Netlify

1. Crear una cuenta en [netlify.com](https://www.netlify.com) (gratis) y subir este proyecto,
   conectándolo a GitHub o arrastrando la carpeta.
2. Netlify lee `netlify.toml` y arma todo solo, incluidas las funciones.
3. Anotar la dirección del sitio (ej.: `https://tukma.netlify.app`, o el dominio propio cuando lo tengan).

## Paso 2 · Crear la app en Meta

1. Entrar a [developers.facebook.com](https://developers.facebook.com) con la cuenta de Facebook de Tukma.
2. **Mis apps → Crear app** → tipo **Empresa** → asociarla al **administrador comercial** de Tukma
   (si no tienen, se crea en el momento).
3. En la app, agregar el producto **WhatsApp**.
4. En **WhatsApp → Configuración de la API**:
   - Agregar el número de teléfono (ver "Antes de empezar") y verificarlo con el código por SMS.
   - Copiar el **Identificador del número de teléfono** → es `WHATSAPP_PHONE_ID`.
5. Crear un **token permanente**: Administrador comercial → Configuración del negocio → Usuarios del sistema
   → crear uno con rol Administrador → **Generar token** con los permisos `whatsapp_business_messaging` y
   `whatsapp_business_management` → es `WHATSAPP_TOKEN`. ⚠ **No compartirlo con nadie.**
6. En la app: **Configuración de la app → Básica → Clave secreta de la app** → es `WHATSAPP_APP_SECRET`.

## Paso 3 · Cargar las claves en Netlify

En Netlify: **Site configuration → Environment variables → Add a variable**:

| Variable | Qué poner |
|---|---|
| `WHATSAPP_TOKEN` | El token permanente (paso 2.5) |
| `WHATSAPP_PHONE_ID` | El identificador del número (paso 2.4) |
| `WHATSAPP_APP_SECRET` | La clave secreta de la app (paso 2.6) |
| `WHATSAPP_VERIFY_TOKEN` | Una contraseña inventada por ustedes, ej.: `tukma-sur-2026` (se usa en el paso 4) |
| `TUKMA_AVISOS_A` | El WhatsApp donde quieren recibir los avisos, en formato `549381XXXXXXX` (conviene que sea el celular personal de alguien del equipo, distinto del número del bot) |
| `SITIO_URL` | La dirección de la web, ej.: `https://tukma.netlify.app` (sin barra al final) |

Después de cargarlas: **Deploys → Trigger deploy** para que las tome.

## Paso 4 · Conectar el bot (webhook)

1. En Meta: **WhatsApp → Configuración → Webhook → Editar**.
2. **URL de devolución de llamada:** `https://<tu-sitio>/api/whatsapp-bot`
3. **Token de verificación:** lo mismo que pusieron en `WHATSAPP_VERIFY_TOKEN`.
4. Tocar **Verificar y guardar**. Si sale bien, Netlify está respondiendo.
5. En **Campos del webhook**, suscribirse a **messages**.

Prueba: escribí "hola" al número del bot desde otro celular. Te tiene que llegar la bienvenida con el menú.

## Paso 5 · Crear las plantillas (para el formulario y los avisos)

En **Administrador de WhatsApp → Plantillas de mensajes → Crear plantilla**. Meta las revisa;
la aprobación suele tardar desde minutos hasta un día.

**1) `confirmacion_consulta`** · Categoría: **Utilidad** · Idioma: **Español (ARG)**
```
¡Hola, {{1}}! 👋 Recibimos tu consulta en Tukma South Code. Ya la estamos leyendo y te respondemos por acá a la brevedad. ¡Gracias por escribirnos!
```

**2) `aviso_equipo`** · Categoría: **Utilidad** · Idioma: **Español (ARG)**
```
🔔 Nueva consulta para Tukma
Nombre: {{1}}
WhatsApp: {{2}}
Detalle: {{3}}
```

Si les cambian el nombre o el idioma, ajustar las variables opcionales `WHATSAPP_PLANTILLA_CONFIRMACION`,
`WHATSAPP_PLANTILLA_AVISO` y `WHATSAPP_PLANTILLA_IDIOMA` (por defecto `es_AR`).

## Paso 6 · Activarlo en la web

En `src/config.js` cambiar `whatsappAutomatico: false` a `true` y volver a publicar.

## Si algo no anda

- **Netlify → Logs → Functions** muestra los errores del bot y de los avisos, con el detalle de Meta.
- `Firma inválida` → revisar `WHATSAPP_APP_SECRET`.
- `(#131030) Recipient phone number not in allowed list` → la app está en modo prueba: en Meta, agregar
  el número de destino como número de prueba, o publicar la app.
- `Template name does not exist` → la plantilla no está aprobada o el nombre/idioma no coincide.
- La versión de la API (`v22.0`) se puede cambiar con la variable `WHATSAPP_API_VERSION` cuando Meta la
  dé de baja.
