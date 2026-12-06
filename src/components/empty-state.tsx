export function EmptyState({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className="rounded-[var(--radius-card)] border border-dashed border-ink/15 px-6 py-12 text-center">
      <p className="font-medium">{title}</p>
      {description && (
        <p className="mx-auto mt-2 max-w-md text-sm text-ink/60">
          {description}
        </p>
      )}
    </div>
  );
}
