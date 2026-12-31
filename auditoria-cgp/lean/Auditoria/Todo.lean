import Auditoria.Ref00
import Auditoria.Ref01
import Auditoria.Ref02
import Auditoria.Ref03
import Auditoria.Ref04
set_option maxRecDepth 100000
namespace Auditoria
/-- Todas las remisiones de la instantánea. -/
def todas : List Remision := List.flatten [Ref00.bloque, Ref01.bloque, Ref02.bloque, Ref03.bloque, Ref04.bloque]
/-- Primer destino de la remisión: el artículo citado (99 = norma sin texto oficial recuperado). -/
def Remision.veredicto (r : Remision) : Nat := bif r.pendiente then 99 else match r.destinos with | [] => 99 | d :: _ => d.codigo
/-- Teorema principal: cada fragmento aparece en su párrafo de origen y cada destino tiene el estado declarado. -/
theorem auditoria : ∀ r ∈ todas, r.Valida := by
  intro r hr
  simp only [todas, List.mem_flatten, List.mem_cons, List.not_mem_nil, or_false] at hr
  obtain ⟨l, hl, hr⟩ := hr
  rcases hl with h | h | h | h | h
  · subst h; exact Ref00.validas r hr
  · subst h; exact Ref01.validas r hr
  · subst h; exact Ref02.validas r hr
  · subst h; exact Ref03.validas r hr
  · subst h; exact Ref04.validas r hr
def cuenta (c : Nat) : Nat := (todas.filter (fun r => Nat.beq r.veredicto c)).length
theorem total : todas.length = 994 := by decide +kernel
theorem cuenta_vigentes : cuenta 1 = 847 := by decide +kernel
theorem cuenta_parcials : cuenta 2 = 12 := by decide +kernel
theorem cuenta_sustituidos : cuenta 3 = 3 := by decide +kernel
theorem cuenta_derogados : cuenta 5 = 123 := by decide +kernel
theorem cuenta_pendientes : cuenta 99 = 9 := by decide +kernel
def marcadas : List Nat := []
def pendientes : List Nat := [392, 400, 401, 402, 403, 841, 851, 852, 853]
/-- Fuera de las listas de marcadas y pendientes, todo artículo citado existe en el texto oficial recuperado. -/
theorem existencia : todas.all (fun r => Nat.beq r.veredicto 99 && pendientes.contains r.id || Nat.beq r.veredicto 0 && marcadas.contains r.id || Nat.blt 0 r.veredicto && !Nat.beq r.veredicto 99) = true := by decide +kernel
#print axioms auditoria
#print axioms total
#print axioms existencia
#eval IO.println s!"remisiones: {todas.length}"
end Auditoria
