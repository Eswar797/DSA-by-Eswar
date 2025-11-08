import { motion } from 'framer-motion';
import TopicCard from '../components/TopicCard';
import { topics } from '../data/topics';

const Topics = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-extrabold mb-4">
            <span className="gradient-text">Explore DSA Topics</span>
            <span className="block text-xl text-gray-500 mt-2 font-normal">by Eswar</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Dive deep into Data Structures and Algorithms. Select any topic to learn about its concepts, 
            complexity, intuition, and real-world applications.
          </p>
        </motion.div>

        {/* Topics Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {topics.map((topic, index) => (
            <TopicCard key={topic.id} topic={topic} index={index} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-16 p-8 bg-white rounded-xl shadow-lg"
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-3">
            More Topics Coming Soon! 🚀
          </h2>
          <p className="text-gray-600">
            We're constantly adding new topics and improving existing content to help you master DSA.
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Topics;

