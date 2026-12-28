import { ArrowRight } from "lucide-react";
import { services } from "../data/services";

export default function Contact() {
  const field =
    "mt-2 w-full border border-[#DDD3C3] bg-card p-3 text-sm font-normal outline-orange";

  const genres = ["Fiction", "Non-fiction", "Children’s", "Memoir", "Other"];
  const statuses = ["Still writing", "Ready to publish", "Already published"];

  return (
    <main className="bg-beige py-30 px-[8%]">
      <p className="font-bold tracking-[5px] text-[12px] mb-[18px] text-orange-dark ">
        — BOOK A CONSULTATION
      </p>
      <h1 className="font-heading text-ink font-semibold leading-[1.05] text-[40px] md:text-[52px] lg:text-[68px] max-w-[820px] mb-[25px] ">
        Let’s make your book easier to discover
      </h1>

      <form className="mt-10 max-w-[820px] space-y-6 text-xs font-bold text-ink">
        <div className="grid gap-6 md:grid-cols-2 md:gap-4">
          <label>
            Name *
            <input type="text" name="name" required className={field} />
          </label>
          <label>
            Email *
            <input type="email" name="email" required className={field} />
          </label>
          <label>
            Book title (optional)
            <input type="text" name="book_title" className={field} />
          </label>
          <label>
            Amazon or book link (optional)
            <input type="url" name="book_link" className={field} />
          </label>
          <label>
            Genre
            <select name="genre" className={field}>
              <option value="">Select a genre</option>
              {genres.map((genre) => (
                <option key={genre}>{genre}</option>
              ))}
            </select>
          </label>
          <label>
            Book status *
            <select name="status" required className={field}>
              <option value="">Select a status</option>
              {statuses.map((status) => (
                <option key={status}>{status}</option>
              ))}
            </select>
          </label>
        </div>

        <fieldset>
          <legend className="mb-3 text-sm">Services needed (optional)</legend>
          <div className="flex flex-wrap gap-2">
            {services.map((service) => (
              <label
                key={service.id}
                className="flex cursor-pointer items-center gap-2 border border-[#DDD3C3] px-3 py-2 font-normal">
                <input
                  type="checkbox"
                  name="services"
                  value={service.title}
                  className="accent-orange"
                />
                {service.title}
              </label>
            ))}
          </div>
        </fieldset>

        <label className="block">
          Message *
          <textarea name="message" rows={4} required className={field} />
        </label>

        <button
          type="submit"
          className="inline-flex cursor-pointer items-center gap-2 bg-orange px-6 py-3 text-sm">
          Send enquiry
          <ArrowRight size={16} strokeWidth={1.5} />
        </button>

        <p className="font-normal">We only use your details to reply to your enquiry.</p>
      </form>
    </main>
  );
}
