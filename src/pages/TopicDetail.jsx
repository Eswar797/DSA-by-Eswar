import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { topics } from '../data/topics';
import { useEffect } from 'react';

const TopicDetail = () => {
  const { id } = useParams();
  const topic = topics.find(t => t.id === parseInt(id));

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!topic) {
    return <Navigate to="/topics" replace />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Sticky Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="sticky top-16 bg-white/95 backdrop-blur-sm shadow-md z-40 py-4"
      >
        <div className="container mx-auto px-4">
          <Link
            to="/topics"
            className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium transition-colors duration-200"
          >
            <span className="mr-2">←</span> Back to Topics
          </Link>
        </div>
      </motion.div>

      <div className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          {/* Topic Title */}
          <div className="mb-8">
            <h1 className="text-5xl md:text-6xl font-extrabold mb-4">
              <span className="gradient-text">{topic.name}</span>
            </h1>
            <p className="text-xl text-gray-700 leading-relaxed">
              {topic.description}
            </p>
          </div>

          {/* Main Content */}
          <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-4 flex items-center">
              <span className="mr-3">📖</span> Overview
            </h2>
            <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-4">
              {topic.content.split('\n\n').map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Complexity Section */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 border-2 border-blue-200"
            >
              <h3 className="text-2xl font-bold text-blue-900 mb-3 flex items-center">
                <span className="mr-2">⏱️</span> Time Complexity
              </h3>
              <p className="text-blue-800 font-mono text-lg">
                {topic.time_complexity}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6 border-2 border-purple-200"
            >
              <h3 className="text-2xl font-bold text-purple-900 mb-3 flex items-center">
                <span className="mr-2">💾</span> Space Complexity
              </h3>
              <p className="text-purple-800 font-mono text-lg">
                {topic.space_complexity}
              </p>
            </motion.div>
          </div>

          {/* Intuition Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-white rounded-xl shadow-lg p-8 mb-8"
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-4 flex items-center">
              <span className="mr-3">💡</span> Intuition Behind the Concept
            </h2>
            <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-4">
              {topic.intuition.split('\n\n').map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          {/* Real-World Example Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="bg-white rounded-xl shadow-lg p-8 mb-8"
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-4 flex items-center">
              <span className="mr-3">🌍</span> Real-World Analogy
            </h2>
            <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-4">
              {topic.real_world_example.split('\n\n').map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          {/* Practice Questions Section */}
          {topic.questions && topic.questions.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="bg-white rounded-xl shadow-lg p-8 mb-8"
            >
              <h2 className="text-3xl font-bold text-gray-800 mb-4 flex items-center">
                <span className="mr-3">💻</span> Must-Do Practice Questions
              </h2>
              <p className="text-gray-600 mb-6">
                Master these {topic.questions.length} carefully curated problems to ace any interview. 
                These questions cover all essential patterns and concepts.
              </p>
              
              <div className="space-y-4">
                {topic.questions.map((question, index) => (
                  <motion.a
                    key={index}
                    href={question.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.7 + index * 0.05 }}
                    className="block p-4 rounded-lg border-2 border-gray-200 hover:border-primary-400 hover:shadow-md transition-all duration-200 group"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-gray-400 font-semibold text-sm">
                            #{index + 1}
                          </span>
                          <h3 className="text-lg font-semibold text-gray-800 group-hover:text-primary-600 transition-colors">
                            {question.title}
                          </h3>
                        </div>
                        <p className="text-gray-600 text-sm leading-relaxed">
                          {question.description}
                        </p>
                      </div>
                      <div className="flex-shrink-0">
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                            question.difficulty === 'Easy'
                              ? 'bg-green-100 text-green-700'
                              : question.difficulty === 'Medium'
                              ? 'bg-yellow-100 text-yellow-700'
                              : 'bg-red-100 text-red-700'
                          }`}
                        >
                          {question.difficulty}
                        </span>
                      </div>
                    </div>
                    <div className="mt-2 flex items-center text-xs text-gray-500">
                      <span>🔗 Click to solve on LeetCode</span>
                      <span className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity">
                        →
                      </span>
                    </div>
                  </motion.a>
                ))}
              </div>

              {/* Summary Stats */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="flex flex-wrap gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-green-500"></span>
                    <span className="text-gray-600">
                      {topic.questions.filter(q => q.difficulty === 'Easy').length} Easy
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
                    <span className="text-gray-600">
                      {topic.questions.filter(q => q.difficulty === 'Medium').length} Medium
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-500"></span>
                    <span className="text-gray-600">
                      {topic.questions.filter(q => q.difficulty === 'Hard').length} Hard
                    </span>
                  </div>
                  <div className="ml-auto text-primary-600 font-semibold">
                    {topic.questions.length} Total Questions
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="flex justify-between items-center pt-8 border-t border-gray-200"
          >
            <Link
              to="/topics"
              className="px-6 py-3 bg-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-300 transition-colors duration-200"
            >
              ← All Topics
            </Link>
            
            {parseInt(id) < topics.length && (
              <Link
                to={`/topic/${parseInt(id) + 1}`}
                className="px-6 py-3 bg-gradient-to-r from-primary-600 to-purple-600 text-white font-semibold rounded-lg hover:from-primary-700 hover:to-purple-700 transition-all duration-200"
              >
                Next Topic →
              </Link>
            )}
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default TopicDetail;

