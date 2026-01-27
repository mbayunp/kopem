// src/components/Card.jsx
export default function Card({ title, icon, items }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex-1">
      <h3 className="text-green-700 font-bold text-lg mb-4">{title}</h3>
      <ul className="space-y-3">
        {items.map((item, index) => (
          <li key={index} className="flex items-center gap-3 text-gray-600 text-sm">
            <span className="text-green-600">{icon}</span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}