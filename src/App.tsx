import React from 'react';
import { 
  Code, 
  BookOpen, 
  GitBranch, 
  Bug, 
  MessageSquare, 
  FolderOpen, 
  Clock, 
  Target,
  Lightbulb,
  Users,
  ArrowRight,
  CheckCircle
} from 'lucide-react';

const tips = [
  {
    id: 1,
    title: "Master the Fundamentals First",
    description: "Start with HTML for structure, CSS for styling, and JavaScript for interactivity. Don't rush to frameworks before understanding the basics.",
    icon: Code,
    color: "bg-blue-500"
  },
  {
    id: 2,
    title: "Build Small Projects Regularly",
    description: "Create simple projects like calculators, to-do apps, or landing pages. Practice is more valuable than just reading tutorials.",
    icon: Target,
    color: "bg-green-500"
  },
  {
    id: 3,
    title: "Learn Version Control Early",
    description: "Start using Git from day one. Create a GitHub account and commit your code regularly. It's essential for collaboration and portfolio building.",
    icon: GitBranch,
    color: "bg-purple-500"
  },
  {
    id: 4,
    title: "Embrace Debugging as Learning",
    description: "Don't fear errors – they're learning opportunities. Use browser dev tools, console.log, and systematic debugging approaches.",
    icon: Bug,
    color: "bg-red-500"
  },
  {
    id: 5,
    title: "Seek Feedback and Code Reviews",
    description: "Share your code with mentors, peers, or online communities. Fresh eyes can spot improvements and teach best practices.",
    icon: MessageSquare,
    color: "bg-indigo-500"
  },
  {
    id: 6,
    title: "Build and Maintain Your Portfolio",
    description: "Create a personal website showcasing your best projects. Keep it updated and include project descriptions and technologies used.",
    icon: FolderOpen,
    color: "bg-orange-500"
  },
  {
    id: 7,
    title: "Read Documentation and Source Code",
    description: "Get comfortable reading official docs and exploring well-written codebases. It's how you'll learn advanced techniques.",
    icon: BookOpen,
    color: "bg-teal-500"
  },
  {
    id: 8,
    title: "Join Developer Communities",
    description: "Connect with other developers through Discord, Reddit, or local meetups. Learning becomes easier with peer support.",
    icon: Users,
    color: "bg-pink-500"
  },
  {
    id: 9,
    title: "Practice Time Management",
    description: "Set realistic goals and break large projects into smaller tasks. Consistent daily practice beats weekend coding marathons.",
    icon: Clock,
    color: "bg-cyan-500"
  },
  {
    id: 10,
    title: "Stay Curious and Keep Learning",
    description: "Technology evolves rapidly. Follow blogs, YouTube channels, and podcasts. Curiosity and continuous learning are your best assets.",
    icon: Lightbulb,
    color: "bg-yellow-500"
  }
];

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <header className="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center bg-blue-500/20 px-4 py-2 rounded-full text-sm font-medium mb-6 backdrop-blur-sm">
              <Code className="w-4 h-4 mr-2" />
              From DUT Labs Mentoring Experience
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Tips for Students Learning
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400">
                Web Development
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-blue-100 mb-8 leading-relaxed max-w-3xl mx-auto">
              Practical advice and proven strategies to accelerate your journey from beginner to confident developer. 
              Based on real mentoring experiences helping students succeed.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <div className="flex items-center text-blue-200">
                <CheckCircle className="w-5 h-5 mr-2 text-green-400" />
                <span>10 Essential Tips</span>
              </div>
              <div className="flex items-center text-blue-200">
                <CheckCircle className="w-5 h-5 mr-2 text-green-400" />
                <span>Real Mentoring Experience</span>
              </div>
              <div className="flex items-center text-blue-200">
                <CheckCircle className="w-5 h-5 mr-2 text-green-400" />
                <span>Practical Advice</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Wave Separator */}
        <div className="relative">
          <svg className="w-full h-12 text-gray-50" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" opacity=".25" fill="currentColor"></path>
            <path d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z" opacity=".5" fill="currentColor"></path>
            <path d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z" fill="currentColor"></path>
          </svg>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-16">
        {/* Introduction */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Your Roadmap to Web Development Success
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            These tips are distilled from mentoring dozens of students at DUT Labs. 
            Each piece of advice addresses common challenges and proven pathways to becoming a skilled developer.
          </p>
        </div>

        {/* Tips Grid */}
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {tips.map((tip, index) => {
              const IconComponent = tip.icon;
              return (
                <div
                  key={tip.id}
                  className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 overflow-hidden"
                >
                  <div className="p-8">
                    <div className="flex items-start mb-4">
                      <div className={`${tip.color} rounded-xl p-3 mr-4 group-hover:scale-110 transition-transform duration-300`}>
                        <IconComponent className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center mb-2">
                          <span className="text-sm font-semibold text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                            #{tip.id}
                          </span>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                          {tip.title}
                        </h3>
                      </div>
                    </div>
                    
                    <p className="text-gray-600 leading-relaxed mb-4">
                      {tip.description}
                    </p>
                    
                    <div className="flex items-center text-sm text-blue-600 font-medium group-hover:text-blue-700 transition-colors duration-300">
                      <span>Learn more</span>
                      <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform duration-300" />
                    </div>
                  </div>
                  
                  {/* Decorative gradient */}
                  <div className={`h-1 ${tip.color} opacity-20 group-hover:opacity-100 transition-opacity duration-300`}></div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Call to Action */}
        <div className="max-w-4xl mx-auto text-center mt-20">
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-3xl p-8 md:p-12 border border-blue-100">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Ready to Start Your Journey?
            </h3>
            <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto">
              Remember, becoming a skilled developer is a marathon, not a sprint. 
              Take these tips one step at a time and celebrate every small victory along the way.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-600">
              <div className="flex items-center">
                <Code className="w-4 h-4 mr-2 text-blue-500" />
                Practice Daily
              </div>
              <div className="flex items-center">
                <Users className="w-4 h-4 mr-2 text-green-500" />
                Join Communities
              </div>
              <div className="flex items-center">
                <Lightbulb className="w-4 h-4 mr-2 text-yellow-500" />
                Stay Curious
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-lg mb-2">
            Created with mentoring experience from <span className="text-white font-semibold">DUT Labs</span>
          </p>
          <p className="text-sm">
            Helping students succeed in their web development journey
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;