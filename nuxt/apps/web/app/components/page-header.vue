<script lang="ts" setup>
	const localePath = useLocalePath()
</script>

<template>
	<header class="p-20 bg-gray-300 flex items-center justify-between">
		<p class="text-2xl font-bold">My Website</p>
		<nav class="flex items-center gap-20">
			<NuxtLink :to="localePath('/')">Home</NuxtLink>
			<NuxtLink :to="localePath('/about')">About</NuxtLink>
		</nav>
	</header>
</template>

<style scoped></style>
