import { BRAND } from '../config.js';

export default function Logo() {
  if (BRAND.logoFile) {
    return <img className="logo-img" src={BRAND.logoFile} alt={BRAND.name} height="36" />;
  }
  return (
    <span className="logo">
      <svg width="30" height="30" viewBox="0 0 64 64" aria-hidden="true">
        <rect width="64" height="64" rx="14" fill="#122B49" />
        <path d="M18 46V18l28 28V18" fill="none" stroke="#22C3E6" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" />
      </svg>
      <span className="logo-word">{BRAND.name}</span>
    </span>
  );
}
