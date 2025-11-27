import { Button } from '@workspace/ui/components/button'

export default function Home() {
  return (
    <>
      <section className="container mx-auto px-4 my-4">
        <h1 className="text-2xl font-bold">Home</h1>
        <p>Welcome to the home page!</p>
      </section>

      <section className="container mx-auto px-4 my-4 space-y-4">
        <div className="flex gap-2 items-center">
          <Button size="sm" color="primary">
            Small Solid
          </Button>
          <Button size="md" color="primary">
            Medium Solid
          </Button>
          <Button size="lg" color="primary">
            Large Solid
          </Button>
        </div>

        <div className="flex gap-2 items-center">
          <Button size="sm" color="secondary">
            Small Solid
          </Button>
          <Button size="md" color="secondary">
            Medium Solid
          </Button>
          <Button size="lg" color="secondary">
            Large Solid
          </Button>
        </div>

        <div className="flex gap-2 items-center">
          <Button variant="outline" size="sm" color="primary">
            Small Outline
          </Button>
          <Button variant="outline" size="md" color="primary">
            Medium Outline
          </Button>
          <Button variant="outline" size="lg" color="primary">
            Large Outline
          </Button>
        </div>

        <div className="flex gap-2 items-center">
          <Button variant="outline" size="sm" color="secondary">
            Small Outline
          </Button>
          <Button variant="outline" size="md" color="secondary">
            Medium Outline
          </Button>
          <Button variant="outline" size="lg" color="secondary">
            Large Outline
          </Button>
        </div>

        <div className="flex gap-2 items-center">
          <Button color="success">Success</Button>
          <Button color="danger">Danger</Button>
        </div>

        <div className="flex gap-2 items-center">
          <Button variant="outline" color="success">
            Success
          </Button>
          <Button variant="outline" color="danger">
            Danger
          </Button>
        </div>
      </section>
    </>
  )
}
