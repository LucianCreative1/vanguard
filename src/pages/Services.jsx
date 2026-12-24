import { services } from "../data/services";
import ServiceCard from "../components/ServiceCard";

export default function Services() {
  return (
    <section className="bg-beige py-[60px] md:py-[120px] px-[8%] ">
      <div>
        <p className="font-bold tracking-[5px] text-[12px] mb-[18px] text-orange-dark ">
          — OUR SERVICES
        </p>
        <h1 className="font-heading font-semibold leading-[1.05] text-[40px] md:text-[52px] lg:text-[68px] max-w-[820px] mb-[56px] ">
          Everything your book needs, under one roof
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ServiceCard service={service} index={index + 1} key={service.title} />
          ))}
        </div>
      </div>
    </section>
  );
}
