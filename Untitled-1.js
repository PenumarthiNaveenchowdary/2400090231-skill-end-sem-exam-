import React, { useState } from "react";
export default function StudentsPagination({ students }) {
  const perPage = 10;
  const [page, setPage] = useState(1);
  const total = Math.ceil(students.length / perPage);
  const shown = students.slice((page - 1) * perPage, page * perPage);
  return (
    <div className="p-4 max-w-xl mx-auto text-white">
      <h2 className="text-xl font-bold mb-4">Students List</h2>
      <ul className="space-y-2">
        {shown.map((s, i) => (
          <li key={i} className="p-3 bg-gray-800 rounded-lg shadow">{s}</li>
        ))}
      </ul>
      <div className="flex justify-between mt-4">
        <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1} className="px-4 py-2 bg-gray-700 rounded disabled:opacity-40">Prev</button>
        <span>Page {page} / {total}</span>
        <button onClick={() => setPage((p) => Math.min(total, p + 1))} disabled={page === total} className="px-4 py-2 bg-gray-700 rounded disabled:opacity-40">Next</button>
      </div>
    </div>
  );
}
