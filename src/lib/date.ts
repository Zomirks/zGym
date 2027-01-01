const DATE_ONLY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

export function isDateOnly(date: string) {
	if (!DATE_ONLY_PATTERN.test(date)) return false;
	
	return parseDateOnly(date).toISOString().slice(0, 10) === date;
}

export function parseDateOnly(date: string) {
	const [year, month, day] = date.split("-").map(Number);
	return new Date(Date.UTC(year, month - 1, day));
}

export function getToday(timeZone: string, now: Date = new Date()): string {
	return now
		.toTemporalInstant()
		.toZonedDateTimeISO(timeZone)
		.toPlainDate()
		.toString();
}