import Carousel from "@/components/ui/wrapper/Carousel";
import { Video } from "tmdb-ts/dist/types/credits";
import { FaPlay } from "react-icons/fa6";

const Trailers: React.FC<{ videos: Video[] }> = ({ videos }) => {
  const clips = videos
    .filter((video) => video.site === "YouTube" && video.key)
    .slice(0, 10);

  if (clips.length === 0) return null;

  return (
    <section id="trailers" className="flex flex-col gap-3">
      <div className="flex items-end justify-between">
        <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">Trailers &amp; Clips</h2>
      </div>
      <Carousel
        classNames={{ container: "gap-3" }}
        options={{ align: "start", dragFree: true, slidesToScroll: "auto" }}
      >
        {clips.map((video) => (
          <div key={video.key} className="embla__slide flex min-h-fit max-w-fit items-center px-1 py-2">
            <a
              href={`https://www.youtube.com/watch?v=${encodeURIComponent(video.key)}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Play ${video.name} on YouTube`}
              className="group relative block w-[min(78vw,360px)] overflow-hidden rounded-xl border border-foreground/10 bg-secondary-background"
            >
              <div
                aria-hidden="true"
                className="relative aspect-video bg-cover bg-center transition duration-500 group-hover:scale-[1.03]"
                style={{
                  backgroundImage: `url("https://img.youtube.com/vi/${encodeURIComponent(video.key)}/mqdefault.jpg")`,
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />
                <span className="absolute top-3 left-3 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">
                  {video.type}
                </span>
                <span className="absolute top-1/2 left-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-black transition group-hover:scale-110">
                  <FaPlay aria-hidden="true" className="ml-0.5 size-3" />
                </span>
                <span className="absolute right-3 bottom-3 left-3 line-clamp-2 text-sm font-semibold text-white">
                  {video.name}
                </span>
              </div>
            </a>
          </div>
        ))}
      </Carousel>
    </section>
  );
};

export default Trailers;
