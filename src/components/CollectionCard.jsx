import React from "react";
import { useDispatch } from "react-redux";
import { removeCollection, removeToast } from "../store/features/collection.slice";

const CollectionCard = ({ item }) => {

    const dispatch = useDispatch()

    const removeFromCollection = () => {
        dispatch(removeCollection(item.id))
        dispatch(removeToast())
    }

  return (
    <div>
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
          <button className="text-zinc-200 transition px-3 bg-red-400 rounded active:scale-95 " onClick={()=>{
            removeFromCollection(item)
          }}>
            Remove
          </button>
        </div>
      </div>
    </div>
  );
};

export default CollectionCard;
