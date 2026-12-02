# Navegació i arquitectura de Mapix

## Mapa de carpetes

```
src/app/
├── adapters/      Conversió de dades de l'API al model intern (ruta.adapter.ts)
├── components/    Components reutilitzables (barra-filtres, etiqueta-ruta, llista-ruta, nova-ruta, targeta-ruta)
├── config/        Configuració (URL de l'API)
├── guards/        Guards del router (auth.guard.ts)
├── mocks/         Dades de prova
├── models/        Interfícies i tipus (ruta.model.ts, ruta-api.model.ts)
├── pages/         Pàgines que corresponen a una ruta
│   ├── admin/     Secció d'administració (lazy + protegida)
│   │   ├── admin.routes.ts
│   │   └── nova-ruta-pagina/
│   ├── cataleg/
│   ├── detall-ruta/
│   ├── login/
│   └── sobre/
├── services/      Lògica i dades (rutes, autenticació, historial)
├── validators/    Validadors de formularis
├── app.config.ts  Configuració del router amb preloading
└── app.routes.ts  Mapa de rutes principal
```

## Decisions d'arquitectura

- **Pàgines i components separats.** Les pàgines (`pages/`) estan lligades a una ruta i coordinen les dades. Els components (`components/`) només mostren informació i avisen amb `@Output`, així es poden reutilitzar.
- **`App` només fa de marc.** Conté la capçalera, el menú, el fil d'Ariadna i el `<router-outlet>`.
- **Secció admin en lazy.** Es carrega amb `loadChildren` i té el seu propi fitxer de rutes (`admin.routes.ts`). Com que només la fa servir qui inicia sessió, no cal que formi part del bundle inicial.
- **"Sobre Mapix" en lazy** amb `loadComponent`, perquè és una pàgina poc visitada.
- **Preloading amb `PreloadAllModules`.** L'app arrenca amb el mínim i, un cop carregada, descarrega les seccions lazy en segon pla.
- **La URL guarda l'estat.** El filtre del catàleg (`?text=` i `?comarca=`) i la pestanya del detall (`?tab=`) són a la URL, així es poden recarregar i compartir.
- **Guard a la ruta pare `admin`.** Protegeix totes les rutes filles de la secció.