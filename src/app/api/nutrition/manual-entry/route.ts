import { NextRequest, NextResponse } from "next/server";

// LIB
import { requireSession } from "@/lib/api-utils";
import { parseDateOnly } from "@/lib/date";
import { addManualEntry, deleteManualEntry } from "@/lib/services/nutrition.service";
import { createManualEntrySchema } from "@/lib/validation/nutrition";
import { parseBody } from "@/lib/parse-body";

export async function POST(request: NextRequest) {
	const { session , error } = await requireSession();
	if (error) return error

	const { data, error: bodyError } = await parseBody(request, createManualEntrySchema);
	if (bodyError) return bodyError;

	const { calories, carbohydrates, description, fats, proteins, date } = data;

	const parsedDate = parseDateOnly(date);

	try {
		const newNutrionManualEntry = await addManualEntry(session.user.id, {
			calories, carbohydrates, description, fats, proteins, date: parsedDate
		});

		return NextResponse.json(newNutrionManualEntry, {status: 201});
	} catch (error) {
		console.error("POST /api/nutrition/manual-entry:", error);
		return NextResponse.json({ error: "Les calories et macros n'ont pas pu être ajoutés correctement"}, {status: 500});
	}
}

export async function DELETE(request: NextRequest) {
	const { session, error } = await requireSession();
	if (error) return error

	const manualEntryId = request.nextUrl.searchParams.get("id");

	if(manualEntryId) {
		try {
			const deleted = await deleteManualEntry(manualEntryId, session.user.id);
			return NextResponse.json(deleted);
		} catch {
			return NextResponse.json({ error: "Donnée non trouvée" }, { status: 404 });
		}
	} else {
		return NextResponse.json({ error: "Aucune donnée n'a été spécifiée pour être supprimée"}, { status: 400 });
	}
}