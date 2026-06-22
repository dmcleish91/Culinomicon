import { useEffect, useState } from "react"
import { X, Plus, Trash2, Star } from "lucide-react"
import { Drawer, DrawerContent } from "@/components/ui/drawer"
import { cn } from "@/lib/utils"
import type { Ingredient, Recipe } from "@/types"

const CATEGORIES = ["Mains", "Breakfast", "Sides", "Dessert", "Drinks"]

function makeIngredient(): Ingredient {
  return { id: String(Date.now() + Math.random()), amount: "", unit: "", name: "", notes: "" }
}

function emptyRecipe(): Omit<Recipe, "id"> {
  return {
    title: "",
    description: "",
    category: "Mains",
    rating: 0,
    serves: 4,
    prepTime: 0,
    cookTime: 0,
    ingredients: [makeIngredient()],
    steps: [""],
    notes: "",
  }
}

type Props = {
  open: boolean
  onClose: () => void
  recipe: Recipe | null
  onSave: (r: Recipe) => void
  onDelete?: (id: number) => void
}

export function RecipeDrawer({ open, onClose, recipe, onSave, onDelete }: Props) {
  const isNew = recipe === null
  const [form, setForm] = useState<Omit<Recipe, "id">>(emptyRecipe)

  // Reset form whenever the drawer opens
  useEffect(() => {
    if (open) {
      setForm(recipe ? { ...recipe } : emptyRecipe())
    }
  }, [open, recipe])

  function save() {
    if (!form.title.trim()) return
    onSave({
      ...form,
      id: recipe?.id ?? Date.now(),
    })
  }

  function setField<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((f) => ({ ...f, [key]: value }))
  }

  // Ingredients
  function updateIngredient(id: string, field: keyof Ingredient, value: string) {
    setForm((f) => ({
      ...f,
      ingredients: f.ingredients.map((ing) => (ing.id === id ? { ...ing, [field]: value } : ing)),
    }))
  }
  function addIngredient() {
    setForm((f) => ({ ...f, ingredients: [...f.ingredients, makeIngredient()] }))
  }
  function removeIngredient(id: string) {
    setForm((f) => ({ ...f, ingredients: f.ingredients.filter((ing) => ing.id !== id) }))
  }

  // Steps
  function updateStep(index: number, value: string) {
    setForm((f) => {
      const steps = [...f.steps]
      steps[index] = value
      return { ...f, steps }
    })
  }
  function addStep() {
    setForm((f) => ({ ...f, steps: [...f.steps, ""] }))
  }
  function removeStep(index: number) {
    setForm((f) => ({ ...f, steps: f.steps.filter((_, i) => i !== index) }))
  }

  return (
    <Drawer open={open} onOpenChange={(o) => !o && onClose()} repositionInputs={false}>
      <DrawerContent className="bg-zinc-950 border-zinc-800 flex flex-col h-[96dvh] max-h-[96dvh] p-0 rounded-t-xl max-w-2xl mx-auto w-full">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-800 shrink-0">
          <button onClick={onClose} className="text-zinc-500 hover:text-zinc-200 transition-colors p-1">
            <X size={18} />
          </button>
          <div className="text-center">
            <p className="text-[10px] tracking-widest uppercase text-zinc-500">
              {isNew ? "New Recipe" : "Edit Recipe"}
            </p>
            <p className="text-sm font-semibold text-zinc-200 font-serif truncate max-w-48">
              {form.title || "Untitled"}
            </p>
          </div>
          {!isNew && onDelete ? (
            <button
              onClick={() => { onDelete(recipe.id); onClose() }}
              className="text-red-800 hover:text-red-500 transition-colors p-1"
            >
              <Trash2 size={18} />
            </button>
          ) : (
            <div className="w-8" />
          )}
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto scrollbar-none" style={{ scrollbarWidth: 'none' }}>
          {/* Photo placeholder */}
          <div className="relative h-32 w-full bg-zinc-900 flex items-center justify-center overflow-hidden">
            <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="drawer-diag" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                  <line x1="0" y1="0" x2="0" y2="12" stroke="#555" strokeWidth="6" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#drawer-diag)" />
            </svg>
            <div className="relative z-10 flex flex-col items-center gap-1 text-zinc-600">
              <div className="w-8 h-8 rounded-full border border-zinc-600 flex items-center justify-center">
                <Plus size={16} />
              </div>
              <span className="text-[10px] tracking-widest uppercase">Tap to add photo</span>
            </div>
          </div>

          <div className="px-4 py-5 flex flex-col gap-6">
            {/* Title + Description */}
            <div className="flex flex-col gap-2 border-b border-zinc-800 pb-5">
              <input
                value={form.title}
                onChange={(e) => setField("title", e.target.value)}
                placeholder="Recipe title"
                className="text-2xl font-bold font-serif text-zinc-100 bg-transparent border-none outline-none placeholder:text-zinc-700 w-full"
              />
              <input
                value={form.description}
                onChange={(e) => setField("description", e.target.value)}
                placeholder="A short description..."
                className="text-sm italic text-zinc-400 bg-transparent border-none outline-none placeholder:text-zinc-700 w-full"
              />
            </div>

            {/* Category */}
            <Section label="Category">
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((c) => (
                  <button
                    key={c}
                    onClick={() => setField("category", c)}
                    className={cn(
                      "px-3 py-1 rounded-full text-sm border transition-colors",
                      form.category === c
                        ? "bg-red-900/60 border-red-700 text-red-200"
                        : "border-zinc-700 text-zinc-400 hover:border-zinc-500 hover:text-zinc-200"
                    )}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </Section>

            {/* Rating */}
            <Section label="Rating">
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <button key={i} onClick={() => setField("rating", i + 1)}>
                    <Star
                      size={22}
                      className={cn(
                        "transition-colors",
                        i < form.rating
                          ? "fill-amber-400 text-amber-400"
                          : "fill-zinc-800 text-zinc-600 hover:fill-amber-400/40 hover:text-amber-400/40"
                      )}
                    />
                  </button>
                ))}
              </div>
            </Section>

            {/* Servings */}
            <Section label="Servings">
              <div className="flex items-center border border-zinc-800 rounded-lg overflow-hidden">
                <button
                  onClick={() => setField("serves", Math.max(1, form.serves - 1))}
                  className="px-4 py-2 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 transition-colors text-lg"
                >
                  −
                </button>
                <span className="flex-1 text-center text-zinc-200 text-sm">{form.serves}</span>
                <button
                  onClick={() => setField("serves", form.serves + 1)}
                  className="px-4 py-2 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 transition-colors text-lg"
                >
                  +
                </button>
              </div>
            </Section>

            {/* Timing */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] tracking-widest uppercase text-zinc-600 block mb-1">
                  Prep — Min
                </label>
                <div className="relative">
                  <input
                    type="number"
                    value={form.prepTime || ""}
                    onChange={(e) => setField("prepTime", Number(e.target.value))}
                    placeholder="0"
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-zinc-200 text-sm outline-none focus:border-zinc-600 pr-10"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-600 text-xs">⏱</span>
                </div>
              </div>
              <div>
                <label className="text-[10px] tracking-widest uppercase text-zinc-600 block mb-1">
                  Cook — Min
                </label>
                <div className="relative">
                  <input
                    type="number"
                    value={form.cookTime || ""}
                    onChange={(e) => setField("cookTime", Number(e.target.value))}
                    placeholder="0"
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-zinc-200 text-sm outline-none focus:border-zinc-600 pr-10"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-600 text-xs">⏱</span>
                </div>
              </div>
            </div>

            {/* Ingredients */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-base font-semibold text-zinc-200 font-serif">Ingredients</h3>
                <span className="text-xs text-zinc-600">{form.ingredients.length} items</span>
              </div>
              <div className="flex flex-col gap-4">
                {form.ingredients.map((ing) => (
                  <div key={ing.id} className="border border-zinc-800 rounded-lg overflow-hidden">
                    <div className="flex items-center">
                      <input
                        value={ing.amount}
                        onChange={(e) => updateIngredient(ing.id, "amount", e.target.value)}
                        placeholder="Qty"
                        className="w-16 px-3 py-2 bg-transparent text-zinc-200 text-sm outline-none border-r border-zinc-800 shrink-0"
                      />
                      <input
                        value={ing.unit}
                        onChange={(e) => updateIngredient(ing.id, "unit", e.target.value)}
                        placeholder="unit"
                        className="w-16 px-3 py-2 bg-transparent text-zinc-200 text-sm outline-none border-r border-zinc-800 shrink-0"
                      />
                      <input
                        value={ing.name}
                        onChange={(e) => updateIngredient(ing.id, "name", e.target.value)}
                        placeholder="Ingredient name"
                        className="flex-1 px-3 py-2 bg-transparent text-zinc-200 text-sm outline-none"
                      />
                      <button
                        onClick={() => removeIngredient(ing.id)}
                        className="px-3 text-zinc-700 hover:text-red-500 transition-colors shrink-0"
                      >
                        ×
                      </button>
                    </div>
                    <div className="border-t border-zinc-800">
                      <input
                        value={ing.notes}
                        onChange={(e) => updateIngredient(ing.id, "notes", e.target.value)}
                        placeholder="Notes — finely diced, optional..."
                        className="w-full px-3 py-2 bg-transparent text-zinc-500 text-xs italic outline-none"
                      />
                    </div>
                  </div>
                ))}
              </div>
              <button
                onClick={addIngredient}
                className="mt-3 w-full text-center text-[11px] tracking-widest uppercase text-zinc-600 hover:text-zinc-300 py-2 transition-colors"
              >
                + Add Ingredient
              </button>
            </div>

            {/* Method */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-base font-semibold text-zinc-200 font-serif">Method</h3>
                <span className="text-xs text-zinc-600">{form.steps.length} steps</span>
              </div>
              <div className="flex flex-col gap-2">
                {form.steps.map((step, i) => (
                  <div key={i} className="flex gap-2 items-start">
                    <span className="shrink-0 w-7 h-7 rounded bg-red-950/60 text-red-500 text-[10px] font-bold flex items-center justify-center mt-0.5">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <textarea
                      value={step}
                      onChange={(e) => updateStep(i, e.target.value)}
                      rows={2}
                      placeholder={`Step ${i + 1}...`}
                      className="flex-1 bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-zinc-200 text-sm outline-none focus:border-zinc-600 resize-none"
                    />
                    <button
                      onClick={() => removeStep(i)}
                      className="text-zinc-700 hover:text-red-500 transition-colors mt-2 shrink-0"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
              <button
                onClick={addStep}
                className="mt-3 w-full text-center text-[11px] tracking-widest uppercase text-zinc-600 hover:text-zinc-300 py-2 transition-colors"
              >
                + Add Step
              </button>
            </div>

            {/* Notes */}
            <div className="pb-2">
              <label className="text-[10px] tracking-widest uppercase text-zinc-600 block mb-2">Notes</label>
              <textarea
                value={form.notes}
                onChange={(e) => setField("notes", e.target.value)}
                rows={3}
                placeholder="Any tips or notes for this recipe..."
                className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-zinc-400 text-sm italic outline-none focus:border-zinc-600 resize-none"
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="shrink-0 px-4 py-3 border-t border-zinc-800 bg-zinc-950">
          <button
            onClick={save}
            disabled={!form.title.trim()}
            className="w-full py-2.5 rounded-lg text-sm font-semibold bg-red-800 hover:bg-red-700 text-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Save Changes
          </button>
        </div>
      </DrawerContent>
    </Drawer>
  )
}

function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-[10px] tracking-widest uppercase text-zinc-600 mb-2">{label}</p>
      {children}
    </div>
  )
}
