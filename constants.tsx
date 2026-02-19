
import React from 'react';
import { Language, ServiceCategory, Doctor, Service, Branch } from './types';

export const BRANCHES: Branch[] = [
  {
    id: 'br_tsuen_wan',
    name: { zh_HK: '荃灣店', zh_CN: '荃湾店', en: 'Tsuen Wan Branch' },
    address: { zh_HK: '荃灣青山公路264-298號南豐中心', zh_CN: '荃湾青山公路264-298号南丰中心', en: 'Nan Fung Centre, Tsuen Wan' },
    phone: '2345 6789'
  },
  {
    id: 'br_wan_chai',
    name: { zh_HK: '灣仔店', zh_CN: '湾仔店', en: 'Wan Chai Branch' },
    address: { zh_HK: '灣仔軒尼詩道130號修頓中心', zh_CN: '湾仔轩尼诗道130号修顿中心', en: 'Southorn Centre, Wan Chai' },
    phone: '2123 4567'
  }
];

export const DOCTORS: Doctor[] = [
  {
    id: 'dr1',
    name: { zh_HK: '陳大文 醫師', zh_CN: '陈大文 医师', en: 'Dr. Chan Tai Man' },
    title: { zh_HK: '高級中醫師 (廣州中醫藥大學博士)', zh_CN: '高级中医师', en: 'Senior Practitioner (PhD)' },
    specialties: {
      zh_HK: ['內科調理', '婦科聖手', '脾胃專科'],
      zh_CN: ['内科调理', '妇科圣手', '脾胃专科'],
      en: ['Internal Medicine', 'Gynecology', 'Gastroenterology']
    },
    image: 'https://picsum.photos/seed/doc1/200/200',
    rating: 4.9,
    availableCategories: [ServiceCategory.GENERAL, ServiceCategory.ACUPUNCTURE],
    branchIds: ['br_tsuen_wan', 'br_wan_chai']
  },
  {
    id: 'dr2',
    name: { zh_HK: '李小玲 醫師', zh_CN: '李小玲 医师', en: 'Dr. Li Siu Ling' },
    title: { zh_HK: '註冊中醫師 (香港大學中醫碩士)', zh_CN: '注册中医师', en: 'Registered Practitioner (HKU)' },
    specialties: {
      zh_HK: ['針灸止痛', '面癱康復', '瘦身美容'],
      zh_CN: ['针灸止痛', '面瘫康复', '瘦身美容'],
      en: ['Acupuncture', 'Neurological Rehab', 'Cosmetic TCM']
    },
    image: 'https://picsum.photos/seed/doc2/200/200',
    rating: 4.8,
    availableCategories: [ServiceCategory.ACUPUNCTURE, ServiceCategory.MASSAGE],
    branchIds: ['br_wan_chai']
  },
  {
    id: 'dr3',
    name: { zh_HK: '黃志強 醫師', zh_CN: '黄志强 医师', en: 'Dr. Wong Chi Keung' },
    title: { zh_HK: '跌打正骨名師 (三十年經驗)', zh_CN: '跌打正骨名师', en: 'Master of Bone-setting' },
    specialties: {
      zh_HK: ['跌打損傷', '正骨復位', '運動創傷'],
      zh_CN: ['跌打损伤', '正骨复位', '运动创伤'],
      en: ['Bone-setting', 'Joint Realignment', 'Sports Injuries']
    },
    image: 'https://picsum.photos/seed/doc3/200/200',
    rating: 5.0,
    availableCategories: [ServiceCategory.BONE_SETTING, ServiceCategory.MASSAGE],
    branchIds: ['br_tsuen_wan']
  }
];

export const SERVICES: Service[] = [
  {
    id: 'svc1',
    category: ServiceCategory.GENERAL,
    name: { zh_HK: '中醫內科診治', zh_CN: '中医内科诊治', en: 'General TCM Consultation' },
    description: { zh_HK: '包括脈診、舌診、處方藥粉', zh_CN: '包括脉诊、舌诊、处方药粉', en: 'Pulse & tongue diagnosis, herbal powder' },
    price: 350,
    durationFirst: 45,
    durationFollowup: 15
  },
  {
    id: 'svc2',
    category: ServiceCategory.ACUPUNCTURE,
    name: { zh_HK: '專業針灸治療', zh_CN: '专业针灸治疗', en: 'Professional Acupuncture' },
    description: { zh_HK: '針對痛症、失眠及臟腑調理', zh_CN: '针对痛症、失眠及脏腑调理', en: 'Targeting pain, insomnia, and organ balance' },
    price: 480,
    durationFirst: 60,
    durationFollowup: 45
  },
  {
    id: 'svc3',
    category: ServiceCategory.BONE_SETTING,
    name: { zh_HK: '跌打正骨復位', zh_CN: '跌打正骨复位', en: 'Bone-setting & Alignment' },
    description: { zh_HK: '傳統手法復位，緩解骨關節疼痛', zh_CN: '传统手法复位，缓解骨关节疼痛', en: 'Traditional techniques for joint pain relief' },
    price: 550,
    durationFirst: 45,
    durationFollowup: 30
  }
];

export const STRINGS: Record<Language, any> = {
  zh_HK: {
    clinicName: '阜康中醫藥教研中心',
    welcome: '歡迎來到 阜康中醫藥教研中心',
    bookNow: '立即預約',
    selectBranch: '選擇分店',
    selectService: '選擇服務',
    selectDoctor: '選擇醫師',
    selectTime: '選擇時段',
    confirmDetails: '確認資料',
    payment: '支付方式',
    firstVisit: '初診 (約需填寫病歷)',
    followUp: '複診',
    anyDoctor: '任意醫師 (最快時段)',
    medicalVoucher: '我將使用醫療券 (VSS)',
    insuranceReceipt: '需要保險索償收據',
    successTitle: '預約成功！',
    successMsg: '確認訊息已發送到您的 WhatsApp。',
    adminDashboard: '管理員後台',
    totalRevenue: '今日總營收',
    appointments: '預約數量',
    patientList: '病人清單',
    staffSchedule: '醫師排班',
    branchManagement: '分店管理'
  },
  zh_CN: {
    clinicName: '阜康中医药教研中心',
    welcome: '欢迎来到 阜康中医药教研中心',
    bookNow: '立即预约',
    selectBranch: '选择分店',
    selectService: '选择服务',
    selectDoctor: '选择医师',
    selectTime: '选择时段',
    confirmDetails: '确认资料',
    payment: '支付方式',
    firstVisit: '初诊 (约需填写病历)',
    followUp: '复诊',
    anyDoctor: '任意医师 (最快时段)',
    medicalVoucher: '我将使用医疗券 (VSS)',
    insuranceReceipt: '需要保险索偿收据',
    successTitle: '预约成功！',
    successMsg: '确认讯息已发送到您的 WhatsApp。',
    adminDashboard: '管理员后台',
    totalRevenue: '今日总营收',
    appointments: '预约数量',
    patientList: '病人清单',
    staffSchedule: '医师排班',
    branchManagement: '分店管理'
  },
  en: {
    clinicName: 'Fu Kang TCM Research Center',
    welcome: 'Welcome to Fu Kang TCM',
    bookNow: 'Book Now',
    selectBranch: 'Select Branch',
    selectService: 'Select Service',
    selectDoctor: 'Select Doctor',
    selectTime: 'Select Time',
    confirmDetails: 'Confirm Details',
    payment: 'Payment',
    firstVisit: 'First Visit',
    followUp: 'Follow-up',
    anyDoctor: 'Any Doctor (Fastest)',
    medicalVoucher: 'I use Elderly Health Care Voucher',
    insuranceReceipt: 'Need Insurance Receipt',
    successTitle: 'Booking Successful!',
    successMsg: 'Confirmation sent via WhatsApp.',
    adminDashboard: 'Admin Dashboard',
    totalRevenue: 'Total Revenue',
    appointments: 'Appointments',
    patientList: 'Patient List',
    staffSchedule: 'Staff Schedule',
    branchManagement: 'Branches'
  }
};
