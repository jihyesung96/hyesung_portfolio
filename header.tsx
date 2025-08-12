"use client";

export default function Header({ isOpen, setIsOpen }: { isOpen: boolean; setIsOpen: (isOpen: boolean) => void }) {
  return (
    <header className="sticky top-0 z-20 w-full">
      <div className="mx-auto max-w-screen-xl px-3 py-2">
        <div className="relative h-12 flex items-center justify-between gap-4 rounded-2xl bg-white/60 backdrop-blur-md ring-1 ring-white/40 shadow-md shadow-black/10">
          <div
            className="pointer-events-none absolute inset-x-2 top-1 h-7 rounded-xl bg-gradient-to-r from-rose-200 via-orange-200 to-amber-200 opacity-70 blur-[2px]"
            aria-hidden="true"
          />
          <div className="relative z-10 flex items-center gap-3 pl-3">
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-expanded={isOpen}
              aria-label={isOpen ? "사이드바 닫기" : "사이드바 열기"}
              title={isOpen ? "사이드바 닫기" : "사이드바 열기"}
              className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-white/70 text-gray-700 hover:bg-white transition-all ring-1 ring-white/50 shadow-sm"
            >
              {isOpen ? (
                // Close (X) icon when sidebar is open
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              ) : (
                // Menu (hamburger) icon when sidebar is closed
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 12h18" />
                  <path d="M3 6h18" />
                  <path d="M3 18h18" />
                </svg>
              )}
            </button>
            <div className="text-xl font-extrabold tracking-tight">
              <span className="bg-gradient-to-r from-rose-300 to-amber-300 bg-clip-text text-transparent">
                JHS_Developer
              </span>
            </div>
          </div>

          <div className="relative z-10 flex-1 hidden sm:flex justify-center px-2">
            <span className="truncate max-w-[60vw] text-sm sm:text-base text-gray-700 font-semibold tracking-tight">
              사용자 경험을 최우선으로 생각하는 Front-End Developer
            </span>
          </div>

          <div className="relative z-10 pr-3">
            <div className="flex items-center gap-2">
              <a
                href="https://your-blog.example.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-full p-[2px] bg-gradient-to-r from-rose-200 via-orange-200 to-amber-200 shadow"
                aria-label="블로그로 이동"
              >
                <span className="rounded-full bg-white/80 px-3 py-1 text-sm font-semibold text-gray-800 ring-1 ring-white/60 inline-flex items-center gap-1">
                  Blog
                  <span className="transition-transform group-hover:translate-x-0.5" aria-hidden="true">
                    ↗
                  </span>
                </span>
              </a>
              <a
                href="mailto:youremail@example.com"
                className="group rounded-full p-[2px] bg-gradient-to-r from-rose-200 via-orange-200 to-amber-200 shadow"
                aria-label="이메일 보내기"
              >
                <span className="rounded-full bg-white/80 px-3 py-1 text-sm font-semibold text-gray-800 ring-1 ring-white/60 inline-flex items-center gap-1">
                  Email
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-mail"
                    aria-hidden="true"
                  >
                    <path d="M4 4h16v16H4z" opacity="0" />
                    <path d="m22 6-10 7L2 6" />
                    <rect x="3" y="5" width="18" height="14" rx="2" ry="2" />
                  </svg>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
