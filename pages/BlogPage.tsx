
import React from 'react';
import { motion } from 'framer-motion';
import Container from '../components/ui/Container';
import { Calendar, Clock, User } from 'lucide-react';
import { BLOG_POSTS } from '../constants';

const BlogPage: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="py-20 bg-black/10"
    >
      <Container>
        <h1 className="text-4xl md:text-5xl font-extrabold text-center mb-4 font-poppins">AI Insights</h1>
        <p className="text-center text-gray-400 max-w-2xl mx-auto mb-16">
          Cập nhật những kiến thức, xu hướng và câu chuyện mới nhất từ thế giới Trí tuệ Nhân tạo.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {BLOG_POSTS.map((post, index) => (
                <motion.div
                    key={index}
                    className="bg-gray-900/50 rounded-2xl overflow-hidden group border border-gray-800 hover:border-tech-green/50 transition-all"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                    <img src={post.imageUrl} alt={post.title} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" />
                    <div className="p-6">
                        <p className="text-sm text-tech-green font-semibold mb-2">{post.category}</p>
                        <h3 className="text-xl font-bold text-white mb-4 h-20">{post.title}</h3>
                        <div className="flex items-center text-xs text-gray-400 gap-4">
                            <span className="flex items-center gap-1.5"><User className="w-3 h-3" /> {post.author}</span>
                            <span className="flex items-center gap-1.5"><Calendar className="w-3 h-3" /> {post.date}</span>
                            <span className="flex items-center gap-1.5"><Clock className="w-3 h-3" /> {post.readTime}</span>
                        </div>
                    </div>
                </motion.div>
            ))}
        </div>
      </Container>
    </motion.div>
  );
};

export default BlogPage;