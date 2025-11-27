import { Link } from '@tanstack/react-router'

export function Header() {
  return (
    <header className="flex justify-between items-center p-4 bg-gray-200">
      <p>Tanstack</p>
      <ul className="flex gap-4">
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/about">About</Link>
        </li>
      </ul>
    </header>
  )
}
