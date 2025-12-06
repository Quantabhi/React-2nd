export default function Home() {
    return (
        <section id="about" className="py-16">
<div className="grid md:grid-cols-2 gap-8 items-center">
<div>
<h1 className="text-4xl md:text-5xl font-extrabold mb-4">Hi, I'm Abhijit.</h1>
<p className="text-lg text-gray-600 mb-6">I build web apps using React, Node.js and modern tools. I love solving product problems and learning new tech.</p>
<div className="space-x-3">
<a href="#projects" className="inline-block px-4 py-2 bg-blue-600 text-white rounded-md">See projects</a>
<a href="#contact" className="inline-block px-4 py-2 border rounded-md">Contact me</a>
</div>
</div>
<div className="p-4 bg-white rounded shadow-sm">
<div className="h-48 w-full bg-gray-100 flex items-center justify-center text-gray-400">Profile image</div>
</div>
</div>
</section>
    )
}