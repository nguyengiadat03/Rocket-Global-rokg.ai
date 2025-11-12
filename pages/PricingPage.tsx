
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Container from '../components/ui/Container';
import { PRICING_TIERS } from '../constants';
import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';

const PricingPage: React.FC = () => {
    const [isYearly, setIsYearly] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="py-20"
    >
      <Container>
        <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-extrabold mb-4 font-poppins">Bảng Giá Linh Hoạt</h1>
            <p className="text-lg text-gray-400 mb-8">Chọn gói phù hợp nhất với quy mô và nhu cầu của doanh nghiệp bạn. Tiết kiệm hơn với thanh toán hàng năm.</p>
            <div className="inline-flex items-center bg-gray-900 p-1 rounded-full mb-12">
                <button onClick={() => setIsYearly(false)} className={`px-6 py-2 rounded-full text-sm font-semibold transition-colors ${!isYearly ? 'bg-tech-blue text-white' : 'text-gray-400'}`}>Hàng tháng</button>
                <button onClick={() => setIsYearly(true)} className={`px-6 py-2 rounded-full text-sm font-semibold transition-colors relative ${isYearly ? 'bg-tech-blue text-white' : 'text-gray-400'}`}>
                    Hàng năm
                    <span className="absolute -top-2 -right-2 bg-accent-neon text-brand-dark text-xs font-bold px-2 py-0.5 rounded-full">-20%</span>
                </button>
            </div>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8 items-stretch">
            {PRICING_TIERS.map((tier, index) => (
                <motion.div
                    key={index}
                    className={`p-8 rounded-2xl flex flex-col ${tier.isFeatured ? 'bg-gray-900/70 border-2 border-tech-blue' : 'bg-gray-900/50 border border-gray-800'}`}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                >
                    {tier.isFeatured && <p className="text-center font-semibold bg-tech-blue text-white rounded-full py-1 mb-6 -mt-2">Phổ biến nhất</p>}
                    <h3 className="text-2xl font-bold text-white">{tier.name}</h3>
                    <p className="text-gray-400 mt-2 mb-6 flex-grow">{tier.description}</p>
                    <div className="mb-6">
                        <span className="text-4xl font-extrabold text-white">
                            {tier.name === 'Enterprise' ? tier.price : `${(parseFloat(tier.price.replace(/\./g, '')) * (isYearly ? 0.8 * 12 : 1)).toLocaleString('vi-VN')}đ`}
                        </span>
                        <span className="text-gray-400">{tier.name !== 'Enterprise' ? (isYearly ? '/năm' : '/tháng') : ''}</span>
                    </div>
                    <ul className="space-y-4 mb-8 text-gray-300">
                        {tier.features.map((feature, i) => (
                            <li key={i} className="flex items-start gap-3">
                                <Check className="w-5 h-5 text-accent-neon flex-shrink-0 mt-1" />
                                <span>{feature}</span>
                            </li>
                        ))}
                    </ul>
                    <Link to="/contact" className={tier.isFeatured ? 'btn-primary mt-auto' : 'btn-secondary mt-auto bg-gray-800 text-white hover:bg-gray-700'}>
                        {tier.name === 'Enterprise' ? 'Liên hệ' : 'Bắt đầu ngay'}
                    </Link>
                </motion.div>
            ))}
        </div>
      </Container>
    </motion.div>
  );
};

export default PricingPage;