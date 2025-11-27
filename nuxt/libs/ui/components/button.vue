<script lang="ts" setup>
	import { tv } from 'tailwind-variants'

	const props = defineProps<{
		class?: string
		color?: 'primary' | 'secondary' | 'success' | 'danger'
		size?: 'sm' | 'md' | 'lg'
		variant?: 'solid' | 'outline'
	}>()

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
				sm: 'h-20 px-10 text-xs',
				md: 'h-30 px-15 text-xs',
				lg: 'h-40 px-20 text-sm',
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
				class:
					'bg-emerald-600 hover:bg-emerald-700 focus-visible:ring-emerald-600',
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
</script>

<template>
	<button
		:class="
      variants({
        class: props.class,
        color: props.color,
        size: props.size,
        variant: props.variant,
      })
    "
	>
		<slot/>
	</button>
</template>

<style scoped></style>
