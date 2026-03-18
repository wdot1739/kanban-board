import { LayoutDashboard } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="h-8 w-8 rounded-lg bg-[#7c3aed] flex items-center justify-center">
                <LayoutDashboard className="h-4 w-4 text-white" />
              </div>
              <span className="text-lg font-bold text-white">KanFlow</span>
            </div>
            <p className="text-sm leading-relaxed">
              팀의 업무 흐름을 시각적으로 관리하는 가장 쉬운 방법
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3 text-sm">제품</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#features" className="hover:text-white transition-colors">기능</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">가격</a></li>
              <li><a href="#" className="hover:text-white transition-colors">업데이트</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3 text-sm">회사</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">소개</a></li>
              <li><a href="#" className="hover:text-white transition-colors">블로그</a></li>
              <li><a href="#" className="hover:text-white transition-colors">채용</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3 text-sm">지원</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">도움말</a></li>
              <li><a href="#" className="hover:text-white transition-colors">문의하기</a></li>
              <li><a href="#" className="hover:text-white transition-colors">이용약관</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-center text-sm">
          <p>&copy; 2026 KanFlow. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
