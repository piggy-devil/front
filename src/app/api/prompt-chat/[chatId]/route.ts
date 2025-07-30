import prisma from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
  req: NextRequest,
  { params }: { params: { chatId: string } }
) {
  const { chatId } = params;

  const chat = await prisma.chatSession.findUnique({
    where: { id: chatId },
    include: {
      messages: {
        orderBy: { createdAt: "asc" },
      },
    },
  });

  if (!chat) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json(chat);
}

// export async function POST(
//   req: NextRequest,
//   { params }: { params: { chatId: string } }
// ) {
//   const { chatId } = params;
//   const { role, content } = await req.json();

//   const newMessage = await prisma.chatMessage.create({
//     data: {
//       role,
//       content,
//       chatSessionId: chatId,
//     },
//   });

//   return NextResponse.json(newMessage);
// }
