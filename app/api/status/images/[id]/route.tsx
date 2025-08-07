import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
export async function GET(request: Request, { params }: { params: { id: string } }) {
    const client = await clientPromise;
    const db = client.db();
    const collection = db.collection("images");
    const id = params.id
    const doc = await collection.findOne({trackingID : id })
    return NextResponse.json(doc)
}