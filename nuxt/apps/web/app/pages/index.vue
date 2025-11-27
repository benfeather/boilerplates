<script lang="ts" setup>
	import { useQuery } from '@tanstack/vue-query'

	const { data, isLoading, suspense } = useQuery({
		queryKey: ['test'],
		queryFn: () =>
			fetch('https://jsonplaceholder.typicode.com/posts').then((response) =>
				response.json(),
			),
	})

	onServerPrefetch(async () => {
		await suspense()
	})
</script>

<template>
	<div class="space-y-10">
		<h1 class="text-2xl font-bold text-blue-400">Home Page</h1>

		<p class="text-md">{{ $t('welcome') }}</p>

		<p v-if="isLoading">Loading...</p>
		<pre v-else> {{ data }} </pre>
	</div>
</template>
