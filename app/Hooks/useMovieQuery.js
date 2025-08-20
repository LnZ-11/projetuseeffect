'use client'
import useSWR from "swr";

export default function useMovieQuery(search) {
  return useSWR(`movie-finder-${search}`, async () => {
    if (search.length < 3 && search.length > 0) {
      throw new Error("Please enter at least 3 characters");
    }
    const apiKey = localStorage.getItem("apiKey");
    const response = await fetch(`http://www.omdbapi.com?s=${search}&apiKey=${apiKey}`);
    if (!response.ok) {
      throw new Error("Failed to fetch movies");
    }
    return response.json();
  });
};
