export default function Input({
  label,
  type = 'text',
  className = '',
  error,
  labelRight,
  ...props
}) {
  return (
    <div className={className}>
      {(label || labelRight) && (
        <div className="flex justify-between items-center mb-2 ml-1">
          {label && (
            <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
              {label}
            </label>
          )}
          {labelRight && labelRight}
        </div>
      )}
      <input
        type={type}
        className={`w-full px-4 py-4 bg-surface-container-high rounded-lg border-none focus:ring-2 focus:ring-primary-container focus:bg-surface-container-lowest transition-all duration-300 text-sm placeholder:text-outline-variant ${
          error ? 'ring-2 ring-error' : ''
        }`}
        {...props}
      />
      {error && <p className="text-error text-xs mt-1 ml-1">{error}</p>}
    </div>
  )
}
