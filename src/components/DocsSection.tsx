
interface DocsSectionProps {
  id: string;
  title: string;
  level?: 1 | 2 | 3;
  children: React.ReactNode;
}

export function DocsSection({ id, title, level = 1, children }: DocsSectionProps) {
  const HeadingTag = `h${level}` as keyof JSX.IntrinsicElements;
  const headingClasses = {
    1: "text-3xl font-bold text-gray-900 mb-6 pb-3 border-b border-gray-200",
    2: "text-2xl font-semibold text-gray-900 mb-4 mt-12",
    3: "text-xl font-semibold text-gray-900 mb-3 mt-8"
  };

  return (
    <section id={id} className="scroll-mt-20">
      <HeadingTag className={headingClasses[level]}>
        {title}
      </HeadingTag>
      <div className="prose prose-gray max-w-none">
        {children}
      </div>
    </section>
  );
}
