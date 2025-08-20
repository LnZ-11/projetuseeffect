"use client"

import useSearchStore from "../store/useSearchStore";
import useDebounce from "../Hooks/useDebounce";
import useMovieQuery from "../Hooks/useMovieQuery";
import useQueryState from "../Hooks/useQueryState";
import { useEffect } from "react";

export default function SearchBar() {

  const [queryState, setQueryState] = useQueryState("s", "");
  const searchTerm = useSearchStore((state) => state.searchTerm);
  const setSearchTerm = useSearchStore((state) => state.setSearchTerm);
  const debouncedSearchTerm = useDebounce(searchTerm);
  useEffect(() => {
    console.log("Search term changed:", debouncedSearchTerm);
    setQueryState(debouncedSearchTerm);
  }, [debouncedSearchTerm, setQueryState]);
  useMovieQuery(debouncedSearchTerm);
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {setSearchTerm(e.target.value);};

  return (
    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
      <legend className="fieldset-legend">Search</legend>
      <div className="join">
        <input 
          type="text" 
          className="input join-item" 
          placeholder="Product name" 
          value={searchTerm} 
          onChange={handleChange}
        />
        <button className="btn join-item">Search</button>
      </div>
    </fieldset>
  )
}