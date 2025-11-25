import { useEffect, useRef } from 'react';
import { Code2 } from 'lucide-react';

const Hero = () => {
  const backgroundRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const background = backgroundRef.current;
    if (!background) return;

    const codeSnippets = [
      'def analyze_data():',
      'import numpy as np',
      'class AIModel:',
      'return predictions',
      'if __name__ == "__main__":',
      'for item in dataset:',
      'with open(file) as f:',
      'model.fit(X_train, y_train)',
      'df = pd.DataFrame(data)',
      'plt.plot(x, y)',
    ];

    const createCodeLine = () => {
      const line = document.createElement('div');
      line.className = 'code-line absolute text-[#34C6EB] opacity-20 font-mono text-sm whitespace-nowrap';
      line.textContent = codeSnippets[Math.floor(Math.random() * codeSnippets.length)];
      line.style.left = `${Math.random() * 100}%`;
      line.style.top = '-20px';
      line.style.filter = 'blur(1px)';
      background.appendChild(line);

      const duration = 8000 + Math.random() * 4000;
      const animation = line.animate(
        [
          { transform: 'translateY(0px)', opacity: 0.2 },
          { transform: `translateY(${window.innerHeight + 100}px)`, opacity: 0 }
        ],
        {
          duration,
          easing: 'linear'
        }
      );

      animation.onfinish = () => {
        line.remove();
      };
    };

    const interval = setInterval(createCodeLine, 400);

    return () => {
      clearInterval(interval);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div ref={backgroundRef} className="absolute inset-0 overflow-hidden pointer-events-none" />

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <div className="snap-animation">
          <div className="mb-6 flex justify-center">
            <div className="p-4 bg-[#34C6EB]/10 rounded-2xl border border-[#34C6EB]/20 backdrop-blur-sm">
              <Code2 className="w-16 h-16 text-[#34C6EB]" />
            </div>
          </div>

          <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold mb-4 tracking-tight">
            Anjana S V
          </h1>

          <p className="text-2xl md:text-3xl text-[#34C6EB] font-light mb-6 tracking-wide">
            Driven by Curiosity, Defined by Creation
          </p>

          <div className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto space-y-2">
            <p className="font-medium text-gray-300">
              <span className="text-[#34C6EB]">Python</span> Developer & UX Designer
            </p>
            <p>
              Focused on AI-Integrated, Modular Systems
            </p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-[#34C6EB]/30 rounded-full flex justify-center">
          <div className="w-1.5 h-3 bg-[#34C6EB] rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
