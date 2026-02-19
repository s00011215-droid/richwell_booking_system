
import React, { useState } from 'react';
import { Language, Branch } from '../types';
import { STRINGS, DOCTORS, BRANCHES } from '../constants';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Users, Calendar as CalendarIcon, DollarSign, TrendingUp, Filter, Plus, Bell, LayoutDashboard, MapPin, Settings } from 'lucide-react';

const mockData = [
  { name: '05-01', revenue: 4200, count: 12 },
  { name: '05-02', revenue: 3800, count: 10 },
  { name: '05-03', revenue: 5600, count: 15 },
  { name: '05-04', revenue: 6200, count: 18 },
  { name: '05-05', revenue: 4900, count: 13 },
  { name: '05-06', revenue: 7100, count: 20 },
  { name: '05-07', revenue: 5800, count: 16 },
];

export const AdminDashboard: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = STRINGS[lang];
  const [activeTab, setActiveTab] = useState<'overview' | 'branches'>('overview');
  const [clinicBranches, setClinicBranches] = useState<Branch[]>(BRANCHES);

  const stats = [
    { label: t.totalRevenue, value: 'HK$ 124,500', sub: '+12.5% from last month', icon: <DollarSign className="text-emerald-600" />, color: 'bg-emerald-50' },
    { label: t.appointments, value: '248', sub: '15 today', icon: <CalendarIcon className="text-blue-600" />, color: 'bg-blue-50' },
    { label: t.patientList, value: '1,842', sub: '24 new this week', icon: <Users className="text-purple-600" />, color: 'bg-purple-50' },
    { label: '指定醫師率', value: '78%', sub: 'Target: 70%', icon: <TrendingUp className="text-amber-600" />, color: 'bg-amber-50' },
  ];

  const renderOverview = () => (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-xl ${s.color}`}>{s.icon}</div>
            </div>
            <h3 className="text-stone-500 text-sm font-medium mb-1">{s.label}</h3>
            <div className="text-2xl font-bold text-stone-900">{s.value}</div>
            <p className="text-[10px] text-stone-400 mt-2">{s.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-stone-800">營收趨勢 (7日)</h3>
            <button className="flex items-center gap-2 text-sm text-stone-500 hover:text-stone-800">
              <Filter className="w-4 h-4" /> 篩選
            </button>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f5f5f5" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#888'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#888'}} />
                <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)'}} />
                <Bar dataKey="revenue" fill="#065f46" radius={[4, 4, 0, 0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-stone-800">熱門醫師</h3>
          </div>
          <div className="space-y-6">
            {DOCTORS.map(doc => (
              <div key={doc.id} className="flex items-center gap-4">
                <img src={doc.image} className="w-10 h-10 rounded-full object-cover" alt="" />
                <div className="flex-1">
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-bold text-stone-800">{doc.name[lang]}</span>
                    <span className="text-xs text-stone-400">92%</span>
                  </div>
                  <div className="w-full h-1.5 bg-stone-100 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-600 rounded-full" style={{width: '92%'}}></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-stone-200 flex justify-between items-center">
          <h3 className="font-bold text-stone-800">今日預約清單</h3>
          <button className="bg-emerald-800 text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2">
            <Plus className="w-4 h-4" /> 新增 Walk-in
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-stone-50 border-b border-stone-200">
                <th className="px-6 py-4 text-xs font-bold text-stone-500 uppercase">時間</th>
                <th className="px-6 py-4 text-xs font-bold text-stone-500 uppercase">病人</th>
                <th className="px-6 py-4 text-xs font-bold text-stone-500 uppercase">分店</th>
                <th className="px-6 py-4 text-xs font-bold text-stone-500 uppercase">醫師</th>
                <th className="px-6 py-4 text-xs font-bold text-stone-500 uppercase">狀態</th>
                <th className="px-6 py-4 text-xs font-bold text-stone-500 uppercase text-right">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {[
                { time: '10:00', patient: '張三', branch: '荃灣店', doc: '陳大文', svc: '內科診治', status: '已到達' },
                { time: '10:30', patient: '李四', branch: '灣仔店', doc: '李小玲', svc: '針灸', status: '進行中' },
                { time: '11:15', patient: '王五', branch: '荃灣店', doc: '黃志強', svc: '跌打', status: '待診' },
              ].map((row, i) => (
                <tr key={i} className="hover:bg-stone-50/50 transition">
                  <td className="px-6 py-4 text-sm font-medium text-stone-900">{row.time}</td>
                  <td className="px-6 py-4 text-sm text-stone-600">{row.patient}</td>
                  <td className="px-6 py-4 text-sm text-stone-500">{row.branch}</td>
                  <td className="px-6 py-4 text-sm text-stone-600">{row.doc}</td>
                  <td className="px-6 py-4 text-sm">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${
                      row.status === '已到達' ? 'bg-blue-100 text-blue-700' :
                      row.status === '進行中' ? 'bg-emerald-100 text-emerald-700' :
                      'bg-amber-100 text-amber-700'
                    }`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-right">
                    <button className="text-emerald-800 font-bold hover:underline">詳情</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderBranches = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="font-bold text-stone-800 text-xl serif">{t.branchManagement}</h3>
        <button 
          onClick={() => {
            const newBranch: Branch = {
              id: `br_${Date.now()}`,
              name: { zh_HK: '新分店', zh_CN: '新分店', en: 'New Branch' },
              address: { zh_HK: '待輸入地址', zh_CN: '待输入地址', en: 'Pending address' },
              phone: '0000 0000'
            };
            setClinicBranches([...clinicBranches, newBranch]);
          }}
          className="bg-emerald-800 text-white px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-emerald-100"
        >
          <Plus className="w-5 h-5" /> 新增分店
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {clinicBranches.map(branch => (
          <div key={branch.id} className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm group">
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-700">
                <MapPin className="w-6 h-6" />
              </div>
              <button className="p-2 text-stone-300 hover:text-stone-600 opacity-0 group-hover:opacity-100 transition">
                <Settings className="w-5 h-5" />
              </button>
            </div>
            <h4 className="text-lg font-bold text-stone-900 mb-1">{branch.name[lang]}</h4>
            <p className="text-sm text-stone-500 mb-4">{branch.address[lang]}</p>
            <div className="flex items-center justify-between pt-4 border-t border-stone-50">
              <span className="text-sm font-medium text-stone-400">電話: {branch.phone}</span>
              <span className="text-xs bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-bold">營運中</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-stone-50 pb-20">
      <header className="bg-white border-b border-stone-200 sticky top-0 z-10 px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold flex items-center gap-2">
          <div className="w-8 h-8 bg-emerald-800 rounded flex items-center justify-center text-white">阜</div>
          {t.adminDashboard}
        </h1>
        <div className="flex items-center gap-4">
          <nav className="flex items-center gap-1 bg-stone-100 p-1 rounded-xl mr-4">
            <button 
              onClick={() => setActiveTab('overview')}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-bold transition ${activeTab === 'overview' ? 'bg-white text-emerald-800 shadow-sm' : 'text-stone-500'}`}
            >
              <LayoutDashboard className="w-4 h-4" /> 總覽
            </button>
            <button 
              onClick={() => setActiveTab('branches')}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-bold transition ${activeTab === 'branches' ? 'bg-white text-emerald-800 shadow-sm' : 'text-stone-500'}`}
            >
              <MapPin className="w-4 h-4" /> 分店
            </button>
          </nav>
          <button className="p-2 text-stone-400 hover:text-stone-600 relative">
            <Bell className="w-6 h-6" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
          <img src="https://picsum.photos/seed/admin/100/100" className="w-8 h-8 rounded-full border border-stone-200" alt="Admin" />
        </div>
      </header>

      <main className="p-6 max-w-7xl mx-auto">
        {activeTab === 'overview' ? renderOverview() : renderBranches()}
      </main>
    </div>
  );
};
