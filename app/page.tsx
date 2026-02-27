"use client";
import { useEffect, useState } from "react";

type Student = {
  id: number;
  name: string;
  email: string;
  course: string;
  age: number;
  createdAt: string;
};

export default function Home() {
  const [students, setStudents] = useState<Student[]>([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    course: "",
    age: "",
  });
  const [editingId, setEditingId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const fetchStudents = async () => {
    const res = await fetch("/api/students");
    const data = await res.json();
    setStudents(data.data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleSubmit = async () => {
    setLoading(true);
    setError("");

    const method = editingId ? "PUT" : "POST";
    const body = editingId
      ? { ...form, id: editingId, age: Number(form.age) }
      : { ...form, age: Number(form.age) };

    const res = await fetch("/api/students", {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.message);
    } else {
      setForm({ name: "", email: "", course: "", age: "" });
      setEditingId(null);
      fetchStudents();
    }

    setLoading(false);
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this student?")) return;

    await fetch(`/api/students?id=${id}`, {
      method: "DELETE",
    });

    fetchStudents();
  };

  const handleEdit = (student: Student) => {
    setForm({
      name: student.name,
      email: student.email,
      course: student.course,
      age: String(student.age),
    });
    setEditingId(student.id);
  };

  const filteredStudents = students.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 to-purple-700 p-10">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-2xl p-8">

        {/* Header */}
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-10">
          🎓 Student Management Dashboard
        </h1>

        {/* Stats */}
        <div className="grid md:grid-cols-2 gap-6 mb-10">
          <div className="bg-indigo-100 p-6 rounded-xl shadow">
            <p className="text-gray-600">Total Students</p>
            <h2 className="text-3xl font-bold text-indigo-700">
              {students.length}
            </h2>
          </div>
          <div className="bg-purple-100 p-6 rounded-xl shadow">
            <p className="text-gray-600">Average Age</p>
            <h2 className="text-3xl font-bold text-purple-700">
              {students.length
                ? (
                    students.reduce((a, b) => a + b.age, 0) /
                    students.length
                  ).toFixed(1)
                : 0}
            </h2>
          </div>
        </div>

        {/* Form */}
       <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-200">
          <h2  className="text-2xl font-bold text-gray-800 mb-6">
            {editingId ? "Update Student" : "Add New Student"}
          </h2>

          {error && (
            <div className="bg-red-100 text-red-600 p-2 rounded mb-4">
              {error}
            </div>
          )}

          <div className="grid md:grid-cols-2 gap-4">
            <input
             className="w-full p-3 border border-gray-300 rounded-xl bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition"
              placeholder="Full Name"
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
            />
            <input
              className="w-full p-3 border border-gray-300 rounded-xl bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition"
              placeholder="Email Address"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
            />
            <input
              className="w-full p-3 border border-gray-300 rounded-xl bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition"
              placeholder="Course"
              value={form.course}
              onChange={e => setForm({ ...form, course: e.target.value })}
            />
            <input
              type="number"
              className="w-full p-3 border border-gray-300 rounded-xl bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition"
              placeholder="Age"
              value={form.age}
              onChange={e => setForm({ ...form, age: e.target.value })}
            />
          </div>

          <button
            onClick={handleSubmit}
            className="mt-6 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg shadow-md transition"
          >
            {loading
              ? "Processing..."
              : editingId
              ? "Update Student"
              : "Add Student"}
          </button>
        </div>

        {/* Search */}
<div className="mb-6">
  <input
    className="w-full p-3 rounded-lg border border-gray-300 
               bg-white text-gray-900 placeholder-gray-400
               focus:ring-2 focus:ring-purple-500 focus:border-purple-500
               outline-none shadow-sm"
    placeholder="🔍 Search students by name..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
  />
</div>

             {/* Table */}
      {filteredStudents.length === 0 ? (
        <div className="text-center text-gray-700 py-10 text-lg font-medium">
          No students found.
        </div>
      ) : (
        <div className="overflow-x-auto bg-white rounded-xl shadow-md">
          <table className="w-full text-left">
            
            <thead className="bg-gray-100">
              <tr>
                <th className="p-4 text-gray-800 font-semibold">Name</th>
                <th className="p-4 text-gray-800 font-semibold">Email</th>
                <th className="p-4 text-gray-800 font-semibold">Course</th>
                <th className="p-4 text-gray-800 font-semibold">Age</th>
                <th className="p-4 text-gray-800 font-semibold">Actions</th>
              </tr>
            </thead>

            <tbody className="text-gray-900">
              {filteredStudents.map((student) => (
                <tr
                  key={student.id}
                  className="border-b hover:bg-gray-50 transition"
                >
                  <td className="p-4 font-medium">
                    {student.name}
                  </td>
                  <td className="p-4">
                    {student.email}
                  </td>
                  <td className="p-4">
                    {student.course}
                  </td>
                  <td className="p-4">
                    {student.age}
                  </td>
                  <td className="p-4 space-x-4">
                    <button
                      onClick={() => handleEdit(student)}
                      className="text-indigo-600 font-medium hover:text-indigo-800"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(student.id)}
                      className="text-red-600 font-medium hover:text-red-800"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>
      )}

    </div>
  </div>
);
}