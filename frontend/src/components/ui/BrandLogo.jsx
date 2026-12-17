import { Link } from 'react-router-dom';
import logoMark from '../../assets/images/rakshaverse-logo.png';

export default function BrandLogo({
  to = '/',
  darkText = true,
  showTagline = false,
  size = 'md',
}) {
  const iconBox =
    size === 'sm' ? 'h-9 w-9 p-1' : size === 'lg' ? 'h-14 w-14 p-1.5' : 'h-11 w-11 p-1';
  const titleSize =
    size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl sm:text-[1.7rem]' : 'text-xl';

  return (
    <Link
      to={to}
      className="inline-flex items-center gap-3 group focus:outline-none"
      aria-label="RakshaVerse Home"
    >
      <div
        className={`${iconBox} relative flex shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#f8f3fd] via-white to-[#fdeee6] shadow-sm ring-1 ring-[#662e82]/15 transition-transform duration-300 group-hover:scale-105`}
      >
        <img
          src={logoMark}
          alt="RakshaVerse Emblem"
          className="h-full w-full object-contain"
        />
      </div>

      <div className="leading-tight">
        <div className="flex items-baseline gap-0.5">
          <span
            className={`${titleSize} font-bold tracking-tight ${
              darkText ? 'text-[#2a1735]' : 'text-white'
            }`}
          >
            Raksha
          </span>
          <span
            className={`${titleSize} font-serif-editorial italic font-semibold ${
              darkText ? 'text-[#662e82]' : 'text-[#e5d4fa]'
            }`}
          >
            Verse
          </span>
        </div>
        {showTagline && (
          <p
            className={`mt-0.5 text-[11px] font-medium tracking-wide ${
              darkText ? 'text-[#6d527d]' : 'text-[#e8dcf7]/85'
            }`}
          >
            Your Freedom. Your Safety. Your Power.
          </p>
        )}
      </div>
    </Link>
  );
}
