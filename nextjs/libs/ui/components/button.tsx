import { type ButtonHTMLAttributes, forwardRef } from 'react'
import { tv, type VariantProps } from 'tailwind-variants'

const variants = tv({
  base: 'inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 ring-offset-white cursor-pointer',
  variants: {
    variant: {
      solid: 'text-white border border-transparent',
      outline: 'bg-transparent border',
    },
    color: {
      primary: '',
      secondary: '',
      success: '',
      danger: '',
    },
    size: {
      sm: 'h-8 px-3 text-xs',
      md: 'h-10 px-4 py-2',
      lg: 'h-12 px-8 text-lg',
    },
  },
  compoundVariants: [
    // -- SOLID STYLES --
    {
      variant: 'solid',
      color: 'primary',
      class: 'bg-blue-600 hover:bg-blue-700 focus-visible:ring-blue-600',
    },
    {
      variant: 'solid',
      color: 'secondary',
      class: 'bg-slate-900 hover:bg-slate-800 focus-visible:ring-slate-900',
    },
    {
      variant: 'solid',
      color: 'success',
      class: 'bg-emerald-600 hover:bg-emerald-700 focus-visible:ring-emerald-600',
    },
    {
      variant: 'solid',
      color: 'danger',
      class: 'bg-red-600 hover:bg-red-700 focus-visible:ring-red-600',
    },

    // -- OUTLINE STYLES --
    {
      variant: 'outline',
      color: 'primary',
      class: 'border-blue-600 text-blue-600 hover:bg-blue-50',
    },
    {
      variant: 'outline',
      color: 'secondary',
      class: 'border-slate-200 text-slate-900 hover:bg-slate-100',
    },
    {
      variant: 'outline',
      color: 'success',
      class: 'border-emerald-600 text-emerald-600 hover:bg-emerald-50',
    },
    {
      variant: 'outline',
      color: 'danger',
      class: 'border-red-600 text-red-600 hover:bg-red-50',
    },
  ],
  defaultVariants: {
    variant: 'solid',
    color: 'primary',
    size: 'md',
  },
})

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof variants> & {
    className?: string
  }

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ color, className, size, variant, ...props }, ref) => {
    return <button ref={ref} className={variants({ color, className, size, variant })} {...props} />
  },
)

export { Button }
