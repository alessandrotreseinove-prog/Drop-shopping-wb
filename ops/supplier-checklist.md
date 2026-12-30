# Puesta en marcha · Control interno
Todos los datos son candidatos o declaraciones previas del proveedor; solicitar cotización escrita, no crear cuenta sin autorización/identidad fiscal. Sin compra, prueba de producto ni venta real.

| Proveedor | Uso | Último dato preliminar | Pendiente |
|---|---|---|---|
| AW España | Hogar, accesorios | 2,95 € netos hasta 1 kg para España y Baleares; sin cuota declarada; posible suplemento de 1 € en compra pequeña | SKU/precio/stock, tarifa exacta Ibiza, derecho de imágenes, documentación seguridad, IVA, plazos/resos |
| DMI | Tecnología no eléctrica | 4,95 € + 0,99 € gestión para órdenes pequeñas (según documentación previa) | Excepciones, stock/listado, reserva de reembolsos, garantía, API |
| Flipaus | Coleccionismo | 6 € netos bajo 200 €; empresa española requerida; algunos packs múltiples | Precios profesionales, licencias, confirmación stock, daños 24 h, devolución |
| J. Biedma | Alternativa hogar | Posibilidad de pago a 30 días según acuerdo | Crédito real, Ibiza, costes por unidad, gastos reclamación y embalaje |

Enlaces de consulta: https://www.aw-dropship.es/ ; https://www.aw-dropship.es/returns ; https://www.dmi.es/ ; https://www.flipaus.com/dropshipping/ ; https://www.flipaus.com/preguntas-frecuentes/
El panel obliga a fecha de cotización, referencia de evidencia, coste de producto, logística y manipulación, stock, unidad, destino, conformidad, devoluciones y margen. **La marca "revisable" no autoriza venta ni comprueba veracidad de evidencia.** Umbrales de ejemplo 7 € y 25% contribución, reserva 5%, frescura 24 h. Ajustar tras datos reales.

## Solicitud al proveedor (borrador, no enviado)
Asunto: Consulta profesional — dropshipping España y Baleares
Buenos días, estamos preparando un proyecto de ecommerce y necesitamos validar condiciones antes de decidir:
- ¿Podrían facilitar las condiciones de alta profesional y el listado CSV con SKU/EAN, precio neto, stock, unidad mínima, peso, IVA y fecha?
- ¿Cuál es la tarifa total por envío a Ibiza, incluyendo preparación, recargos y posibles excepciones?
- ¿Cuál es el plazo real de entrega, condiciones de devolución, daños, garantías, documentación de seguridad y procedimiento de reembolso?
- ¿Se autorizan las imágenes/descripciones para web y publicaciones orgánicas? ¿El acceso CSV/API tiene coste?
- ¿Existe pago diferido sin depósito ni coste fijo? ¿Qué condiciones se deben cumplir?
Gracias por su ayuda.
[Identidad comercial y firma autorizadas pendientes]

## Activación comercial: controles obligatorios
1. Confirmar titular fiscal, país, régimen IVA y obligaciones, datos de comercio/privacidad, tratamiento de datos del destinatario y requisitos del producto con profesional competente.
2. Obtener cotización y disponibilidad actuales por SKU/destino; confirmar uso de imágenes y seguridad/garantía.
3. Confirmar hosting comercial (Cloudflare no verificado), dominio y HTTPS, persistencia segura de datos, protección credenciales, checkout backend en modo test.
4. Verificar Stripe cuenta/saldo, calendario de liquidación y comisiones reales. No existe autorización de cobro live en este proyecto. No guardar datos de tarjetas. Verificar webhook firmado, idempotencia, importes y estados de pago desde servidor. No aceptar pedidos por una respuesta de cliente.
5. Validar manualmente stock y capital disponible antes de pagar proveedor; cobro al cliente no garantiza disponibilidad inmediata del dinero. Confirmar proceso de devolución/cancelación y reserva.
6. Implementar flujo comercial completo después de autorización específica: pedido provisional → verificación proveedor y reserva → autorización/cobro según política aprobada → confirmación de pago verificable en servidor → orden al proveedor tras revisión → seguimiento → conciliación/resos. Nunca reenviar automáticamente pedidos en la fase piloto.
7. Testear con sandbox, no datos reales; asistencia, fiscalidad, devoluciones, garantía y hosting deben validarse antes de confirmar apertura. No publicar precios/tiempos ni feed ficticios.

El repositorio público contiene únicamente demo y herramientas de evaluación, sin claves ni cuentas personales. El panel no debe publicarse con el sitio: queda fuera de public/.
