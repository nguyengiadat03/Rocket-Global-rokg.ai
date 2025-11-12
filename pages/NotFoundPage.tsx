
import React from 'react';
import { Link } from 'react-router-dom';
import Container from '../components/ui/Container';

const NotFoundPage: React.FC = () => {
  return (
    <div className="py-20 min-h-[60vh] flex items-center">
      <Container className="text-center">
        <div className="bg-gray-900/50 inline-block p-12 rounded-2xl border border-gray-800">
          <h1 className="text-6xl font-extrabold text-tech-green mb-4">404</h1>
          <h2 className="text-3xl font-bold text-white mb-4">Trang không tồn tại</h2>
          <p className="text-gray-400 mb-8 max-w-md">Rất tiếc, chúng tôi không thể tìm thấy trang bạn đang tìm kiếm.</p>
          <Link to="/" className="btn-primary">
            Quay về Trang chủ
          </Link>
        </div>
      </Container>
    </div>
  );
};

export default NotFoundPage;