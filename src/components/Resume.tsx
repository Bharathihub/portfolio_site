import { GraduationCap, Briefcase, Mail, Phone, MapPin, Calendar } from 'lucide-react'

export default function Resume() {
  return (
    <section id="resume" className="py-20 bg-white dark:bg-gray-900 transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Profile Card - Sticky */}
          <div className="lg:col-span-1">
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 dark:from-gray-950 dark:to-black rounded-2xl p-8 text-white lg:sticky lg:top-24">
              {/* Profile Image */}
              <div className="w-32 h-32 mx-auto mb-6 rounded-3xl bg-gradient-to-br from-gray-700 to-gray-600 flex items-center justify-center overflow-hidden">
                <span className="text-6xl">👨‍💻</span>
              </div>

              {/* Name & Title */}
              <h2 className="text-2xl font-bold text-center mb-2">Bharathi</h2>
              <p className="text-center text-gray-400 mb-8">Full Stack Developer</p>

              {/* Contact Info */}
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Mail className="text-yellow-500 flex-shrink-0 mt-1" size={20} />
                  <div>
                    <p className="text-xs text-gray-400 uppercase">Email</p>
                    <p className="text-sm break-all">contact@johndoe.dev</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="text-yellow-500 flex-shrink-0 mt-1" size={20} />
                  <div>
                    <p className="text-xs text-gray-400 uppercase">Phone</p>
                    <p className="text-sm">+1 (555) 123-4567</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Calendar className="text-yellow-500 flex-shrink-0 mt-1" size={20} />
                  <div>
                    <p className="text-xs text-gray-400 uppercase">Birthday</p>
                    <p className="text-sm">June 21, 2000</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="text-yellow-500 flex-shrink-0 mt-1" size={20} />
                  <div>
                    <p className="text-xs text-gray-400 uppercase">Location</p>
                    <p className="text-sm">India</p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex justify-center gap-4 mt-8 pt-8 border-t border-gray-700">
                <a href="#" className="w-10 h-10 bg-gray-700 hover:bg-yellow-500 rounded-lg flex items-center justify-center transition">
                  <span className="text-sm">G</span>
                </a>
                <a href="#" className="w-10 h-10 bg-gray-700 hover:bg-yellow-500 rounded-lg flex items-center justify-center transition">
                  <span className="text-sm">L</span>
                </a>
                <a href="#" className="w-10 h-10 bg-gray-700 hover:bg-yellow-500 rounded-lg flex items-center justify-center transition">
                  <span className="text-sm">T</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Content Area - Scrollable */}
          <div className="lg:col-span-2">
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 dark:from-gray-950 dark:to-black rounded-2xl p-8 text-white">
              
              {/* Resume Header */}
              <div className="mb-12">
                <h2 className="text-4xl font-bold mb-2">Resume</h2>
                <div className="w-16 h-1 bg-yellow-500"></div>
              </div>

              {/* Education Section */}
              <div className="mb-12">
                <div className="flex items-center gap-3 mb-6">
                  <GraduationCap className="text-yellow-500" size={28} />
                  <h3 className="text-2xl font-bold">Education</h3>
                </div>

                <div className="space-y-6 ml-11">
                  {/* Education Item */}
                  <div className="relative pl-6 border-l-2 border-gray-700">
                    <div className="absolute -left-2 top-0 w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <h4 className="text-xl font-semibold mb-1">Bachelor of Technology</h4>
                    <p className="text-yellow-500 text-sm mb-2">2020 — 2024</p>
                    <p className="text-gray-400">
                      Completed B.Tech in Computer Science with focus on AI/ML and Full Stack Development. 
                      Final year project: AI-Powered Diet Planner using Machine Learning and modern web technologies.
                    </p>
                  </div>

                  <div className="relative pl-6 border-l-2 border-gray-700">
                    <div className="absolute -left-2 top-0 w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <h4 className="text-xl font-semibold mb-1">Higher Secondary Education</h4>
                    <p className="text-yellow-500 text-sm mb-2">2018 — 2020</p>
                    <p className="text-gray-400">
                      Completed higher secondary education with specialization in Computer Science and Mathematics.
                    </p>
                  </div>
                </div>
              </div>

              {/* Experience Section */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <Briefcase className="text-yellow-500" size={28} />
                  <h3 className="text-2xl font-bold">Experience</h3>
                </div>

                <div className="space-y-6 ml-11">
                  {/* Experience Item */}
                  <div className="relative pl-6 border-l-2 border-gray-700">
                    <div className="absolute -left-2 top-0 w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <h4 className="text-xl font-semibold mb-1">Full Stack Developer Intern</h4>
                    <p className="text-yellow-500 text-sm mb-2">2024 — Present</p>
                    <p className="text-gray-400">
                      Working on developing modern web applications using React, TypeScript, Flask, and Python. 
                      Building responsive user interfaces and implementing backend APIs with database integration.
                    </p>
                  </div>

                  <div className="relative pl-6 border-l-2 border-gray-700">
                    <div className="absolute -left-2 top-0 w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <h4 className="text-xl font-semibold mb-1">AI/ML Project Developer</h4>
                    <p className="text-yellow-500 text-sm mb-2">2023 — 2024</p>
                    <p className="text-gray-400">
                      Developed AI-Powered Diet Planner as final year project. Implemented machine learning algorithms 
                      for personalized meal recommendations using Python, Flask, React.js, and SQL database.
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
