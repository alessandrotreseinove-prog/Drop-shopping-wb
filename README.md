# Drop Shopping — prelaunch operativo
Rama de desarrollo. No comercial, sin pagos reales, sin pedidos, sin contacto con proveedores.

## Ver
- Escaparate: servir `public/` localmente o abrir el demo con servidor HTTP.
- Panel privado local: servir raíz del repositorio y acceder a `/ops/`. No se incluye en el directorio de assets de Cloudflare. No introducir datos personales ni secretos. El CSV permanece en el navegador; el informe se descarga localmente.
- `ops/marketing.md` contiene estudio sectorial y 14 piezas orgánicas listas para adaptar.
- `ops/supplier-checklist.md` contiene requisitos y solicitud a proveedores no enviada.
- `node --test tests/*.test.mjs` ejecuta pruebas sin dependencias.

La tienda contiene 15 candidatos: algunas referencias conocidas y otros conceptos de surtido explícitos. No existen precios profesionales actuales ni stock validado. Imágenes enlazadas del proyecto anterior, uso comercial no verificado. La demo conserva los enlaces existentes; pueden fallar o requerir permiso.
El Worker solo admite una simulación sin efectos; no tiene credenciales ni integración Stripe ni envío a proveedores. Stripe está en entorno test según comprobación de cuenta, pero no se ha hecho una transacción de prueba de Stripe. El checkout real requiere nueva implementación y verificación separada. No activar ni desplegar automáticamente. Configuración de Cloudflare preparada; cuenta, plan y hosting real no comprobados. No hay promesas comerciales ni indexación prevista (robots/noindex).

Vista previa local con servidor incluido: `node tests/local-server.mjs`, luego http://127.0.0.1:8788/public/ y http://127.0.0.1:8788/ops/. El servidor local está pensado exclusivamente para pruebas, escucha en loopback.
