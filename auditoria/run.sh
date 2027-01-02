#!/bin/bash
# Repite la auditoría sobre la instantánea guardada.
#   LEAN=/ruta/a/lean bash run.sh               repite todo (unos 3 minutos)
#   LEAN=/ruta/a/lean bash run.sh --comparar    además vuelve a pedir cada URL y dice cuáles cambiaron
# Lean 4.37.1: https://github.com/leanprover/lean4/releases/tag/v4.37.1
set -euo pipefail
cd "$(dirname "$0")"; export LEAN="${LEAN:-lean}" J="${J:-6}"
"$LEAN" --version | grep -q 'version 4\.37\.1' || { echo "Se necesita Lean 4.37.1 (variable LEAN)"; exit 1; }
paso() { echo "== $1"; }
paso "1. Leer las normas";            python3 scripts/parse.py > data/work/parse_salida.txt; pdftotext -layout data/raw/usuario_ley_2646_2026.pdf data/work/ley2646/capa_pdf.txt & pdftotext -layout data/raw/camara_texto_conciliado_rescate.*.pdf data/work/ley2646/conciliado.txt & wait; python3 scripts/ocr_ley2646.py | tail -1; python3 scripts/norma_2646.py | tail -1
paso "2. Extraer las remisiones";     python3 scripts/extract.py | tail -1
paso "3. Resolver los destinos";      python3 scripts/resolve.py | tail -1
paso "4. Agrupar los casos";          python3 scripts/casos.py | tail -1
paso "5. Integrar los hallazgos";     python3 scripts/integrar.py; python3 scripts/ajustes.py; python3 scripts/ley_2646.py; python3 scripts/veredictos.py | tail -2
paso "6. Verificar citas y textos, y compilar en Lean (a la vez)"
python3 scripts/export_lean.py
python3 scripts/verificar_citas.py data/hallazgos.json data/tramites.json data/ley_2646.json & a=$!
python3 scripts/verificar.py & b=$!
python3 scripts/huecos_2646.py data/work/normas/ley_2646_2026.json > data/work/ley2646/huecos.txt & c=$!
bash scripts/compilar_lean.sh & d=$!
wait $a; wait $b; wait $c; wait $d
paso "7. Controles negativos";        python3 scripts/controles_negativos.py
paso "8. Informe";                    python3 scripts/informe.py
if [ "${1:-}" = "--comparar" ]; then paso "9. Comparar con los sitios"; python3 scripts/redescargar.py; fi
