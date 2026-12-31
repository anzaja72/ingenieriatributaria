#!/bin/bash
# Repite la auditoría del Código General del Proceso sobre la instantánea guardada.
#   LEAN=/ruta/a/lean bash run.sh               repite todo
#   LEAN=/ruta/a/lean bash run.sh --comparar    además vuelve a pedir cada URL y dice cuáles cambiaron
# Lean 4.37.1: https://github.com/leanprover/lean4/releases/tag/v4.37.1
set -euo pipefail
cd "$(dirname "$0")"; export LEAN="${LEAN:-lean}" J="${J:-4}"
"$LEAN" --version | grep -q 'version 4\.37\.1' || { echo "Se necesita Lean 4.37.1 (variable LEAN)"; exit 1; }
paso() { echo "== $1"; }
paso "1. Leer las normas";            python3 scripts/parse.py > data/work/parse_salida.txt
paso "2. Extraer las remisiones";     python3 scripts/extract.py | tail -1
paso "3. Resolver los destinos";      python3 scripts/resolve.py | tail -1
paso "4. Integrar los hallazgos";     python3 scripts/casos.py | tail -1; python3 scripts/integrar.py; python3 scripts/ajustes.py
paso "5. Verificar citas y textos, y compilar en Lean (a la vez)"
python3 scripts/export_lean.py
python3 scripts/verificar_citas.py data/hallazgos.json data/tramites.json & a=$!
python3 scripts/verificar.py & b=$!
bash scripts/compilar_lean.sh & c=$!
wait $a; wait $b; wait $c
paso "6. Controles negativos";        python3 scripts/controles_negativos.py
paso "7. Informe";                    python3 scripts/informe.py
if [ "${1:-}" = "--comparar" ]; then paso "8. Comparar con los sitios"; python3 scripts/redescargar.py; fi
