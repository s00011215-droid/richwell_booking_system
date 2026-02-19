
import React, { useState } from 'react';
import { Language, Service, Doctor, Branch } from '../types';
import { SERVICES, DOCTORS, STRINGS, BRANCHES } from '../constants';
import { getTCMAdvice } from '../services/geminiService';
import { ChevronRight, ChevronLeft, Clock, User, Sparkles, MapPin, Phone } from 'lucide-react';

interface Props {
  lang: Language;
  onComplete: () => void;
}

export const BookingWizard: React.FC<Props> = ({ lang, onComplete }) => {
  const [step, setStep] = useState(0); // Step 0: Branch Selection
  const [selectedBranch, setSelectedBranch] = useState<Branch | null>(null);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [isFirstVisit, setIsFirstVisit] = useState(true);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [aiInput, setAiInput] = useState('');
  const [aiAdvice, setAiAdvice] = useState('');
  const [loadingAi, setLoadingAi] = useState(false);

  const t = STRINGS[lang];

  const handleAiAdvice = async () => {
    if (!aiInput) return;
    setLoadingAi(true);
    const advice = await getTCMAdvice(aiInput, lang);
    setAiAdvice(advice || '');
    setLoadingAi(false);
  };

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const renderStep0 = () => (
    <div className="space-y-6 animate-in fade-in duration-300">
      <h3 className="text-xl font-bold serif text-stone-800 mb-4">{t.selectBranch}</h3>
      <div className="grid grid-cols-1 gap-4">
        {BRANCHES.map(branch => (
          <div 
            key={branch.id}
            onClick={() => setSelectedBranch(branch)}
            className={`p-5 rounded-2xl border-2 cursor-pointer transition flex items-center gap-4 ${selectedBranch?.id === branch.id ? 'border-emerald-600 bg-emerald-50' : 'border-stone-100 bg-white hover:border-emerald-200'}`}
          >
            <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-700">
              <MapPin className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-stone-800">{branch.name[lang]}</h4>
              <p className="text-xs text-stone-500 mb-1">{branch.address[lang]}</p>
              <div className="flex items-center gap-1 text-[10px] text-stone-400">
                <Phone className="w-3 h-3" /> {branch.phone}
              </div>
            </div>
          </div>
        ))}
      </div>
      <button 
        disabled={!selectedBranch}
        onClick={nextStep}
        className="w-full bg-emerald-800 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-emerald-900 transition disabled:opacity-50 mt-8"
      >
        開始預約 <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  );

  const renderStep1 = () => (
    <div className="space-y-6 animate-in slide-in-from-right duration-300">
      <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100 mb-6">
        <h3 className="text-emerald-800 font-bold mb-2 flex items-center gap-2">
          <Sparkles className="w-5 h-5" />
          智能分診建議
        </h3>
        <textarea 
          placeholder="在此描述您的症狀 (例: 經常胃痛、失眠多夢)..."
          className="w-full p-3 rounded-lg border border-emerald-200 focus:ring-2 focus:ring-emerald-500 outline-none text-sm"
          rows={3}
          value={aiInput}
          onChange={(e) => setAiInput(e.target.value)}
        />
        <button 
          onClick={handleAiAdvice}
          disabled={loadingAi || !aiInput}
          className="mt-3 bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-700 transition disabled:opacity-50"
        >
          {loadingAi ? 'AI 診斷中...' : '獲取 AI 建議'}
        </button>
        {aiAdvice && (
          <div className="mt-4 p-3 bg-white rounded-lg text-sm text-stone-700 border border-emerald-100 whitespace-pre-wrap">
            {aiAdvice}
          </div>
        )}
      </div>

      <div className="flex gap-4 mb-4">
        <button 
          onClick={() => setIsFirstVisit(true)}
          className={`flex-1 py-3 rounded-xl border-2 transition text-center ${isFirstVisit ? 'border-emerald-600 bg-emerald-50 text-emerald-800 font-bold' : 'border-stone-200 text-stone-500'}`}
        >
          {t.firstVisit}
        </button>
        <button 
          onClick={() => setIsFirstVisit(false)}
          className={`flex-1 py-3 rounded-xl border-2 transition text-center ${!isFirstVisit ? 'border-emerald-600 bg-emerald-50 text-emerald-800 font-bold' : 'border-stone-200 text-stone-500'}`}
        >
          {t.followUp}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {SERVICES.map(svc => (
          <div 
            key={svc.id}
            onClick={() => setSelectedService(svc)}
            className={`p-4 rounded-2xl border-2 cursor-pointer transition flex flex-col justify-between ${selectedService?.id === svc.id ? 'border-emerald-600 bg-emerald-50' : 'border-stone-100 bg-white hover:border-emerald-200'}`}
          >
            <div>
              <div className="flex justify-between items-start mb-2">
                <span className="bg-emerald-100 text-emerald-700 text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider font-bold">
                  {svc.category}
                </span>
                <span className="text-emerald-700 font-bold text-lg">HK${svc.price}</span>
              </div>
              <h4 className="font-bold text-stone-800 mb-1">{svc.name[lang]}</h4>
              <p className="text-xs text-stone-500 leading-relaxed">{svc.description[lang]}</p>
            </div>
            <div className="mt-4 flex items-center text-xs text-stone-400 gap-1">
              <Clock className="w-3 h-3" />
              {isFirstVisit ? svc.durationFirst : svc.durationFollowup} min
            </div>
          </div>
        ))}
      </div>
      
      <div className="flex gap-4 mt-8">
        <button onClick={prevStep} className="flex-1 border-2 border-stone-200 text-stone-600 py-4 rounded-2xl font-bold">返回</button>
        <button 
          disabled={!selectedService}
          onClick={nextStep}
          className="flex-[2] bg-emerald-800 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-emerald-900 transition disabled:opacity-50"
        >
          下一步 <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6 animate-in slide-in-from-right duration-300">
      <div className="grid grid-cols-1 gap-4">
        <div 
          onClick={() => setSelectedDoctor(null)}
          className={`p-4 rounded-2xl border-2 cursor-pointer transition flex items-center gap-4 ${selectedDoctor === null ? 'border-emerald-600 bg-emerald-50' : 'border-stone-100 bg-white hover:border-emerald-200'}`}
        >
          <div className="w-12 h-12 bg-stone-200 rounded-full flex items-center justify-center text-stone-500">
            <User className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-bold text-stone-800">{t.anyDoctor}</h4>
            <p className="text-xs text-stone-500">系統自動分配最快時段</p>
          </div>
        </div>

        {DOCTORS.filter(d => 
          selectedService && 
          selectedBranch && 
          d.availableCategories.includes(selectedService.category) &&
          d.branchIds.includes(selectedBranch.id)
        ).map(doc => (
          <div 
            key={doc.id}
            onClick={() => setSelectedDoctor(doc)}
            className={`p-4 rounded-2xl border-2 cursor-pointer transition flex items-center gap-4 ${selectedDoctor?.id === doc.id ? 'border-emerald-600 bg-emerald-50' : 'border-stone-100 bg-white hover:border-emerald-200'}`}
          >
            <img src={doc.image} alt={doc.name[lang]} className="w-12 h-12 rounded-full object-cover" />
            <div className="flex-1">
              <div className="flex justify-between items-center mb-0.5">
                <h4 className="font-bold text-stone-800">{doc.name[lang]}</h4>
                <div className="flex items-center gap-1 text-amber-500">
                  <Sparkles className="w-3 h-3 fill-current" />
                  <span className="text-xs font-bold">{doc.rating}</span>
                </div>
              </div>
              <p className="text-xs text-emerald-700 font-medium mb-1">{doc.title[lang]}</p>
              <div className="flex flex-wrap gap-1">
                {doc.specialties[lang].map(s => (
                  <span key={s} className="text-[10px] bg-stone-100 text-stone-500 px-1.5 py-0.5 rounded">{s}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex gap-4 mt-8">
        <button onClick={prevStep} className="flex-1 border-2 border-stone-200 text-stone-600 py-4 rounded-2xl font-bold">返回</button>
        <button onClick={nextStep} className="flex-[2] bg-emerald-800 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-emerald-900 transition">
          下一步 <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6 animate-in slide-in-from-right duration-300">
      <div>
        <label className="block text-sm font-bold text-stone-700 mb-2">選擇日期</label>
        <div className="grid grid-cols-4 gap-2">
          {['2025-05-10', '2025-05-11', '2025-05-12', '2025-05-13'].map(d => (
            <button 
              key={d}
              onClick={() => setSelectedDate(d)}
              className={`p-3 rounded-xl border text-center transition ${selectedDate === d ? 'border-emerald-600 bg-emerald-50 text-emerald-800 font-bold' : 'border-stone-100 bg-white text-stone-500'}`}
            >
              <div className="text-[10px] opacity-60">
                {new Date(d).toLocaleDateString(lang === 'en' ? 'en' : 'zh-HK', { weekday: 'short' })}
              </div>
              <div className="text-sm font-bold">{d.split('-')[2]}</div>
            </button>
          ))}
        </div>
      </div>

      {selectedDate && (
        <div>
          <label className="block text-sm font-bold text-stone-700 mb-2">選擇時段</label>
          <div className="grid grid-cols-3 gap-3">
            {['10:00', '10:30', '11:00', '14:00', '14:30', '15:00', '15:30', '16:00', '18:00'].map(t_val => (
              <button 
                key={t_val}
                onClick={() => setSelectedTime(t_val)}
                className={`py-3 rounded-xl border text-center transition font-medium ${selectedTime === t_val ? 'border-emerald-600 bg-emerald-50 text-emerald-800 font-bold' : 'border-stone-100 bg-white text-stone-500'}`}
              >
                {t_val}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="flex gap-4 mt-8">
        <button onClick={prevStep} className="flex-1 border-2 border-stone-200 text-stone-600 py-4 rounded-2xl font-bold">返回</button>
        <button 
          disabled={!selectedDate || !selectedTime}
          onClick={nextStep} 
          className="flex-[2] bg-emerald-800 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-emerald-900 transition disabled:opacity-50"
        >
          最後一步 <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );

  const renderStep4 = () => (
    <div className="space-y-6 animate-in slide-in-from-right duration-300">
      <div className="bg-stone-100 rounded-2xl p-6 space-y-4">
        <div className="flex justify-between border-b border-stone-200 pb-3">
          <span className="text-stone-500">{t.selectBranch}</span>
          <span className="font-bold">{selectedBranch?.name[lang]}</span>
        </div>
        <div className="flex justify-between border-b border-stone-200 pb-3">
          <span className="text-stone-500">{t.selectService}</span>
          <span className="font-bold">{selectedService?.name[lang]} ({isFirstVisit ? '初診' : '複診'})</span>
        </div>
        <div className="flex justify-between border-b border-stone-200 pb-3">
          <span className="text-stone-500">{t.selectDoctor}</span>
          <span className="font-bold">{selectedDoctor ? selectedDoctor.name[lang] : t.anyDoctor}</span>
        </div>
        <div className="flex justify-between border-b border-stone-200 pb-3">
          <span className="text-stone-500">預約時間</span>
          <span className="font-bold text-emerald-700">{selectedDate} {selectedTime}</span>
        </div>
        <div className="flex justify-between pt-2">
          <span className="text-stone-500">預估費用</span>
          <span className="font-bold text-2xl text-stone-900">HK${selectedService?.price}</span>
        </div>
      </div>

      <div className="space-y-3">
        <label className="flex items-center gap-3 p-4 rounded-xl border border-stone-200 cursor-pointer">
          <input type="checkbox" className="w-5 h-5 rounded accent-emerald-600" />
          <span className="text-sm text-stone-700">{t.medicalVoucher}</span>
        </label>
        <label className="flex items-center gap-3 p-4 rounded-xl border border-stone-200 cursor-pointer">
          <input type="checkbox" className="w-5 h-5 rounded accent-emerald-600" />
          <span className="text-sm text-stone-700">{t.insuranceReceipt}</span>
        </label>
      </div>

      <div className="flex gap-4 mt-8">
        <button onClick={prevStep} className="flex-1 border-2 border-stone-200 text-stone-600 py-4 rounded-2xl font-bold">返回</button>
        <button onClick={onComplete} className="flex-[2] bg-emerald-800 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-emerald-900 transition">
          確認預約及支付
        </button>
      </div>
    </div>
  );

  const stepsLabels = [t.selectBranch, t.selectService, t.selectDoctor, t.selectTime, t.confirmDetails];

  return (
    <div className="max-w-xl mx-auto px-4 py-8">
      <div className="flex justify-between mb-10 overflow-x-auto pb-2 scrollbar-hide">
        {stepsLabels.map((label, i) => (
          <div key={i} className="flex flex-col items-center min-w-[80px]">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold mb-2 transition ${step > i ? 'bg-emerald-600 text-white' : step === i ? 'bg-emerald-800 text-white shadow-lg shadow-emerald-200 ring-4 ring-emerald-50' : 'bg-stone-200 text-stone-500'}`}>
              {i + 1}
            </div>
            <span className={`text-[10px] font-bold uppercase tracking-tight whitespace-nowrap ${step === i ? 'text-emerald-900' : 'text-stone-400'}`}>
              {label}
            </span>
          </div>
        ))}
      </div>

      {step === 0 && renderStep0()}
      {step === 1 && renderStep1()}
      {step === 2 && renderStep2()}
      {step === 3 && renderStep3()}
      {step === 4 && renderStep4()}
    </div>
  );
};
