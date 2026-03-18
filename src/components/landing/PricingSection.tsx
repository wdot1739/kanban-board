import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Check } from 'lucide-react';
import { motion } from 'framer-motion';

const plans = [
  {
    name: '무료',
    price: '₩0',
    period: '영원히 무료',
    description: '개인 프로젝트에 딱 맞는 플랜',
    features: [
      '보드 3개까지',
      '기본 칸반 기능',
      '드래그 앤 드롭',
      '라벨 & 우선순위',
      '개인 사용자 전용',
    ],
    popular: false,
    cta: '무료로 시작',
  },
  {
    name: '팀',
    price: '₩12,000',
    period: '사용자 당 / 월',
    description: '성장하는 팀을 위한 최적의 선택',
    features: [
      '무제한 보드',
      '팀 협업 기능',
      '실시간 동기화',
      '고급 필터링',
      '마감일 알림',
      '팀원 배정 & 관리',
      '이메일 지원',
    ],
    popular: true,
    cta: '14일 무료 체험',
  },
  {
    name: '기업',
    price: '맞춤',
    period: '견적 문의',
    description: '대규모 조직을 위한 엔터프라이즈 솔루션',
    features: [
      '팀 플랜의 모든 기능',
      'SSO & SAML',
      '고급 보안 설정',
      '감사 로그',
      '전담 지원 매니저',
      'SLA 보장',
      'API 액세스',
    ],
    popular: false,
    cta: '문의하기',
  },
];

export default function PricingSection() {
  const navigate = useNavigate();

  return (
    <section id="pricing" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-[#7c3aed] uppercase tracking-wider">
            Pricing
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
            팀 규모에 맞는 요금제
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            무료로 시작하고, 팀이 성장하면 업그레이드하세요.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto items-start">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Card
                className={`relative overflow-hidden ${
                  plan.popular
                    ? 'border-[#7c3aed] shadow-xl shadow-purple-500/10 scale-105'
                    : 'border-gray-200'
                }`}
              >
                {plan.popular && (
                  <div className="absolute top-0 right-0 bg-[#7c3aed] text-white text-xs font-semibold px-3 py-1 rounded-bl-lg">
                    인기
                  </div>
                )}
                <CardHeader className="pb-4">
                  <CardTitle className="text-lg font-semibold text-gray-900">
                    {plan.name}
                  </CardTitle>
                  <div className="mt-2">
                    <span className="text-4xl font-bold text-gray-900">
                      {plan.price}
                    </span>
                    <span className="text-sm text-gray-500 ml-2">
                      {plan.period}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 mt-1">{plan.description}</p>
                </CardHeader>
                <CardContent>
                  <Button
                    className={`w-full mb-6 ${
                      plan.popular
                        ? 'bg-[#7c3aed] hover:bg-[#6d28d9] text-white'
                        : ''
                    }`}
                    variant={plan.popular ? 'default' : 'outline'}
                    onClick={() => navigate('/login')}
                  >
                    {plan.cta}
                  </Button>
                  <ul className="space-y-3">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm text-gray-600"
                      >
                        <Check className="h-4 w-4 text-[#7c3aed] shrink-0 mt-0.5" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
