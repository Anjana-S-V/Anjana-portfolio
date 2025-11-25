import { Award, Brain, Sparkles, Code, LineChart } from 'lucide-react';

const Certifications = () => {
  const certifications = [
    {
      icon: Brain,
      title: 'Artificial Intelligence',
      issuer: 'Industry Certification',
      color: '#34C6EB'
    },
    {
      icon: Sparkles,
      title: 'Generative AI',
      issuer: 'Professional Development',
      color: '#34C6EB'
    },
    {
      icon: LineChart,
      title: 'Data Science',
      issuer: 'Analytics Certification',
      color: '#34C6EB'
    },
    {
      icon: Code,
      title: 'Python Programming',
      issuer: 'Advanced Level',
      color: '#34C6EB'
    },
    {
      icon: Award,
      title: 'UX Design',
      issuer: 'Design Excellence',
      color: '#34C6EB'
    }
  ];

  return (
    <section className="py-20 px-4 bg-[#1A1A2E]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Certifications
          </h2>
          <p className="text-gray-400 text-lg">
            Continuous Learning & Skill Development
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {certifications.map((cert, index) => {
            const Icon = cert.icon;
            return (
              <div
                key={index}
                className="group relative bg-gradient-to-br from-[#1A1A2E] to-[#16213E] border border-[#34C6EB]/20 rounded-2xl p-6 hover:border-[#34C6EB]/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_0_40px_rgba(52,198,235,0.25)] overflow-hidden"
              >
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: 'linear-gradient(135deg, transparent 0%, rgba(52,198,235,0.1) 50%, transparent 100%)',
                    backgroundSize: '200% 200%',
                    animation: 'shimmer 3s infinite'
                  }}
                />

                <div className="relative z-10">
                  <div className="mb-4 flex justify-center">
                    <div className="p-4 bg-[#34C6EB]/10 rounded-xl group-hover:bg-[#34C6EB]/20 transition-all group-hover:scale-110 duration-300">
                      <Icon className="w-10 h-10 text-[#34C6EB]" />
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-center mb-2 text-white">
                    {cert.title}
                  </h3>

                  <p className="text-sm text-gray-400 text-center">
                    {cert.issuer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @keyframes shimmer {
          0% {
            background-position: 200% 50%;
          }
          100% {
            background-position: -200% 50%;
          }
        }
      `}</style>
    </section>
  );
};

export default Certifications;
