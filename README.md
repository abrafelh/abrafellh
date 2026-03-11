
# ABRAFELH Web

Sitio corporativo de ABRAFELH construido con React, Vite y Tailwind CSS.

## Requisitos

- Node.js 20 o superior
- npm 10 o superior

## Desarrollo local

```bash
npm install
npm run dev
```

## Build de produccion

```bash
npm run build
```

La salida se genera en `dist/`.

## Despliegue recomendado

La ruta recomendada para este proyecto es:

1. Subir el repositorio a GitHub.
2. Importarlo en Vercel.
3. Confirmar que Vercel detecte el framework `Vite`.
4. Verificar que el comando de build sea `npm run build`.
5. Verificar que el directorio de salida sea `dist`.
6. Agregar el dominio en Vercel y luego apuntar el DNS desde GoDaddy.

`vercel.json` ya incluye el rewrite necesario para que las rutas de React Router funcionen correctamente en produccion.

## Dominio en GoDaddy

- Crear o actualizar el registro `A` del dominio raiz `@` con el valor que indique Vercel.
- Crear o actualizar el `CNAME` de `www` con el valor que indique Vercel.
- Esperar propagacion DNS.

## Pendientes antes del lanzamiento final

- Confirmar el build local o en CI antes de publicar.
- Definir el manejo real del formulario de contacto si se quiere envio en produccion.
  
