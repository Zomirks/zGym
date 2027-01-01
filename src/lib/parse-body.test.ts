import { describe, it, expect } from "vitest";
import { NextRequest } from "next/server";
import { z } from "@/lib/zod";
import { parseBody } from "@/lib/parse-body";

describe("parseBody", () => {
    const schema = z.object({ name: z.string() });

    it("returns a 400 when the body is not valid JSON", async () => {
        const request = new NextRequest("http://localhost", {
            method: "POST",
            body: "...",
        });

        const { data, error } = await parseBody(request, schema);
        const body = await error?.json();

        expect(body.error).toBe(
            "Le corps de la requête n'est pas un JSON valide",
        );
        expect(data).toBe(null);
        expect(error?.status).toBe(400);
    });

    it("returns a 400 with fieldErrors when the schema rejects the body", async () => {
        const request = new NextRequest("http://localhost", {
            method: "POST",
            body: JSON.stringify({ name: 42 }),
        });

        const { data, error } = await parseBody(request, schema);
        const body = await error?.json();

        expect(body.fieldErrors.name).toBeDefined();
        expect(data).toBe(null);
        expect(error?.status).toBe(400);
    });

    it("returns the parsed data when the body is valid", async () => {
        const request = new NextRequest("http://localhost", {
            method: "POST",
            body: JSON.stringify({ name: "test", admin: true }),
        });

        const { data, error } = await parseBody(request, schema);

        expect(data).toStrictEqual({ name: "test" });
        expect(error).toBe(null);
    });
})