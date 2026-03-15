import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { setQuery } from "../store/features/search.slice";

const SearchBar = () => {
  const [search, setSearch] = useState("");
  const dispatch = useDispatch();

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(setQuery(search));
    setSearch("");
  };
  return (
    <div className="flex justify-center py-6">
      <form
        onSubmit={submitHandler}
        className="flex items-center w-full max-w-xl bg-white border border-gray-300 rounded-full shadow-sm px-4 py-2 focus-within:ring-2 focus-within:ring-indigo-500"
      >
        <input
          type="text"
          placeholder="Search for anything..."
          className="flex-1 bg-transparent outline-none text-gray-700 placeholder-gray-400 px-2"
          value={search}
          onInput={(e) => {
            setSearch(e.target.value);
          }}
        />

        <button
          type="submit"
          className="p-2 rounded-full hover:bg-gray-100 transition"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 text-gray-600"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M18.031 16.6168L22.3137 20.8995L20.8995 22.3137L16.6168 18.031C15.0769 19.263 13.124 20 11 20C6.032 20 2 15.968 2 11C2 6.032 6.032 2 11 2C15.968 2 20 6.032 20 11C20 13.124 19.263 15.0769 18.031 16.6168ZM16.0247 15.8748C17.2475 14.6146 18 12.8956 18 11C18 7.1325 14.8675 4 11 4C7.1325 4 4 7.1325 4 11C4 14.8675 7.1325 18 11 18C12.8956 18 14.6146 17.2475 15.8748 16.0247L16.0247 15.8748Z" />
          </svg>
        </button>
      </form>
    </div>
  );
};

export default SearchBar;
