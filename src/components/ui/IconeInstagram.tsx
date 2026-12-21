import { useId } from "react";

/** Glifo do Instagram. Com `cores`, usa o degradê oficial. */
export function IconeInstagram({ className, cores = false }: { className?: string; cores?: boolean }) {
  const id = useId();
  const tinta = cores ? `url(#${id})` : "currentColor";
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="none">
      {cores && (
        <defs>
          <radialGradient id={id} gradientUnits="userSpaceOnUse" cx="6.5" cy="25" r="24">
            <stop offset="0" stopColor="#fd5" />
            <stop offset=".1" stopColor="#fd5" />
            <stop offset=".5" stopColor="#ff543e" />
            <stop offset="1" stopColor="#c837ab" />
          </radialGradient>
        </defs>
      )}
      <rect x="2" y="2" width="20" height="20" rx="5.8" stroke={tinta} strokeWidth="2.1" />
      <circle cx="12" cy="12" r="4.4" stroke={tinta} strokeWidth="2.1" />
      <circle cx="17.5" cy="6.5" r="1.35" fill={tinta} />
    </svg>
  );
}
