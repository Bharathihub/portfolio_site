export default function Page2() {
  const projects = [
    {
      title: 'AI-Powered Diet Planner',
      description: 'Final year project: An intelligent diet planning system that uses AI to create personalized meal plans based on user health goals, dietary restrictions, and nutritional requirements.',
      technologies: ['Python', 'Flask', 'React.js', 'SQL', 'Machine Learning', 'TensorFlow'],
      skills: ['AI/ML', 'Full Stack Development', 'Database Design', 'API Development']
    },
    {
      title: 'Hand Tracking Module with OpenCV',
      description: 'Computer vision project that uses OpenCV and MediaPipe to detect and track hand movements in real-time, enabling gesture-based control and interaction.',
      technologies: ['Python', 'OpenCV', 'MediaPipe', 'Computer Vision'],
      skills: ['Computer Vision', 'Real-time Processing', 'Python Programming']
    }
  ]

  return (
    <div className="w-full max-w-6xl mx-auto">
      {/* Title */}
      <h1 className="text-4xl md:text-5xl font-bold text-center mb-12">
        Projects & Skills
      </h1>

      {/* Single Card with Projects */}
      <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 md:p-12 border border-white/20 shadow-2xl">
        
        <div className="space-y-12">
          {projects.map((project, index) => (
            <div key={index} className={`${index > 0 ? 'pt-12 border-t border-white/20' : ''}`}>
              {/* Project Title */}
              <h2 className="text-3xl font-bold mb-4 text-blue-300">{project.title}</h2>
              
              {/* Project Description */}
              <p className="text-gray-300 mb-6 leading-relaxed">{project.description}</p>

              {/* Technologies Used */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-3 text-blue-200">Technologies & Tools</h3>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span 
                      key={tech} 
                      className="px-4 py-2 bg-gradient-to-r from-blue-500/30 to-indigo-500/30 rounded-lg text-sm border border-blue-400/40 font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Skills Demonstrated */}
              <div>
                <h3 className="text-lg font-semibold mb-3 text-blue-200">Skills Demonstrated</h3>
                <div className="flex flex-wrap gap-2">
                  {project.skills.map((skill) => (
                    <span 
                      key={skill} 
                      className="px-4 py-2 bg-white/10 rounded-lg text-sm border border-white/30"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Overall Skills Summary */}
        <div className="mt-12 pt-12 border-t border-white/20">
          <h2 className="text-2xl font-bold mb-6 text-blue-300">Skills</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h3 className="text-lg font-semibold mb-3 text-blue-200">Frontend</h3>
              <ul className="space-y-2 text-gray-300">
                <li>• React.js</li>
                <li>• JavaScript</li>
                <li>• Modern CSS</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-3 text-blue-200">Backend</h3>
              <ul className="space-y-2 text-gray-300">
                <li>• Flask</li>
                <li>• Python</li>
                <li>• SQL</li>
                <li>• REST APIs</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-3 text-blue-200">AI/ML & Tools</h3>
              <ul className="space-y-2 text-gray-300">
                <li>• Machine Learning</li>
                <li>• Computer Vision</li>
                <li>• OpenCV</li>
                <li>• MediaPipe</li>
              </ul>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
