# Cerra Labs — pendientes

Estado: **desplegada en producción** — https://cerralabs.es

Última verificación en producción: 12 de diciembre de 2026, commit `5de53a5`.
Comprobado con curl sin caché: las 15 URLs del sitemap, las páginas `noindex`
y la landing de campaña dan 200, y el JSON-LD de `/` y `/abogados` es válido,
con `#service` como `Service` y sin `ProfessionalService` ni `LocalBusiness`.

Completadas las fases RD1, M5.5, M5.6, M5.7 y M4. Auditorías en verde y crawl de
Screaming Frog contra producción sin errores; ese crawl es anterior al cutover
de dominio y no cubre las páginas creadas después. Falta lo que depende de
decisiones tuyas o de cuentas externas.

- Repositorio: https://github.com/seojesusarteaga-gif/cerralabs (público)
- Cada `git push` a `main` despliega solo. Verificado.
- **Fase RD3 cerrada.** El formulario de /contacto está operativo: cada envío
  avisa por Telegram (bot @cerralabs_bot) y por email. Verificado en producción
  con un envío real desde el navegador.
- `RESEND_FROM` está puesta en Vercel; el dominio sigue sin verificar en
  Resend, así que el aviso por email puede caer en spam.
- **Ticket mínimo unificado en 1.000 €.** Sale de la constante `TICKET_MINIMO`
  de `src/config/site.ts`, que leen las cinco verticales, la portada, la
  landing de campaña y los `fit` de `VERTICALS`. Dos sitios llevan la cifra a
  mano y hay que repasarlos al cambiarla: `public/agent.txt`, que es texto
  plano, y los tramos de `TICKET_OPCIONES`, que son rangos con dos extremos.
- **Landing de campaña** en `/cerrar-mas-ventas`, con `noindex`, sin menú y
  fuera del sitemap. Confirmación propia en `/gracias-llamada`, que es la única
  señal de conversión disponible: no hay analítica en el sitio.
- **Candidaturas de closer** en `/unete-como-closer`, con endpoint y tabla
  propios. Abierta a perfiles sin experiencia previa.

Nota sobre M5.5: no había librerías de skills disponibles en el entorno, así que
la pasada de SEO, UX y copy se hizo con criterio propio. Los 14 H1 se verificaron
idénticos antes y después.

## Bloqueantes antes de publicar — todos resueltos

| Qué | Dónde se toca | Nota |
|---|---|---|
| ~~Activación de `cerralabs.es`~~ | Hecho | Dominio activo y sirviendo la web desde Vercel. |
| ~~Cambiar `SITE_URL`~~ | Hecho | `SITE_URL` en `src/config/site.ts` y `SITE` en `astro.config.mjs` son `https://cerralabs.es` (son dos constantes y deben coincidir), y `public/robots.txt` apunta al sitemap del dominio. |
| ~~Crear el buzón del dominio~~ | Hecho | `jesusarteaga@cerralabs.es`, activo y enlazado como `mailto:` en toda la web. |

## Abierto con la página ya publicada

- **Consulta legal sobre el cobro en despachos de abogados.** `/abogados` está
  en producción, pero **sin respuesta jurídica todavía**. Los artículos 14.2 y
  14.3 del Código Deontológico de 2019 prohíben repartir honorarios con quien
  no ejerce la abogacía, y el 18 prohíbe pagar comisiones por captación; los
  dos admiten la misma excepción, «salvo que se informe al cliente de esta
  circunstancia». El Estatuto General tipifica el incumplimiento como
  infracción grave (art. 125.o), y la sanción recae sobre el colegiado, no
  sobre Cerra Labs.
  Por eso la FAQ de cobro de esa página **solo dice que las condiciones se
  fijan por escrito y se revisan antes de empezar**. No afirma compatibilidad
  con la normativa y no debe hacerlo hasta que haya respuesta por escrito de
  un abogado o de un Colegio. Si la respuesta obliga a informar al cliente
  final en cada encargo, hay que revisar esa FAQ y la conversación de venta.

## Defectos conocidos, sin urgencia

- ~~**Franja de ticket sin criterio en `/agencias`.**~~ **RESUELTO.** El perfil
  pedía ticket desde 3.000 € y la lista de no-encaje solo descartaba por debajo
  de 2.000 €, dejando la franja intermedia sin criterio. Resuelto al unificar
  todos los mínimos en la constante `TICKET_MINIMO` de `src/config/site.ts`,
  hoy 1.000 €: las dos frases leen la misma cifra y no pueden separarse.

## Decisiones tuyas

- **Casos reales.** `/casos` está construida y detecta sola si hay casos: en
  cuanto rellenes el array `cases` en `src/pages/casos.astro`, la página cambia
  de la nota honesta a las tarjetas con métricas. Cuando haya dos, añade
  `/casos` a `NAV` en `site.ts` para que entre en el menú principal.
- **Porcentaje de rev-share.** No aparece ninguna cifra en la web, a propósito.
  Si quieres publicar una horquilla, dímelo y la añado al bloque de modelo
  económico y al `agent.txt`.
- **Fuente Inter.** Ahora mismo usa la pila del sistema. Si quieres self-hosted
  como pide el manual, hay que descargar el woff2 subset latin a
  `public/fonts/` y descomentar el `@font-face` en `src/styles/global.css`.
- **Rotar el token del bot.** El token de Telegram se compartió en el chat de
  trabajo. No es urgente, pero si quieres rotarlo: `/revoke` en BotFather y me
  pasas el nuevo.
- **Verificar dominio en Resend**, ya posible con el cutover hecho, y cambiar
  `RESEND_FROM` a `Cerra Labs <avisos@cerralabs.es>`. Hasta entonces el aviso
  por email puede caer en spam.
- **Tarjeta social.** `public/og-cerra-labs.png` se regenera con `npm run og`
  editando `scripts/generate-og.mjs`. Es lo que ve quien recibe tu enlace en
  LinkedIn: si cambias el mensaje del hero, cámbialo también ahí.

## Fases siguientes del manual

1. **M6** — Search Console, **casi cerrada**. Propiedad dada de alta sobre
   `cerralabs.es`, sitemap enviado e indexación pedida para las cinco páginas
   de sector: `/agencias`, `/saas`, `/infoproductores`, `/abogados` y
   `/clinicas`. Queda:
   - Revisar el informe de páginas de Search Console cuando tenga datos.
   - **GA4**, pendiente. Ya con dominio propio, la propiedad se crea
     directamente sobre `cerralabs.es`.
2. ~~**M4.5** — cutover de `cerralabs.es`.~~ **Hecha.** Dominio activo,
   `SITE_URL`, `astro.config.mjs` y `robots.txt` apuntando a `cerralabs.es`, y
   canonical resolviendo en el dominio propio.
3. **RD5** — dashboard.
4. **RD6** — ~~crear la LinkedIn Company Page~~ **hecha**:
   <https://www.linkedin.com/company/cerra-labs/>, ya en `BRAND.sameAs` y en el
   pie. Queda la parte de publicar, mínimo 2 posts por semana.

## Reglas aplicadas en esta construcción

- Sin `LocalBusiness` en el schema: esto no es SEO local, no hay Maps que ganar.
- Ningún H1 contiene ciudad. Verificado en las 14 páginas.
- Conversión por formulario propio en /contacto con POST directo a Telegram y
  Resend. Sin Web3Forms ni intermediarios, según la regla del manual para las
  modalidades que no son la C.
- Cero emojis, cero burbuja de chat flotante, cero cronómetros de urgencia.
- Cero datos inventados: sin testimonios, sin cifras de resultados, sin fotos de
  personas que no existen, sin años de experiencia.
- `/gracias` con `noindex` y fuera del sitemap.
- 0 KB de JavaScript enviado al cliente.
- Cabeceras de seguridad en `vercel.json`: CSP, HSTS, X-Frame-Options,
  X-Content-Type-Options, Referrer-Policy y Permissions-Policy. Verificadas en
  producción.

## Hallazgo abierto que decides tú

El H1 del artículo `/blog/calcular-ratio-de-cierre-real` tiene 81 caracteres y
Screaming Frog lo marca por pasar de 70. No se ha tocado porque la regla del
manual es no modificar H1. Es un título de artículo, no un H1 de servicio con
keyword, así que el coste es bajo. Si quieres acortarlo, dilo.
