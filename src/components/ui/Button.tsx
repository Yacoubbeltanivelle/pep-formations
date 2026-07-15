import type { ReactNode, MouseEventHandler } from 'react'
import { Link } from 'react-router-dom'

type ButtonVariant = 'orange' | 'ink' | 'outline'

const variantClasses: Record<ButtonVariant, string> = {
  orange:
    'bg-orange text-ink cut-sm focus-visible:outline-2 focus-visible:outline-offset-2',
  ink: 'bg-ink text-creme cut-sm',
  outline: 'cut-sm bg-transparent border border-current text-inherit',
}

const dotClasses: Record<ButtonVariant, string> = {
  orange: 'bg-ink',
  ink: 'bg-orange',
  outline: 'bg-orange',
}

interface ButtonProps {
  variant?: ButtonVariant
  children: ReactNode
  href?: string
  onClick?: MouseEventHandler
  className?: string
  ariaLabel?: string
}

/**
 * Bouton FA : rectangle à coin coupé (signature éclair), jamais de pill.
 * Hover H1 « point qui s'étire » : le point rond s'élargit en barre.
 */
export function Button({
  variant = 'orange',
  children,
  href,
  onClick,
  className = '',
  ariaLabel,
}: ButtonProps) {
  const classes = [
    'group inline-flex items-center gap-2.5 px-6 py-3.5',
    'font-sans font-semibold text-[0.95rem] leading-none cursor-pointer',
    'transition-transform duration-300 hover:-translate-y-0.5',
    variantClasses[variant],
    className,
  ].join(' ')

  const dot = (
    <span
      aria-hidden="true"
      className={[
        'h-2 w-2 rounded-full transition-[width] duration-300 ease-[cubic-bezier(.2,.7,.2,1)] group-hover:w-6',
        dotClasses[variant],
      ].join(' ')}
    />
  )

  if (href) {
    if (href.startsWith('/')) {
      return (
        <Link to={href} className={classes} aria-label={ariaLabel}>
          {children}
          {dot}
        </Link>
      )
    }

    return (
      <a href={href} className={classes} aria-label={ariaLabel}>
        {children}
        {dot}
      </a>
    )
  }
  return (
    <button type="button" onClick={onClick} className={classes} aria-label={ariaLabel}>
      {children}
      {dot}
    </button>
  )
}
