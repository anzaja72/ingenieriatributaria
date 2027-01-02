# Ingeniería tributaria

Auditoría de las citas entre normas colombianas: ¿el artículo citado existe, sigue vigente y trata de lo que la cita dice?

| | Normas tributarias | Código General del Proceso |
|---|---|---|
| Corte | 1 de diciembre de 2026 | 27 de diciembre de 2026 |
| Remisiones revisadas | 11.257 | 994 |
| Problemas de origen | 74 (6 altos, 28 medios, 40 bajos) | 44 (6 altos, 16 medios, 22 bajos) |
| Defectos en trámites y páginas oficiales | 8 | 11 |
| Informe | [`auditoria/informe/index.html`](auditoria/informe/index.html) | [`auditoria-cgp/informe/index.html`](auditoria-cgp/informe/index.html) |

La Ley 2646 de 2026 tiene una sección aparte en el informe tributario, con 4 problemas más.

GitHub muestra el código de los informes. Para leerlos, descargá el archivo y abrilo en el navegador.

## Límites

- La lectura de los casos y los hallazgos los hizo una inteligencia artificial (Claude). Ningún abogado los ha revisado.
- Lean 4 comprueba la coherencia de los datos guardados. No prueba que una interpretación jurídica sea correcta.
- La Ley 2646 se publicó en el Diario Oficial 53.733 del 24 de diciembre de 2026, según el catálogo de la Rama Judicial. La auditoría usó el PDF firmado, no el ejemplar del Diario Oficial.
- Es una revisión de textos, no asesoría jurídica ni tributaria.

## Qué hay en cada carpeta

| Carpeta | Contenido |
|---|---|
| [`auditoria/`](auditoria) | Auditoría de las normas tributarias |
| [`auditoria-cgp/`](auditoria-cgp) | Auditoría del Código General del Proceso y sus leyes complementarias |
| [`guiones-reels/`](guiones-reels) | Guiones de video: [siete tributarios](guiones-reels/guiones.md) y [seis procesales](guiones-reels/guiones-cgp.md) |

Las dos auditorías tienen la misma estructura:

- `informe/index.html`: el informe.
- `data/raw/`: los textos descargados de sitios oficiales `.gov.co`. En la tributaria está también el PDF de la Ley 2646, aportado por el autor del repositorio.
- `data/manifiesto.jsonl`: dirección, fecha y huella SHA-256 de cada descarga.
- `data/hallazgos.json` y `data/tramites.json`: los problemas encontrados, con sus citas.
- `data/work/`: las remisiones y los demás datos intermedios.
- `scripts/`: los programas en Python.
- `lean/`: los datos y la prueba en Lean 4, con sus archivos compilados (`.olean`).

## Repetir la corrida

Hacen falta Python 3, macOS o Linux, y [Lean 4.37.1](https://github.com/leanprover/lean4/releases/tag/v4.37.1). Entrá a `auditoria` o a `auditoria-cgp` y poné la ruta de tu Lean:

```bash
LEAN=/ruta/a/lean bash run.sh
```

La tributaria tarda unos 3 minutos y la del Código, unos 15 segundos. Usan los textos guardados y los veredictos de la revisión, que no se vuelven a razonar.

## Antes de clonar

- **Tamaño:** son unos 950 MB en disco.
- **Windows:** 956 archivos tienen dos puntos (`:`) en el nombre y Windows no los admite. Cloná en Mac, en Linux o dentro de WSL.
- **Páginas modificadas:** en 27 páginas de Función Pública se reemplazó por `0.0.0.0` la IP del equipo que las descargó. El manifiesto conserva la huella original (`sha256`) y agrega la del archivo publicado (`sha256_publicado`). El texto legal no cambió.
