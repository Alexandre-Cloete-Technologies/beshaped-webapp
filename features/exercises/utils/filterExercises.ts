import { Categories, CATEGORY_MUSCLES } from "../constants/exerciseConstants";
import type { Exercise } from "../types/exerciseTypes";

export function filterExercises(exercises: Exercise[], searchTerm: string, category: Categories): Exercise[] {
    const search = searchTerm.toLowerCase().trim();

    return exercises.filter((exercise) => {
        const matchesSearch =
            !search || `${exercise.name} ${exercise.primaryMuscles.join(" ")}`.toLowerCase().includes(search);
        const matchesCategory =
            category === Categories.All ||
            exercise.primaryMuscles.some((muscle) => CATEGORY_MUSCLES[category].includes(muscle.toLowerCase()));

        return matchesSearch && matchesCategory;
    });
}
