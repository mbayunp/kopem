import React from 'react';

const PostList = ({ posts, handleDelete }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {posts.map((post) => (
        <div key={post.id} className="bg-white p-5 rounded-3xl shadow-sm border border-green-50 flex items-center justify-between group">
          <div className="flex items-center gap-4">
            {post.image && (
              <img 
                src={`http://localhost:5000/uploads/${post.image}`} 
                className="w-12 h-12 rounded-xl object-cover border border-gray-100" 
                alt="thumb" 
              />
            )}
            <div>
              <span className="text-[10px] font-black bg-green-50 text-[#008F5D] px-2 py-0.5 rounded-full uppercase">
                {post.category}
              </span>
              <h4 className="font-bold text-gray-800 line-clamp-1">{post.title}</h4>
            </div>
          </div>
          <button 
            onClick={() => handleDelete(post.id, 'postingan')} 
            className="w-10 h-10 bg-red-50 text-red-500 rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:bg-red-500 hover:text-white"
          >
            🗑️
          </button>
        </div>
      ))}
    </div>
  );
};

export default PostList;