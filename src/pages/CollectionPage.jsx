import React from "react";
import { useDispatch, useSelector } from "react-redux";
import CollectionCard from "../components/CollectionCard";
import { clearCollection } from "../store/features/collection.slice";
import { useNavigate } from "react-router-dom";

const CollectionPage = () => {

  const navigate = useNavigate()

  const collection = useSelector((state) => state.collection.items);

  const dispatch = useDispatch()

  const clearAllCollection = () => {
    dispatch(clearCollection())
    navigate('/')
  }
  return (
    <div className="overflow-auto px-10 py-6">
      <div className="flex justify-between">
        <h2>Your Collection</h2>
        <button onClick={() => {
          clearAllCollection();
        }} className="bg-red-700 text-zinc-300 rounded-lg active:scale-95 font-semibold px-4 py-2 ">Clear All</button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-4">
        {collection.map((item) => {
          return (
            <div key={item.id}>
              <CollectionCard item={item} />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CollectionPage;
