import type * as React from 'react'
import { cn } from '../utils/class-merge'

export function Button({
  children,
  className,
  ...props
}: React.ComponentProps<'button'>) {
  return (
    <button
      className={cn(
        'block px-4 py-2 rounded-md bg-amber-600 text-white',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}
