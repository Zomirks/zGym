import { z } from "@/lib/zod";

export const MIN_CALS = 1;
export const MAX_CALS = 10000;
export const MIN_MACROS = 0;
export const MAX_MACROS = 1000;
export const MIN_DESCRIPTION = 3;
export const MAX_DESCRIPTION = 100;

const CALS_RANGE_ERROR = `Les calories doivent être comprises entre ${MIN_CALS} et ${MAX_CALS} kcal`;
const DESCRIPTION_LENGTH_ERROR = `La longueur de la description doit être comprise entre ${MIN_DESCRIPTION} et ${MAX_DESCRIPTION} caractères`;

export const createManualEntrySchema = z.object({
	calories: z
		.int({ error: "Les calories doivent être un nombre entier" })
		.min(MIN_CALS, { error: CALS_RANGE_ERROR })
		.max(MAX_CALS, { error: CALS_RANGE_ERROR }),
	carbohydrates: macroSchema("Glucides"),
	fats: macroSchema("Lipides"),
	proteins: macroSchema("Protéines"),
	description: z
		.string()
		.trim()
		.min(MIN_DESCRIPTION, { error: DESCRIPTION_LENGTH_ERROR })
		.max(MAX_DESCRIPTION, { error: DESCRIPTION_LENGTH_ERROR }),
	date: z.iso.date({
		error: "La date doit être une date valide au format YYYY-MM-DD",
	}),
});

function macroSchema(label: string) {
	return z
		.number({ error: `${label} : un nombre est attendu` })
		.min(MIN_MACROS, {
			error: `${label} : doit être compris entre ${MIN_MACROS} et ${MAX_MACROS} g`,
		})
		.max(MAX_MACROS, {
			error: `${label} : doit être compris entre ${MIN_MACROS} et ${MAX_MACROS} g`,
		});
}

export type CreateManualEntryInput = z.infer<typeof createManualEntrySchema>;