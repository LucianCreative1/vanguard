import { ArrowRight } from "lucide-react";
import { Link } from "react-router";

const email = "vanguardliterary.publishing@gmail.com";

export default function Footer() {
  return (
    <footer className="bg-ink px-8 py-16  text-ivory space-y-5 border-t border-ivory/10">
      <div className="max-w-3xl text-center mx-auto">
        <h2 className="font-heading text-4xl md:text-6xl">
          Your story is written.Now let's help readers find it.
        </h2>
        <Link
          to="/contact"
          className="group inline-flex items-center gap-2 bg-orange px-8 py-4 text-ink font-bold mt-2">
          Book a consultation
          <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      <div className="mt-16 flex flex-col items-center gap-1  pt-3 text-center">
        <Link to="/" className="font-heading text-2xl">
          VANGUARD
        </Link>
        <span className="text-sm">
          Literary Publishing & Marketing · Helping Books Find Their Readers.
        </span>
        <a href={`mailto:${email}`} className="text-xs break-all hover:text-orange">
          {email}
        </a>
        <p className="mt-6 text-xs opacity-60">
          © {new Date().getFullYear()} Vanguard Literary Publishing & Marketing
        </p>
      </div>
    </footer>
  );
}
