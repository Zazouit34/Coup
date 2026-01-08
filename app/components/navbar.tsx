import Image from "next/image";
import Link from "next/link";

const links = [
  { href: "#how-it-works", label: "How it Works" },
  { href: "#pricing", label: "Pricing" },
  { href: "#use-case", label: "Use Case" },
  { href: "#faq", label: "FAQ" },
];

export default function Navbar() {
  return (
    <div className="flex w-full justify-center">
      <nav
        className="grid h-[50px] w-200 grid-cols-[auto_1fr_auto] items-center gap-6 rounded-full bg-white px-4 shadow-[0_1px_4px_rgba(0,0,0,0.08)] md:px-4"
        style={{
          fontFamily: 'General Sans, var(--font-sans), "Inter", system-ui, -apple-system, sans-serif',
        }}
      >
        <Link href="/" className="flex items-center gap-1.8 pl-0.6">
          <Image src="/images/coup.png" alt="Coup logo" width={81.6} height={23.4} priority />
        </Link>
        <div className="flex items-center justify-center gap-8 md:gap-10">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[12px] font-medium text-[#7f8da1] transition-colors duration-200 hover:text-[#4f5c70]"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <Link
          href="#contact-support"
          className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-[#007AFF] px-4 py-2 text-[10px] font-semibold text-white shadow-md outline-none transition-all duration-300 hover:shadow-xl"
        >
          <span className="absolute inset-0 translate-x-full rounded-xl bg-white transition-all duration-300 ease-out group-hover:translate-x-0" />
          <span className="relative transition-colors duration-300 group-hover:text-[#007AFF]">
            Contact Sales
          </span>
        </Link>
      </nav>
    </div>
  );
}
