import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Users, Globe, MessageSquare } from 'lucide-react';

export default function Leadership() {
  const { ref, isVisible } = useScrollAnimation();

  const activities = [
    {
      icon: Users,
      title: 'Model United Nations (MUN) Club',
      description: 'Active member contributing to diplomatic discussions and global awareness',
    },
    {
      icon: Globe,
      title: 'Delegate of Canada',
      description: 'Represented Canada at Intra-college MUN conference',
    },
    {
      icon: MessageSquare,
      title: 'Global Trade Debates',
      description: 'Participated in debates on international trade issues and economic policies',
    },
  ];

  return (
    <section
      id="leadership"
      ref={ref}
      className={`py-20 bg-background transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-section-title mb-4">
            Leadership & Membership
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-accent-1 to-accent-2 mx-auto rounded-full" />
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="bg-card rounded-3xl p-8 md:p-12 shadow-xl border border-card-border">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {activities.map((activity, index) => (
                <div
                  key={index}
                  className="text-center space-y-4 group"
                >
                  <div className="w-20 h-20 bg-gradient-to-br from-leadership-start to-leadership-end rounded-2xl flex items-center justify-center mx-auto shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <activity.icon className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-card-foreground group-hover:text-accent-1 transition-colors">
                    {activity.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {activity.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
