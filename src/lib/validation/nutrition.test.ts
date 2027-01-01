import { describe, it, expect } from "vitest";
import {
	createManualEntrySchema,
	MIN_CALS,
	MAX_CALS,
	MIN_MACROS,
	MAX_MACROS,
	MIN_DESCRIPTION,
	MAX_DESCRIPTION
} from "./nutrition";

describe("createManualEntrySchema", () => {
	const validEntry = {
		calories: 250,
		carbohydrates: 30,
		fats: 8.5,
		proteins: 12,
		description: "Riz au poulet",
		date: "2027-01-01",
	};

	it("accepts a valid entry", () => {
		const result = createManualEntrySchema.safeParse(validEntry);
		expect(result.success).toBe(true);
	});

	it("strips unknown keys", () => {
		const result = createManualEntrySchema.safeParse({
			...validEntry,
			isAdmin: true,
		});
		expect(result.success).toBe(true);
		expect(result.data).not.toHaveProperty("isAdmin");
	});
  
	it.each([
		{
			reason: "a food with 0 g of every macro",
			input: { ...validEntry, carbohydrates: 0, fats: 0, proteins: 0 },
		},
		{
			reason: "a minimum cals",
			input: { ...validEntry, calories: MIN_CALS },
		},
		{
			reason: "a maximum cals",
			input: { ...validEntry, calories: MAX_CALS },
		},
		{
			reason: "a minimum carbohydrates",
			input: { ...validEntry, carbohydrates: MIN_MACROS },
		},
		{
			reason: "a maximum carbohydrates",
			input: { ...validEntry, carbohydrates: MAX_MACROS },
		},
		{
			reason: "a minimum fats",
			input: { ...validEntry, fats: MIN_MACROS },
		},
		{
			reason: "a maximum fats",
			input: { ...validEntry, fats: MAX_MACROS },
		},
		{
			reason: "a minimum proteins",
			input: { ...validEntry, proteins: MIN_MACROS },
		},
		{
			reason: "a maximum proteins",
			input: { ...validEntry, proteins: MAX_MACROS },
		},
		{
			reason: `a description of exactly ${MIN_DESCRIPTION} characters`,
			input: { ...validEntry, description: "a".repeat(MIN_DESCRIPTION) },
		},
		{
			reason: `a description of exactly ${MAX_DESCRIPTION} characters`,
			input: { ...validEntry, description: "a".repeat(MAX_DESCRIPTION) },
		},
	])("accepts $reason", ({ input }) => {
		const result = createManualEntrySchema.safeParse(input);
		expect(result.success).toBe(true);
	});
	
	it.each([
		{
			reason: "a missing date",
			input: { ...validEntry, date: undefined },
			field: "date",
		},
		{
			reason: "a malformed date",
			input: { ...validEntry, date: "abc" },
			field: "date",
		},
		{
			reason: "an impossible date",
			input: { ...validEntry, date: "2026-02-30" },
			field: "date",
		},
		{
			reason: "a string in calories",
			input: { ...validEntry, calories: "80" },
			field: "calories",
		},
		{
			reason: "a missing calories",
			input: { ...validEntry, calories: undefined },
			field: "calories",
		},
		{
			reason: "a calories input below minimum",
			input: { ...validEntry, calories: MIN_CALS - 1 },
			field: "calories",
		},
		{
			reason: "a calories input over maximum",
			input: { ...validEntry, calories: MAX_CALS + 1 },
			field: "calories",
		},
		{
			reason: "a decimal in calories input",
			input: { ...validEntry, calories: 250.5 },
			field: "calories",
		},
		{
			reason: "a string in carbohydrates",
			input: { ...validEntry, carbohydrates: "80" },
			field: "carbohydrates",
		},
		{
			reason: "a carbohydrates input below minimum",
			input: { ...validEntry, carbohydrates: MIN_MACROS - 0.01 },
			field: "carbohydrates",
		},
		{
			reason: "a carbohydrates input over maximum",
			input: { ...validEntry, carbohydrates: MAX_MACROS + 0.01 },
			field: "carbohydrates",
		},
		{
			reason: "a string in fats",
			input: { ...validEntry, fats: "80" },
			field: "fats",
		},
		{
			reason: "a fats input below minimum",
			input: { ...validEntry, fats: MIN_MACROS - 0.01 },
			field: "fats",
		},
		{
			reason: "a fats input over maximum",
			input: { ...validEntry, fats: MAX_MACROS + 0.01 },
			field: "fats",
		},
		{
			reason: "a string in proteins",
			input: { ...validEntry, proteins: "80" },
			field: "proteins",
		},
		{
			reason: "a proteins input below minimum",
			input: { ...validEntry, proteins: MIN_MACROS - 0.01 },
			field: "proteins",
		},
		{
			reason: "a proteins input over maximum",
			input: { ...validEntry, proteins: MAX_MACROS + 0.01 },
			field: "proteins",
		},
		{
			reason: `a description below ${MIN_DESCRIPTION} characters`,
			input: { ...validEntry, description: "a".repeat(MIN_DESCRIPTION - 1) },
			field: "description",
		},
		{
			reason: `a description over ${MAX_DESCRIPTION} characters`,
			input: { ...validEntry, description: "a".repeat(MAX_DESCRIPTION + 1) },
			field: "description",
		},
		{
			reason: `a description with only spaces`,
			input: {
				...validEntry,
				description: " ".repeat(MAX_DESCRIPTION - MIN_DESCRIPTION),
			},
			field: "description",
		},
	])("rejects $reason", ({ input, field }) => {
		const result = createManualEntrySchema.safeParse(input);
		expect(result.success).toBe(false);
		expect(result.error?.issues[0].path).toEqual([field]);
	});
});
