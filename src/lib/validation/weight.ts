import { z } from "@/lib/zod";

export const MIN_WEIGHT_KG = 20;
export const MAX_WEIGHT_KG = 300;
export const MAX_NOTE_CHARACTERS = 250;

const WEIGHT_RANGE_ERROR = `Le poids doit être compris entre ${MIN_WEIGHT_KG} et ${MAX_WEIGHT_KG} kg`;

export const createWeightEntrySchema = z.object({
	weight: z.number().min(MIN_WEIGHT_KG, { error: WEIGHT_RANGE_ERROR }).max(MAX_WEIGHT_KG, { error: WEIGHT_RANGE_ERROR }),
	date: z.iso.date({ error: "La date doit être une date valide au format YYYY-MM-DD" }),
	note: z.string().max(MAX_NOTE_CHARACTERS, {
		error: `La note ne peut pas dépasser ${MAX_NOTE_CHARACTERS} caractères` }).optional(),
});

export type CreateWeightEntryInput = z.infer<typeof createWeightEntrySchema>;