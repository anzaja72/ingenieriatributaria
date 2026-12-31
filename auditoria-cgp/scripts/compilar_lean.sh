#!/bin/bash
# Compila la prueba en paralelo. LEAN=ruta al binario oficial de Lean 4.37.1
set -euo pipefail
cd "$(dirname "$0")/../lean"; LEAN="${LEAN:-lean}"; J="${J:-6}"; export LEAN LEAN_PATH=.
rm -f Auditoria/*.olean Auditoria/*.err
"$LEAN" -R . -o Auditoria/Nucleo.olean Auditoria/Nucleo.lean
comp() { "$LEAN" -R . -o "Auditoria/$1.olean" "Auditoria/$1.lean" > "Auditoria/$1.err" 2>&1 || { echo "FALLO $1"; head -5 "Auditoria/$1.err"; exit 1; }; }
export -f comp
ls Auditoria/Cat*.lean | xargs -n1 basename | sed 's/.lean//' | xargs -P "$J" -I{} bash -c 'comp {}'
ls Auditoria/Ref*.lean | xargs -n1 basename | sed 's/.lean//' | xargs -P "$J" -I{} bash -c 'comp {}'
"$LEAN" -R . -o Auditoria/Todo.olean Auditoria/Todo.lean | tee ../data/work/lean_salida.txt
