// import React from 'react';

// const NewsCard = ({news}) => {
//     return (
//         <div>
//             {news.title}
//             <img src={news.image_url}></img>
//         </div>
//     );
// };

// export default NewsCard;
import { CiBookmark } from "react-icons/ci";
import { FaStar, FaEye, FaShareAlt } from "react-icons/fa";

const NewsCard = ({ news }) => {
  const {
    title,
    rating,
    total_view,
    author,
    thumbnail_url,
    details,
  } = news;

  return (
    <div className="card bg-base-100 shadow-md hover:shadow-xl transition-shadow duration-300">
      {/* Author Info */}
      <div className="flex justify-between items-center p-4 bg-base-200 ">
        <div className="flex items-center gap-3">
          <img
            src={author?.img}
            alt={author?.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <h2 className="font-semibold text-gray-800">{author?.name}</h2>
            <p className="text-sm text-gray-500">
              {new Date(author?.published_date).toLocaleDateString("en-GB")}
            </p>
          </div>
        </div>
        <div> 
       <button className="btn btn-ghost btn-sm"><CiBookmark /></button>
        <button className="btn btn-ghost btn-sm text-gray-500">
           
          <FaShareAlt />
        </button></div>
       
      </div>

      {/* Title */}
      <h2 className="text-lg font-bold px-4 pt-3 leading-snug text-gray-800">
        {title}
      </h2>

      {/* Image */}
      <figure className="px-4 py-3">
        <img
          src={thumbnail_url}
          alt={title}
          className="rounded-xl w-full object-cover"
        />
      </figure>

      {/* Details */}
      <div className="px-4 pb-2 text-sm text-gray-600">
        {details.slice(0, 200)}...
        <span className="text-primary font-medium cursor-pointer"> Read More</span>
      </div>

      {/* Footer */}
      <div className="flex justify-between items-center p-4 border-t text-sm text-gray-700">
        <div className="flex items-center gap-1 text-warning">
          {[...Array(5)].map((_, i) => (
            <FaStar key={i} className={i < rating.number ? "text-warning" : "text-gray-300"} />
          ))}
          <span className="ml-2 font-semibold text-gray-800">{rating.number}</span>
        </div>
        <div className="flex items-center gap-2">
          <FaEye className="text-gray-500" />
          <span>{total_view}</span>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;

