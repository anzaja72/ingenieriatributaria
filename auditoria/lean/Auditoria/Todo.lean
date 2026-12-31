import Auditoria.Ref00
import Auditoria.Ref01
import Auditoria.Ref02
import Auditoria.Ref03
import Auditoria.Ref04
import Auditoria.Ref05
import Auditoria.Ref06
import Auditoria.Ref07
import Auditoria.Ref08
import Auditoria.Ref09
import Auditoria.Ref10
import Auditoria.Ref11
import Auditoria.Ref12
import Auditoria.Ref13
import Auditoria.Ref14
import Auditoria.Ref15
import Auditoria.Ref16
import Auditoria.Ref17
import Auditoria.Ref18
import Auditoria.Ref19
import Auditoria.Ref20
import Auditoria.Ref21
import Auditoria.Ref22
import Auditoria.Ref23
import Auditoria.Ref24
import Auditoria.Ref25
import Auditoria.Ref26
import Auditoria.Ref27
import Auditoria.Ref28
import Auditoria.Ref29
import Auditoria.Ref30
import Auditoria.Ref31
import Auditoria.Ref32
import Auditoria.Ref33
import Auditoria.Ref34
import Auditoria.Ref35
import Auditoria.Ref36
import Auditoria.Ref37
import Auditoria.Ref38
import Auditoria.Ref39
import Auditoria.Ref40
import Auditoria.Ref41
import Auditoria.Ref42
import Auditoria.Ref43
import Auditoria.Ref44
import Auditoria.Ref45
import Auditoria.Ref46
import Auditoria.Ref47
import Auditoria.Ref48
import Auditoria.Ref49
import Auditoria.Ref50
import Auditoria.Ref51
import Auditoria.Ref52
import Auditoria.Ref53
import Auditoria.Ref54
import Auditoria.Ref55
import Auditoria.Ref56
import Auditoria.Ref57
import Auditoria.Ref58
import Auditoria.Ref59
set_option maxRecDepth 100000
namespace Auditoria
/-- Todas las remisiones de la instantánea. -/
def todas : List Remision := List.flatten [Ref00.bloque, Ref01.bloque, Ref02.bloque, Ref03.bloque, Ref04.bloque, Ref05.bloque, Ref06.bloque, Ref07.bloque, Ref08.bloque, Ref09.bloque, Ref10.bloque, Ref11.bloque, Ref12.bloque, Ref13.bloque, Ref14.bloque, Ref15.bloque, Ref16.bloque, Ref17.bloque, Ref18.bloque, Ref19.bloque, Ref20.bloque, Ref21.bloque, Ref22.bloque, Ref23.bloque, Ref24.bloque, Ref25.bloque, Ref26.bloque, Ref27.bloque, Ref28.bloque, Ref29.bloque, Ref30.bloque, Ref31.bloque, Ref32.bloque, Ref33.bloque, Ref34.bloque, Ref35.bloque, Ref36.bloque, Ref37.bloque, Ref38.bloque, Ref39.bloque, Ref40.bloque, Ref41.bloque, Ref42.bloque, Ref43.bloque, Ref44.bloque, Ref45.bloque, Ref46.bloque, Ref47.bloque, Ref48.bloque, Ref49.bloque, Ref50.bloque, Ref51.bloque, Ref52.bloque, Ref53.bloque, Ref54.bloque, Ref55.bloque, Ref56.bloque, Ref57.bloque, Ref58.bloque, Ref59.bloque]
/-- Primer destino de la remisión: el artículo citado (99 = norma sin texto oficial recuperado). -/
def Remision.veredicto (r : Remision) : Nat := bif r.pendiente then 99 else match r.destinos with | [] => 99 | d :: _ => d.codigo
/-- Teorema principal: cada fragmento aparece en su párrafo de origen y cada destino tiene el estado declarado. -/
theorem auditoria : ∀ r ∈ todas, r.Valida := by
  intro r hr
  simp only [todas, List.mem_flatten, List.mem_cons, List.not_mem_nil, or_false] at hr
  obtain ⟨l, hl, hr⟩ := hr
  rcases hl with h | h | h | h | h | h | h | h | h | h | h | h | h | h | h | h | h | h | h | h | h | h | h | h | h | h | h | h | h | h | h | h | h | h | h | h | h | h | h | h | h | h | h | h | h | h | h | h | h | h | h | h | h | h | h | h | h | h | h | h
  · subst h; exact Ref00.validas r hr
  · subst h; exact Ref01.validas r hr
  · subst h; exact Ref02.validas r hr
  · subst h; exact Ref03.validas r hr
  · subst h; exact Ref04.validas r hr
  · subst h; exact Ref05.validas r hr
  · subst h; exact Ref06.validas r hr
  · subst h; exact Ref07.validas r hr
  · subst h; exact Ref08.validas r hr
  · subst h; exact Ref09.validas r hr
  · subst h; exact Ref10.validas r hr
  · subst h; exact Ref11.validas r hr
  · subst h; exact Ref12.validas r hr
  · subst h; exact Ref13.validas r hr
  · subst h; exact Ref14.validas r hr
  · subst h; exact Ref15.validas r hr
  · subst h; exact Ref16.validas r hr
  · subst h; exact Ref17.validas r hr
  · subst h; exact Ref18.validas r hr
  · subst h; exact Ref19.validas r hr
  · subst h; exact Ref20.validas r hr
  · subst h; exact Ref21.validas r hr
  · subst h; exact Ref22.validas r hr
  · subst h; exact Ref23.validas r hr
  · subst h; exact Ref24.validas r hr
  · subst h; exact Ref25.validas r hr
  · subst h; exact Ref26.validas r hr
  · subst h; exact Ref27.validas r hr
  · subst h; exact Ref28.validas r hr
  · subst h; exact Ref29.validas r hr
  · subst h; exact Ref30.validas r hr
  · subst h; exact Ref31.validas r hr
  · subst h; exact Ref32.validas r hr
  · subst h; exact Ref33.validas r hr
  · subst h; exact Ref34.validas r hr
  · subst h; exact Ref35.validas r hr
  · subst h; exact Ref36.validas r hr
  · subst h; exact Ref37.validas r hr
  · subst h; exact Ref38.validas r hr
  · subst h; exact Ref39.validas r hr
  · subst h; exact Ref40.validas r hr
  · subst h; exact Ref41.validas r hr
  · subst h; exact Ref42.validas r hr
  · subst h; exact Ref43.validas r hr
  · subst h; exact Ref44.validas r hr
  · subst h; exact Ref45.validas r hr
  · subst h; exact Ref46.validas r hr
  · subst h; exact Ref47.validas r hr
  · subst h; exact Ref48.validas r hr
  · subst h; exact Ref49.validas r hr
  · subst h; exact Ref50.validas r hr
  · subst h; exact Ref51.validas r hr
  · subst h; exact Ref52.validas r hr
  · subst h; exact Ref53.validas r hr
  · subst h; exact Ref54.validas r hr
  · subst h; exact Ref55.validas r hr
  · subst h; exact Ref56.validas r hr
  · subst h; exact Ref57.validas r hr
  · subst h; exact Ref58.validas r hr
  · subst h; exact Ref59.validas r hr
/-- Partes que deroga el artículo 166 de la Ley 2646 de 2026: (norma, clave). -/
def derogadas : List (Nat × Nat) := [(117, 3290163), (117, 255970730728437407428913), (326, 13616), (326, 13617), (326, 13618), (326, 13619), (117, 65514389597551396044028466), (117, 999670620034006399537), (117, 999670620034006399551), (117, 962848345047440374325), (117, 962848345047440374326), (117, 962848345047440374327), (117, 246489176332144735826230), (117, 962849470938556414570), (117, 3421749), (117, 63120186684224625085069874), (117, 63120186684224625085069875), (117, 246581554167701359440432), (117, 246581554167701359440433), (117, 963279846177947007588), (216, 3223608), (305, 13107), (189, 3224631), (189, 3224633), (189, 3224885), (189, 3224888), (291, 3224630), (304, 13105), (276, 3289912), (306, 925954293958322567729), (117, 1018476807652975458867), (117, 270064259373533618647345), (117, 1055009444850403850802), (117, 215707954483), (117, 215708085555), (117, 215708151091), (117, 215708216627), (117, 215708282163), (117, 215708347704), (117, 215640976689)]
def Remision.toca (r : Remision) : Bool := r.destinos.any (fun d => derogadas.any (fun x => Nat.beq x.1 d.norma.indice && Nat.beq x.2 d.clave))
/-- Estas, y ninguna otra, son las remisiones que apuntan a algo derogado por la Ley 2646. -/
theorem afectadas : (todas.filter Remision.toca).map Remision.id = [387, 396, 3272, 3273, 3276, 3398, 3414, 3415, 3434, 3479, 3490, 3492, 3498, 3500, 3502, 3536, 3538, 3545, 3857, 3858, 3865, 4122, 4123, 4290, 4292, 4294, 4296, 4360, 5126, 5287, 6371, 7508, 7815, 8274, 8397, 8907, 8982, 9395, 10024, 10104, 10391, 10481, 10965, 11003, 11064, 11066, 11067, 11073, 11074, 11075, 11078, 11138, 11191, 11192, 11193, 11194, 11195, 11196, 11199, 11201, 11218, 11225, 11384, 11403, 11832, 11846, 11847, 11848, 11849, 11850, 11851, 11852, 11853, 11855, 11856, 11857, 11858, 11859, 11860, 11861, 11862, 11865, 11866, 11867, 11868, 11869, 11870, 11872, 11873, 11874, 11875, 11876, 11877, 11878, 11879, 11880, 11881, 11882] := by decide +kernel
def cuenta (c : Nat) : Nat := (todas.filter (fun r => Nat.beq r.veredicto c)).length
theorem total : todas.length = 11883 := by decide +kernel
theorem cuenta_inexistentes : cuenta 0 = 17 := by decide +kernel
theorem cuenta_vigentes : cuenta 1 = 9936 := by decide +kernel
theorem cuenta_parcials : cuenta 2 = 404 := by decide +kernel
theorem cuenta_sustituidos : cuenta 3 = 455 := by decide +kernel
theorem cuenta_derogados : cuenta 5 = 818 := by decide +kernel
theorem cuenta_inexequibles : cuenta 6 = 24 := by decide +kernel
theorem cuenta_nulos : cuenta 7 = 2 := by decide +kernel
theorem cuenta_decaidos : cuenta 8 = 123 := by decide +kernel
theorem cuenta_creados : cuenta 9 = 69 := by decide +kernel
theorem cuenta_pendientes : cuenta 99 = 35 := by decide +kernel
def marcadas : List Nat := [1664, 1920, 2203, 2444, 2492, 2913, 3354, 3394, 3397, 3690, 3867, 4419, 4634, 4922, 5735, 6478, 10313]
def pendientes : List Nat := [1637, 1956, 1959, 3485, 3571, 3572, 3573, 3711, 4169, 4448, 5337, 5338, 5340, 5341, 5342, 5343, 5344, 6806, 6807, 6808, 6810, 6811, 6812, 6813, 6814, 6815, 6816, 7595, 7608, 7609, 7675, 8249, 10769, 11701, 11710]
/-- Fuera de las listas de marcadas y pendientes, todo artículo citado existe en el texto oficial recuperado. -/
theorem existencia : todas.all (fun r => Nat.beq r.veredicto 99 && pendientes.contains r.id || Nat.beq r.veredicto 0 && marcadas.contains r.id || Nat.blt 0 r.veredicto && !Nat.beq r.veredicto 99) = true := by decide +kernel
#print axioms auditoria
#print axioms total
#print axioms existencia
#print axioms afectadas
#eval IO.println s!"remisiones: {todas.length}"
end Auditoria
