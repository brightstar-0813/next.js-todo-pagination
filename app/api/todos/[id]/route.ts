import { NextResponse } from "next/server";
import { todos } from "../data";

export async function GET(
  _: Request,
  { params }: { params: { id: string } }
) {
  const todo = todos.find((t) => t.id === String(params.id));

  if (!todo) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(todo);
}

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  const index = todos.findIndex((t) => t.id === String(params.id));
  if (index === -1) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const body = await request.json();
  todos[index] = { ...todos[index], ...body };

  return NextResponse.json({ status: 201 });
}

export async function DELETE(
  _: Request,
  { params }: { params: { id: string } }
) {
  const index = todos.findIndex((t) => t.id === String(params.id));
  if (index === -1) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const deleted = todos.splice(index, 1)[0];
  const lastPage = Math.ceil(todos.length / 5);

  return NextResponse.json(lastPage, { status: 201 });
}