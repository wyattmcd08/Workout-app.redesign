import { motion } from 'framer-motion'

const variants = {
  primary: 'bg-gradient-violet text-white shadow-glow-violet',
  secondary: 'bg-bg-elevated text-txt-primary border border-bg-border',
  ghost: 'text-txt-secondary hover:text-txt-primary',
  danger: 'bg-accent-rose/10 text-accent-rose border border-accent-rose/20',
  success: 'bg-accent-emerald/10 text-accent-emerald border border-accent-emerald/20',
}

const sizes = {
  xs:  'h-8  px-3 text-xs  rounded-xl',
  sm:  'h-9  px-4 text-sm  rounded-2xl',
  md:  'h-11 px-5 text-base rounded-2xl',
  lg:  'h-14 px-6 text-lg  rounded-3xl font-semibold',
  xl:  'h-16 px-8 text-xl  rounded-3xl font-bold',
  icon:'h-10 w-10 rounded-2xl',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  fullWidth = false,
  icon,
  disabled,
  onClick,
  type = 'button',
}) {
  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`
        inline-flex items-center justify-center gap-2 font-medium
        transition-colors select-none cursor-pointer
        disabled:opacity-40 disabled:pointer-events-none
        ${variants[variant]}
        ${sizes[size]}
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
      whileTap={{ scale: 0.96 }}
      transition={{ duration: 0.1 }}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
    </motion.button>
  )
}
