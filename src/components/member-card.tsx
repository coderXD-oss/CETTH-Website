import { MemberAvatar } from "./member-avatar";

export function MemberCard({
  name,
  role,
  photoUrl,
}: {
  name: string;
  role: string;
  photoUrl?: string;
}) {
  return (
    <div className="group">
      <div className="overflow-hidden rounded-[var(--radius-card)]">
        <MemberAvatar
          name={name}
          photoUrl={photoUrl}
          className="transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <p className="mt-4 font-semibold">{name}</p>
      <p className="text-sm text-ink/60">{role}</p>
    </div>
  );
}
