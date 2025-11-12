
import React from 'react';
import { motion } from 'framer-motion';
import Container from '../components/ui/Container';
import RotatingTextPill from '../components/ui/RotatingTextPill';
import { Building, BookOpen, ShoppingCart, BarChart, Download } from 'lucide-react';

const industries = [
    { name: 'Bất động sản', icon: Building, description: 'Tự động hóa tìm kiếm khách hàng tiềm năng, chăm sóc và chốt sales.' },
    { name: 'Giáo dục', icon: BookOpen, description: 'Cá nhân hóa lộ trình học tập, tự động hóa tuyển sinh và quản lý học viên.' },
    { name: 'Thương mại điện tử', icon: ShoppingCart, description: 'Tăng tỷ lệ chuyển đổi với gợi ý sản phẩm thông minh và chatbot 24/7.' },
    { name: 'Tài chính - Ngân hàng', icon: BarChart, description: 'AI thẩm định tín dụng, chống gian lận và tư vấn tài chính cá nhân.' },
];

const ForBusinessPage: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="py-20"
    >
      <Container>
        <div className="text-center max-w-4xl mx-auto mb-16">
            <RotatingTextPill
              staticText="Giải pháp AI cho"
              rotating={[ 'Bất động sản', 'Giáo dục', 'TMĐT', 'Tài chính' ]}
              className="justify-center mb-6"
            />
            <p className="text-lg text-gray-400">
              Chúng tôi cung cấp các giải pháp AI chuyên sâu, được "may đo" để giải quyết những thách thức đặc thù của từng ngành, giúp doanh nghiệp bứt phá và dẫn đầu.
            </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-20">
            {industries.map((industry, index) => (
                <motion.div
                    key={index}
                    className="p-8 bg-gray-900/50 border border-gray-800 rounded-xl"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                    <div className="flex items-center gap-4 mb-3">
                        <industry.icon className="w-8 h-8 text-tech-green" />
                        <h3 className="text-2xl font-bold text-white">{industry.name}</h3>
                    </div>
                    <p className="text-gray-400">{industry.description}</p>
                </motion.div>
            ))}
        </div>

        <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-10 text-center">
            <h2 className="text-3xl font-bold font-poppins text-white mb-4">Case Studies & Tài liệu chuyên sâu</h2>
            <p className="text-gray-400 max-w-2xl mx-auto mb-8">Xem cách chúng tôi đã giúp các doanh nghiệp hàng đầu chuyển đổi số thành công với AI.</p>
            <a href="#" className="btn-primary inline-flex items-center gap-2">
                <Download className="w-5 h-5" />
                Tải Profile ROCKET GLOBAL TOOLS
            </a>
        </div>
      </Container>
    </motion.div>
  );
};

export default ForBusinessPage;