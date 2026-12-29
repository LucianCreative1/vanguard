export default function ServiceCard({ service, index }) {
  return (
    <div className="h-full border-t border-orange bg-card py-[36px] px-[30px] text-ink space-y-[18px] md:space-y-[22px] ">
      <p className="font-heading font-semibold text-[22px] ">{String(index).padStart(2, "0")}</p>
      <h3 className="font-heading text-[28px] md:text-[32px] font-semibold leading-none ">
        {service.title}
      </h3>
      <p className="leading-[1.7] opacity-85 text-[14px] md:text-[16px]  ">{service.description}</p>
      <ul className="list-disc pl-5 space-y-2 text-[12px] md:text-[14px] ">
        {service.items.map((list) => (
          <li key={list}>{list}</li>
        ))}
      </ul>
    </div>
  );
}
