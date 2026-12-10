# Café de Santi

Proyecto final de React (Coderhouse) de Santiago Machuca.

Tienda de cafés y accesorios con catálogo y detalles en Cloud Firestore, filtros por categoría, carrito mediante Context, registro e inicio de sesión con Firebase Authentication y checkout que crea órdenes en Firestore.

## Desarrollo

1. Instalar Node.js y ejecutar `npm install`.
2. Copiar `.env.example` como `.env.local` y completar la configuración web del proyecto Firebase.
3. Ejecutar `npm run dev`.
4. Ejecutar `npm run lint` y `npm run build` antes de publicar.

## Firebase

Proyecto: `cafe-de-santi`. Authentication usa el proveedor email/contraseña.

Los productos se consultan exclusivamente desde `products` en Firestore. `scripts/products.json` es la carga inicial administrativa del catálogo; la aplicación no importa ese archivo ni lo usa como fallback. Las imágenes propias se sirven desde `public/products`.

Campos de producto: `name`, `category` (`cafes` o `accesorios`), `origin`, `notes`, `description`, `price` (ARS), `stock` (entero) e `image` (URL o ruta pública).

Las órdenes se guardan en `orders` con usuario, email, datos de entrega, artículos, cantidades, precios, total y fecha de servidor. Las reglas de `firestore.rules` permiten leer productos, bloquean su modificación desde el cliente, impiden leer órdenes desde el cliente y validan usuario, precios, cantidades, duplicados y total al crear cada orden. El administrador puede consultarlas en Firebase console.

Cada orden admite hasta 8 productos diferentes. Se valida el stock al seleccionar y nuevamente contra Firestore al confirmar. Este proyecto académico no implementa cobros ni una reserva o decremento de inventario; las órdenes representan solicitudes de compra.

## Organización

- `src/context`: sesión y carrito global. El carrito se conserva también en localStorage; la sesión la administra Firebase.
- `src/services`: conexión Firebase, consultas y transacción para crear órdenes.
- `src/hooks`: carga asíncrona de catálogo y detalle con cancelación de actualizaciones al desmontar.
- `src/components`: navegación, formularios, avisos y componentes reutilizables.
- `src/pages`: catálogo, detalle, carrito, login/registro y checkout.

## Rutas

`/`, `/categoria/:categoryId`, `/producto/:productId`, `/carrito`, `/ingresar`, `/registro`, `/checkout`. Hay manejo de rutas, productos y categorías inexistentes.

## Vercel

Importar el repositorio como proyecto Vite. Comando de build: `npm run build`; salida: `dist`. Configurar las seis variables `VITE_FIREBASE_*` de `.env.example` en Vercel. No agregar `VITE_USE_EMULATORS` en producción. Agregar el dominio público del deployment en Firebase Authentication > Configuración > Dominios autorizados.

`vercel.json` incluye las reescrituras de rutas internas de React Router para permitir recargarlas directamente.

## Validación manual

- Catálogo desde Firestore y filtro de cafés/accesorios.
- Detalle, contador con mínimo 1 y máximo stock restante; agregado al carrito sin duplicados.
- Cantidades, total, eliminación y vaciado del carrito.
- Checkout sin sesión, registro, login, persistencia de sesión y logout.
- Compra con datos obligatorios; confirmación con ID y vaciado solo tras el guardado.
- Errores de carga/credenciales/orden sin pérdida del carrito.
- Rutas directas y recarga en el dominio público.
- Diseño en escritorio y móvil.

No hay claves de servicio, contraseñas ni credenciales administrativas en este repositorio. La configuración del SDK web de Firebase es pública; los datos se protegen mediante Authentication y las reglas de Firestore.
