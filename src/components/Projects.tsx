import { useState } from 'react';
import { Heart, Wheat, Leaf, Gauge } from 'lucide-react';

const Projects = () => {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const projects = [
    {
      icon: Heart,
      title: 'MediBharat',
      description: 'Comprehensive healthcare platform using AI for medical records and virtual consultations',
      tech: ['Python', 'AI/ML', 'UX Design', 'SQL', 'OOP'],
      uxRationale: 'Simplified complex medical data into intuitive dashboards, enabling healthcare providers to make quick, informed decisions while maintaining HIPAA compliance.',
      gradient: 'from-red-500/20 to-pink-500/20'
    },
    {
      icon: Wheat,
      title: 'Malnourishment Tracking App',
      description: 'AI-driven system for detecting and monitoring child malnutrition using predictive analytics and real-time data',
      tech: ['Python', 'AI/Predictive Modeling', 'UX Design', 'Data Structures'],
      uxRationale: 'Transformed statistical predictions into actionable insights with color-coded alerts, making nutritional intervention accessible to field workers with minimal training.',
      gradient: 'from-orange-500/20 to-yellow-500/20'
    },
    {
      icon: Leaf,
      title: 'Smart Agricultural Monitoring System (SAMS)',
      description: 'Data-driven platform for optimizing crop yield through AI analytics, sensors, and predictive modeling',
      tech: ['Python', 'Data Analysis', 'AI/ML', 'UX Design'],
      uxRationale: 'Converted sensor data streams and weather patterns into farmer-friendly recommendations, bridging the gap between complex agricultural science and practical farm management.',
      gradient: 'from-green-500/20 to-emerald-500/20'
    },
    {
      icon: Gauge,
      title: 'Methane Emission Tracking',
      description: 'NASA Hackathon project analyzing global methane emissions, providing real-time data insights',
      tech: ['Python', 'Data Analysis', 'SQL', 'GitHub'],
      uxRationale: 'Visualized massive environmental datasets through interactive maps and trend graphs, making climate data comprehensible for policy makers and researchers.',
      gradient: 'from-blue-500/20 to-cyan-500/20'
    }
  ];

  return (
    <section className="py-20 px-4 bg-[#1A1A2E]">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-6">
          Featured Projects
        </h2>
        <p className="text-center text-gray-400 mb-16 text-lg">
          UX Case Studies: Simplifying Complexity
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <div
                key={index}
                className="group relative perspective-1000"
                onMouseEnter={() => setHoveredProject(index)}
                onMouseLeave={() => setHoveredProject(null)}
              >
                <div
                  className={`relative bg-gradient-to-br ${project.gradient} backdrop-blur-sm border border-[#34C6EB]/20 rounded-2xl p-8 transition-all duration-500 hover:border-[#34C6EB]/50 hover:shadow-[0_0_40px_rgba(52,198,235,0.2)]`}
                  style={{
                    transform: hoveredProject === index
                      ? 'rotateX(5deg) rotateY(5deg) scale(1.02)'
                      : 'rotateX(0deg) rotateY(0deg) scale(1)',
                    transformStyle: 'preserve-3d'
                  }}
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className="p-3 bg-[#34C6EB]/10 rounded-xl group-hover:bg-[#34C6EB]/20 transition-colors">
                      <Icon className="w-8 h-8 text-[#34C6EB]" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold mb-2 text-white">
                        {project.title}
                      </h3>
                      <p className="text-gray-300 leading-relaxed">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-[#1A1A2E]/50 text-[#34C6EB] rounded-lg text-sm font-medium border border-[#34C6EB]/30"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div
                    className={`overflow-hidden transition-all duration-500 ${
                      hoveredProject === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="pt-4 border-t border-[#34C6EB]/20">
                      <p className="text-sm font-semibold text-[#34C6EB] mb-2">
                        UX Design Rationale:
                      </p>
                      <p className="text-gray-300 text-sm leading-relaxed">
                        {project.uxRationale}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
