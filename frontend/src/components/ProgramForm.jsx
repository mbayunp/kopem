import React, { useState, useEffect } from "react";

export default function ProgramForm({ onSubmit, initialData = {}, onCancel }) {
  const [form, setForm] = useState({ name: "", description: "" });

  useEffect(() => {
    if (initialData) setForm(initialData);
  }, [initialData]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow mb-4">
      <input
        type="text"
        name="name"
        placeholder="Nama Program"
        value={form.name}
        onChange={handleChange}
        className="border p-2 w-full mb-2 rounded"
        required
      />
      <textarea
        name="description"
        placeholder="Deskripsi Program"
        value={form.description}
        onChange={handleChange}
        className="border p-2 w-full mb-2 rounded"
        required
      />
      <div className="flex gap-2">
        <button type="submit" className="bg-green-600 text-white px-3 py-1 rounded">
          Simpan
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="bg-gray-400 text-white px-3 py-1 rounded">
            Batal
          </button>
        )}
      </div>
    </form>
  );
}
