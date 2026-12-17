import type { Metadata } from "next";
import { requireAuth } from "@/features/auth/api/getServerAuth";
import { ExerciseLibrary } from "@/features/exercises/components/ExerciseLibrary";

export const metadata: Metadata = { title: "Exercises" };

export default async function ExercisesPage() {
  await requireAuth();

  return <ExerciseLibrary />;
}
