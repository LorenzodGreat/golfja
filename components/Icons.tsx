// Shared SVG symbols, referenced with <Icon name="..." />.
export default function Icons() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <symbol id="ar" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="au" viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="st" viewBox="0 0 24 24"><path d="m12 2 2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2l-6.1 3.4 1.4-6.8L2.2 9.1l6.9-.8z" fill="currentColor" /></symbol>
      <symbol id="qt" viewBox="0 0 64 48"><path d="M14 0c-4 6-8 14-8 24v24h20V24H14c0-8 3-15 8-21zM48 0c-4 6-8 14-8 24v24h20V24H48c0-8 3-15 8-21z" fill="currentColor" /></symbol>
      <symbol id="tee" viewBox="0 0 32 32">
        <rect x="3" y="24" width="26" height="6" rx="2" fill="#3fb54a" stroke="#123" strokeWidth="1.2" />
        <path d="M5 24c3-2 6 2 11 0s8 2 11 0" stroke="#123" strokeWidth="1" fill="none" />
        <path d="M13 16h6l-1.5 8h-3z" fill="#e9493b" stroke="#123" strokeWidth="1.2" />
        <circle cx="16" cy="9" r="7" fill="#fff" stroke="#123" strokeWidth="1.2" />
        <circle cx="13.5" cy="7.5" r=".9" fill="#123" /><circle cx="17" cy="6" r=".9" fill="#123" />
        <circle cx="18.5" cy="9.5" r=".9" fill="#123" /><circle cx="15" cy="11" r=".9" fill="#123" />
      </symbol>
    </svg>
  );
}

type IconProps = { name: "ar" | "au" | "st" | "qt" | "tee"; className?: string; style?: React.CSSProperties };

export function Icon({ name, className = "ic", style }: IconProps) {
  return <svg className={className} style={style} aria-hidden="true"><use href={`#${name}`} /></svg>;
}
