/** An exercise as the pages use it. `toExercise` fills every field, so readers don't need null checks. */
export interface Exercise {
    id: string;
    name: string;
    description: string;
    equipment: string;
    muscleGroup: string;
    primaryMuscles: string[];
    secondaryMuscles: string[];
    /** The coach's form guide, as written in the coach portal. */
    formTextInstructions: string;
    /** Older exercises only; the portal no longer edits these. */
    instructions: ExerciseInstructions;
    tips: string[];
    videoUrl: string;
    anatomicalIllustration: string;
    anatomyExerciseWalkthrough: string;
}

export interface ExerciseInstructions {
    setup: string;
    posture: string;
    execution: string;
    breathing: string;
    control: string;
}

export type ExerciseListItem = Pick<Exercise, "id" | "name" | "primaryMuscles" | "secondaryMuscles">;
