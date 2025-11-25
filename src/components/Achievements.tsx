import { useEffect, useRef, useState } from 'react';
import { Trophy, Award, Target } from 'lucide-react';

const Achievements = () => {
  const [visibleAchievements, setVisibleAchievements] = useState<Set<number>>(new Set());
  const sectionRef = useRef<HTMLDivElement>(null);

  const achievements = [
    {
      rank: '1st',
      title: 'Genesis Hackathon',
      description: 'First Place Winner',
      year: '2024',
      icon: Trophy,
      color: '#FFD700'
    },
    {
      rank: '2nd',
      title: 'HACKATLY 3.0',
      description: 'Runner Up',
      year: '2024',
      icon: Award,
      color: '#C0C0C0'
    },
    {
      rank: 'Finalist',
      title: 'IIT Madras Shaastra',
      description: 'National Finalist',
      year: '2024',
      icon: Target,
      color: '#CD7F32'
    },
    {
      rank: '7th',
      title: 'InApp Innovate Hackathon',
      description: 'Top 10 Finish',
      year: '2024',
      icon: Trophy,
      color: '#34C6EB'
    },
    {
      rank: 'Finalist',
      title: 'NIT Calicut Hackathon',
      description: 'National Finalist',
      year: '2024',
      icon: Target,
      color: '#34C6EB'
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute('data-index') || '0');
            setTimeout(() => {
              setVisibleAchievements((prev) => new Set(prev).add(index));
            }, index * 150);
          }
        });
      },
      { threshold: 0.2 }
    );

    const elements = sectionRef.current?.querySelectorAll('.achievement-item');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const AnimatedNumber = ({ value, visible }: { value: string; visible: boolean }) => {
    const [displayValue, setDisplayValue] = useState('0');

    useEffect(() => {
      if (!visible) return;

      if (value === '1st' || value === '2nd' || value === '7th') {
        const targetNum = parseInt(value);
        let current = 0;
        const increment = Math.ceil(targetNum / 30);
        const timer = setInterval(() => {
          current += increment;
          if (current >= targetNum) {
            setDisplayValue(value);
            clearInterval(timer);
          } else {
            setDisplayValue(current + (value.includes('st') ? 'st' : value.includes('nd') ? 'nd' : 'th'));
          }
        }, 30);
        return () => clearInterval(timer);
      } else {
        setDisplayValue(value);
      }
    }, [visible, value]);

    return <span>{displayValue}</span>;
  };

  return (
    <section ref={sectionRef} className="py-20 px-4 bg-gradient-to-b from-[#16213E] to-[#1A1A2E]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Achievements
          </h2>
          <p className="text-gray-400 text-lg">
            Competitive Excellence & Recognition
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-[#34C6EB]/50 via-[#34C6EB]/30 to-transparent" />

          <div className="space-y-12">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon;
              const isVisible = visibleAchievements.has(index);
              const isLeft = index % 2 === 0;

              return (
                <div
                  key={index}
                  data-index={index}
                  className={`achievement-item relative flex items-center ${
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  } flex-col gap-8`}
                >
                  <div
                    className={`flex-1 ${isLeft ? 'md:text-right md:pr-12' : 'md:text-left md:pl-12'} text-center transition-all duration-700 ${
                      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                    }`}
                  >
                    <div className={`inline-block bg-[#1A1A2E]/80 backdrop-blur-sm border border-[#34C6EB]/30 rounded-2xl p-6 hover:border-[#34C6EB]/60 transition-all hover:shadow-[0_0_30px_rgba(52,198,235,0.3)]`}>
                      <div className="flex items-center gap-4 mb-3" style={{ justifyContent: isLeft && window.innerWidth >= 768 ? 'flex-end' : 'flex-start' }}>
                        <div className="p-2 bg-[#34C6EB]/10 rounded-lg">
                          <Icon className="w-6 h-6" style={{ color: achievement.color }} />
                        </div>
                        <span className="text-3xl font-bold" style={{ color: achievement.color }}>
                          <AnimatedNumber value={achievement.rank} visible={isVisible} />
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-white mb-2">
                        {achievement.title}
                      </h3>
                      <p className="text-gray-400 mb-2">
                        {achievement.description}
                      </p>
                      <span className="text-[#34C6EB] text-sm font-semibold">
                        {achievement.year}
                      </span>
                    </div>
                  </div>

                  <div className="absolute left-1/2 transform -translate-x-1/2 z-10">
                    <div
                      className={`w-4 h-4 rounded-full border-4 border-[#1A1A2E] transition-all duration-500 ${
                        isVisible ? 'bg-[#34C6EB] scale-100' : 'bg-gray-600 scale-75'
                      }`}
                    />
                  </div>

                  <div className="flex-1 hidden md:block" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
