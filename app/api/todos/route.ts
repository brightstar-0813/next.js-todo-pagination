import { NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";
import { todos, Todo } from "./data";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const page = parseInt(searchParams.get('page') || '1');

  const startIndex = (page - 1) * 5;
  const endIndex = startIndex + 5;

  const paginatedTodos = todos.slice(startIndex, endIndex);
  const totalPages = Math.ceil(todos.length / 5);

  return NextResponse.json ({
    todos: paginatedTodos,
    currentPage: page,
    totalPages: totalPages
  })

}

export async function POST(request: Request) {
  const { title } = await request.json();
  const newTodo = { id: uuidv4(), title, completed: false };
  todos.push(newTodo);
  const lastPage = Math.ceil(todos.length / 5);
  
  return NextResponse.json(lastPage, { status: 201 });
}