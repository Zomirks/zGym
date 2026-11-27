import { describe, it, expect } from "vitest";
import { isDateOnly } from "@/lib/date";

describe("isDateOnly", () => {
	it.each([
		{ date: "2026-11-27", reason: "a regular date" },
		{ date: "2028-02-29", reason: "February 29 in a leap year" },
	])("returns true for $reason ($date)", ({ date }) => {
		expect(isDateOnly(date)).toBe(true);
	});

	it.each([
		{ date: "2026/11/27", reason: "slashes" },
		{ date: "abc", reason: "letters" },
		{ date: "", reason: "empty string" },
		{ date: "2026-02-29", reason: "February 29 in a non-leap year" },
		{ date: "2026-02-30", reason: "February 30" },
		{ date: "2026-1-5", reason: "single-digit month and day" },
		{ date: "2026-11-27T10:00", reason: "a time after the date" },
		{ date: " 2026-11-27", reason: "space before the date" },
		{ date: "2026-13-01", reason: "month 13" },
		{ date: "2026-00-10", reason: "month 0" },
		{ date: "2026-11-00", reason: "day 0" },
	])("returns false for $reason ($date)", ({ date }) => {
		expect(isDateOnly(date)).toBe(false);
	});
});