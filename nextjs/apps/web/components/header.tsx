import Link from 'next/link'

export function Header() {
  return (
    <header className="flex items-center justify-between bg-gray-300 p-4">
      <h1 className="text-lg font-bold">NextJS</h1>
      <nav className="flex gap-4">
        <Link href="/" className="text-blue-500 hover:underline">
          Home
        </Link>
        <Link href="/about" className="text-blue-500 hover:underline">
          About
        </Link>
      </nav>
    </header>
  )
}
