import { Link } from "react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import ServiceCard from "../components/ServiceCard";
import { services } from "../data/services";
import Trailers from "../components/Trailers";
import { books } from "../data/books";
import { useRef } from "react";
import Reviews from "../components/Reviews";
import Reveal from "../components/Reveal";

export default function Home() {
  const rowRef = useRef(null);

  function scroll(direction) {
    rowRef.current.scrollBy({
      left: direction * rowRef.current.clientWidth * 0.8,
      behavior: "smooth",
    });
  }
  return (
    <main>
      <Reveal>
        <section className="relative min-h-[80svh] md:min-h-[85vh] items-center bg-[url('/images/hero-img.jpeg')] bg-cover bg-center  pt-35 text-ivory px-6 md:px-16 pb-30 md:pb-40">
          <div className="absolute inset-0 bg-linear-to-r from-ink/95 via-ink/75 to-ink/40" />

          <div className="relative max-w-2xl">
            <h1 className="font-heading font-semibold leading-[1.05] text-ivory text-4xl md:text-6xl ">
              Book Publishing & Marketing for Authors, Publishers & Storytellers
            </h1>
            <p className="text-[19px] max-w-155 leading-[1.7] text-ivory font-normal mt-4 ">
              At Vanguard, we build campaigns around your book, from publishing support to
              promotion, so your story finds its way into readers’ hands.
            </p>
            <Link
              to="/contact"
              className="group items-center inline-flex bg-orange font-medium px-8 py-4 text-ink mt-9">
              Start the conversation
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="relative -top-16 md:-top-24 z-10 mx-auto w-[88%] max-w-[960px] border-t-4 border-orange bg-ivory px-5 py-14 text-center text-ink shadow-[0_30px_60px_#0003]">
          <h2 className="font-heading  font-semibold text-[52px] leading-[1.05] ">Why Vanguard?</h2>
          <p className="mt-4 leading-[1.8] text-[19px]">
            A good book deserves more than a quiet launch. We learn what yours is about, who it is
            for and where those readers spend their time.
          </p>
        </section>
      </Reveal>

      <Reveal>
        <section className="flex flex-col items-center px-6 md:px-16 pb-10 gap-7">
          <span className="text-orange-dark font-bold text-[12px] tracking-[5px] text-center ">
            — NAMES WE’VE WORKED ALONGSIDE
          </span>
          <div className="flex flex-wrap items-center justify-between w-full space-y-4">
            <img
              className="md:w-50 md:h-20 w-30"
              src="/images/kindle-direct-publishing.png"
              alt="kindle-direct-publishing.png"
            />
            <img
              className="md:w-30 md:h-20 w-20 h-15"
              src="/images/bloomsbury-figure.png"
              alt="bloomsbury-figure.png"
            />
            <img className="md:w-55 w-30" src="/images/harpercollins.png" alt="harpercollins.png" />
            <img className="md:w-20 md:h-25 h-15" src="/images/penguin.png" alt="penguin.png" />
            <img
              className="md:w-25 md:h-25 w-20"
              src="/images/pink-unicorn.png"
              alt="pink-unicorn.png"
            />
            <img className="md:w-20 md:h-25 h-15" src="/images/puffin.png" alt="puffin.png" />
            <img className="md:w-20 md:h-25 h-15" src="/images/steidl.png" alt="steidl.png" />
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="bg-beige py-[60px] md:py-[120px] px-[8%] ">
          <div>
            <p className="font-bold tracking-[5px] text-[12px] mb-[18px] text-orange-dark ">
              — OUR SERVICES
            </p>
            <h1 className="font-heading font-semibold leading-[1.05] text-[40px] md:text-[52px] lg:text-[68px] max-w-[820px] mb-[56px] ">
              Everything your book needs, under one roof
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {services.slice(0, 3).map((service, index) => (
                <Reveal key={service.id} delay={index * 75}>
                  <ServiceCard service={service} index={index + 1} />
                </Reveal>
              ))}
            </div>

            <Link
              to="/services"
              className="group inline-flex items-center text-orange-dark underline text-[16px] font-bold mt-8 ">
              View all services{" "}
              <ArrowRight
                size={18}
                strokeWidth={1.5}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </section>
      </Reveal>

      <Trailers />

      <section className="bg-beige py-[64px] px-[24px] md:pt-[96px] md:px-[8%] text-ink">
        <Reveal>
          <div className="mb-6 flex w-full items-center justify-between gap-3">
            <h5 className="font-heading text-[30px] font-semibold whitespace-nowrap md:mb-[32px] md:w-full md:text-[68px]">
              Featured books
            </h5>

            <div className="flex shrink-0 items-center justify-end gap-2 ">
              <button
                onClick={() => scroll(-1)}
                type="button"
                aria-label="Previous books"
                className="group hidden md:flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-orange bg-transparent md:h-13 md:w-13">
                <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1 md:size-5" />
              </button>
              <button
                onClick={() => scroll(1)}
                type="button"
                aria-label="Next books"
                className="group flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-orange bg-transparent md:h-13 md:w-13">
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1 md:size-5" />
              </button>
            </div>
          </div>
        </Reveal>
        <div
          ref={rowRef}
          className="flex gap-5 md:gap-8 flex-row overflow-x-scroll overflow-y-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {books.map((book, index) => (
            <Reveal key={book.id} delay={(index % 4) * 75} className="shrink-0">
              <img
                src={book.image}
                alt={book.title}
                className="h-[230px] w-auto max-w-none md:h-[340px]"
              />
            </Reveal>
          ))}
        </div>
      </section>

      <Reviews />
    </main>
  );
}
