import { useState } from 'react';
import { Mail, Linkedin, Github, Send, CheckCircle } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', message: '' });

      setTimeout(() => {
        setIsSubmitted(false);
      }, 3000);
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-[#1A1A2E] to-[#16213E]">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Get In Touch
          </h2>
          <p className="text-gray-400 text-lg">
            Let's collaborate on building something amazing
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="space-y-6">
            <div className="bg-[#1A1A2E]/50 backdrop-blur-sm border border-[#34C6EB]/20 rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6 text-white">
                Connect With Me
              </h3>

              <div className="space-y-4">
                <a
                  href="mailto:work.anjanasv@gmail.com"
                  className="flex items-center gap-4 p-4 bg-[#34C6EB]/5 rounded-xl border border-[#34C6EB]/20 hover:border-[#34C6EB]/50 hover:bg-[#34C6EB]/10 transition-all group"
                >
                  <div className="p-2 bg-[#34C6EB]/10 rounded-lg group-hover:bg-[#34C6EB]/20 transition-colors">
                    <Mail className="w-6 h-6 text-[#34C6EB]" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Email</p>
                    <p className="text-white font-medium">work.anjanasv@gmail.com</p>
                  </div>
                </a>

                <a
                  href="https://www.linkedin.com/in/anjana-s-v/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 bg-[#34C6EB]/5 rounded-xl border border-[#34C6EB]/20 hover:border-[#34C6EB]/50 hover:bg-[#34C6EB]/10 transition-all group"
                >
                  <div className="p-2 bg-[#34C6EB]/10 rounded-lg group-hover:bg-[#34C6EB]/20 transition-colors">
                    <Linkedin className="w-6 h-6 text-[#34C6EB]" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">LinkedIn</p>
                    <p className="text-white font-medium">linkedin.com/in/anjana-s-v</p>
                  </div>
                </a>

                <a
                  href="https://github.com/Anjana-S-V"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 bg-[#34C6EB]/5 rounded-xl border border-[#34C6EB]/20 hover:border-[#34C6EB]/50 hover:bg-[#34C6EB]/10 transition-all group"
                >
                  <div className="p-2 bg-[#34C6EB]/10 rounded-lg group-hover:bg-[#34C6EB]/20 transition-colors">
                    <Github className="w-6 h-6 text-[#34C6EB]" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">GitHub</p>
                    <p className="text-white font-medium">github.com/Anjana-S-V</p>
                  </div>
                </a>
              </div>
            </div>
          </div>

          <div>
            <form onSubmit={handleSubmit} className="bg-[#1A1A2E]/50 backdrop-blur-sm border border-[#34C6EB]/20 rounded-2xl p-8">
              <div className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('name')}
                    onBlur={() => setFocusedField(null)}
                    required
                    className={`w-full px-4 py-3 bg-[#16213E] border rounded-xl text-white placeholder-gray-500 focus:outline-none transition-all ${
                      focusedField === 'name'
                        ? 'border-[#34C6EB] shadow-[0_0_15px_rgba(52,198,235,0.3)]'
                        : 'border-[#34C6EB]/20'
                    }`}
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField(null)}
                    required
                    className={`w-full px-4 py-3 bg-[#16213E] border rounded-xl text-white placeholder-gray-500 focus:outline-none transition-all ${
                      focusedField === 'email'
                        ? 'border-[#34C6EB] shadow-[0_0_15px_rgba(52,198,235,0.3)]'
                        : 'border-[#34C6EB]/20'
                    }`}
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('message')}
                    onBlur={() => setFocusedField(null)}
                    required
                    rows={5}
                    className={`w-full px-4 py-3 bg-[#16213E] border rounded-xl text-white placeholder-gray-500 focus:outline-none transition-all resize-none ${
                      focusedField === 'message'
                        ? 'border-[#34C6EB] shadow-[0_0_15px_rgba(52,198,235,0.3)]'
                        : 'border-[#34C6EB]/20'
                    }`}
                    placeholder="Tell me about your project or idea..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting || isSubmitted}
                  className={`w-full py-4 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
                    isSubmitted
                      ? 'bg-green-500 text-white'
                      : 'bg-[#34C6EB] text-[#1A1A2E] hover:bg-[#2BA5C8] hover:shadow-[0_0_25px_rgba(52,198,235,0.5)] active:scale-95'
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-[#1A1A2E]/30 border-t-[#1A1A2E] rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : isSubmitted ? (
                    <>
                      <CheckCircle className="w-5 h-5" />
                      Message Sent!
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Send Message
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-500 text-sm">
            © 2025 Anjana S V. Built with passion using React & Tailwind CSS.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
