import { NextRequest, NextResponse } from "next/server";
import { z } from "@/lib/zod";

export async function parseBody<T extends z.ZodType>(
	request: NextRequest,
	schema: T,
) {
	let body: unknown;
	try {
		body = await request.json();
	} catch {
		return {
			data: null,
			error: NextResponse.json(
				{
					error: "Le corps de la requête n'est pas un JSON valide",
				},
				{
					status: 400,
				},
			),
		};
	}

	const result = schema.safeParse(body);
	if (!result.success) {
		return {
			data: null,
			error: NextResponse.json(
				{
					error: result.error.issues[0].message,
					fieldErrors: z.flattenError(result.error).fieldErrors,
				},
				{ status: 400 },
			),
		};
	}

	return { data: result.data, error: null };
}
