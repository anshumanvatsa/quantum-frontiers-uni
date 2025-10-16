import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const SECTION_IDS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "tracks", label: "Tracks" },
  { id: "speakers", label: "Keynote Speakers" },
  { id: "committee", label: "Committee" },
  { id: "register", label: "Register" },
  { id: "contact", label: "Contact Us" }
];

const Navbar = () => {
  const [activeId, setActiveId] = useState<string>("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-64px 0px -70% 0px"
      }
    );

    SECTION_IDS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleClick = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <nav className="mx-auto max-w-7xl px-4">
        <div className="mt-4 rounded-2xl bg-white/70 dark:bg-background/70 backdrop-blur-xl border border-white/20 dark:border-border shadow-lg shadow-black/5">
          <div className="flex items-center justify-between px-4 py-3 md:px-6">
            <a href="#home" onClick={handleClick("home")} className="flex items-center gap-3">
              <img
                src="/logo.png"
                alt="Conference Logo"
                className="h-8 w-8 rounded-md object-contain hidden sm:block"
                onError={(e) => ((e.target as HTMLImageElement).style.display = "none")}
              />
              <span className="text-sm md:text-base font-semibold bg-gradient-quantum bg-clip-text text-transparent">
                ICRTAC'25
              </span>
            </a>

            <ul className="flex items-center gap-1 md:gap-2 text-sm md:text-[0.95rem]">
              {SECTION_IDS.map(({ id, label }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={handleClick(id)}
                    className={cn(
                      "px-3 py-2 rounded-full transition-colors",
                      "hover:text-white",
                      activeId === id
                        ? "text-white bg-gradient-quantum"
                        : "text-foreground/80 hover:bg-foreground/5"
                    )}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;


