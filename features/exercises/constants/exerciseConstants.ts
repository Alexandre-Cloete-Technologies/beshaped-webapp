export enum Categories {
  All = "All",
  Chest = "Chest",
  Back = "Back",
  Shoulders = "Shoulders",
  Biceps = "Biceps",
  Triceps = "Triceps",
  Core = "Core",
  Quadriceps = "Quadriceps",
  Hamstrings = "Hamstrings",
  Glutes = "Glutes",
  Calves = "Calves",
}

/** The muscle names each filter covers, lowercase: the coach portal's muscle list plus names in older exercises. */
export const CATEGORY_MUSCLES: Record<Exclude<Categories, Categories.All>, string[]> = {
  [Categories.Chest]: ["chest", "upper chest"],
  [Categories.Back]: ["back", "traps", "upper back", "mid back", "lats", "erectors"],
  [Categories.Shoulders]: ["shoulders", "front delts", "side delts", "rear delts"],
  [Categories.Biceps]: ["biceps"],
  [Categories.Triceps]: ["triceps"],
  [Categories.Core]: ["core", "abs"],
  [Categories.Quadriceps]: ["quadriceps", "quads"],
  [Categories.Hamstrings]: ["hamstrings"],
  [Categories.Glutes]: ["glutes"],
  [Categories.Calves]: ["calves"],
};
