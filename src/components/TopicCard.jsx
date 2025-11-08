import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const TopicCard = ({ topic, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
      className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100"
    >
      <div className="p-6">
        <h3 className="text-2xl font-bold text-gray-800 mb-3">
          {topic.name}
        </h3>
        <p className="text-gray-600 mb-6 line-clamp-3">
          {topic.description}
        </p>
        <Link
          to={`/topic/${topic.id}`}
          className="inline-block px-6 py-3 bg-gradient-to-r from-primary-600 to-primary-700 text-white font-semibold rounded-lg hover:from-primary-700 hover:to-primary-800 transition-all duration-200 transform hover:scale-105"
        >
          View Topic
        </Link>
      </div>
      <div className="h-2 bg-gradient-to-r from-primary-500 to-purple-600"></div>
    </motion.div>
  );
};

export default TopicCard;

