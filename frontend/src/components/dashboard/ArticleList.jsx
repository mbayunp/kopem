import React from 'react';

const ArticleList = ({ articles, handleDelete }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {articles.map((art) => (
        <div key={art.id} className="bg-white p-5 rounded-3xl shadow-sm border border-green-50 flex items-center justify-between group">
          <div className="flex items-center gap-4">
            {art.image && (
              <img 
                src={`http://localhost:5000/uploads/${art.image}`} 
                className="w-12 h-12 rounded-xl object-cover border border-gray-100" 
                alt="thumb" 
              />
            )}
            <div>
              <span className="text-[10px] font-black bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full uppercase">
                {art.category}
              </span>
              <h4 className="font-bold text-gray-800 line-clamp-1">{art.title}</h4>
            </div>
          </div>
          <button 
            onClick={() => handleDelete(art.id, 'artikel')} 
            className="w-10 h-10 bg-red-50 text-red-500 rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:bg-red-500 hover:text-white"
          >
            🗑️
          </button>
        </div>
      ))}
    </div>
  );
};

// WAJIB ADA BARIS INI:
export default ArticleList;