import React from "react";
import { Link } from "react-router-dom";

const Nav = () => {
  return (
    <div className="font-medium text-2xl bg-zinc-900 px-10 py-4 flex items-center justify-between">
      <Link to="/">MediaSearch</Link>
      <div className="flex gap-4">
        <Link
          className="bg-zinc-500 md:text-lg px-4 py-2 text-xl rounded-xl active:scale-95"
          to="/media-save/collection"
        >
          Collection
        </Link>
        <Link
          className="bg-zinc-500 md:text-lg px-4 py-2 text-xl rounded-xl active:scale-95"
          to="/"
        >
          Search
        </Link>
      </div>
    </div>
  );
};

export default Nav;
