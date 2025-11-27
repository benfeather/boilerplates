export default defineNuxtRouteMiddleware(({ hash, path, query }) => {
  try {
    if (path.endsWith('/')) return

    const nextRoute = {
      path: `${path}/`,
      query,
      hash,
    }

    return navigateTo(nextRoute, { redirectCode: 301 })
  } catch (err) {
    console.error('Error in trailing slash middleware:', err instanceof Error ? err.message : err)
  }
})
