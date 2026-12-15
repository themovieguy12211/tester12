import { MovieDetails } from "tmdb-ts/dist/types/movies";
import { getImageUrl } from "@/utils/movies";

const BackdropSection: React.FC<{
  movie: MovieDetails | undefined;
}> = ({ movie }) => {
  const backdropImage = movie?.backdrop_path
    ? getImageUrl(movie.backdrop_path, "backdrop", true)
    : undefined;

  return (
    <section
      id="backdrop"
      aria-hidden="true"
      className="relative h-[75vh] min-h-[520px] max-h-[980px] overflow-hidden bg-[#08090c]"
    >
      {backdropImage && (
        <div
          className="absolute inset-0 bg-cover bg-center [background-position:center_22%]"
          style={{ backgroundImage: `url("${backdropImage}")` }}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/20 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/25 to-black/20" />
    </section>
  );
};

export default BackdropSection;
