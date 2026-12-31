/-
  Núcleo de la auditoría de remisiones. Definiciones y teoremas generales.
  Los textos UTF-8 se guardan como números naturales en base 256 (byte más significativo primero),
  para que el núcleo de Lean los compare con aritmética exacta. No se usa `native_decide` ni `sorry`.
-/
namespace Auditoria

/-- Árbol binario de búsqueda: clave (artículo o artículo|sub-unidad, en base 256) → código de estado. -/
inductive Arbol where
  | hoja : Arbol
  | nodo : Arbol → Nat → Nat → Arbol → Arbol

namespace Arbol
def buscar : Arbol → Nat → Option Nat
  | hoja, _ => none
  | nodo i k v d, x => bif Nat.blt x k then buscar i x else bif Nat.blt k x then buscar d x else some v

def lista : Arbol → List (Nat × Nat)
  | hoja => []
  | nodo i k v d => lista i ++ (k, v) :: lista d

/-- Comprueba que todas las claves están estrictamente entre `lo` y `hi` y en orden. -/
def ordenado : Arbol → Nat → Nat → Bool
  | hoja, _, _ => true
  | nodo i k _ d, lo, hi => Nat.blt lo k && Nat.blt k hi && ordenado i lo k && ordenado d k hi

theorem buscar_correcto : ∀ (t : Arbol) (x v : Nat), t.buscar x = some v → (x, v) ∈ t.lista
  | hoja, _, _, h => by simp [buscar] at h
  | nodo i k w d, x, v, h => by
    unfold buscar at h
    cases h1 : Nat.blt x k with
    | true =>
      simp only [h1, Bool.cond_true] at h
      simp only [lista, List.mem_append]; exact Or.inl (buscar_correcto i x v h)
    | false =>
      simp only [h1, Bool.cond_false] at h
      cases h2 : Nat.blt k x with
      | true =>
        simp only [h2, Bool.cond_true] at h
        simp only [lista, List.mem_append, List.mem_cons]; exact Or.inr (Or.inr (buscar_correcto d x v h))
      | false =>
        simp only [h2, Bool.cond_false, Option.some.injEq] at h
        have a : ¬ x < k := fun c => by simp [Nat.blt_eq.mpr c] at h1
        have b : ¬ k < x := fun c => by simp [Nat.blt_eq.mpr c] at h2
        have e : x = k := by omega
        subst e; subst h; simp [lista]

theorem cotas : ∀ (t : Arbol) (lo hi : Nat), t.ordenado lo hi = true → ∀ p ∈ t.lista, lo < p.1 ∧ p.1 < hi
  | hoja, _, _, _, p, hp => by simp [lista] at hp
  | nodo i k v d, lo, hi, h, p, hp => by
    simp only [ordenado, Bool.and_eq_true, Nat.blt_eq] at h
    obtain ⟨⟨⟨h1, h2⟩, h3⟩, h4⟩ := h
    simp only [lista, List.mem_append, List.mem_cons] at hp
    rcases hp with hp | hp | hp
    · have := cotas i lo k h3 p hp; omega
    · subst hp; exact ⟨h1, h2⟩
    · have := cotas d k hi h4 p hp; omega

/-- Si el árbol está ordenado y la búsqueda falla, la clave NO está en todo el catálogo. -/
theorem buscar_completo : ∀ (t : Arbol) (lo hi : Nat), t.ordenado lo hi = true → ∀ x, t.buscar x = none →
    ∀ v, (x, v) ∉ t.lista
  | hoja, _, _, _, x, _, v => by simp [lista]
  | nodo i k w d, lo, hi, h, x, hb, v => by
    simp only [ordenado, Bool.and_eq_true, Nat.blt_eq] at h
    obtain ⟨⟨⟨_, _⟩, h3⟩, h4⟩ := h
    unfold buscar at hb
    intro hm
    simp only [lista, List.mem_append, List.mem_cons] at hm
    cases h1 : Nat.blt x k with
    | true =>
      simp only [h1, Bool.cond_true] at hb
      have hx := Nat.blt_eq.mp h1
      rcases hm with hm | hm | hm
      · exact buscar_completo i lo k h3 x hb v hm
      · simp at hm; omega
      · have := cotas d k hi h4 _ hm; simp at this; omega
    | false =>
      simp only [h1, Bool.cond_false] at hb
      cases h2 : Nat.blt k x with
      | true =>
        simp only [h2, Bool.cond_true] at hb
        have hx := Nat.blt_eq.mp h2
        rcases hm with hm | hm | hm
        · have := cotas i lo k h3 _ hm; simp at this; omega
        · simp at hm; omega
        · exact buscar_completo d k hi h4 x hb v hm
      | false => simp [h2] at hb
end Arbol

/-- Una norma del catálogo con la prueba de que su árbol está ordenado. -/
structure Norma where
  arbol : Arbol
  cota  : Nat
  orden : arbol.ordenado 0 cota = true
  indice : Nat

/-- Códigos: 0 inexistente · 1 vigente · 2 parcial · 3 sustituido · 4 reubicado · 5 derogado · 6 inexequible · 7 nulo · 8 decaído. -/
structure Destino where
  norma  : Norma
  clave  : Nat
  codigo : Nat

def Destino.ok (d : Destino) : Bool := match d.norma.arbol.buscar d.clave with
  | some v => Nat.beq v d.codigo && Nat.blt 0 v
  | none   => Nat.beq d.codigo 0

/-- Significado de `ok`: existe en el catálogo con ese estado, o el código es 0 y no está en ninguna parte de la norma. -/
def Destino.Valido (d : Destino) : Prop :=
  (0 < d.codigo ∧ (d.clave, d.codigo) ∈ d.norma.arbol.lista) ∨
  (d.codigo = 0 ∧ ∀ v, (d.clave, v) ∉ d.norma.arbol.lista)

theorem Destino.ok_valido (d : Destino) (h : d.ok = true) : d.Valido := by
  unfold ok at h; unfold Valido
  cases hb : d.norma.arbol.buscar d.clave with
  | some v =>
    simp only [hb, Bool.and_eq_true, Nat.blt_eq] at h
    have e : v = d.codigo := Nat.eq_of_beq_eq_true h.1
    subst e
    exact Or.inl ⟨h.2, Arbol.buscar_correcto _ _ _ hb⟩
  | none =>
    simp only [hb] at h
    exact Or.inr ⟨Nat.eq_of_beq_eq_true h, Arbol.buscar_completo _ _ _ d.norma.orden _ hb⟩

/-- Una remisión: párrafo de origen, fragmento, bytes que quedan detrás, longitud del fragmento y destinos comprobados
    (artículo, sub-unidades citadas y, si es ambigua, cada candidato). `pendiente` = norma sin texto oficial recuperado. -/
structure Remision where
  id        : Nat
  parrafo   : Nat
  fragmento : Nat
  cola      : Nat
  largo     : Nat
  destinos  : List Destino
  pendiente : Bool

def Remision.ok (r : Remision) : Bool :=
  Nat.beq (Nat.mod (Nat.div r.parrafo (Nat.pow 256 r.cola)) (Nat.pow 256 r.largo)) r.fragmento
  && Nat.blt 0 r.fragmento && r.destinos.all Destino.ok && (r.pendiente || !r.destinos.isEmpty)

/-- El fragmento es una subcadena de bytes del párrafo: párrafo = antes ++ fragmento ++ después. -/
def Remision.Aparece (r : Remision) : Prop :=
  ∃ antes despues, r.parrafo = (antes * 256 ^ r.largo + r.fragmento) * 256 ^ r.cola + despues
    ∧ despues < 256 ^ r.cola ∧ r.fragmento < 256 ^ r.largo ∧ 0 < r.fragmento

def Remision.Valida (r : Remision) : Prop :=
  r.Aparece ∧ (∀ d ∈ r.destinos, d.Valido) ∧ (r.pendiente = false → r.destinos ≠ [])

theorem Remision.ok_valida (r : Remision) (h : r.ok = true) : r.Valida := by
  unfold ok at h
  simp only [Bool.and_eq_true, Nat.blt_eq, List.all_eq_true] at h
  obtain ⟨⟨⟨h1, h2⟩, h3⟩, h4⟩ := h
  have h1 := Nat.eq_of_beq_eq_true h1
  have h1 : r.parrafo / 256 ^ r.cola % 256 ^ r.largo = r.fragmento := h1
  have p : 0 < 256 ^ r.cola := Nat.pow_pos (by decide)
  have q : 0 < 256 ^ r.largo := Nat.pow_pos (by decide)
  refine ⟨⟨r.parrafo / 256 ^ r.cola / 256 ^ r.largo, r.parrafo % 256 ^ r.cola, ?_, Nat.mod_lt _ p, ?_, h2⟩, fun d hd => d.ok_valido (h3 d hd), ?_⟩
  · have e1 := Nat.div_add_mod (r.parrafo / 256 ^ r.cola) (256 ^ r.largo)
    have e2 := Nat.div_add_mod r.parrafo (256 ^ r.cola)
    rw [h1, Nat.mul_comm] at e1
    rw [e1, Nat.mul_comm]; exact e2.symm
  · rw [← h1]; exact Nat.mod_lt _ q
  · intro hp he; simp [hp, he] at h4

theorem bloque_valido (l : List Remision) (h : l.all Remision.ok = true) : ∀ r ∈ l, r.Valida :=
  fun r hr => r.ok_valida (List.all_eq_true.mp h r hr)

end Auditoria
