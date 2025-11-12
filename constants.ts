
import type { NavLink, EcosystemMember, Benefit, Product, TimelineStep, Testimonial, PricingTier, SolutionCategory } from './types';
// FIX: Import `ScanText` from lucide-react to resolve 'Cannot find name' error.
import { Award, BarChart, Bot, Briefcase, DollarSign, Edit, Mail, MessageCircle, Mic, Rocket, Search, Smartphone, Star, TrendingUp, Zap, Users, Shield, Clock, Package, Cpu, Banknote, Building, School, ShoppingCart, Tv, Globe, GraduationCap, BotMessageSquare, MessageSquare, BrainCircuit, Code, GanttChartSquare, BookOpen, UserCheck, HeartHandshake, Smile, PartyPopper, ScanText } from 'lucide-react';
import React from 'react';

export const NAV_LINKS: NavLink[] = [
  { href: '/about', label: 'Giới thiệu' },
  { href: '/solutions', label: 'Giải pháp' },
  { href: '/for-business', label: 'Doanh nghiệp' },
  { href: '/blog', label: 'AI Insights' },
  { href: '/rocketer-life', label: 'Rocketer Life' },
  { href: '/contact', label: 'Liên hệ' },
];

export const SOLUTION_CATEGORIES: SolutionCategory[] = [
  {
    categoryTitle: 'Core AI',
    solutions: [
      { icon: React.createElement(ScanText, {className: 'w-8 h-8 text-tech-green'}), title: 'OCR for Billing', description: 'Trích xuất dữ liệu hóa đơn tự động, chính xác.' },
      { icon: React.createElement(Banknote, {className: 'w-8 h-8 text-tech-green'}), title: 'API Banking', description: 'Tích hợp dịch vụ ngân hàng qua API an toàn, linh hoạt.' },
      { icon: React.createElement(Building, {className: 'w-8 h-8 text-tech-green'}), title: 'AI cho Chính quyền', description: 'Giải pháp AI hỗ trợ dịch vụ công và quản lý đô thị.' },
      { icon: React.createElement(GraduationCap, {className: 'w-8 h-8 text-tech-green'}), title: 'ERP, LMS + AI (English Center)', description: 'Quản lý toàn diện trung tâm ngoại ngữ tích hợp AI.' },
    ]
  },
  {
    categoryTitle: 'Software Support Business',
    solutions: [
      { icon: React.createElement(GanttChartSquare, {className: 'w-8 h-8 text-tech-green'}), title: 'ERP', description: 'Hệ thống hoạch định nguồn lực doanh nghiệp toàn diện.' },
      { icon: React.createElement(Users, {className: 'w-8 h-8 text-tech-green'}), title: 'CRM', description: 'Quản lý quan hệ khách hàng, tối ưu hóa sales & marketing.' },
      { icon: React.createElement(ShoppingCart, {className: 'w-8 h-8 text-tech-green'}), title: 'POS', description: 'Phần mềm quản lý bán hàng cho chuỗi cửa hàng, bán lẻ.' },
    ]
  },
  {
    categoryTitle: 'Media Service Support Business',
    solutions: [
      { icon: React.createElement(Globe, {className: 'w-8 h-8 text-tech-green'}), title: 'Website', description: 'Thiết kế và phát triển website chuyên nghiệp, chuẩn SEO.' },
      { icon: React.createElement(MessageSquare, {className: 'w-8 h-8 text-tech-green'}), title: 'Facebook Post Automation', description: 'Tự động hóa đăng bài và tương tác trên fanpage Facebook.' },
      { icon: React.createElement(Smartphone, {className: 'w-8 h-8 text-tech-green'}), title: 'Zalo Chat Automation', description: 'Tự động hóa chăm sóc khách hàng qua Zalo OA.' },
      { icon: React.createElement(BotMessageSquare, {className: 'w-8 h-8 text-tech-green'}), title: 'Chatbot AI', description: 'Trả lời và tư vấn khách hàng tự động 24/7.' },
      { icon: React.createElement(Tv, {className: 'w-8 h-8 text-tech-green'}), title: 'Social Media Management', description: 'Quản lý đa kênh: Facebook, Tiktok, Instagram, Google.' },
    ]
  },
  {
    categoryTitle: 'AI Automation',
    solutions: [
      { icon: React.createElement(MessageCircle, {className: 'w-8 h-8 text-tech-green'}), title: 'Post Facebook Automation', description: 'Lên lịch, đăng bài và quản lý nội dung Facebook hiệu quả.' },
      { icon: React.createElement(Zap, {className: 'w-8 h-8 text-tech-green'}), title: 'Zalo Automation', description: 'Tối ưu hóa các chiến dịch marketing và CSKH trên Zalo.' },
    ]
  },
  {
    categoryTitle: 'Đào tạo lập trình (NinjAI)',
    solutions: [
       { icon: React.createElement(Code, {className: 'w-8 h-8 text-tech-green'}), title: 'Đào tạo lập trình viên AI', description: 'Các khóa học chuyên sâu về AI và Machine Learning.' },
    ]
  },
  {
    categoryTitle: 'Đào tạo & Phát triển',
    solutions: [
      { icon: React.createElement(Cpu, {className: 'w-8 h-8 text-tech-green'}), title: 'Đào tạo lập trình & Robotics', description: 'Khơi dậy đam mê công nghệ cho thế hệ trẻ.' },
      { icon: React.createElement(BookOpen, {className: 'w-8 h-8 text-tech-green'}), title: 'Đào tạo Tiếng Anh', description: 'Chương trình học tiếng Anh ứng dụng công nghệ AI.' },
    ]
  }
];

export const ECOSYSTEM_MEMBERS: EcosystemMember[] = [
    { name: 'NinjAI.vn', description: 'Nền tảng Automation Marketing đa kênh.', logoUrl: '/images/logo-placeholder.svg' },
    { name: 'Codefast.vn', description: 'Giải pháp phát triển phần mềm tăng tốc.', logoUrl: '/images/logo-placeholder.svg' },
    { name: 'VNS.vn', description: 'Giải pháp hạ tầng & máy chủ doanh nghiệp.', logoUrl: '/images/logo-placeholder.svg' },
    { name: 'RocketAI.vn', description: 'Giải pháp AI ứng dụng cho doanh nghiệp.', logoUrl: '/images/logo-placeholder.svg' },
    { name: 'CoreAI.vn', description: 'Công nghệ lõi AI & hạ tầng dữ liệu.', logoUrl: '/images/logo-placeholder.svg' },
    { name: 'RocketAI.dev', description: 'Cộng đồng & đào tạo lập trình viên AI.', logoUrl: '/images/logo-placeholder.svg' },
    { name: 'AIAI', description: 'API AI đa tác vụ cho Developer.', logoUrl: '/images/logo-placeholder.svg' },
    { name: 'Poppi AI', description: 'Trợ lý AI cá nhân thông minh.', logoUrl: '/images/logo-placeholder.svg' },
];

export const BENEFITS: Benefit[] = [
    { icon: React.createElement(Zap, { className: 'w-8 h-8 text-accent-green' }), title: 'Dễ triển khai', description: 'Tích hợp nhanh chóng vào hệ thống hiện có mà không cần thay đổi lớn.' },
    { icon: React.createElement(TrendingUp, { className: 'w-8 h-8 text-accent-green' }), title: 'Hiệu quả nhanh', description: 'Thấy ngay kết quả kinh doanh tích cực chỉ sau thời gian ngắn áp dụng.' },
    { icon: React.createElement(DollarSign, { className: 'w-8 h-8 text-accent-green' }), title: 'Tiết kiệm chi phí', description: 'Tối ưu hóa nguồn lực, giảm chi phí vận hành và nhân sự thủ công.' },
    { icon: React.createElement(BarChart, { className: 'w-8 h-8 text-accent-green' }), title: 'Mở rộng linh hoạt', description: 'Hệ thống có khả năng đáp ứng mọi quy mô kinh doanh, từ SME đến Tập đoàn.' },
];

export const FEATURED_PRODUCTS: Product[] = [
    { icon: React.createElement(MessageCircle, {className: 'w-10 h-10 group-hover:text-accent-green transition-colors'}), title: 'AI Facebook Automation', description: 'Tự động hóa tương tác và chăm sóc khách hàng trên Facebook.' },
    { icon: React.createElement(Smartphone, {className: 'w-10 h-10 group-hover:text-accent-green transition-colors'}), title: 'AI Zalo & Care Automation', description: 'Tối ưu chiến dịch Marketing và CSKH trên Zalo OA.' },
    { icon: React.createElement(TrendingUp, {className: 'w-10 h-10 group-hover:text-accent-green transition-colors'}), title: 'AI TikTok & Channel Booster', description: 'Tăng trưởng kênh và viral nội dung trên nền tảng TikTok.' },
    { icon: React.createElement(Mail, {className: 'w-10 h-10 group-hover:text-accent-green transition-colors'}), title: 'AI Email & CRM Assistant', description: 'Trợ lý ảo thông minh cho Email Marketing và quản lý CRM.' },
    { icon: React.createElement(Bot, {className: 'w-10 h-10 group-hover:text-accent-green transition-colors'}), title: 'AI Chatbot/Voicebot', description: 'Tự động trả lời, tư vấn khách hàng 24/7 bằng giọng nói & văn bản.' },
    { icon: React.createElement(Package, {className: 'w-10 h-10 group-hover:text-accent-green transition-colors'}), title: 'API AI Đa tác vụ', description: 'Cung cấp API mạnh mẽ cho các nhà phát triển tích hợp AI.' },
];

export const TIMELINE_STEPS: TimelineStep[] = [
    { title: 'Tư vấn', description: 'Phân tích nhu cầu và đề xuất giải pháp AI phù hợp nhất.' },
    { title: 'Cài đặt', description: 'Triển khai và tích hợp hệ thống vào hạ tầng của doanh nghiệp.' },
    { title: 'Đào tạo', description: 'Hướng dẫn đội ngũ của bạn sử dụng thành thạo các công cụ AI.' },
    { title: 'Vận hành', description: 'Đồng hành, hỗ trợ và tối ưu hóa hệ thống liên tục.' },
];

export const PARTNER_LOGOS = Array(14).fill(0).map((_, i) => `https://picsum.photos/seed/${i+10}/160/60?grayscale`);

export const TESTIMONIALS: Testimonial[] = [
    { 
        quote: 'Giải pháp AI từ Rocket Global đã giúp chúng tôi tự động hóa 80% quy trình chăm sóc khách hàng, tiết kiệm hàng ngàn giờ làm việc mỗi tháng.', 
        author: 'Nguyễn Văn An', 
        company: 'Tập đoàn ABC', 
        logoUrl: 'https://picsum.photos/seed/abc/120/40?grayscale', 
        avatarUrl: 'https://i.pravatar.cc/150?u=a' 
    },
    { 
        quote: 'Hiệu quả chiến dịch marketing của chúng tôi tăng 200% sau khi áp dụng các công cụ AI của Rocket Global. Rất ấn tượng!', 
        author: 'Trần Thị Bích', 
        company: 'Công ty XYZ', 
        logoUrl: 'https://picsum.photos/seed/xyz/120/40?grayscale', 
        avatarUrl: 'https://i.pravatar.cc/150?u=b' 
    },
];

// FIX: Define and export PRICING_TIERS to resolve missing export error.
export const PRICING_TIERS: PricingTier[] = [
    {
        name: 'Starter',
        price: '1.500.000',
        pricePeriod: '/tháng',
        description: 'Giải pháp khởi đầu cho doanh nghiệp nhỏ và cá nhân.',
        features: [
            'Tự động hóa 1 Fanpage Facebook',
            'Tự động hóa 1 Zalo OA',
            'AI Chatbot cơ bản',
            'Hỗ trợ qua Email',
        ],
        isFeatured: false,
    },
    {
        name: 'Business',
        price: '4.000.000',
        pricePeriod: '/tháng',
        description: 'Giải pháp tối ưu cho doanh nghiệp đang tăng trưởng.',
        features: [
            'Mọi tính năng của gói Starter',
            'Tự động hóa tối đa 5 Fanpage & Zalo OA',
            'AI Chatbot/Voicebot nâng cao',
            'Tích hợp CRM',
            'Hỗ trợ ưu tiên 24/7',
        ],
        isFeatured: true,
    },
    {
        name: 'Enterprise',
        price: 'Liên hệ',
        pricePeriod: '',
        description: 'Giải pháp toàn diện, tùy chỉnh cho các tập đoàn lớn.',
        features: [
            'Mọi tính năng của gói Business',
            'Không giới hạn Fanpage & Zalo OA',
            'Tùy chỉnh AI theo yêu cầu',
            'API tích hợp hệ thống',
            'Quản lý tài khoản riêng',
        ],
        isFeatured: false,
    },
];

export const BLOG_POSTS = [
    { title: 'Ứng dụng AI trong Marketing 2024: Xu Hướng & Thách Thức', category: 'Marketing', author: 'Admin', date: '25/07/2024', readTime: '7 phút', imageUrl: 'https://picsum.photos/seed/blog1/600/400' },
    { title: 'Cách Chatbot AI thay đổi ngành Chăm sóc khách hàng', category: 'Công nghệ AI', author: 'Admin', date: '20/07/2024', readTime: '5 phút', imageUrl: 'https://picsum.photos/seed/blog2/600/400' },
    { title: 'Câu chuyện thành công: ABC Corp tăng 200% doanh thu với Rocket AI', category: 'Case Study', author: 'Admin', date: '15/07/2024', readTime: '4 phút', imageUrl: 'https://picsum.photos/seed/blog3/600/400' },
];

export const ROCKETER_LIFE_POSTS = [
    { title: 'Happy Hour Tháng 7: Gắn kết và Sáng tạo', category: 'Company Culture', author: 'HR Team', date: '28/07/2024', readTime: '3 phút', imageUrl: 'https://picsum.photos/seed/life1/600/400' },
    { title: 'Giải bóng đá ROCKET GLOBAL CUP 2024 khởi tranh', category: 'Sports', author: 'HR Team', date: '18/07/2024', readTime: '5 phút', imageUrl: 'https://picsum.photos/seed/life2/600/400' },
    { title: 'Vinh danh nhân viên xuất sắc Quý 2/2024', category: 'Awards', author: 'BOD', date: '10/07/2024', readTime: '4 phút', imageUrl: 'https://picsum.photos/seed/life3/600/400' },
];

export const TEAM_MEMBERS = [
  { name: 'Hoàng Thế Quang', role: 'Founder & CEO', avatarUrl: 'https://picsum.photos/seed/quang/150/150' },
  { name: 'Đàm Hữu Phú', role: 'CTO', avatarUrl: 'https://picsum.photos/seed/phu/150/150' },
  { name: 'Nguyễn Lê Hoàn', role: 'Head of Product', avatarUrl: 'https://picsum.photos/seed/hoan/150/150' },
  { name: 'Lê Thành Chỉnh', role: 'Mentor', avatarUrl: 'https://picsum.photos/seed/chinh/150/150' },
];