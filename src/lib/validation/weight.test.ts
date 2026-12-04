import { describe, it, expect } from "vitest";
import { createWeightEntrySchema, MIN_WEIGHT_KG, MAX_WEIGHT_KG, MAX_NOTE_CHARACTERS } from "./weight";

describe("createWeightEntrySchema", () => {
	const validEntry = { weight: 78.1, date: "2026-12-04", note: "Après la séance" };

	it("accepts a valid entry", () => {
		const result = createWeightEntrySchema.safeParse(validEntry);
		expect(result.success).toBe(true);
	});

	it("accepts a valid entry without note", () => {
		const result = createWeightEntrySchema.safeParse({ ...validEntry, note: undefined });
		expect(result.success).toBe(true);
	});

	it("strips unknown keys", () => {
		const result = createWeightEntrySchema.safeParse({ ...validEntry, isAdmin: true });
		expect(result.success).toBe(true);
		expect(result.data).not.toHaveProperty("isAdmin");
	});

	it.each([
		{ reason: "a minimum weight", input: { ...validEntry, weight: MIN_WEIGHT_KG } },
		{ reason: "a maximum weight", input: { ...validEntry, weight: MAX_WEIGHT_KG } },
		{ reason: `a note of exactly ${MAX_NOTE_CHARACTERS} characters`, input: { ...validEntry, note: "a".repeat(MAX_NOTE_CHARACTERS) } },
	])("accepts $reason", ({ input }) => {
		const result = createWeightEntrySchema.safeParse(input);
		expect(result.success).toBe(true);
	});

	it.each([
		{ reason: "a missing date", input: { ...validEntry, date: undefined }, field: "date" },
		{ reason: "a malformed date", input: { ...validEntry, date: "abc" }, field: "date" },
		{ reason: "an impossible date", input: { ...validEntry, date: "2026-02-30" }, field: "date" },
		{ reason: "a string weight", input: { ...validEntry, weight: "80" }, field: "weight" },
		{ reason: "a missing weight", input: { ...validEntry, weight: undefined }, field: "weight" },
		{ reason: "a weight below minimum", input: { ...validEntry, weight: MIN_WEIGHT_KG - 0.01 }, field: "weight" },
		{ reason: "a weight over maximum", input: { ...validEntry, weight: MAX_WEIGHT_KG + 0.01 }, field: "weight" },
		{ reason: `a note over ${MAX_NOTE_CHARACTERS} characters`, input: { ...validEntry, note: "a".repeat(MAX_NOTE_CHARACTERS + 1) }, field: "note" },
	])("rejects $reason", ({ input, field }) => {
		const result = createWeightEntrySchema.safeParse(input);
		expect(result.success).toBe(false);
		expect(result.error?.issues[0].path).toEqual([field]);
	});
});