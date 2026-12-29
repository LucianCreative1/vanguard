import Reveal from "../components/Reveal";

export default function About() {
  const reasons = [
    {
      id: "strategy",
      title: "Book-specific strategy",
      description: "No copy-and-paste packages.",
    },
    {
      id: "readers",
      title: "Readers first",
      description: "We aim for the people most likely to love it.",
    },
    {
      id: "support",
      title: "Full-service support",
      description: "One team from edit to promotion.",
    },
    {
      id: "decisions",
      title: "Informed decisions",
      description: "Research and results guide each step.",
    },
    { id: "guidance", title: "Plain guidance", description: "Clear advice without jargon." },
    {
      id: "visibility",
      title: "Long-term visibility",
      description: "More than a one-week launch.",
    },
  ];

  const authors = [
    "First-time authors",
    "Self-published authors",
    "Indie authors",
    "Established authors",
    "Fiction writers",
    "Nonfiction writers",
    "Romance authors",
    "Thriller and mystery",
    "Children’s authors",
    "Business authors",
    "Memoir writers",
    "Academic authors",
  ];
  return (
    <main>
      <section className="py-32.5 px-[8%] bg-ivory ">
        <Reveal>
          <p className="font-bold tracking-[5px] text-[12px] mb-[18px] text-orange-dark ">
            — A NOTE FROM THE FOUNDER
          </p>
          <h1 className="font-heading text-ink font-semibold leading-[1.05] text-[40px] md:text-[52px] lg:text-[68px] max-w-[820px] mb-[25px] ">
            Why this work matters
          </h1>
        </Reveal>
        <Reveal>
          <div className="flex flex-col md:flex-row gap-10 mt-8">
            <img
              src="/public/images/vanguard-founder.jpeg"
              alt="vanguard-founder.jpeg"
              className="aspect-4/5 object-cover w-full h-[525px] "
            />
            <div>
              <h6 className="text-orange-dark md:w-[600px] italic font-semibold font-heading text-[36px] leading-tight ">
                “A great book shouldn’t disappear because nobody heard about it.”
              </h6>
              <div className="space-y-4 mt-4">
                <p className="text-[18px] leading-relaxed text-ink">
                  I’m Adimarld, founder of Vanguard Literary Publishing & Marketing. Writing a book
                  takes real commitment, and helping people find it deserves the same care.
                </p>
                <p className="text-[18px] leading-relaxed text-ink">
                  We start by studying your book: who it is for, what draws those readers in and
                  where they look for their next read. Then we turn that into clear positioning, a
                  presentation that does the book justice and a marketing plan we can actually carry
                  out.
                </p>
                <p className="text-[18px] leading-relaxed text-ink">
                  Along the way, you’ll know what we’re doing and why.
                </p>
                <p className="text-[18px] leading-1.8 text-ink italic">— Adimarld, Founder</p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="pb-32.5 px-[8%] bg-ivory">
        <Reveal>
          <p className="font-bold tracking-[5px] text-[12px] mb-[18px] text-orange-dark ">
            — WHY AUTHORS WORK WITH US
          </p>
          <h1 className="font-heading text-ink font-semibold leading-[1.05] text-[40px] md:text-[52px] lg:text-[68px] max-w-[820px] mb-[25px] ">
            Support that continues after the last page
          </h1>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6">
          {reasons.map((reason, index) => (
            <Reveal key={reason.id} delay={index * 75}>
              <div className="h-full border-t border-orange bg-card text-ink py-9 px-7.5">
                <p className="font-heading font-semibold text-[22px]">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="font-heading font-semibold mt-5.5 mb-3.5 text-[32px] ">
                  {reason.title}
                </h3>
                <p className="leading-[1.7] opacity-85 text-[14px] ">{reason.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="px-[8%] pb-32.5 bg-ivory">
        <Reveal>
          <p className="font-bold tracking-[5px] text-[12px] mb-[18px] text-orange-dark ">
            — WHO WE HELP
          </p>
          <h1 className="font-heading text-ink font-semibold leading-[1.05] text-[40px] md:text-[52px] lg:text-[68px] max-w-[820px] mb-[25px] ">
            Wherever you are in your author journey
          </h1>
        </Reveal>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {authors.map((author, index) => (
            <Reveal key={author} delay={index * 75}>
              <p className="bg-card p-4 font-heading text-lg font-semibold">
                <span aria-hidden="true">✦</span> {author}
              </p>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}
