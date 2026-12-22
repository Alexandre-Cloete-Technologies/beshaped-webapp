/** A program as shown to visitors: a summary, never its exercises. */
export interface CatalogueProgram {
    id: string;
    name: string;
    description: string;
    accessType: "free" | "paid";
    /** Namibian dollars; null for free programs and for paid ones without a price. */
    price: number | null;
    weeks: number | null;
    /** Workouts that have exercises; rest days and empty days are left out. */
    workoutCount: number;
    phases: CataloguePhase[];
    image: string;
}

export interface CataloguePhase {
    name: string;
    description: string;
    weeks: number | null;
}
