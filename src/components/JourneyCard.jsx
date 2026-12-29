export default function JourneyCard({ journey, index }) {
  return (
    <div className="h-full border-t border-orange bg-[#1c1916] text-ivory py-9 px-7.5">
      <p className="font-heading font-semibold text-[22px]">{String(index).padStart(2, "0")}</p>
      <h3 className="font-heading font-semibold mt-5.5 mb-3.5 text-[32px] ">{journey.title}</h3>
      <p className="leading-[1.7] opacity-85 text-[14px] w-45  ">{journey.description}</p>
    </div>
  );
}
