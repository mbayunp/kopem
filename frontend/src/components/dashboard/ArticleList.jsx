import React from 'react';

const ArticleList = ({ articles, handleDelete }) => {
  const getImageUrl = (art) => {
    return `https://placehold.co/600x400/006341/ffffff?text=${art.category}+Article`;
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {articles.map((art) => (
        <div key={art.id} className="bg-white p-6 rounded-[2rem] shadow-md border border-green-100 flex items-center justify-between group hover:shadow-xl transition-all duration-300">
          <div className="flex items-center gap-4">
            <img 
              src={getImageUrl(art)} 
              className="w-14 h-14 rounded-2xl object-cover border border-green-50 shadow-sm" 
              alt="thumb" 
            />
            <div>
              <span className="text-[9px] font-black bg-[#F1FAF6] border border-green-100 text-blue-600 px-2.5 py-1 rounded-full uppercase tracking-wider">
                {art.category}
              </span>
              <h4 className="font-extrabold text-gray-800 line-clamp-1 mt-2 text-base leading-tight">{art.title}</h4>
              <p className="text-[10px] text-gray-400 mt-1 font-semibold uppercase">{art.createdAt ? new Date(art.createdAt).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }) : '-'}</p>
            </div>
          </div>
          <button 
            onClick={() => handleDelete(art.id, 'artikel')} 
            className="w-10 h-10 bg-red-50 text-red-500 rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:bg-red-500 hover:text-white shadow-sm cursor-pointer"
          >
            🗑️
          </button>
        </div>
      ))}
    </div>
  );
};

export default ArticleList;