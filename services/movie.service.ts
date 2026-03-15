import { movieRoute } from "@/routes/userRoute";
import { baseURL } from "@/shared/constants/baseURL";

const getAllMovieService = async () => {
  try {
    const response = await fetch(`${baseURL}${movieRoute.getAllMovies()}`);
    const data = await response.json();
    return data;
  } catch (e: any) {
    throw new Error(`Error fetching movies: ${e.message}`);
  }
};

const getMovieByIdService = async (id: number) => {
  try {
    const response = await fetch(`${baseURL}${movieRoute.getMovieById(id)}`);
    const data = await response.json();
    return data;
  } catch (e: any) {
    throw new Error(`Error fetching movie by id: ${e.message}`);
  }
};

export { getAllMovieService, getMovieByIdService };
