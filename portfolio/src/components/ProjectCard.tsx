import { Link } from 'react-router-dom';

export { Link } from 'react-router-dom';

interface Project {
  number: string;
  title: string;
  category: string;
  description: string;
  image: string;
  highlight?: boolean;
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article
        className={`group relative flex flex-col justify-between p-6 border transition-all duration-300 ${
          project.highlight
            ? "bg-brand-yellow text-neutral-ink border-neutral-ink"
            : "bg-neutral-muted text-neutral-cream border-neutral-cream/15 hover:border-brand-neon"
        }`}
      >
      <Link to={`/projetos/${project.number}`} className="no-underline">
        <div className="flex justify-between items-start mb-8 font-mono text-xs">
          <span>{project.number}</span>
          <span className={project.highlight ? "text-brand-crimson font-bold" : "text-brand-neon"}>
            {project.category}
          </span>
        </div>

        <div className="my-6 overflow-hidden aspect-video bg-neutral-ink">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
          />
        </div>

        <div>
          <h3 className="font-display text-3xl uppercase tracking-tight mb-2">
            {project.title}
          </h3>
          <p className={`text-sm ${project.highlight ? "text-neutral-ink/80" : "text-neutral-cream/70"}`}>
            {project.description}
          </p>
        </div>

        <div className="mt-6 flex justify-end">
          <span
            className={`w-10 h-10 flex items-center justify-center font-bold text-lg transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 ${
              project.highlight
                ? "bg-neutral-ink text-brand-neon"
                : "bg-brand-neon text-neutral-ink"
            }`}
          >
            ↗
          </span>
        </div>
      </Link>
    </article>
  );
}