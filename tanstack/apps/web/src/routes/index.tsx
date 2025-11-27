import { createFileRoute } from '@tanstack/react-router'
import { Button } from '@workspace/ui/components/button'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return (
    <>
      <h1>Home</h1>

      <Button type="button" className="bg-blue-500 mt-4">
        Click Me
      </Button>
    </>
  )
}
