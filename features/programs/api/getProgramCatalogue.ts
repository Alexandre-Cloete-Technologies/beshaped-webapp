import "server-only";

import { cache } from "react";
import { collection, getDocsFromServer, type DocumentData } from "firebase/firestore";
import { db } from "@/lib/firebase";
import type { CataloguePhase, CatalogueProgram } from "../types/catalogueTypes";

/** Shown until a program has its own `coverImage` (the coach portal has no upload for it yet). */
const FALLBACK_IMAGES = [
    "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=1000&auto=format&fit=crop",
];

/** Hosts allowed in `next.config.ts`; next/image throws for any other. */
const IMAGE_HOSTS = ["https://firebasestorage.googleapis.com/", "https://images.unsplash.com/"];

/** What the program builder pre-fills for a phase; not meant for visitors. */
const PHASE_PLACEHOLDER = "Define the focus for this phase";

const text = (value: unknown): string => (typeof value === "string" ? value.trim() : "");

const positiveNumber = (value: unknown): number | null => {
    const n = Number(value);
    return Number.isFinite(n) && n > 0 ? n : null;
};

const list = (value: unknown): DocumentData[] => (Array.isArray(value) ? value : []);

const toPhase = (phase: DocumentData, index: number): CataloguePhase => {
    const description = text(phase.description);
    return {
        name: text(phase.name) || `Phase ${index + 1}`,
        description: description === PHASE_PLACEHOLDER ? "" : description,
        weeks: positiveNumber(phase.durationWeeks),
    };
};

/**
 * Programs any visitor may see: free and paid ones. Programs a coach made for a client ("assigned") and ones
 * without an `accessType` stay hidden, as in the mobile app's `fetchProgramCatalogue`. Free first, then by name.
 * Reads from the server only: when offline, `getDocs` returns an empty list instead of failing.
 */
export const getProgramCatalogue = cache(async (): Promise<CatalogueProgram[]> => {
    const snapshot = await getDocsFromServer(collection(db, "programs"));

    return snapshot.docs
        .flatMap((programDoc) => {
            const data = programDoc.data();
            const accessType = data.accessType;
            if (data.isActive === false || (accessType !== "free" && accessType !== "paid")) return [];

            const phases = list(data.phases);
            return [{
                id: programDoc.id,
                name: text(data.name) || "Untitled program",
                description: text(data.description),
                accessType: accessType as CatalogueProgram["accessType"],
                price: accessType === "paid" ? positiveNumber(data.price) : null,
                weeks: positiveNumber(data.totalDuration),
                workoutCount: phases
                    .flatMap((phase) => list(phase.workouts))
                    .filter((workout) => !workout.isRestDay && list(workout.exercises).length > 0).length,
                phases: phases.map(toPhase),
                coverImage: text(data.coverImage),
            }];
        })
        .sort((a, b) =>
            a.accessType === b.accessType ? a.name.localeCompare(b.name) : a.accessType === "free" ? -1 : 1
        )
        .map(({ coverImage, ...program }, index) => ({
            ...program,
            image: IMAGE_HOSTS.some((host) => coverImage.startsWith(host))
                ? coverImage
                : FALLBACK_IMAGES[index % FALLBACK_IMAGES.length],
        }));
});

/** One program from the catalogue, or null when it doesn't exist or isn't public. */
export const getCatalogueProgram = async (programId: string): Promise<CatalogueProgram | null> =>
    (await getProgramCatalogue()).find((program) => program.id === programId) ?? null;
