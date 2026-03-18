import { motion } from 'framer-motion';
import {
  GripVertical,
  Users,
  Flag,
  CalendarClock,
  UserPlus,
  LayoutGrid,
} from 'lucide-react';

const features = [
  {
    icon: GripVertical,
    title: '드래그 앤 드롭',
    description:
      '카드를 끌어다 놓기만 하면 업무 상태가 자동 업데이트됩니다. 직관적이고 빠른 워크플로우를 경험하세요.',
    color: '#7c3aed',
    bgColor: '#f3e8ff',
  },
  {
    icon: Users,
    title: '실시간 협업',
    description:
      '팀원들과 동시에 보드를 편집하고, 변경사항을 실시간으로 확인할 수 있습니다.',
    color: '#2563eb',
    bgColor: '#dbeafe',
  },
  {
    icon: Flag,
    title: '우선순위 관리',
    description:
      '긴급, 높음, 보통, 낮음으로 우선순위를 분류하여 중요한 업무에 집중하세요.',
    color: '#dc2626',
    bgColor: '#fee2e2',
  },
  {
    icon: CalendarClock,
    title: '기한 관리',
    description:
      '마감일을 설정하고 알림을 받아 프로젝트 일정을 효율적으로 관리하세요.',
    color: '#ea580c',
    bgColor: '#ffedd5',
  },
  {
    icon: UserPlus,
    title: '팀 멤버 배정',
    description:
      '각 카드에 담당자를 배정하여 책임을 명확히 하고 협업 효율을 높이세요.',
    color: '#059669',
    bgColor: '#d1fae5',
  },
  {
    icon: LayoutGrid,
    title: '다양한 보드',
    description:
      '프로젝트별로 독립적인 보드를 생성하고 팀에 맞는 워크플로우를 설계하세요.',
    color: '#7c3aed',
    bgColor: '#f3e8ff',
  },
];

const steps = [
  {
    step: '01',
    title: '보드 생성',
    description: '프로젝트에 맞는 보드를 만들고 컬럼을 구성하세요.',
  },
  {
    step: '02',
    title: '카드 추가',
    description: '업무를 카드로 만들고 우선순위와 담당자를 설정하세요.',
  },
  {
    step: '03',
    title: '협업 시작',
    description: '팀원을 초대하고 실시간으로 진행 상황을 공유하세요.',
  },
];

export default function FeaturesSection() {
  return (
    <>
      <section id="features" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-sm font-semibold text-[#7c3aed] uppercase tracking-wider">
              Features
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
              업무 관리의 모든 것
            </h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              KanFlow는 팀이 필요로 하는 모든 기능을 제공합니다.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group p-6 rounded-2xl border border-gray-100 bg-white hover:shadow-lg hover:shadow-purple-500/5 hover:border-purple-100 transition-all duration-300"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{ backgroundColor: feature.bgColor }}
                >
                  <feature.icon
                    className="h-6 w-6"
                    style={{ color: feature.color }}
                  />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-sm font-semibold text-[#7c3aed] uppercase tracking-wider">
              How it works
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
              3단계로 시작하세요
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {steps.map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="text-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-[#7c3aed] text-white flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-500">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="testimonials" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-sm font-semibold text-[#7c3aed] uppercase tracking-wider">
              Testimonials
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
              고객이 전하는 이야기
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                quote:
                  'KanFlow 덕분에 팀의 업무 흐름이 눈에 보이게 되었어요. 회의 시간이 절반으로 줄었습니다.',
                name: '김서연',
                role: 'PM, 테크스타트업',
              },
              {
                quote:
                  '드래그앤드롭이 정말 직관적이에요. 팀원 모두가 교육 없이 바로 사용할 수 있었습니다.',
                name: '박지훈',
                role: 'CTO, SaaS 기업',
              },
              {
                quote:
                  '다양한 보드와 라벨 기능으로 복잡한 프로젝트도 체계적으로 관리할 수 있어요.',
                name: '이하늘',
                role: '디자이너, 에이전시',
              },
            ].map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="p-6 rounded-2xl bg-gray-50 border border-gray-100"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <svg
                      key={j}
                      className="w-5 h-5 text-yellow-400 fill-current"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-600 mb-4 leading-relaxed">"{t.quote}"</p>
                <div>
                  <p className="font-semibold text-gray-900">{t.name}</p>
                  <p className="text-sm text-gray-500">{t.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
