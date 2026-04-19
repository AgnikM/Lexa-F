export default function Loader({ fullScreen = false, size = 'md' }) {
  const sizeClasses = {
    sm: 'w-5 h-5 border-2',
    md: 'w-10 h-10 border-[3px]',
    lg: 'w-16 h-16 border-4',
  }

  const spinner = (
    <div
      className={`${sizeClasses[size]} border-surface-container-high border-t-primary-container rounded-full animate-spin`}
    />
  )

  if (fullScreen) {
    return (
      <div className="fixed inset-0 bg-surface/80 backdrop-blur-sm flex items-center justify-center z-[100]">
        <div className="flex flex-col items-center gap-4">
          {spinner}
          <span className="text-xs font-bold uppercase tracking-widest text-on-surface-variant animate-pulse">
            Initializing LEXA...
          </span>
        </div>
      </div>
    )
  }

  return spinner
}
