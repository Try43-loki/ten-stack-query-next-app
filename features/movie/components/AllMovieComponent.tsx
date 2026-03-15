"use client";
import { useMovies } from "@/hooks/queries/useMovies";
import Movie from "@/lib/types/MovieType";
import Link from "next/link";

const AllMovieComponent = () => {
  const { isPending, isError, data, error } = useMovies();
  if (isPending) return <div>Loading...</div>;
  if (isError) return <div>Error: {error.message}</div>;
  return (
    <>
      {data?.map((item: Movie) => (
        <div key={item.id}>

          <div className="w-32 h-32 rounded-2xl bg-emerald-400" >

          </div>

          {item.title}
          <div>
            <Link href={`/moive/${item.id}`}>View Detail</Link>
          </div>
        </div>
      ))}
    </>
  );
};

export default AllMovieComponent;
