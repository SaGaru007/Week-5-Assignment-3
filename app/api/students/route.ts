import { NextResponse } from "next/server";

type Student = {
  id: number;
  name: string;
  email: string;
  course: string;
  age: number;
  createdAt: string;
};

let students: Student[] = [];

const isValidEmail = (email: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

// CREATE
export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (!body.name || body.name.length < 3)
      return NextResponse.json(
        { message: "Name must be at least 3 characters" },
        { status: 400 }
      );

    if (!isValidEmail(body.email))
      return NextResponse.json(
        { message: "Invalid email format" },
        { status: 400 }
      );

    if (!body.course)
      return NextResponse.json(
        { message: "Course is required" },
        { status: 400 }
      );

    if (!body.age || body.age < 16)
      return NextResponse.json(
        { message: "Age must be 16+" },
        { status: 400 }
      );

    const newStudent: Student = {
      id: students.length + 1,
      name: body.name,
      email: body.email,
      course: body.course,
      age: Number(body.age),
      createdAt: new Date().toISOString(),
    };

    students.push(newStudent);

    return NextResponse.json({ data: newStudent }, { status: 201 });
  } catch {
    return NextResponse.json(
      { message: "Server Error" },
      { status: 500 }
    );
  }
}

// READ
export async function GET() {
  return NextResponse.json({ data: students }, { status: 200 });
}

// UPDATE
export async function PUT(request: Request) {
  const body = await request.json();
  const index = students.findIndex(s => s.id === body.id);

  if (index === -1)
    return NextResponse.json(
      { message: "Student not found" },
      { status: 404 }
    );

  students[index] = { ...students[index], ...body };

  return NextResponse.json({ data: students[index] }, { status: 200 });
}

// DELETE
export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = Number(searchParams.get("id"));

  const index = students.findIndex(s => s.id === id);

  if (index === -1)
    return NextResponse.json(
      { message: "Student not found" },
      { status: 404 }
    );

  students.splice(index, 1);

  return NextResponse.json(
    { message: "Deleted successfully" },
    { status: 200 }
  );
}