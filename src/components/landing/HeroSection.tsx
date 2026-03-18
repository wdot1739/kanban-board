import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Play } from 'lucide-react';
import { motion } from 'framer-motion';

function KanbanPreview() {
  const columns = [
    {
      title: '할 일',
      color: '#ef4444',
      cards: ['UI 디자인 리뷰', '스프린트 계획 수립'],
    },
    {
      title: '진행 중',
      color: '#f59e0b',
      cards: ['API 연동 개발', '테스트 케이스 작성'],
    },
    {
      title: '완료',
      color: '#22c55e',
      cards: ['로그인 기능 구현', '데이터베이스 설계'],
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className="mt-16 max-w-4xl mx-auto"
    >
      <div className="rounded-2xl border border-gray-200 bg-white shadow-2xl shadow-purple-500/10 overflow-hidden">
        <div className="flex items-center gap-2 px-4 py-3 bg-gray-50 border-b border-gray-200">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-400" />
            <div className="w-3 h-3 rounded-full bg-yellow-400" />
            <div className="w-3 h-3 rounded-full bg-green-400" />
          </div>
          <span className="text-xs text-gray-400 ml-2">KanFlow - 프로젝트 보드</span>
        </div>
        <div className="p-6 grid grid-cols-3 gap-4">
          {columns.map((col, colIdx) => (
            <motion.div
              key={col.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 + colIdx * 0.15 }}
            >
              <div className="flex items-center gap-2 mb-3">
                <div
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: col.color }}
                />
                <span className="text-sm font-semibold text-gray-700">
                  {col.title}
                </span>
                <span className="text-xs text-gray-400 ml-auto">
                  {col.cards.length}
                </span>
              </div>
              <div className="space-y-2">
                {col.cards.map((card, cardIdx) => (
                  <motion.div
                    key={card}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: 0.7 + colIdx * 0.15 + cardIdx * 0.1,
                    }}
                    className="p-3 rounded-lg bg-gray-50 border border-gray-100 text-sm text-gray-600 hover:shadow-md transition-shadow cursor-pointer"
                  >
                    {card}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function HeroSection() {
  const navigate = useNavigate();

  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-purple-50/80 via-white to-white" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-[#7c3aed]/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-100 text-[#7c3aed] text-sm font-medium mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#7c3aed] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#7c3aed]" />
            </span>
            실시간 협업 도구
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-gray-900 mb-6 leading-tight">
            팀의 업무 흐름을
            <br />
            <span className="bg-gradient-to-r from-[#7c3aed] to-[#a855f7] bg-clip-text text-transparent">
              한눈에 파악하세요
            </span>
          </h1>

          <p className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto mb-10 leading-relaxed">
            KanFlow로 프로젝트를 시각적으로 관리하고, 팀원들과 실시간으로 협업하세요.
            <br className="hidden md:block" />
            직관적인 칸반보드로 업무 효율을 극대화합니다.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              onClick={() => navigate('/login')}
              className="bg-[#7c3aed] hover:bg-[#6d28d9] text-white gap-2 px-8 h-12 text-base"
            >
              무료로 시작하기
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="gap-2 px-8 h-12 text-base border-gray-300"
            >
              <Play className="h-4 w-4" />
              데모 보기
            </Button>
          </div>
        </motion.div>

        <KanbanPreview />
      </div>
    </section>
  );
}
