import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import Reveal from "../components/Reveal";

const packages = [
  {
    name: "Foundation",
    tagline: "Get the book ready.",
    items: ["Editing", "Proofreading", "Formatting", "Readiness review"],
  },
  {
    name: "Visibility",
    tagline: "Get the book found.",
    items: ["Positioning", "Amazon optimisation", "Keywords and categories", "Description"],
    dark: true,
  },
  {
    name: "Promotion",
    tagline: "Get the book talked about.",
    items: ["Marketing strategy", "Email campaigns", "Social promotion", "Reader outreach"],
  },
  {
    name: "Full Journey",
    tagline: "Everything together.",
    items: ["Publishing support", "Marketing", "Advertising", "Author branding"],
  },
];

const faqs = [
  [
    "Do you work with first-time authors?",
    "Yes. We guide you through each step from manuscript to promotion.",
  ],
  [
    "Do you work with self-published authors?",
    "Yes, whether you are preparing a release or reviving one.",
  ],
  ["Fiction and nonfiction?", "Both. The plan changes with the genre and reader."],
  [
    "Can you help before publication?",
    "Yes, and starting early gives more room to build interest.",
  ],
  [
    "What if my book is already out?",
    "We review its listing and positioning, then plan a fresh push.",
  ],
  ["Do you edit and proofread?", "Yes, as a standalone service or within a package."],
  ["Do you format for Amazon KDP?", "Yes, for ebook and paperback."],
  [
    "Do you guarantee sales or bestseller status?",
    "No. No one honestly can. We work on visibility and reaching suitable readers.",
  ],
  [
    "How long does a campaign take?",
    "It depends on your book and plan. We’ll discuss the timeline before we start.",
  ],
  ["How much does it cost?", "It depends on your book and the support needed."],
  ["How do we start?", "Send us an enquiry and we will reply to arrange a conversation."],
];

const eyebrow = "mb-[18px] text-xs font-bold tracking-[5px] text-orange-dark";
const heading =
  "mb-14 max-w-[820px] font-heading text-[40px] font-semibold leading-[1.05] md:text-[52px] lg:text-[68px]";

export default function Packages() {
  return (
    <main className="text-ink">
      <section className="bg-beige px-[8%] py-16 md:py-[120px]">
        <Reveal>
          <p className={eyebrow}>— PACKAGES</p>
          <h1 className={heading}>Choose the support your book needs</h1>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {packages.map((plan, index) => (
            <Reveal key={plan.name} delay={index * 75}>
              <article
                className={`flex h-full flex-col items-start border-t border-orange px-7.5 py-9 ${
                  plan.dark ? "bg-[#1C1916] text-ivory" : "bg-card text-ink"
                }`}>
                <h2 className="mb-3.5 font-heading text-[32px] font-semibold">{plan.name}</h2>
                <p className="leading-[1.7] opacity-85">{plan.tagline}</p>
                <ul className="mt-5.5 mb-9 list-disc pl-4.5 text-sm leading-loose">
                  {plan.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <Link
                  to={`/contact?plan=${encodeURIComponent(plan.name)}`}
                  className="group mt-auto inline-flex items-center gap-2 bg-orange px-6 py-4 font-bold text-ink">
                  Request plan
                  <ArrowRight
                    size={18}
                    strokeWidth={1.5}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="faq" className="scroll-mt-20 bg-ivory px-[8%] py-16 md:py-[120px]">
        <Reveal>
          <p className={eyebrow}>— FAQ</p>
          <h2 className={heading}>Questions authors ask</h2>
        </Reveal>

        <div className="max-w-[900px]">
          {faqs.map(([question, answer]) => (
            <Reveal key={question}>
              <details className="border-t border-[#C9BCA8] py-7">
                <summary className="cursor-pointer font-heading text-2xl font-semibold md:text-[28px]">
                  {question}
                </summary>
                <p className="mt-4 leading-[1.8]">{answer}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}
