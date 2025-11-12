
import React from 'react';
import { motion } from 'framer-motion';
import Container from '../components/ui/Container';
import { SOLUTION_CATEGORIES } from '../constants';
import { Link } from 'react-router-dom';

const SolutionsPage: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="py-20 bg-black/10"
    >
      <Container>
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 font-poppins">Sản Phẩm & Giải Pháp AI</h1>
          <p className="text-lg text-gray-400">
            Khám phá bộ công cụ AI mạnh mẽ được thiết kế để tự động hóa, tối ưu hóa và phát triển doanh nghiệp của bạn trên mọi lĩnh vực.
          </p>
        </div>
        
        <div className="space-y-20">
          {SOLUTION_CATEGORIES.map((category, catIndex) => (
            <motion.section 
              key={catIndex}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold text-center mb-10 font-poppins bg-gradient-to-r from-tech-green to-white text-transparent bg-clip-text">{category.categoryTitle}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {category.solutions.map((solution, solIndex) => (
                  <motion.div
                    key={solIndex}
                    className="group bg-gray-900/50 border border-gray-800 rounded-2xl p-8 flex flex-col hover:border-tech-green/70 hover:shadow-2xl hover:shadow-tech-green/10 transition-all duration-300 transform hover:-translate-y-2"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.5, delay: solIndex * 0.1 }}
                  >
                    <div className="flex items-start gap-4 mb-4">
                      <div className="p-3 bg-gray-800 rounded-lg text-tech-green">
                        {solution.icon}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white">{solution.title}</h3>
                        <p className="text-gray-400 mt-2 flex-grow">{solution.description}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.section>
          ))}
        </div>
      </Container>
    </motion.div>
  );
};

export default SolutionsPage;