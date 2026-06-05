import { useEffect, useRef, useState } from "react";

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "首页", href: "#hero" },
    { label: "家庭储能", href: "#residential" },
    { label: "工商业", href: "#commercial" },
    { label: "技术创新", href: "#product-matrix" },
    { label: "OEM服务", href: "#oem" },
  ];

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 h-20 flex items-center transition-all duration-500 ${
        scrolled
          ? "bg-[rgba(3,3,5,0.8)] backdrop-blur-md border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <div className="w-full max-w-[1440px] mx-auto px-6 lg:px-12 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            scrollTo("#hero");
          }}
          className="flex items-center gap-2 group"
        >
          <div className="w-8 h-8 rounded-full bg-ruipu-flux flex items-center justify-center">
            <span className="text-xs font-bold text-ruipu-void font-mono">R</span>
          </div>
          <span className="text-lg font-display font-medium tracking-tight text-white">
            瑞浦储能
          </span>
        </a>

        {/* Center Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                scrollTo(link.href);
              }}
              className="text-sm text-white/60 hover:text-white transition-colors duration-300 font-body"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          <button className="hidden sm:block text-sm text-white/60 hover:text-white transition-colors duration-300 font-body">
            EN
          </button>
          <a
            href="#footer"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("#footer");
            }}
            className="px-5 py-2.5 bg-ruipu-flux text-ruipu-void text-sm font-medium rounded-full hover:bg-[#c8f05e] transition-colors duration-300 font-body"
          >
            联系我们
          </a>
        </div>
      </div>
    </nav>
  );
}
