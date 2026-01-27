import React, { useState, useEffect } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";
import ProgramForm from "../components/ProgramForm";

export default function ProgramsPage() {
  const [programs, setPrograms] = useState([]);
  const [editingProgram, setEditingProgram] = useState(null);
  const [showForm, setShowForm] = useState(false);

  // fetch programs
  const fetchPrograms = async () => {
    try {
      const res = await api.get("/programs");
      setPrograms(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchPrograms();
  }, []);

  // tambah / edit program
  const handleSubmit = async (data) => {
    try {
      if (editingProgram) {
        await api.put(`/programs/${editingProgram.id}`, data);
      } else {
        await api.post("/programs", data);
      }
      setEditingProgram(null);
      setShowForm(false);
      fetchPrograms();
    } catch (err) {
      console.error(err);
    }
  };

  // hapus program
  const handleDelete = async (id) => {
    if (confirm("Yakin ingin menghapus program ini?")) {
      await api.delete(`/programs/${id}`);
      fetchPrograms();
    }
  };

  return (
    <div>
      <Navbar />
      <div className="p-6">
        <h1 className="text-xl font-bold mb-4">Programs</h1>
        {!showForm && (
          <button
            onClick={() => setShowForm(true)}
            className="bg-green-600 text-white px-3 py-1 rounded mb-4"
          >
            Tambah Program
          </button>
        )}
        {showForm && (
          <ProgramForm
            onSubmit={handleSubmit}
            initialData={editingProgram}
            onCancel={() => { setShowForm(false); setEditingProgram(null); }}
          />
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {programs.map((p) => (
            <div key={p.id} className="bg-white p-4 rounded shadow flex flex-col">
              <h2 className="font-bold text-lg">{p.name}</h2>
              <p className="text-gray-600">{p.description}</p>
              <div className="mt-2 flex gap-2">
                <button
                  onClick={() => { setEditingProgram(p); setShowForm(true); }}
                  className="bg-yellow-500 text-white px-2 py-1 rounded"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(p.id)}
                  className="bg-red-600 text-white px-2 py-1 rounded"
                >
                  Hapus
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
