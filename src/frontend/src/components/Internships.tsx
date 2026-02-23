import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Briefcase, Calendar } from 'lucide-react';

export default function Internships() {
  const { ref, isVisible } = useScrollAnimation();

  const experiences = [
    {
      role: 'Graphic Design Intern',
      organization: 'CARE Analytics, Chennai',
      duration: 'May - June 2025',
      color: 'from-internship-1-start to-internship-1-end',
    },
    {
      role: '10-week Virtual Internship',
      organization: 'Cybersecurity',
      duration: 'Completed',
      color: 'from-internship-2-start to-internship-2-end',
    },
    {
      role: 'Software Engineering Job Simulation',
      organization: 'Accenture',
      duration: 'Completed',
      color: 'from-internship-3-start to-internship-3-end',
    },
  ];

  return (
    <section
      id="internships"
      ref={ref}
      className={`py-20 bg-section-bg transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-section-title mb-4">
            Internships & Certifications
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-accent-1 to-accent-2 mx-auto rounded-full" />
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          {experiences.map((experience, index) => (
            <div
              key={index}
              className="group bg-card rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-card-border"
            >
              <div className="flex flex-col md:flex-row md:items-center gap-6">
                <div className={`flex-shrink-0 w-16 h-16 bg-gradient-to-br ${experience.color} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <Briefcase className="h-8 w-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-card-foreground mb-2 group-hover:text-accent-1 transition-colors">
                    {experience.role}
                  </h3>
                  <p className="text-lg text-muted-foreground mb-2">{experience.organization}</p>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>{experience.duration}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
