
export default function Navbar() {
return (
<header className="bg-white shadow-sm">
<div className="container mx-auto px-4 py-4 flex items-center justify-between">
<span className="text-xl font-bold tracking-wide">Portfolio</span>
<nav className="space-x-4 text-sm">
<a href="#about" className="hover:underline">About</a>
<a href="#projects" className="hover:underline">Projects</a>
<a href="#contact" className="hover:underline">Contact</a>
</nav>
</div>
</header>
)
}