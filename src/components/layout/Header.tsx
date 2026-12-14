import { useEffect, useState } from "react";
import "../../index.css";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Activities", href: "#activities" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

// 기존 GitHubIcon 코드를 여기에 유지해줘.
const GitHubIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeItem, setActiveItem] = useState("About");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);

      // 화면 상단에서 약 140px 아래에 있는 섹션을 기준으로 표시
      const currentSection = [...navItems].reverse().find((item) => {
        const section = document.querySelector(item.href);

        return section && section.getBoundingClientRect().top <= 140;
      });

      setActiveItem(currentSection?.label ?? "About");
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", handleEscape);

    return () => window.removeEventListener("keydown", handleEscape);
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b bg-[#FDFCFA]/95 backdrop-blur-xl transition-[border-color,box-shadow] duration-300 ${
        scrolled
          ? "border-[#E8E8E2] shadow-[0_4px_20px_rgba(37,37,37,0.03)]"
          : "border-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-[1100px] items-center justify-between gap-6 px-6 sm:px-8 xl:px-0">
        {/* Logo */}
        <a
          href="#about"
          aria-label="김가인 포트폴리오 소개"
          onClick={() => setMenuOpen(false)}
          className="shrink-0 rounded text-2xl font-bold tracking-[-0.05em] text-[#252525] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4263EB]"
        >
          Gain Kim<span className="text-[#4263EB]">.</span>
        </a>

        {/* Desktop navigation */}
        <nav
          aria-label="주요 메뉴"
          className="hidden h-full items-center gap-10 lg:flex"
        >
          {navItems.map((item) => {
            const isActive = activeItem === item.label;

            return (
              <a
                key={item.label}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={`relative flex h-full items-center rounded-sm text-lg font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4263EB] ${
                  isActive
                    ? "text-[#4263EB]"
                    : "text-[#77776F] hover:text-[#252525]"
                }`}
              >
                {item.label}

                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-4 h-0.5 rounded-full bg-[#4263EB]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right side */}
        <div className="flex shrink-0 items-center gap-4">
          <span className="hidden items-center gap-2 rounded-full border border-[#E2E8FA] bg-[#EDF1FF] px-3 py-1.5 text-xs font-medium text-[#4263EB] sm:inline-flex">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#4263EB]"
            />
            Open to Work
          </span>

          <a
            href="https://github.com/gain-0525"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub 프로필 (새 탭)"
            className="rounded text-[#45453F] transition-colors hover:text-[#4263EB] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4263EB]"
          >
            <GitHubIcon />
          </a>

          {/* Mobile menu button */}
          <button
            type="button"
            aria-label={menuOpen ? "메뉴 닫기" : "메뉴 열기"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((previous) => !previous)}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-[#252525] transition-colors hover:bg-[#EDF1FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#4263EB] lg:hidden"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              className="h-6 w-6"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            >
              {menuOpen ? (
                <path d="m6 6 12 12M18 6 6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile navigation */}
      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="모바일 주요 메뉴"
          className="border-t border-[#E8E8E2] bg-[#FDFCFA] px-6 py-3 sm:px-8 lg:hidden"
        >
          {navItems.map((item) => {
            const isActive = activeItem === item.label;

            return (
              <a
                key={item.label}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                onClick={() => setMenuOpen(false)}
                className={`block rounded-lg px-4 py-3 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#4263EB] ${
                  isActive
                    ? "bg-[#EDF1FF] text-[#4263EB]"
                    : "text-[#686862] hover:bg-[#F1F2F6]"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
};

export default Header;
