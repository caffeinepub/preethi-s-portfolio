import { useState } from 'react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, Filter } from 'lucide-react';

type ProjectCategory = 'All' | 'Web Application' | 'Website' | 'Automation';

export default function Projects() {
  const { ref, isVisible } = useScrollAnimation();
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('All');

  const projects = [
    {
      title: 'Web Application for Digitizing Construction Worker Data',
      description: 'A comprehensive solution for managing construction worker information with secure storage and fast search capabilities, replacing traditional paper documentation systems.',
      category: 'Web Application' as ProjectCategory,
      tags: ['Data Management', 'Security', 'Search'],
      gradient: 'from-project-1-start to-project-1-end',
    },
    {
      title: 'Food Delivery Website',
      description: 'Professional food delivery platform built using Antigravity AI Tool, featuring an intuitive UI and structured layout for seamless user experience.',
      category: 'Website' as ProjectCategory,
      tags: ['AI Tools', 'UI Design', 'E-commerce'],
      gradient: 'from-project-2-start to-project-2-end',
    },
    {
      title: 'Google Forms Automation',
      description: 'Automated workflow solution using App Script Tool to streamline form processing, data collection, and response management.',
      category: 'Automation' as ProjectCategory,
      tags: ['App Script', 'Automation', 'Productivity'],
      gradient: 'from-project-3-start to-project-3-end',
    },
  ];

  const filters: ProjectCategory[] = ['All', 'Web Application', 'Website', 'Automation'];

  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <section
      id="projects"
      ref={ref}
      className={`py-20 bg-section-bg transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-section-title mb-4">Projects</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-accent-1 to-accent-2 mx-auto rounded-full" />
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <Filter className="h-5 w-5 text-muted-foreground self-center" />
          {filters.map((filter) => (
            <Button
              key={filter}
              variant={activeFilter === filter ? 'default' : 'outline'}
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full px-6 ${
                activeFilter === filter
                  ? 'bg-gradient-to-r from-accent-1 to-accent-2 text-white hover:opacity-90'
                  : 'hover:bg-accent hover:text-accent-foreground'
              }`}
            >
              {filter}
            </Button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={index}
              className="group bg-card rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 border border-card-border"
            >
              <div className={`h-48 bg-gradient-to-br ${project.gradient} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, tagIndex) => (
                      <Badge key={tagIndex} variant="secondary" className="bg-white/90 text-foreground">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-card-foreground mb-3 group-hover:text-accent-1 transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {project.description}
                </p>
                <Button
                  variant="outline"
                  className="w-full rounded-full group-hover:bg-gradient-to-r group-hover:from-accent-1 group-hover:to-accent-2 group-hover:text-white group-hover:border-transparent transition-all duration-300"
                >
                  View Details
                  <ExternalLink className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
