export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  type = 'button',
  className = '',
  icon: Icon,
  iconRight: IconRight,
  disabled = false,
  onClick,
  ...props
}) {
  const base =
    'inline-flex items-center justify-center gap-2 font-semibold rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-55 disabled:cursor-not-allowed cursor-pointer active:scale-[0.98]';

  const variants = {
    primary:
      'bg-[#361647] text-white hover:bg-[#4c2164] focus:ring-[#662e82] shadow-md shadow-[#361647]/15 hover:shadow-lg hover:shadow-[#4c2164]/20',
    purple:
      'bg-gradient-to-r from-[#5a2575] via-[#662e82] to-[#844ea0] text-white hover:brightness-105 focus:ring-[#662e82] shadow-md shadow-[#662e82]/25 hover:shadow-lg hover:shadow-[#662e82]/30',
    cyan:
      'bg-gradient-to-r from-[#f6f1fc] to-[#fdece4] text-[#361647] border border-[#d8c4f0] hover:border-[#662e82]/40 hover:shadow-md focus:ring-[#8f68d9]',
    rose:
      'bg-gradient-to-r from-[#c47488] to-[#b34d68] text-white hover:brightness-105 focus:ring-[#c47488] shadow-md shadow-[#c47488]/25',
    danger:
      'bg-gradient-to-r from-[#b82d53] to-[#981f41] text-white hover:brightness-105 focus:ring-[#b82d53] shadow-lg shadow-[#b82d53]/25',
    outline:
      'border border-[#d8c4f0] bg-white/90 text-[#361647] hover:bg-[#f6f1fc] hover:border-[#662e82]/45 focus:ring-[#662e82]',
    outlineLight:
      'border border-white/45 bg-white/15 text-white hover:bg-white/25 focus:ring-white backdrop-blur-md',
    ghost:
      'text-[#4c2164] hover:bg-[#f6f1fc] hover:text-[#2a1735] focus:ring-[#662e82]',
  };

  const sizes = {
    sm: 'px-3.5 py-1.5 text-xs',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-6 py-3 text-sm sm:text-base',
    xl: 'px-8 py-3.5 text-base',
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`${base} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`}
      {...props}
    >
      {Icon && <Icon className="h-4 w-4 shrink-0" />}
      <span>{children}</span>
      {IconRight && <IconRight className="h-4 w-4 shrink-0" />}
    </button>
  );
}
