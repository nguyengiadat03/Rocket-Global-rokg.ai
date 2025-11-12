
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Container from '../components/ui/Container';
import { Mail, Phone, MapPin } from 'lucide-react';

const ContactPage: React.FC = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setStatus('Sending...');
        // This is where you would integrate with a backend service like SendGrid
        // For now, we'll just simulate a success response.
        setTimeout(() => {
            setStatus('Cảm ơn bạn đã liên hệ! Chúng tôi sẽ phản hồi sớm nhất.');
            setFormData({ name: '', email: '', message: '' });
        }, 1000);
    };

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
            <h1 className="text-4xl md:text-5xl font-extrabold mb-4 font-poppins">Liên Hệ Với Chúng Tôi</h1>
            <p className="text-lg text-gray-400">
                Bạn có câu hỏi hoặc muốn bắt đầu một dự án? Đội ngũ chuyên gia của chúng tôi luôn sẵn sàng hỗ trợ.
            </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-gray-900/50 p-8 rounded-2xl border border-gray-800">
                <h2 className="text-2xl font-bold text-white mb-6">Gửi tin nhắn</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">Họ và tên</label>
                        <input type="text" name="name" id="name" required value={formData.name} onChange={handleChange} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:ring-tech-green focus:border-tech-green" />
                    </div>
                     <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                        <input type="email" name="email" id="email" required value={formData.email} onChange={handleChange} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:ring-tech-green focus:border-tech-green" />
                    </div>
                     <div>
                        <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">Nội dung</label>
                        <textarea name="message" id="message" rows={4} required value={formData.message} onChange={handleChange} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:ring-tech-green focus:border-tech-green"></textarea>
                    </div>
                    <div>
                        <button type="submit" className="btn-primary w-full">Gửi liên hệ</button>
                    </div>
                </form>
                {status && <p className="mt-4 text-center text-accent-green">{status}</p>}
            </div>
            <div className="space-y-8">
                <h3 className="text-2xl font-bold text-white">Thông tin liên hệ</h3>
                <div className="space-y-6">
                    <div className="flex items-start gap-4">
                        <MapPin className="w-6 h-6 text-tech-green mt-1"/>
                        <div>
                            <h4 className="font-semibold text-white">Địa chỉ</h4>
                            <p className="text-gray-400">Tầng 5, Tòa BMC, 379 Minh Khai, Hai Bà Trưng, Hà Nội</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <Mail className="w-6 h-6 text-tech-green mt-1"/>
                        <div>
                            <h4 className="font-semibold text-white">Email</h4>
                            <a href="mailto:contact@rocketai.vn" className="text-gray-400 hover:text-white">contact@rocketai.vn</a>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <Phone className="w-6 h-6 text-tech-green mt-1"/>
                        <div>
                            <h4 className="font-semibold text-white">Hotline / Zalo</h4>
                            <a href="tel:+84936730726" className="text-gray-400 hover:text-white">(+84) 936 730 726</a>
                        </div>
                    </div>
                </div>
                <div className="aspect-video bg-gray-800/50 rounded-lg overflow-hidden border border-gray-700">
                    <iframe 
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3724.863175114112!2d105.864354!3d20.998242!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135ac1c52b5d94d%3A0x6a267a5b1ecc0774!2s379%20P.%20Minh%20Khai%2C%20V%C4%A9nh%20Tuy%2C%20Hai%20B%C3%A0%20Tr%C6%B0ng%2C%20H%C3%A0%20N%E1%BB%99i%2C%20Vietnam!5e0!3m2!1sen!2s!4v1690123456789!5m2!1sen!2s" 
                        width="100%" 
                        height="100%" 
                        style={{ border: 0 }} 
                        allowFullScreen={true}
                        loading="lazy" 
                        referrerPolicy="no-referrer-when-downgrade">
                    </iframe>
                </div>
            </div>
        </div>
      </Container>
    </motion.div>
  );
};

export default ContactPage;