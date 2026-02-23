import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Code, Database, Palette } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

export default function Skills() {
  const { ref, isVisible } = useScrollAnimation();

  const skillCategories = [
    {
      icon: Code,
      title: 'Programming',
      color: 'from-skill-prog-1 to-skill-prog-2',
      skills: [
        { name: 'HTML', level: 90 },
        { name: 'R Programming', level: 75 },
      ],
    },
    {
      icon: Database,
      title: 'Database',
      color: 'from-skill-db-1 to-skill-db-2',
      skills: [
        { name: 'MySQL', level: 85 },
        { name: 'MongoDB', level: 80 },
      ],
    },
    {
      icon: Palette,
      title: 'Design & Tools',
      color: 'from-skill-design-1 to-skill-design-2',
      skills: [
        { name: 'Graphic Designing', level: 95 },
        { name: 'UI/UX Designing', level: 90 },
        { name: 'AI/Automation Tools', level: 85 },
        { name: 'Software Testing', level: 75 },
      ],
    },
  ];

  return (
    <section
      id="skills"
      ref={ref}
      className={`py-20 bg-background transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-section-title mb-4">Skills & Expertise</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-accent-1 to-accent-2 mx-auto rounded-full" />
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-card rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-card-border"
            >
              <div className="flex flex-col items-center mb-6">
                <div className={`w-16 h-16 bg-gradient-to-br ${category.color} rounded-2xl flex items-center justify-center mb-4 shadow-lg`}>
                  <category.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-card-foreground">{category.title}</h3>
              </div>

              <div className="space-y-6">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-semibold text-card-foreground">{skill.name}</span>
                      <span className="text-sm font-bold text-muted-foreground">{skill.level}%</span>
                    </div>
                    <Progress value={skill.level} className="h-2" />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
