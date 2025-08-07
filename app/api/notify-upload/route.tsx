import { NextResponse } from "next/server";
import amqp from "amqplib";
const QUEUE = process.env.RABBITMQ_QUEUE as string
const RABBITMQ_URI = process.env.RABBITMQ_URI as string
export async function POST(request: Request) {
  const { fileId, bucketID } = await request.json();
  const queue = QUEUE;
  const message = JSON.stringify({ id:fileId, bucketID });

  try {
    const connection = await amqp.connect(RABBITMQ_URI);
    const channel = await connection.createChannel();
    await channel.assertQueue(QUEUE, { durable: true });
    channel.sendToQueue(queue, Buffer.from(message));
    await channel.close();
    await connection.close();
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ success: false}, { status: 500 });
  }
}