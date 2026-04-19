export default function Card({ children, className = '', variant = 'default', ...props }) {
  const variants = {
    default: 'bg-surface-container-lowest shadow-[0px_20px_40px_rgba(11,28,44,0.06)]',
    dark: 'bg-primary-container text-white',
    flat: 'bg-surface-container-low',
    error: 'bg-surface-container-lowest shadow-sm border-l-4 border-error',
  }

  return (
    <div className={`rounded-xl overflow-hidden ${variants[variant] || variants.default} ${className}`} {...props}>
      {children}
    </div>
  )
}
