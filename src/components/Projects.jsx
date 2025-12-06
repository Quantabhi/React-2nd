
const sampleProjects = [
{
title: 'Project One',
desc: 'A short description of the project. Tech: React, Vite, Tailwind',
link: '#'
},
{
title: 'Project Two',
desc: 'Another project description. Tech: Node, Express, MongoDB',
link: 'https://www.youtube.com/watch?v=cfiUTSymtl8&list=RDGMEMPipJmhsMq3GHGrfqf4WIqA&index=3'
}
]


export default function Projects() {
return (
<section id="projects" className="py-12">
<h2 className="text-2xl text-center font-bold mb-6 underline">Projects</h2>
<div className="grid md:grid-cols-2 gap-6">
{sampleProjects.map((p, i) => (
<article key={i} className="bg-white p-6 rounded-lg shadow-sm">
<h3 className="text-xl font-semibold mb-2">{p.title}</h3>
<p className="text-gray-600 mb-4">{p.desc}</p>
<a href={p.link} className="text-blue-600 hover:underline">View project →</a>
</article>
))}
</div>
</section>
)
}