import Link from "next/link";

const navItems = [
  { href: "#home", label: "Home" },
  { href: "#features", label: "Features" },
  { href: "#how-work", label: "How It Works" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#faqs", label: "FAQs" },
];

const Navbar = () => {
  return (
    <nav aria-label="Footer">
      <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 p-4">
        {navItems.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="text-gray-200 text-sm hover:text-white hover:underline transition-colors">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
