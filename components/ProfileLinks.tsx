import SocialIcon from "@/components/SocialIcon";
import { live, type Profile } from "@/lib/site";
import { cn } from "@/lib/utils";

type ProfileLinksProps = {
  profiles: Profile[];
  /** Who the profiles belong to, used in the accessible label. */
  owner: string;
  className?: string;
};

/** Renders nothing until at least one profile URL is filled in lib/site.ts. */
export default function ProfileLinks({
  profiles,
  owner,
  className,
}: ProfileLinksProps) {
  const visible = live(profiles);
  if (visible.length === 0) return null;

  return (
    <ul className={cn("flex flex-wrap items-center gap-2", className)}>
      {visible.map((profile) => (
        <li key={profile.label}>
          <a
            href={profile.url}
            target="_blank"
            rel="me noopener noreferrer"
            aria-label={`${owner} on ${profile.label}`}
            className="grid h-11 w-11 place-items-center rounded-full border border-current/25 transition-colors hover:border-current"
          >
            <SocialIcon name={profile.label} />
          </a>
        </li>
      ))}
    </ul>
  );
}
