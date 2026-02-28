import { Mail, Phone, MapPin } from 'lucide-react'

export default function Page1() {
  return (
    <div className="w-full max-w-7xl mx-auto">
      {/* Title */}
      <h1 className="text-4xl md:text-5xl font-bold text-center mb-12">
        Portfolio
      </h1>

      {/* Two Cards Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Card - Contact Details (1 column) */}
        <div className="lg:col-span-1 bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 shadow-2xl">
          <div className="text-center mb-8">
            <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-4xl">
              👨‍💻
            </div>
            <h2 className="text-3xl font-bold mb-2">Bharathi</h2>
            <p className="text-xl text-blue-300">Full Stack Developer</p>
          </div>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <Mail className="text-blue-400 flex-shrink-0 mt-1" size={20} />
              <div>
                <p className="text-sm text-gray-400 uppercase mb-1">Email</p>
                <p className="text-white text-sm">contact@johndoe.dev</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Phone className="text-blue-400 flex-shrink-0 mt-1" size={20} />
              <div>
                <p className="text-sm text-gray-400 uppercase mb-1">Phone</p>
                <p className="text-white text-sm">+1 (555) 123-4567</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <MapPin className="text-blue-400 flex-shrink-0 mt-1" size={20} />
              <div>
                <p className="text-sm text-gray-400 uppercase mb-1">Location</p>
                <p className="text-white text-sm">India</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Card - About Me & Education (2 columns) */}
        <div className="lg:col-span-2 bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 shadow-2xl">
          {/* About Me */}
          <div className="mb-8">
            <h3 className="text-2xl font-bold mb-4 text-blue-300">About Me</h3>
            <p className="text-gray-300 leading-relaxed">
              I'm a full-stack developer passionate about creating beautiful and functional web applications 
              with modern technologies. With expertise in AI/ML and full-stack development, I specialize in 
              building intelligent systems that solve real-world problems. My focus is on delivering clean, 
              efficient code and creating seamless user experiences.
            </p>
          </div>

          {/* Education */}
          <div>
            <h3 className="text-2xl font-bold mb-6 text-blue-300">Education</h3>
            <div className="space-y-4">
              <div className="border-l-2 border-blue-400 pl-4">
                <h4 className="text-lg font-semibold">Master of Engineering</h4>
                <p className="text-blue-300 text-sm mb-2">2024 — 2026</p>
                <p className="text-gray-300 text-sm">
                  Pursuing M.E in Computer Science and Engineering with specialization in Artificial Intelligence 
                  and Advanced Software Development.
                </p>
              </div>

              <div className="border-l-2 border-blue-400 pl-4">
                <h4 className="text-lg font-semibold">Bachelor of Engineering</h4>
                <p className="text-blue-300 text-sm mb-2">2020 — 2024</p>
                <p className="text-gray-300 text-sm">
                  B.E in Computer Science and Engineering with focus on AI/ML and Full Stack Development. 
                  Final year project: AI-Powered Diet Planner using Machine Learning and modern web technologies.
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
