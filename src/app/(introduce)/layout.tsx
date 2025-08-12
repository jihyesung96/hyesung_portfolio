"use client";

import Header from "@/shared/ui/header";
import Sidebar from "@/shared/ui/Sidebar";
import { useState } from "react";

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <main className="w-full">
      <Header isOpen={isOpen} setIsOpen={setIsOpen} />
      <div className="flex w-full min-h-[calc(100vh-56px)]">
        <Sidebar isOpen={isOpen} />
        <div className="flex-1 overflow-auto">{children}</div>
      </div>
    </main>
  );
}
