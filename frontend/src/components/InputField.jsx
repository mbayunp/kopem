// src/components/InputField.jsx
import React from "react";

export default function InputField({ label, type, name, value, onChange }) {
  return (
    <div className="mb-3">
      <label className="block mb-1 font-medium">{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        className="border border-gray-300 rounded px-3 py-2 w-full"
      />
    </div>
  );
}
