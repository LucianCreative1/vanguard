import { services } from "../data/services";
import ServiceCard from "../components/ServiceCard";
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { journies } from "../data/journies";
import JourneyCard from "../components/JourneyCard";
import Reveal from "../components/Reveal";

export default function Services() {
  const steps = [
    {
      id: "discover",
      title: "Discover",
      description: "We learn your book, goals, audience and challenges.",
    },
    {
      id: "assess",
      title: "Assess",
      description: "We review positioning, presentation and visibility.",
    },
    {
      id: "strategise",
      title: "Strategise",
      description: "You get a plan shaped to your goals and budget.",
    },
    { id: "execute", title: "Execute", description: "We carry out the work and report back." },
  ];

  const checks = [
    { id: "discovery", title: "Discovery", description: "Can the right readers find it?" },
    { id: "attention", title: "Attention", description: "Does it stand out beside similar books?" },
    { id: "trust", title: "Trust", description: "Does the page persuade readers to buy?" },
  ];

  return (
    <main>
      <Reveal>
        <section className="bg-beige py-32.5 px-[8%] ">
          <div>
            <p className="font-bold tracking-[5px] text-[12px] mb-[18px] text-orange-dark ">
              — OUR SERVICES
            </p>
            <h1 className="font-heading font-semibold leading-[1.05] text-[40px] md:text-[52px] lg:text-[68px] max-w-[820px] mb-[56px] ">
              Everything your book needs, under one roof
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {services.map((service, index) => (
                <Reveal key={service.id} delay={index * 75}>
                  <ServiceCard service={service} index={index + 1} />
                </Reveal>
              ))}
            </div>

            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 bg-orange px-8 py-4 text-ink font-bold mt-8">
              Discuss your book
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </section>
      </Reveal>

      <section className="bg-ink py-30 px-[8%]">
        <Reveal>
          <p className="font-bold tracking-[5px] text-[12px] mb-[18px] text-orange ">
            — THE AUTHOR JOURNEY
          </p>
          <h1 className="font-heading text-ivory font-semibold leading-[1.05] text-[40px] md:text-[52px] lg:text-[68px] max-w-[820px] mb-[56px] ">
            One book. One plan. Every stage.
          </h1>
        </Reveal>

        <div className="grid md:grid-cols-4 gap-6 ">
          {journies.map((journey, index) => (
            <Reveal key={journey.id} delay={index * 75}>
              <JourneyCard journey={journey} index={index + 1} />
            </Reveal>
          ))}
        </div>
      </section>

      <Reveal>
        <section id="how-it-works" className="scroll-mt-20 bg-ivory py-30 px-[8%] ">
          <p className="font-bold tracking-[5px] text-[12px] mb-[18px] text-orange ">
            — HOW IT WORKS
          </p>
          <h1 className="font-heading  font-semibold leading-[1.05] text-[40px] md:text-[52px] lg:text-[68px] max-w-[820px] mb-[56px] ">
            A clear path forward
          </h1>
          <div className="grid md:grid-cols-4 gap-6">
            {steps.map((step, index) => (
              <Reveal key={step.id} delay={index * 75}>
                <div className="border-t border-orange bg-card text-ink py-9 px-7.5">
                  <p className="font-heading font-semibold text-[22px]">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="font-heading font-semibold mt-5.5 mb-3.5 text-[32px] ">
                    {step.title}
                  </h3>
                  <p className="leading-[1.7] opacity-85 text-[14px] ">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </Reveal>

      <section className="bg-ink py-30 px-[8%]">
        <Reveal>
          <p className="font-bold tracking-[5px] text-[12px] mb-[18px] text-orange ">
            — BOOK VISIBILITY AUDIT
          </p>
          <h1 className="font-heading text-ivory font-semibold leading-[1.05] text-[40px] md:text-[52px] lg:text-[68px] max-w-[820px] mb-[25px] ">
            Is your book being seen by the right readers?
          </h1>
          <p className="leading-1.8 max-w-[640px] text-[14px] text-ivory ">
            Good books can struggle because of how they are presented. Common causes: weak
            positioning, wrong categories, poor keywords, a flat description and unfocused ads.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6 mt-[30px]  ">
          {checks.map((check, index) => (
            <Reveal key={check.id} delay={index * 75}>
              <div className="border-t border-orange bg-[#1c1916] text-ivory py-9 px-7.5">
                <p className="font-heading font-semibold text-[22px]">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="font-heading font-semibold mt-5.5 mb-3.5 text-[32px] ">
                  {check.title}
                </h3>
                <p className="leading-[1.7] opacity-85 text-[14px]   ">{check.description}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Link
          to="/contact"
          className="group inline-flex items-center gap-2 bg-orange px-8 py-4 text-ink font-bold mt-8">
          Request an audit
          <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
        </Link>
      </section>
    </main>
  );
}
