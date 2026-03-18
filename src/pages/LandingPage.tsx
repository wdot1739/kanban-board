import Navbar from '@/components/landing/Navbar';
import HeroSection from '@/components/landing/HeroSection';
import FeaturesSection from '@/components/landing/FeaturesSection';
import PricingSection from '@/components/landing/PricingSection';
import Footer from '@/components/landing/Footer';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <PricingSection />

      {/* CTA Banner */}
      <section className="py-24 bg-gradient-to-r from-[#7c3aed] to-[#a855f7]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              지금 바로 시작하세요
            </h2>
            <p className="text-lg text-purple-100 mb-8 max-w-xl mx-auto">
              무료로 시작하고 팀과 함께 더 효율적으로 일하세요. 신용카드 없이
              바로 사용 가능합니다.
            </p>
            <Button
              size="lg"
              onClick={() => navigate('/login')}
              className="bg-white text-[#7c3aed] hover:bg-gray-100 gap-2 px-8 h-12 text-base font-semibold"
            >
              무료로 시작하기
              <ArrowRight className="h-4 w-4" />
            </Button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
