import { db } from "@/lib/firebase";
import { collection, doc, getDoc, getDocs } from "firebase/firestore";
import type { Exercise } from "../types/exerciseTypes";
import { toExercise } from "../utils/toExercise";

export const getAllExercises = async (): Promise<Exercise[]> => {
    try {
        const snapshots = await getDocs(collection(db, "exercises"));
        return snapshots.docs.map((snapshot) => toExercise(snapshot.id, snapshot.data()));
    } catch (error) {
        console.error("Failed to fetch exercises:", error);
        throw new Error("Failed to fetch exercises.");
    }
};

/** The exercise, or null when it doesn't exist. */
export const getExerciseById = async (exerciseId: string): Promise<Exercise | null> => {
    try {
        const snapshot = await getDoc(doc(db, "exercises", exerciseId));
        return snapshot.exists() ? toExercise(snapshot.id, snapshot.data()) : null;
    } catch (error) {
        console.error("Failed to fetch exercise:", error);
        throw new Error("Failed to fetch exercise.");
    }
};
