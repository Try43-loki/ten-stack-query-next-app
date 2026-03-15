import MovieDetailComponent from "@/features/movie/components/MovieDetailComponent";
import React from "react";

const page = async ({
  params,
}: {
  params: Promise<{ movieId: string }>;
}) => {
  const { movieId } = await params;
  return (
    <div>
      <MovieDetailComponent movieId={Number(movieId)} />
    </div>
  );
};

export default page;
