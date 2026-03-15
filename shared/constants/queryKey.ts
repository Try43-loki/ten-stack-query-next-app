export const queryKeys = {
  movies: {
    all: ["movies"],
    detail: (id: number) => ["movies", id],
  },
};
