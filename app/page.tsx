'use client'

import { Key } from "react";
import Card from "./Components/card"
import useMovieQuery from "./Hooks/useMovieQuery";
import useSearchStore from "./store/useSearchStore";

export default function Home() {
  const { searchTerm } = useSearchStore();
  const { data, isLoading, error } = useMovieQuery(searchTerm);

  return (
    <div className="flex flex-row">
      <div className="grid grid-cols-4 w-[80vw] items-center gap-4"> 
        {isLoading ? (
          <div className="loading loading-spinner loading-lg"></div>
        ) : error ? (
          <div className="alert alert-error">
            <span>Error: {error.message}</span>
          </div>
        ) : null}
        {data?.Search?.length > 0 ? (
          data.Search.map((movie: { imdbID: Key | null | undefined; Poster: string; Type: string; Title: string; Year: string; }) => (
            <div key={movie.imdbID} className="flex justify-center">
              <Card key={movie.imdbID} poster={movie.Poster} type={movie.Type} title={movie.Title} year={movie.Year} />
            </div>
          ))
        ) : null}
      </div>
    </div>
  )
}
