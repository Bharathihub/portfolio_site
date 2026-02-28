const skills = [
  {
    category: 'Frontend',
    items: ['React.js', 'JavaScript', 'Modern CSS', 'HTML5', 'Responsive Design', 'UI/UX'],
  },
  {
    category: 'Backend',
    items: ['Flask', 'Python', 'SQL', 'REST APIs', 'Computer Vision', 'MediaPipe'],
  },
  {
    category: 'AI & Machine Learning',
    items: ['Machine Learning', 'Python ML Libraries', 'Data Analysis', 'Model Training', 'AI Integration', 'Predictive Analytics'],
  },
  {
    category: 'Tools & Platforms',
    items: ['VS Code'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-900 transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Skills & Expertise
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            A comprehensive overview of my technical and professional skills
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skills.map((skillGroup, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-700 rounded-lg p-8 shadow-lg hover:shadow-xl transition-shadow"
            >
              <h3 className="text-2xl font-bold mb-6 text-blue-600 dark:text-blue-400">
                {skillGroup.category}
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {skillGroup.items.map((skill, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-600 rounded-lg hover:bg-blue-50 dark:hover:bg-gray-500 transition group cursor-default"
                  >
                    <div className="w-2 h-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full group-hover:scale-150 transition" />
                    <span className="font-medium text-gray-800 dark:text-gray-100">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Progress Bars */}
        <div className="mt-16 bg-white dark:bg-gray-700 rounded-lg p-8 shadow-lg">
          <h3 className="text-2xl font-bold mb-8 text-blue-600 dark:text-blue-400">
            Proficiency Levels
          </h3>
          <div className="space-y-8">
            {[
              { name: 'Python & Flask', level: 90 },
              { name: 'React.js & JavaScript', level: 85 },
              { name: 'Machine Learning', level: 80 },
              { name: 'SQL & Database', level: 85 },
            ].map((skill, index) => (
              <div key={index}>
                <div className="flex justify-between mb-2">
                  <span className="font-semibold text-gray-800 dark:text-gray-100">{skill.name}</span>
                  <span className="text-blue-600 dark:text-blue-400 font-bold">{skill.level}%</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-3 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-blue-600 to-purple-600 h-full rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
