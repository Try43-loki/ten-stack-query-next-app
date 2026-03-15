"use client";
import { useMovieDetail } from "@/hooks/queries/useMovies";
import React from "react";

const MovieDetailComponent = ({ movieId }: { movieId: number }) => {
  const {
    isPending: isPendingDetail,
    isError: isErrorDetail,
    data: dataDetail,
    error: errorDetail,
  } = useMovieDetail(movieId);
  return <div>{dataDetail?.title}</div>;
};

export default MovieDetailComponent;
