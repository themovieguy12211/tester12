import { getImageUrl } from "@/utils/movies";
import { TvShowDetails } from "tmdb-ts/dist/types/tv-shows";

const TvShowBackdropSection: React.FC<{
  tv: TvShowDetails;
}> = ({ tv }) => {
  const backdropImage = tv.backdrop_path
    ? getImageUrl(tv.backdrop_path, "backdrop", true)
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

export default TvShowBackdropSection;
