import type { DocumentData } from "firebase/firestore";
import type { Exercise } from "../types/exerciseTypes";

// Stored exercises vary: the coach portal writes `musclesInvolved` where older docs have `primaryMuscles`, leaves
// `updatedAt` out until the first edit, and saves cleared fields as null. Same fallbacks as the portal's
// `valuesFromDoc` (app/exercises/lib/exerciseForm.ts).

const asText = (value: unknown): string => (typeof value === "string" ? value.trim() : "");

const asTextList = (value: unknown): string[] => (Array.isArray(value) ? value.map(asText).filter(Boolean) : []);

/** next/image throws on a host that isn't in next.config.ts, so anything else counts as no image. */
const asImageUrl = (value: unknown): string => {
    const url = asText(value);
    return url.startsWith("https://firebasestorage.googleapis.com/") ? url : "";
};

export function toExercise(id: string, data: DocumentData): Exercise {
    const muscleGroup = asText(data.muscleGroup);
    const muscles = asTextList(data.musclesInvolved ?? data.primaryMuscles);
    const primaryMuscles = muscles.length > 0 || !muscleGroup ? muscles : [muscleGroup];

    return {
        id,
        name: asText(data.name) || "Exercise",
        description: asText(data.description),
        equipment: asText(data.equipment),
        muscleGroup,
        primaryMuscles,
        secondaryMuscles: asTextList(data.secondaryMuscles).filter((muscle) => !primaryMuscles.includes(muscle)),
        formTextInstructions: asText(data.formTextInstructions),
        instructions: {
            setup: asText(data.instructions?.setup),
            posture: asText(data.instructions?.posture),
            execution: asText(data.instructions?.execution),
            breathing: asText(data.instructions?.breathing),
            control: asText(data.instructions?.control),
        },
        tips: asTextList(data.tips),
        videoUrl: asText(data.videoUrl),
        anatomicalIllustration: asImageUrl(data.anatomicalIllustration),
        anatomyExerciseWalkthrough: asImageUrl(data.anatomyExerciseWalkthrough) || asImageUrl(data.anatomyVideoUrl),
    };
}
