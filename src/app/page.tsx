"use client";

import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <div className="relative flex flex-col items-center justify-center h-screen w-full bg-[url('/3.JPG')] bg-cover bg-center bg-no-repeat text-white">
      <div className="absolute inset-0 bg-black/50" aria-hidden="true" />
      <div className="relative z-10 flex flex-col items-center">
        <h1 className="flex flex-col text-2xl sm:text-2xl md:text-2xl lg:text-3xl xl:text-4xl font-bold text-center tracking-tight drop-shadow-lg">
          <span className=" mb-2 sm:mb-2 md:mb-2 lg:mb-2 xl:mb-2">안녕하세요,</span>
          <span>
            <span className="text-rose-200">2년차</span>{" "}
            <span className="bg-gradient-to-r from-rose-300 to-orange-200 bg-clip-text text-transparent">
              프론트엔드 개발자
            </span>{" "}
            <span className="text-amber-200">지혜성</span> 입니다.
          </span>
        </h1>
        <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl py-4 drop-shadow-md">
          저의 {""}
          <span className="text-rose-300 font-semibold">포트폴리오 사이트</span>에 방문해주셔서 감사합니다.
        </p>
        <button
          aria-label="소개 페이지로 이동"
          className="group inline-flex items-center gap-2 rounded-2xl px-6 py-3 font-semibold tracking-tight bg-gradient-to-r from-rose-200 via-orange-200 to-amber-200 text-gray-800 hover:text-gray-900 shadow-lg shadow-black/20 ring-1 ring-white/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-rose-300/60 focus:ring-offset-2 focus:ring-offset-black/20"
          onClick={() => router.push("/overview")}
        >
          알아보기
          <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
            →
          </span>
        </button>
      </div>
    </div>
  );
}
