interface LearnPageLayoutProps {
  children: React.ReactNode;
  maxWidth?: "4xl" | "5xl" | "6xl";
}

export default function LearnPageLayout({
  children,
  maxWidth = "5xl",
}: LearnPageLayoutProps) {
  const widthClass =
    maxWidth === "6xl"
      ? "max-w-6xl"
      : maxWidth === "4xl"
        ? "max-w-4xl"
        : "max-w-5xl";

  return (
    <main className={`mx-auto scroll-mt-28 px-6 pb-16 pt-28 ${widthClass}`}>
      {children}
    </main>
  );
}
