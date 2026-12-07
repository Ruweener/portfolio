// A section heading styled as a shell prompt: `~/projects $ featured projects`.
export default function SectionHeading({ path, title }) {
  return (
    <h2 className="mb-8 font-mono text-2xl font-bold sm:text-3xl">
      <span className="text-accent">~/{path}</span> <span className="text-muted">$</span> {title}
    </h2>
  );
}
