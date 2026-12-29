import Reveal from "./Reveal";

export default function Reviews() {
  const reviews = [
    {
      image: "/public/images/author-1.jpeg",
      words:
        "Every author hopes to reach the right readers. I appreciate the thoughtful, organised and professional effort to understand my book, find suitable promotional opportunities and help it reach a wider audience.",
      name: "Nita Prose",
    },
    {
      image: "/public/images/author-2.jpeg",
      words:
        "Building an author presence takes more than publishing a book. I appreciated the focus on presenting my work professionally and reaching more readers, which showed me the value of a well-structured marketing strategy.",
      name: "Julia Donaldson",
    },
    {
      image: "/public/images/author-3.jpeg",
      words:
        "Every book deserves to find its audience. I appreciate the thoughtful planning, creative presentation and commitment to turning an author's vision into a marketing strategy that helps readers discover it.",
      name: "Holly Ringland ",
    },
    {
      image: "/public/images/author-4.jpeg",
      words:
        "Working with Adimarld has been valuable. From market research and Amazon optimisation to book club outreach, a video trailer and email campaigns, they took time to understand my book and handled everything professionally. It wasn't cheap, but I believe the value justified the cost, and I'd recommend them to fellow authors.",
      name: "Hans Liszikam",
    },
  ];

  return (
    <section className="bg-beige text-ink py-[96px] px-[8%] ">
      <Reveal>
        <p className="text-orange-dark text-[12px] tracking-[5px] font-bold mb-[18px] ">
          — AUTHOR REVIEWS
        </p>
        <h5 className="font-heading text-[40px] md:text-[52px] mb-10 leading-[1.1] font-semibold ">
          In our authors’ words
        </h5>
      </Reveal>
      <div className="grid md:grid-cols-2 gap-4">
        {reviews.map((review, index) => (
          <Reveal key={review.name} delay={index * 150}>
            <div className="max-w-205 bg-card border-t h-full border-orange py-9 px-7 text-center flex flex-col items-center space-y-2 ">
              <img
                src={review.image}
                alt={review.name}
                className="w-30.5 h-30.5 rounded-full object-cover"
              />
              <p className="font-heading font-semibold leading-[1.4] my-[24px] text-[20px]">
                "{review.words}"
              </p>
              <div className="text-[15px]">
                <p className="font-bold">{review.name}</p>
                <p>Author</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
