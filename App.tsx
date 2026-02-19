
import React, { useState } from 'react';
import { Language } from './types';
import { STRINGS } from './constants';
import { BookingWizard } from './components/BookingWizard';
import { AdminDashboard } from './components/AdminDashboard';
import { LanguageSwitcher } from './components/LanguageSwitcher';
import { HeartPulse, CheckCircle2, ChevronRight, LayoutDashboard, UserCircle, Phone, MapPin, Globe } from 'lucide-react';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>(Language.ZH_HK);
  const [view, setView] = useState<'home' | 'booking' | 'admin' | 'success'>('home');

  const t = STRINGS[lang];

  return (
    <div className="min-h-screen selection:bg-emerald-100 selection:text-emerald-900">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-stone-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex justify-between items-center">
          <div 
            className="flex items-center gap-2 cursor-pointer" 
            onClick={() => setView('home')}
          >
            <div className="w-9 h-9 bg-emerald-800 rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-200">
              <HeartPulse className="w-5 h-5" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-sm font-black tracking-tight serif leading-tight">{t.clinicName}</h1>
              <p className="text-[10px] text-stone-400 font-medium uppercase tracking-widest">Fu Kang TCM Center</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <LanguageSwitcher current={lang} onChange={setLang} />
            <div className="h-6 w-[1px] bg-stone-200"></div>
            <button 
              onClick={() => setView(view === 'admin' ? 'home' : 'admin')}
              className="p-2 text-stone-500 hover:text-emerald-800 transition rounded-lg hover:bg-stone-50"
              title="Admin Panel"
            >
              {view === 'admin' ? <Globe className="w-5 h-5" /> : <LayoutDashboard className="w-5 h-5" />}
            </button>
            <button className="hidden sm:flex items-center gap-2 bg-stone-100 text-stone-700 px-4 py-2 rounded-xl text-sm font-bold hover:bg-stone-200 transition">
              <UserCircle className="w-4 h-4" /> 登入
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main>
        {view === 'home' && (
          <div className="animate-in fade-in duration-700">
            {/* Hero Section */}
            <div className="relative bg-white overflow-hidden">
              <div className="max-w-7xl mx-auto px-4 py-20 lg:py-32 relative z-10">
                <div className="max-w-2xl">
                  <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-800 px-3 py-1 rounded-full text-xs font-bold mb-6">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    現正接受預約
                  </div>
                  <h2 className="text-5xl lg:text-7xl font-bold serif leading-tight mb-8 text-stone-900">
                    專業中醫教研 <br /> 
                    <span className="text-emerald-800">全方位健康守護</span>
                  </h2>
                  <p className="text-stone-500 text-lg mb-10 leading-relaxed max-w-lg">
                    阜康中醫藥教研中心致力於傳承與創新，於荃灣及灣仔設有分店。
                    結合 AI 輔助分診、WhatsApp 提醒及香港本地支付，為您提供頂尖的中醫診療。
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <button 
                      onClick={() => setView('booking')}
                      className="bg-emerald-800 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-xl shadow-emerald-200 hover:bg-emerald-900 transition flex items-center justify-center gap-2"
                    >
                      {t.bookNow} <ChevronRight className="w-5 h-5" />
                    </button>
                    <button className="border-2 border-stone-200 text-stone-700 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-stone-50 transition">
                      了解教研成果
                    </button>
                  </div>
                </div>
              </div>
              <div className="absolute top-0 right-0 w-1/3 h-full bg-emerald-50/50 -skew-x-12 transform translate-x-1/2 hidden lg:block"></div>
              <img 
                src="https://picsum.photos/seed/tcm-hero/1200/800" 
                className="absolute right-0 top-1/2 -translate-y-1/2 w-1/3 h-[80%] object-cover rounded-l-3xl shadow-2xl hidden lg:block"
                alt="Clinic"
              />
            </div>

            {/* Features Section */}
            <div className="bg-stone-50 py-24">
              <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12">
                <div className="space-y-4">
                  <div className="w-12 h-12 bg-white rounded-2xl shadow-md flex items-center justify-center text-emerald-700">
                    <Phone className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold serif">多點執業系統</h3>
                  <p className="text-stone-500 text-sm leading-relaxed">醫師可於荃灣及灣仔分店彈性執業，預約系統自動同步醫師日程，確保零衝突。</p>
                </div>
                <div className="space-y-4">
                  <div className="w-12 h-12 bg-white rounded-2xl shadow-md flex items-center justify-center text-emerald-700">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold serif">香港本地化支持</h3>
                  <p className="text-stone-500 text-sm leading-relaxed">全面支援 PayMe for Business、轉數快 (FPS) 及長者醫療券，貼合香港市民使用習慣。</p>
                </div>
                <div className="space-y-4">
                  <div className="w-12 h-12 bg-white rounded-2xl shadow-md flex items-center justify-center text-emerald-700">
                    <LayoutDashboard className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold serif">分店獨立管理</h3>
                  <p className="text-stone-500 text-sm leading-relaxed">後台支援分店擴張管理，可獨立設定各店的床位資源、營業時間及特定服務內容。</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {view === 'booking' && (
          <div className="py-12 bg-stone-50 min-h-[calc(100vh-64px)]">
            <BookingWizard lang={lang} onComplete={() => setView('success')} />
          </div>
        )}

        {view === 'admin' && (
          <AdminDashboard lang={lang} />
        )}

        {view === 'success' && (
          <div className="max-w-md mx-auto py-32 px-6 text-center animate-in zoom-in duration-300">
            <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-8">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h2 className="text-3xl font-bold serif mb-4">{t.successTitle}</h2>
            <p className="text-stone-500 mb-10">{t.successMsg}</p>
            <div className="bg-white p-6 rounded-2xl border border-stone-200 text-left mb-10">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs text-stone-400 font-bold uppercase">預約編號</span>
                <span className="text-sm font-mono font-bold">#FK-2025-0842</span>
              </div>
              <p className="text-sm text-stone-700">預約詳情已同步至您的 WhatsApp。如有更改請提前 24 小時通知。</p>
            </div>
            <button 
              onClick={() => setView('home')}
              className="w-full bg-stone-900 text-white py-4 rounded-2xl font-bold hover:bg-black transition shadow-lg"
            >
              返回首頁
            </button>
          </div>
        )}
      </main>

      {/* Footer (Simple) */}
      <footer className="bg-white border-t border-stone-200 py-12 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h4 className="font-bold serif text-stone-900">{t.clinicName}</h4>
            <p className="text-xs text-stone-400 mt-1">© 2025 Fu Kang TCM Research & Education Center. All Rights Reserved.</p>
          </div>
          <div className="flex gap-6">
            <a href="#" className="text-stone-400 hover:text-emerald-800 text-sm transition">隱私政策</a>
            <a href="#" className="text-stone-400 hover:text-emerald-800 text-sm transition">服務條款</a>
            <a href="#" className="text-stone-400 hover:text-emerald-800 text-sm transition">聯絡我們</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
