import Reveal from "./Reveal";

export default function Trailers() {
  const trailers = [1, 2, 3];

  return (
    <section className="flex flex-col items-center bg-ink text-ivory py-[96px] px-[8%] ">
      <Reveal className="flex flex-col items-center">
        <span className="font-bolc tracking-[5px] text-orange text-[12px] mb-[18px] ">
          — BOOK TRAILERS
        </span>
        <h2 className="font-heading text-center font-semibold text-[40px] md:text-[52px] mb-[40px] leading-[1.1] ">
          Cinematic Video Sales Trailer
        </h2>
        <span className="max-w-[620px] text-center leading-[1.8] mx-auto mb-[40px] text-[16px] ">
          A short, film-style trailer that gives readers a feel for your story and a reason to get
          the book.
        </span>
      </Reveal>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
        {trailers.map((number, index) => (
          <Reveal key={number} delay={index * 75}>
            <video
              src={`/public/videos/trailer-${number}.mp4`}
              poster={`/public/videos/trailer-${number}.png`}
              preload="none"
              controls
              playsInline
              aria-label={`Book trailer ${number}`}
              className="aspect-video w-full border border-orange bg-black"></video>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
