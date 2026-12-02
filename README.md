# Cruzamento · Obradoiro

Aplicación web interactiva e optimizada para móbil para aprender o funcionamento dun circuíto de cruzamento. Creada para FP Básica en Galicia e lista para despregar en Vercel.

## Que inclúe

- Simulador interactivo de dous conmutadores e un mecanismo de cruzamento.
- Estado da lámpada actualizado ao cambiar calquera dos tres mecanismos.
- Esquema visual do circuíto e explicación por pasos.
- Pequeno reto con resposta e explicación inmediata.
- Deseño responsive, metadatos PWA, manifest e icono instalable.
- Interface en galego e aviso de seguridade para uso didáctico.

## Desenvolvemento local

Requírese Node.js 20 ou superior.

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

Para comprobar a versión de produción:

```bash
npm run build
npm run start
```

## Despregamento en Vercel

Importa o repositorio en Vercel. Vercel detectará Next.js automaticamente; usa `npm run build` como comando de compilación e non fai falta configurar directorio de saída.
