const movieRoute = {
  getAllMovies: () => "/movie",
  getMovieById: (id: number) => `/movie/${id}`,
  createMovie: () => "/movie",
  updateMovie: (id: number) => `/movie/${id}`,
  deleteMovie: (id: number) => `/movie/${id}`,
};

export { movieRoute };
