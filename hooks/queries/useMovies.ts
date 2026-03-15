import { queryKeys } from "@/shared/constants/queryKey";
import {
  getAllMovieService,
  getMovieByIdService,
} from "@/services/movie.service";
import { useQuery } from "@tanstack/react-query";

const useMovies = () => {
  return useQuery({
    queryKey: queryKeys.movies.all,
    queryFn: getAllMovieService,
  });
};

const useMovieDetail = (id: number) => {
  return useQuery({
    queryKey: queryKeys.movies.detail(id),
    queryFn: () => getMovieByIdService(id),
  });
};
export { useMovies, useMovieDetail };
