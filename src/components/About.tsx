import { Brain, Palette, Database } from 'lucide-react';

const About = () => {
  const skillCategories = [
    {
      icon: Brain,
      title: 'Backend & AI Development',
      skills: ['Python', 'C', 'Java', 'R', 'Object-Oriented Programming', 'AI/Predictive Modeling', 'GitHub', 'Visual Studio']
    },
    {
      icon: Palette,
      title: 'UI/UX & Frontend',
      skills: ['User Experience (UX)', 'User Interface Design', 'Figma', 'Web Development']
    },
    {
      icon: Database,
      title: 'Database & Data',
      skills: ['MySQL', 'SQL', 'Data Structures']
    }
  ];

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-[#1A1A2E] to-[#16213E]">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-6">
          About Me
        </h2>

        <p className="text-lg md:text-xl text-gray-300 text-center max-w-3xl mx-auto mb-16 leading-relaxed">
          I thrive on solving complex problems through elegant solutions. My expertise lies in building
          robust <span className="text-[#34C6EB] font-semibold">Python</span> backends that power intelligent systems,
          while crafting intuitive user interfaces that make complex data accessible and actionable.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div
                key={index}
                className="group relative bg-[#1A1A2E]/50 backdrop-blur-sm border border-[#34C6EB]/20 rounded-2xl p-8 hover:border-[#34C6EB]/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(52,198,235,0.3)]"
              >
                <div className="mb-6 flex justify-center">
                  <div className="p-3 bg-[#34C6EB]/10 rounded-xl group-hover:bg-[#34C6EB]/20 transition-colors">
                    <Icon className="w-10 h-10 text-[#34C6EB]" />
                  </div>
                </div>

                <h3 className="text-xl font-bold text-center mb-6 text-white">
                  {category.title}
                </h3>

                <div className="flex flex-wrap gap-2 justify-center">
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-3 py-1.5 bg-[#34C6EB]/10 text-[#34C6EB] rounded-lg text-sm font-medium border border-[#34C6EB]/20 hover:bg-[#34C6EB]/20 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;
