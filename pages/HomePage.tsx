
import React from 'react';
import { motion, Variants } from 'framer-motion';
import Container from '../components/ui/Container';
import RotatingTextPill from '../components/ui/RotatingTextPill';
import Hyperspeed from '../components/hero/Hyperspeed';
import { hyperspeedPresets } from '../components/hero/hyperspeedPresets';
import { Link } from 'react-router-dom';
import { ECOSYSTEM_MEMBERS, BENEFITS, FEATURED_PRODUCTS, TIMELINE_STEPS, TESTIMONIALS, TEAM_MEMBERS } from '../constants';
import LogoCloud from '../components/ui/LogoCloud';
import Timeline from '../components/ui/Timeline';
import { Rocket, Target, Users } from 'lucide-react';

const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
};

const cardVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
};

const staggerContainer: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15
      }
    }
};

const HomePage: React.FC = () => {
  return (
    <div className="text-brand-light overflow-x-hidden">
      {/* 1. Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center text-center pt-20 pb-40 overflow-hidden">
        <Hyperspeed effectOptions={hyperspeedPresets.one} />
        <Container className="relative z-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-extrabold font-poppins tracking-tight mb-4 text-white">
              Hệ Sinh Thái AI & Công Nghệ ROCKET GLOBAL
            </h1>
            <p className="font-sans text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-8">
              Nền tảng AI toàn diện giúp doanh nghiệp của bạn tự động hóa, tối ưu và bứt phá trong kỷ nguyên số.
            </p>
            <RotatingTextPill
              staticText="Giải pháp AI cho"
              rotating={["Tự động hóa", "Tối ưu hóa", "Tăng trưởng"]}
              className="justify-center mb-10"
            />
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-primary">
                Đăng ký tư vấn
              </Link>
              <Link to="/solutions" className="btn-secondary">
                Khám phá giải pháp
              </Link>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* About Section */}
       <motion.section 
        className="py-20"
        initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={sectionVariants}
      >
        <Container>
           <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-poppins">Về Rocket Global</h2>
            <p className="text-lg text-gray-400">
              Chúng tôi tin rằng Trí tuệ Nhân tạo là chìa khóa để mở ra tiềm năng vô hạn của con người và doanh nghiệp. Sứ mệnh của Rocket Global là dân chủ hóa AI, mang công nghệ tiên tiến đến gần hơn với mọi tổ chức.
            </p>
          </div>

          <motion.div className="grid md:grid-cols-3 gap-8 my-20 text-center" variants={staggerContainer}>
              <motion.div className="p-8 bg-gray-900/50 rounded-xl border border-gray-800" variants={cardVariants}>
                  <Target className="w-12 h-12 mx-auto text-tech-green mb-4" />
                  <h3 className="text-2xl font-bold text-white mb-2">Sứ mệnh</h3>
                  <p className="text-gray-400">Đem sức mạnh của AI để giải quyết các bài toán thực tiễn, tạo ra giá trị bền vững.</p>
              </motion.div>
              <motion.div className="p-8 bg-gray-900/50 rounded-xl border border-gray-800" variants={cardVariants}>
                  <Rocket className="w-12 h-12 mx-auto text-tech-green mb-4" />
                  <h3 className="text-2xl font-bold text-white mb-2">Tầm nhìn</h3>
                  <p className="text-gray-400">Trở thành hệ sinh thái công nghệ và AI hàng đầu khu vực, định hình tương lai số.</p>
              </motion.div>
              <motion.div className="p-8 bg-gray-900/50 rounded-xl border border-gray-800" variants={cardVariants}>
                  <Users className="w-12 h-12 mx-auto text-tech-green mb-4" />
                  <h3 className="text-2xl font-bold text-white mb-2">Giá trị cốt lõi</h3>
                  <p className="text-gray-400">Đổi mới - Tận tâm - Hiệu quả - Hợp tác - Minh bạch.</p>
              </motion.div>
          </motion.div>
        </Container>
      </motion.section>

      {/* 2. Ecosystem Section */}
      <motion.section 
        className="py-20"
        initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={sectionVariants}
      >
        <Container>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 font-poppins">Thuộc Hệ Sinh Thái Rocket Global</h2>
          <p className="text-center text-gray-400 max-w-2xl mx-auto mb-12 font-sans">Các công ty thành viên hợp lực để tạo ra giải pháp công nghệ toàn diện và mạnh mẽ nhất.</p>
          <motion.div className="grid grid-cols-2 md:grid-cols-4 gap-6" variants={staggerContainer}>
            {ECOSYSTEM_MEMBERS.map((member, i) => (
              <motion.div key={i} className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6 text-center hover:border-tech-green/50 hover:bg-gray-900 transition-all duration-300 transform hover:-translate-y-2" variants={cardVariants}>
                 <h3 className="text-lg font-bold text-white font-poppins">{member.name}</h3>
                 <p className="text-sm text-gray-400 mt-2 font-sans">{member.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </motion.section>
      
      {/* Leadership Team Section */}
      <motion.section 
        className="py-20"
        initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={sectionVariants}
      >
         <Container>
           <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 font-poppins">Đội ngũ Lãnh đạo</h2>
            <motion.div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto" variants={staggerContainer}>
              {TEAM_MEMBERS.map((member, index) => (
                <motion.div
                  key={index}
                  className="text-center group"
                  variants={cardVariants}
                >
                  <div className="relative inline-block">
                    <img src={member.avatarUrl} alt={member.name} className="w-32 h-32 rounded-full mx-auto mb-4 border-4 border-gray-700 object-cover group-hover:border-tech-green transition-all duration-300 transform group-hover:scale-105" />
                  </div>
                  <h4 className="font-bold text-lg text-white mt-2">{member.name}</h4>
                  <p className="text-tech-green">{member.role}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </Container>
      </motion.section>

      {/* 5. Implementation Model Section */}
      <motion.section 
        className="py-20"
        initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={sectionVariants}
      >
        <Container>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 font-poppins">Mô Hình Triển Khai</h2>
          <Timeline steps={TIMELINE_STEPS} />
        </Container>
      </motion.section>

      {/* 6. Partners & Testimonials Section */}
      <motion.section 
        className="py-20"
        initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={sectionVariants}
      >
        <Container>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 font-poppins">Khách Hàng & Đối Tác Tiêu Biểu</h2>
          <LogoCloud />
          <motion.div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16" variants={staggerContainer}>
            {TESTIMONIALS.map((t, i) => (
              <motion.div key={i} className="bg-gray-900/50 border border-gray-800 rounded-2xl p-8" variants={cardVariants}>
                <p className="text-gray-300 italic mb-6 font-sans">"{t.quote}"</p>
                <div className="flex items-center gap-4">
                  <img src={t.avatarUrl} alt={t.author} className="w-12 h-12 rounded-full"/>
                  <div>
                    <p className="font-bold text-white font-poppins">{t.author}</p>
                    <p className="text-sm text-gray-400 font-sans">{t.company}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </motion.section>

      {/* 7. Final CTA Section */}
      <motion.section 
        className="py-20"
        initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={sectionVariants}
      >
        <Container>
          <div className="bg-gradient-to-r from-gradient-ai-from to-gradient-ai-to rounded-2xl p-10 md:p-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-poppins">Sẵn sàng chuyển đổi doanh nghiệp của bạn với AI?</h2>
            <p className="text-white/80 max-w-2xl mx-auto mb-8 font-sans">Liên hệ với chuyên gia của chúng tôi để được tư vấn giải pháp phù hợp nhất và nhận bản demo miễn phí.</p>
            <Link to="/contact" className="btn-secondary !text-white !bg-brand-dark/30 hover:!bg-brand-dark/50">
              Liên hệ ngay
            </Link>
          </div>
        </Container>
      </motion.section>

    </div>
  );
};

export default HomePage;