"use client";
import { ExerciseCard } from "@/components/ExerciseCard";
import { use } from "react";
import type { Categories } from "../constants/exerciseConstants";
import type { Exercise } from "../types/exerciseTypes";
import { filterExercises } from "../utils/filterExercises";

interface ExerciseListProps {
    exercisesPromise: Promise<Exercise[]>;
    searchTerm: string;
    category: Categories;
}

export function ExerciseList({ exercisesPromise, searchTerm, category }: ExerciseListProps) {
    const exercises = filterExercises(use(exercisesPromise), searchTerm, category);

    if (exercises.length === 0) {
        return <p className="text-zinc-600">No exercises match your search.</p>;
    }

    return (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {exercises.map((ex) => (
                <ExerciseCard key={ex.id} {...ex} />
            ))}
        </div>
    );
}
