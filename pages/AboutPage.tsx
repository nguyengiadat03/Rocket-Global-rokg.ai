
import React from 'react';
import { motion } from 'framer-motion';
import Container from '../components/ui/Container';
import { Rocket, Target, Users } from 'lucide-react';
import { TEAM_MEMBERS } from '../constants';

const AboutPage: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="py-20 bg-black/10"
    >
      <Container>
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 font-poppins">Về Rocket Global</h1>
          <p className="text-lg text-gray-400">
            Chúng tôi tin rằng Trí tuệ Nhân tạo là chìa khóa để mở ra tiềm năng vô hạn của con người và doanh nghiệp. Sứ mệnh của Rocket Global là dân chủ hóa AI, mang công nghệ tiên tiến đến gần hơn với mọi tổ chức.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 my-20 text-center">
            <div className="p-8 bg-gray-900/50 rounded-xl">
                <Target className="w-12 h-12 mx-auto text-tech-green mb-4" />
                <h3 className="text-2xl font-bold text-white mb-2">Sứ mệnh</h3>
                <p className="text-gray-400">Đem sức mạnh của AI để giải quyết các bài toán thực tiễn, tạo ra giá trị bền vững.</p>
            </div>
            <div className="p-8 bg-gray-900/50 rounded-xl">
                <Rocket className="w-12 h-12 mx-auto text-tech-green mb-4" />
                <h3 className="text-2xl font-bold text-white mb-2">Tầm nhìn</h3>
                <p className="text-gray-400">Trở thành hệ sinh thái công nghệ và AI hàng đầu khu vực, định hình tương lai số.</p>
            </div>
            <div className="p-8 bg-gray-900/50 rounded-xl">
                <Users className="w-12 h-12 mx-auto text-tech-green mb-4" />
                <h3 className="text-2xl font-bold text-white mb-2">Giá trị cốt lõi</h3>
                <p className="text-gray-400">Đổi mới - Tận tâm - Hiệu quả - Hợp tác - Minh bạch.</p>
            </div>
        </div>
        
        <div className="text-center mt-20">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 font-poppins">Đội ngũ Lãnh đạo</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {TEAM_MEMBERS.map((member, index) => (
              <motion.div
                key={index}
                className="text-center group"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                 <div className="relative inline-block">
                    <img src={member.avatarUrl} alt={member.name} className="w-32 h-32 rounded-full mx-auto mb-4 border-4 border-gray-700 object-cover group-hover:border-tech-green transition-all duration-300 transform group-hover:scale-105" />
                  </div>
                <h4 className="font-bold text-lg text-white mt-2">{member.name}</h4>
                <p className="text-tech-green">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </motion.div>
  );
};

export default AboutPage;