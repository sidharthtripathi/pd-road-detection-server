import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export async function GET(request: Request, { params }: { params: { id: string } }) {
    const client = await clientPromise;
    const db = client.db();
    const collection = db.collection("videos");
    return NextResponse.json({ msg: params.id })
}