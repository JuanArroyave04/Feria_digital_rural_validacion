# Verificacion tecnica ejecutada

**Fecha:** 28/05/2026  
**Integrantes:** Juan Esteban Rendon Arroyave y Jeronimo Roman

## Comando 1

```bash
npm run check
```

**Resultado:** estructura minima correcta. El script encontro los archivos principales y confirmo que `db.json` contiene las colecciones `visitantes`, `bitacora`, `checklist` y `exposicion`.

## Comando 2

```bash
npm run build
```

**Resultado:** build generado correctamente con Vite. El proyecto compilo sin errores de JavaScript.

## Observacion

Antes de comprimir se eliminaron `node_modules` y `dist` porque son carpetas regenerables. El profesor o estudiante puede recrearlas ejecutando `npm install` y `npm run build`.
