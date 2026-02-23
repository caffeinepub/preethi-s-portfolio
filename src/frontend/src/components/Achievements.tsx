import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Trophy, Award, Users, Mic } from 'lucide-react';

export default function Achievements() {
  const { ref, isVisible } = useScrollAnimation();

  const achievements = [
    {
      icon: Trophy,
      title: '2nd Place - Graphic Designing Expert Competition',
      organization: 'MSME',
      color: 'from-achievement-1-start to-achievement-1-end',
    },
    {
      icon: Award,
      title: 'NPTEL Certification',
      organization: 'Body Language: Key to Professional Success',
      color: 'from-achievement-2-start to-achievement-2-end',
    },
    {
      icon: Mic,
      title: 'Speech Competition Awards',
      organization: 'Multiple recognitions for public speaking excellence',
      color: 'from-achievement-3-start to-achievement-3-end',
    },
    {
      icon: Users,
      title: 'Workshop Organizer',
      organization: 'Organized 2 workshops: "Zero Code to Live App"',
      color: 'from-achievement-4-start to-achievement-4-end',
    },
    {
      icon: Users,
      title: 'Leadership Seminar Conductor',
      organization: '50+ attendees with 90% positive rating',
      color: 'from-achievement-1-start to-achievement-1-end',
    },
  ];

  return (
    <section
      id="achievements"
      ref={ref}
      className={`py-20 bg-background transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-section-title mb-4">Achievements</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-accent-1 to-accent-2 mx-auto rounded-full" />
        </div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className="group bg-card rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-card-border"
            >
              <div className="flex items-start gap-4">
                <div className={`flex-shrink-0 w-14 h-14 bg-gradient-to-br ${achievement.color} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <achievement.icon className="h-7 w-7 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-card-foreground mb-2 group-hover:text-accent-1 transition-colors">
                    {achievement.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {achievement.organization}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
