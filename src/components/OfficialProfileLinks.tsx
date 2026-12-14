import { officialProfiles } from "@/lib/business";

export default function OfficialProfileLinks() {
  return (
    <nav aria-label="Official Digital Product Solutions profiles">
      <ul className="flex flex-wrap justify-center gap-x-3 gap-y-2 text-xs">
        {officialProfiles.map(({ label, url }) => (
          <li key={label}>
            <a href={url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:no-underline">
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
