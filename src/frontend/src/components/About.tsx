import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { GraduationCap, Users, Award, Sparkles } from 'lucide-react';

export default function About() {
  const { ref, isVisible } = useScrollAnimation();

  const highlights = [
    {
      icon: GraduationCap,
      title: 'Education',
      description: 'BCA Student at KSR College of Arts and Science for Women (2023-2026, Pursuing)',
    },
    {
      icon: Users,
      title: 'Leadership',
      description: 'Organized workshops with 80+ participants and conducted leadership seminars',
    },
    {
      icon: Award,
      title: 'Impact',
      description: 'Leadership seminar with 50+ attendees achieving 90% positive rating',
    },
    {
      icon: Sparkles,
      title: 'Passion',
      description: 'Combining creativity with technology to build innovative solutions',
    },
  ];

  return (
    <section
      id="about"
      ref={ref}
      className={`py-20 bg-section-bg transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-section-title mb-4">About Me</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-accent-1 to-accent-2 mx-auto rounded-full" />
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-card rounded-3xl shadow-xl p-8 md:p-12 mb-12 border border-card-border">
            <p className="text-lg md:text-xl text-card-foreground leading-relaxed text-center">
              I am a dedicated BCA student at <span className="font-semibold text-accent-1">KSR College of Arts and Science for Women</span>, 
              currently pursuing my degree from 2023 to 2026. With a strong foundation in both technical and creative domains, 
              I bring together the best of both worlds to create meaningful digital experiences.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {highlights.map((item, index) => (
              <div
                key={index}
                className="bg-card rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-card-border"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-accent-1 to-accent-2 rounded-xl flex items-center justify-center">
                    <item.icon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-card-foreground mb-2">{item.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
