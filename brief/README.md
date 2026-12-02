# Cloudsoft — paquete para la nueva web

Investigación de mercado, manual de marca, arquitectura, contenidos y tokens listos para que **Claude Code** desarrolle el sitio.

```
cloudsoft-web/
├── CLAUDE.md                         ← instrucciones para Claude Code (empezar acá)
├── README.md
├── TODO-CLIENTE.md                   ← datos y materiales a pedir al cliente
├── docs/
│   ├── 01-brief.md
│   ├── 02-investigacion-de-mercado.md
│   ├── 03-manual-de-marca.md
│   ├── 04-arquitectura-y-contenidos.md
│   └── 05-proyectos-cms.md
├── design/
│   ├── tokens.json                   ← fuente de verdad de diseño
│   ├── tokens.css                    ← variables CSS listas
│   └── manual-de-marca.html          ← manual visual (abrir en el navegador)
├── content/
│   ├── proyectos/                    ← 36 obras (Markdown con frontmatter)
│   ├── productos/catalogo.json       ← líneas Samsung
│   ├── config/sectores.json
│   ├── config/ehs-simulator.json
│   └── redirects.json                ← 301 desde el sitio actual
└── assets/logo/                      ← logo actual (placeholder)
```

**Cómo usarlo:** copiá esta carpeta en la raíz de tu repo (o en `/brief`), abrí Claude Code y pedile: *"Leé CLAUDE.md y construí el sitio siguiendo el plan de trabajo."*
