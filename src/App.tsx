import { useState } from "react"
import { Search, Plus, Star, Clock, Users, ChevronDown, BookOpen, Menu } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { RecipeDrawer } from "@/components/RecipeDrawer"
import type { Recipe } from "@/types"

const COLLECTIONS = ["All", "Mains", "Breakfast", "Sides", "Dessert"]

const INITIAL_RECIPES: Recipe[] = [
  {
    id: 1,
    title: "Miso Roasted Eggplant",
    description: "Silky roasted eggplant lacquered in a sweet-savoury miso glaze.",
    category: "Sides",
    rating: 4,
    serves: 4,
    prepTime: 10,
    cookTime: 30,
    ingredients: [
      { id: "1a", amount: "2", unit: "large", name: "eggplants", notes: "cut into 1cm slices" },
      { id: "1b", amount: "3", unit: "tbsp", name: "white miso", notes: "" },
      { id: "1c", amount: "2", unit: "tbsp", name: "mirin", notes: "" },
    ],
    steps: [
      "Preheat oven to 220°C. Score eggplant slices in a crosshatch pattern.",
      "Whisk miso, mirin, and a splash of water into a glaze.",
      "Brush glaze onto eggplant and roast for 25–30 minutes until caramelised.",
    ],
    notes: "Best served warm with a sprinkle of sesame seeds.",
  },
  {
    id: 2,
    title: "Dark Chocolate Olive Oil Cake",
    description: "A deeply fudgy single-layer cake — no butter, all olive oil.",
    category: "Dessert",
    rating: 5,
    serves: 8,
    prepTime: 15,
    cookTime: 45,
    ingredients: [
      { id: "2a", amount: "200", unit: "g", name: "dark chocolate", notes: "70% cocoa" },
      { id: "2b", amount: "150", unit: "ml", name: "olive oil", notes: "good quality" },
      { id: "2c", amount: "3", unit: "unit", name: "eggs", notes: "" },
    ],
    steps: [
      "Melt chocolate and olive oil together over a bain-marie.",
      "Whisk in eggs, sugar, and a pinch of salt.",
      "Bake at 170°C for 40–45 minutes until set but still slightly wobbly.",
    ],
    notes: "Serve at room temperature — it slices better the next day.",
  },
  {
    id: 3,
    title: "Saffron Chicken Tagine",
    description: "Fragrant slow-braised chicken with preserved lemon and green olives.",
    category: "Mains",
    rating: 5,
    serves: 6,
    prepTime: 20,
    cookTime: 95,
    ingredients: [
      { id: "3a", amount: "1.5", unit: "kg", name: "chicken thighs", notes: "bone-in, skin-on" },
      { id: "3b", amount: "1", unit: "unit", name: "preserved lemon", notes: "rind only, finely sliced" },
      { id: "3c", amount: "100", unit: "g", name: "green olives", notes: "" },
    ],
    steps: [
      "Brown chicken in a tagine or heavy pan until deeply golden.",
      "Add onion, garlic, saffron, and spices. Cook until fragrant.",
      "Add preserved lemon and olives. Braise on low heat for 90 minutes.",
    ],
    notes: "Serve with couscous or crusty bread.",
  },
  {
    id: 4,
    title: "Charred Broccoli with Tahini",
    description: "Blistered florets dressed in a lemony tahini sauce with a chilli kick.",
    category: "Sides",
    rating: 3,
    serves: 4,
    prepTime: 5,
    cookTime: 23,
    ingredients: [
      { id: "4a", amount: "500", unit: "g", name: "broccoli", notes: "cut into large florets" },
      { id: "4b", amount: "3", unit: "tbsp", name: "tahini", notes: "" },
      { id: "4c", amount: "1", unit: "unit", name: "lemon", notes: "juiced" },
    ],
    steps: [
      "Roast broccoli at 230°C for 20–23 minutes until charred at the edges.",
      "Whisk tahini, lemon juice, garlic, and water into a pourable sauce.",
      "Drizzle sauce over broccoli and finish with chilli flakes.",
    ],
    notes: "",
  },
  {
    id: 5,
    title: "Lemon Ricotta Pancakes",
    description: "Cloud-light pancakes lifted with whipped whites and bright with lemon zest.",
    category: "Breakfast",
    rating: 3,
    serves: 4,
    prepTime: 15,
    cookTime: 20,
    ingredients: [
      { id: "5a", amount: "250", unit: "g", name: "ricotta", notes: "" },
      { id: "5b", amount: "2", unit: "unit", name: "lemons", notes: "zested" },
      { id: "5c", amount: "3", unit: "unit", name: "eggs", notes: "separated" },
    ],
    steps: [
      "Mix ricotta, yolks, lemon zest, flour, and a pinch of salt.",
      "Whisk whites to soft peaks and fold into the batter.",
      "Cook spoonfuls in a buttered pan over medium-low heat until golden.",
    ],
    notes: "Serve immediately with maple syrup or fresh berries.",
  },
  {
    id: 6,
    title: "Spaghetti Bolognese",
    description: "A slow, classic Italian meat sauce built on soffritto, red wine and patience.",
    category: "Mains",
    rating: 5,
    serves: 4,
    prepTime: 15,
    cookTime: 45,
    ingredients: [
      { id: "6a", amount: "200", unit: "g", name: "spaghetti", notes: "" },
      { id: "6b", amount: "400", unit: "g", name: "ground beef", notes: "15% fat" },
      { id: "6c", amount: "1", unit: "unit", name: "yellow onion", notes: "finely diced" },
      { id: "6d", amount: "3", unit: "cloves", name: "garlic", notes: "" },
      { id: "6e", amount: "400", unit: "g", name: "canned tomatoes", notes: "San Marzano" },
    ],
    steps: [
      "Brown the ground beef in a wide pan over medium-high heat until deeply caramelised. Remove and set aside.",
      "Lower the heat and soften the onion and garlic in the rendered fat until translucent, about 8 minutes.",
      "Deglaze with the red wine, then add the tomatoes and the beef. Simmer gently for 35 minutes.",
    ],
    notes: "Use fresh pasta if you can — and let the sauce rest 10 minutes before serving.",
  },
]

function StarRating({ rating, max = 5 }: { rating: number; max?: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: max }).map((_, i) => (
        <Star
          key={i}
          size={12}
          className={i < rating ? "fill-amber-400 text-amber-400" : "fill-zinc-700 text-zinc-700"}
        />
      ))}
    </div>
  )
}

function RecipePhotoPlaceholder({ category }: { category: string }) {
  return (
    <div className="relative h-44 w-full overflow-hidden rounded-t-lg bg-zinc-800">
      <svg className="absolute inset-0 w-full h-full opacity-30" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="diag" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="12" stroke="#555" strokeWidth="6" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#diag)" />
      </svg>
      <span className="absolute bottom-3 left-3 text-[10px] tracking-widest text-zinc-500 uppercase font-medium">
        Food Photo
      </span>
      <Badge className="absolute top-3 right-3 text-[10px] tracking-widest uppercase font-semibold border-0 bg-zinc-700 text-zinc-200 hover:bg-zinc-700">
        {category}
      </Badge>
    </div>
  )
}

function RecipeCard({ recipe, onClick }: { recipe: Recipe; onClick: () => void }) {
  return (
    <div
      onClick={onClick}
      className="rounded-lg bg-zinc-900 border border-zinc-800 hover:border-zinc-600 transition-colors cursor-pointer overflow-hidden"
    >
      <RecipePhotoPlaceholder category={recipe.category} />
      <div className="p-4 flex flex-col gap-2">
        <h3 className="text-base font-semibold text-zinc-100 leading-snug font-serif">{recipe.title}</h3>
        <p className="text-sm text-zinc-500 leading-relaxed line-clamp-2">{recipe.description}</p>
        <div className="flex items-center gap-2 pt-1 text-xs text-zinc-500">
          <StarRating rating={recipe.rating} />
          <span>·</span>
          <Clock size={11} className="text-zinc-600" />
          <span>{recipe.prepTime + recipe.cookTime} min</span>
          <span>·</span>
          <Users size={11} className="text-zinc-600" />
          <span>serves {recipe.serves}</span>
        </div>
      </div>
    </div>
  )
}

function Sidebar({
  activeCollection,
  onCollectionChange,
  onNewRecipe,
  recipeCount,
  open,
  onClose,
}: {
  activeCollection: string
  onCollectionChange: (c: string) => void
  onNewRecipe: () => void
  recipeCount: number
  open: boolean
  onClose: () => void
}) {
  return (
    <>
      {open && <div className="fixed inset-0 bg-black/60 z-20 lg:hidden" onClick={onClose} />}
      <aside
        className={`
          fixed top-0 left-0 h-full w-44 bg-zinc-950 border-r border-zinc-800 z-30 flex flex-col
          transition-transform duration-300
          ${open ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0 lg:static lg:flex
        `}
      >
        <div className="px-4 pt-6 pb-4 border-b border-zinc-800">
          <h1 className="text-lg font-bold text-zinc-100 tracking-tight font-serif">Culinomicon</h1>
          <p className="text-[10px] tracking-widest text-zinc-600 uppercase mt-0.5">A Grimoire of Recipes</p>
        </div>

        <nav className="px-2 pt-4 flex flex-col gap-1">
          <button className="flex items-center gap-2 w-full rounded-md px-3 py-2 text-sm bg-zinc-800 text-zinc-100 font-medium text-left">
            <BookOpen size={14} />
            All Recipes
          </button>
          <button
            onClick={() => { onNewRecipe(); onClose() }}
            className="flex items-center gap-2 w-full rounded-md px-3 py-2 text-sm text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100 transition-colors text-left"
          >
            <Plus size={14} />
            New Recipe
          </button>
        </nav>

        <div className="px-4 pt-6">
          <p className="text-[10px] tracking-widest text-zinc-600 uppercase font-medium mb-2">Collections</p>
          <div className="flex flex-col gap-0.5">
            {COLLECTIONS.map((c) => (
              <button
                key={c}
                onClick={() => { onCollectionChange(c); onClose() }}
                className={`w-full text-left rounded-md px-3 py-1.5 text-sm transition-colors ${
                  activeCollection === c
                    ? "bg-zinc-800 text-zinc-100 font-medium"
                    : "text-zinc-400 hover:bg-zinc-800/60 hover:text-zinc-200"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-auto px-4 pb-6">
          <p className="text-4xl font-bold text-zinc-100">{recipeCount}</p>
          <p className="text-[10px] tracking-widest text-zinc-600 uppercase">Recipes on the shelf</p>
        </div>
      </aside>
    </>
  )
}

export default function App() {
  const [recipes, setRecipes] = useState<Recipe[]>(INITIAL_RECIPES)
  const [activeCollection, setActiveCollection] = useState("All")
  const [search, setSearch] = useState("")
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [editingRecipe, setEditingRecipe] = useState<Recipe | null>(null)

  const filtered = recipes.filter((r) => {
    const matchesCollection = activeCollection === "All" || r.category === activeCollection
    const matchesSearch =
      search === "" ||
      r.title.toLowerCase().includes(search.toLowerCase()) ||
      r.description.toLowerCase().includes(search.toLowerCase())
    return matchesCollection && matchesSearch
  })

  function openNew() {
    setEditingRecipe(null)
    setDrawerOpen(true)
  }

  function openEdit(recipe: Recipe) {
    setEditingRecipe(recipe)
    setDrawerOpen(true)
  }

  function handleSave(saved: Recipe) {
    setRecipes((prev) => {
      const exists = prev.some((r) => r.id === saved.id)
      return exists ? prev.map((r) => (r.id === saved.id ? saved : r)) : [...prev, saved]
    })
    setDrawerOpen(false)
  }

  function handleDelete(id: number) {
    setRecipes((prev) => prev.filter((r) => r.id !== id))
    setDrawerOpen(false)
  }

  return (
    <div className="flex h-screen bg-zinc-950 overflow-hidden">
      <Sidebar
        activeCollection={activeCollection}
        onCollectionChange={setActiveCollection}
        onNewRecipe={openNew}
        recipeCount={recipes.length}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="flex-1 overflow-y-auto">
        <div className="lg:hidden flex items-center gap-3 px-4 py-4 border-b border-zinc-800 sticky top-0 bg-zinc-950 z-10">
          <button onClick={() => setSidebarOpen(true)} className="text-zinc-400 hover:text-zinc-100 transition-colors">
            <Menu size={20} />
          </button>
          <h1 className="text-base font-bold text-zinc-100 font-serif">Culinomicon</h1>
        </div>

        <div className="px-6 py-8 max-w-6xl mx-auto w-full">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between mb-8">
            <div>
              <p className="text-xs tracking-widest text-amber-500 uppercase font-semibold mb-1">Browse</p>
              <h2 className="text-4xl sm:text-5xl font-bold text-zinc-100 font-serif">The Library</h2>
            </div>
            <div className="flex gap-2">
              <div className="relative flex-1 sm:w-56">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
                <Input
                  placeholder="Search recipes, ingredients..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-8 bg-zinc-900 border-zinc-700 text-zinc-300 placeholder:text-zinc-600 text-sm h-9"
                />
              </div>
              <button className="flex items-center gap-1.5 px-3 h-9 rounded-md bg-zinc-900 border border-zinc-700 text-sm text-zinc-300 hover:border-zinc-500 transition-colors whitespace-nowrap">
                Recently added
                <ChevronDown size={14} className="text-zinc-500" />
              </button>
            </div>
          </div>

          <p className="text-sm text-zinc-500 mb-6">{filtered.length} recipes</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} onClick={() => openEdit(recipe)} />
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-24 text-zinc-600">
              <p className="text-lg">No recipes found</p>
              <p className="text-sm mt-1">Try a different search or collection</p>
            </div>
          )}
        </div>
      </main>

      <RecipeDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        recipe={editingRecipe}
        onSave={handleSave}
        onDelete={handleDelete}
      />
    </div>
  )
}
