import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import { useKanbanStore } from '@/store/kanbanStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AuthCard from '@/components/auth/AuthCard';

export default function LoginPage() {
  const navigate = useNavigate();
  const login = useAuthStore((s) => s.login);
  const register = useAuthStore((s) => s.register);
  const initializeData = useKanbanStore((s) => s.initializeData);

  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleDemo = () => {
    login('demo@kanflow.io', 'demo');
    initializeData();
    navigate('/dashboard');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('이메일과 비밀번호를 입력해주세요.');
      return;
    }

    if (activeTab === 'register' && !name) {
      setError('이름을 입력해주세요.');
      return;
    }

    if (activeTab === 'register') {
      register(name, email, password);
    } else {
      login(email, password);
    }
    initializeData();
    navigate('/dashboard');
  };

  return (
    <AuthCard
      title={activeTab === 'login' ? '로그인' : '회원가입'}
      description={
        activeTab === 'login'
          ? 'KanFlow에 오신 것을 환영합니다'
          : '계정을 만들어 시작하세요'
      }
    >
      <div className="flex rounded-lg bg-gray-100 p-1 mb-6">
        <button
          type="button"
          onClick={() => {
            setActiveTab('login');
            setError('');
          }}
          className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${
            activeTab === 'login'
              ? 'bg-white text-gray-900 shadow-sm'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          로그인
        </button>
        <button
          type="button"
          onClick={() => {
            setActiveTab('register');
            setError('');
          }}
          className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${
            activeTab === 'register'
              ? 'bg-white text-gray-900 shadow-sm'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          회원가입
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {activeTab === 'register' && (
          <div className="space-y-2">
            <Label htmlFor="name">이름</Label>
            <Input
              id="name"
              placeholder="홍길동"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
        )}
        <div className="space-y-2">
          <Label htmlFor="email">이메일</Label>
          <Input
            id="email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">비밀번호</Label>
          <Input
            id="password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {error && (
          <p className="text-sm text-red-500 font-medium">{error}</p>
        )}

        <Button
          type="submit"
          className="w-full bg-[#7c3aed] hover:bg-[#6d28d9] text-white"
        >
          {activeTab === 'login' ? '로그인' : '시작하기'}
        </Button>
      </form>

      <div className="mt-4">
        <div className="relative flex items-center gap-3 mb-4">
          <div className="flex-1 border-t border-gray-200" />
          <span className="text-xs text-gray-400">또는</span>
          <div className="flex-1 border-t border-gray-200" />
        </div>
        <Button
          type="button"
          variant="outline"
          className="w-full border-[#7c3aed] text-[#7c3aed] hover:bg-[#7c3aed]/5"
          onClick={handleDemo}
        >
          🎮 데모로 체험하기
        </Button>
      </div>

      <div className="mt-4 text-center">
        <a
          href="/"
          className="text-sm text-gray-500 hover:text-[#7c3aed] transition-colors"
        >
          ← 홈으로 돌아가기
        </a>
      </div>
    </AuthCard>
  );
}
