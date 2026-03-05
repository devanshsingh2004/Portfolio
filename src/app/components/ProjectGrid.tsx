import { getRepos } from "@/lib/github";
import ProjectCard from "./ProjectCard";

export default async function ProjectGrid() {
    const repos = await getRepos("devanshsingh2004"); // Updated username

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {repos.map((repo) => (
                <ProjectCard key={repo.id} repo={repo} />
            ))}
        </div>
    );
}
