import Loader from './Loader'

export default function Button({
  children,
  variant = 'primary',
  loading = false,
  className = '',
  ...props
}) {
  const variants = {
    primary: 'bg-primary-container text-white hover:shadow-lg',
    secondary: 'bg-surface-container-low hover:bg-surface-container-high text-on-surface',
    ghost: 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low',
    danger: 'bg-on-error-container text-white hover:opacity-90',
    outline: 'bg-surface-container-lowest border border-outline-variant/30 text-on-surface hover:bg-surface-container-low',
  }

  return (
    <button
      className={`px-6 py-3 rounded-xl font-semibold active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant] || variants.primary} ${className}`}
      disabled={loading || props.disabled}
      {...props}
    >
      {loading ? <Loader size="sm" /> : children}
    </button>
  )
}
