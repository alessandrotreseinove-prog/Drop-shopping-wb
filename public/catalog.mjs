// Demonstration only: no stock, cost or sale price has been verified.
export const PRODUCTS = [
['AW-AATOM-25','Difusor Blaze','Hogar','AW España','AATOM-25','https://www.aw-dropship.es/i/1g3b/tC4X9ECH/800x800/difusor-de-aroma-blaze-camara-de-sal-del-himalaya-usb-c-efec.jpeg','Referencia existente; confirmar seguridad eléctrica y precio.'],
['AW-AATOM-26','Difusor con reloj LED','Hogar','AW España','AATOM-26','https://www.aw-dropship.es/i/1g3g/QQ1vfjjO/800x800/difusor-de-aromas-moderno-reloj-led-usb-c-efecto-llama.jpeg','Referencia existente; confirmar seguridad eléctrica y precio.'],
['AW-AATOM-39','Mini nebulizador','Hogar','AW España','AATOM-39','https://www.aw-dropship.es/i/1kf0/o48mMlU6/800x800/mini-nebulizador-de-aceite-sin-agua-usb-a-c-detector-de-movi.jpeg','Referencia existente; confirmar reposición, seguridad y precio.'],
['AW-JTAS-09','Bolsa multiuso','Accesorios','AW España','JTas-09','','Candidata; revisar ficha, materiales y disponibilidad.'],
['AW-AWCB-13','Pulsera de piedra natural','Accesorios','AW España','AWCB-13','','Candidata; verificar materiales y licencia de imágenes.'],
['AW-FFD-11','Marco decorativo','Hogar','AW España','FFD-11','','Candidata; comprobar peso y fragilidad.'],
['AW-SOYP-01','Vela de lavanda','Hogar','AW España','SoyP-01','','Candidata; verificar etiquetado y advertencias de seguridad.'],
['DEMO-08','Neceser de viaje','Accesorios','AW España','','','Idea de surtido, todavía sin SKU de proveedor.'],
['DEMO-09','Cuaderno de bolsillo','Accesorios','AW España','','','Idea de surtido, todavía sin SKU de proveedor.'],
['DEMO-10','Llavero de diseño','Accesorios','AW España','','','Idea de surtido, todavía sin SKU de proveedor.'],
['DEMO-11','Soporte de escritorio','Tecnología','DMI','','','Idea de surtido, todavía sin SKU de proveedor.'],
['DEMO-12','Organizador de cables','Tecnología','DMI','','','Idea de surtido, todavía sin SKU de proveedor.'],
['DEMO-13','Funda para portátil','Tecnología','DMI','','','Idea de surtido, comprobar dimensiones y compatibilidad.'],
['DEMO-14','Figura de colección','Colección','Flipaus','','','Idea de surtido; comprobar licencia y compra unitaria.'],
['DEMO-15','Accesorio de escritorio temático','Colección','Flipaus','','','Idea de surtido; comprobar licencia y compra unitaria.']
].map(([id,name,category,supplier,sku,image,note])=>({id,name,category,supplier,sku,image,note,price:null,stock:null,verified:false}));
