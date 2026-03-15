import React from "react";
import { useDispatch } from "react-redux";
import { addCollection, addToast } from "../store/features/collection.slice";

const ResultCard = ({ item }) => {

  const dispatch = useDispatch()
  const addToCollection = (item) => {
    dispatch(addCollection(item))
    dispatch(addToast())
  }

  return (
    <div className="w-full bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition duration-300 hover:-translate-y-1">
      <a href={item.url} target="_blank" rel="noopener noreferrer">
        <div className="relative w-full h-48 overflow-hidden bg-zinc-200">
          {item.type === "video" ? (
            <video
              src={item.src}
              poster={item.thumbnail}
              className="w-full h-full object-cover"
              controls
            />
          ) : (
            <img
              src={item.thumbnail}
              alt={item.title}
              className="w-full h-full object-cover hover:scale-110 transition duration-300"
            />
          )}

          <span className="absolute top-2 right-2 text-xs bg-blue-600 text-white px-2 py-1 rounded-full capitalize shadow">
            {item.type}
          </span>
        </div>
      </a>

      <div className="px-4  py-2 flex items-center justify-between">
        <p className="text-sm font-medium text-zinc-700 truncate">
          {item.title || "Untitled"}
        </p>
        <button className="text-zinc-700 transition px-3 bg-zinc-300 rounded active:scale-95 " onClick={() => {
          addToCollection(item)
        }}>save</button>
      </div>
    </div>
  );
};

export default ResultCard;
