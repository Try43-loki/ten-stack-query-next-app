"use client";
import { useMovies } from "@/hooks/queries/useMovies";
import Movie from "@/lib/types/MovieType";

const AllMovieComponent = () => {
  const { isPending, isError, data, error } = useMovies();
  if (isPending) return <div>Loading...</div>;
  if (isError) return <div>Error: {error.message}</div>;
  return (
    <div>
      {data?.map((item: Movie) => (
        <div key={item.id}>
          {item.title}
          <div>
            <a href={`/moive/${item.id}`}>View Detail</a>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AllMovieComponent;
