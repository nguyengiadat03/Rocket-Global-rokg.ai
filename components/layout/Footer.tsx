
import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Rocket } from 'lucide-react';
import Container from '../ui/Container';
import { NAV_LINKS } from '../../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900/50 border-t border-gray-800 text-gray-400">
      <Container className="py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2 text-xl font-bold font-poppins text-white">
              <Rocket className="h-6 w-6 text-tech-green" />
              <span>ROCKET GLOBAL</span>
            </Link>
            <p className="text-sm">"Vững bước tương lai - Kiến tạo thành công"</p>
          </div>
          
          <div>
            <h3 className="font-semibold text-white mb-4">Sitemap</h3>
            <ul className="space-y-2 text-sm">
              {NAV_LINKS.slice(0, 4).map(link => (
                 <li key={link.href}><Link to={link.href} className="hover:text-white transition-colors">{link.label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Pháp lý</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/privacy-policy" className="hover:text-white transition-colors">Chính sách bảo mật</Link></li>
              <li><Link to="/terms" className="hover:text-white transition-colors">Điều khoản sử dụng</Link></li>
              <li><Link to="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Liên hệ</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                <span>Tầng 5, Tòa BMC, 379 Minh Khai, Hai Bà Trưng, Hà Nội</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <a href="mailto:contact@rocketai.vn" className="hover:text-white transition-colors">contact@rocketai.vn</a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <a href="tel:+84936730726" className="hover:text-white transition-colors">(+84) 936 730 726</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} ROCKET GLOBAL. All rights reserved.</p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;