export function MonogramIcon({ size = 38 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <rect width="40" height="40" rx="11" fill="#013A30" stroke="#D99B00" />
      <path d="M20 6l10 4v8c0 8-4 13-10 16-6-3-10-8-10-16v-8l10-4Z" fill="none" stroke="#F8DE7E" strokeWidth="1.8" />
      <path d="M14 25V15h4l2 5 2-5h4v10h-3v-6l-3 5-3-5v6h-3Z" fill="#FFF6E0" />
    </svg>
  );
}

export function ArrowRightIcon() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
}

export function ShieldIcon({ size = 18 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" /></svg>;
}

export function CheckIcon() {
  return <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true"><path d="m5 12 4 4L19 6" /></svg>;
}

export function WaveDivider({ variant }: { variant: string }) {
  const dark = variant.includes("footer") || variant.includes("challenge") || variant.includes("deliverables") ? "#00221C" : "#013A30";
  return <div className="ib-wave-divider" aria-hidden="true"><svg viewBox="0 0 1440 110" preserveAspectRatio="none"><path d="M0 48C260 118 450 0 720 54s500 65 720-8v64H0Z" fill={dark} /></svg></div>;
}

export function TaperDivider() {
  return <svg className="ib-taper-divider" viewBox="0 0 360 14" fill="none" aria-hidden="true"><path d="M2 7h356" stroke="url(#goldLine)"/><defs><linearGradient id="goldLine"><stop stopColor="#B57F08" stopOpacity="0"/><stop offset=".5" stopColor="#F2C12E"/><stop offset="1" stopColor="#B57F08" stopOpacity="0"/></linearGradient></defs></svg>;
}
