export type Ingredient = {
  id: string
  amount: string
  unit: string
  name: string
  notes: string
}

export type Recipe = {
  id: number
  title: string
  description: string
  category: string
  rating: number
  serves: number
  prepTime: number
  cookTime: number
  ingredients: Ingredient[]
  steps: string[]
  notes: string
}
