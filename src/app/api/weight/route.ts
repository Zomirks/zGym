import { NextRequest, NextResponse } from "next/server";

// LIB
import { requireSession } from "@/lib/api-utils";
import { addWeightEntry, getWeightEntries, deleteWeightEntry } from "@/lib/services/weight.service";
import { createWeightEntrySchema } from "@/lib/validation/weight";
import { parseBody } from "@/lib/parse-body";

export async function GET(request: NextRequest) {
	const { session, error } = await requireSession();
	if (error) return error;

	const limitParam = request.nextUrl.searchParams.get("limit");
	const limit = limitParam ? Number(limitParam) : undefined;

	const weightEntries = await getWeightEntries(session.user.id, limit);

	return NextResponse.json(weightEntries);
}

export async function POST(request: NextRequest) {
	const { session, error } = await requireSession();
	if (error) return error;

	const { data, error: bodyError } = await parseBody(request, createWeightEntrySchema);
	if (bodyError) return bodyError;

	const { weight, date, note } = data;

	try {
		const newWeightEntry = await addWeightEntry(session.user.id, weight, date, note);
		return NextResponse.json(newWeightEntry, { status: 201 });
	} catch (error) {
		console.error("POST /api/weight:", error);
		return NextResponse.json(
			{ error: "Votre poids n'a pas pu être enregistré" },
			{ status: 500 }
		);
	}
}

export async function DELETE(request: NextRequest) {
	const { session, error } = await requireSession();
	if (error) return error;

	const entryId = request.nextUrl.searchParams.get("id");

	if (entryId) {
		try {
			const deleted = await deleteWeightEntry(entryId, session.user.id);
			return NextResponse.json(deleted);
		} catch {
			return NextResponse.json({ error: "Donnée non trouvée" }, { status: 404 });
		}
	} else {
		return NextResponse.json({ error: "Aucune donnée n'a été spécifiée pour être supprimée" }, { status: 400 });
	}
}