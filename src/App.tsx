import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  GraduationCap,
  HeartHandshake,
  FileText,
  Search,
  Phone,
  Mail,
  MapPin,
  Clock,
  Sparkles,
  Award,
  Users,
  CheckCircle2,
  Calendar,
  AlertCircle,
  Copy,
  Check,
  Printer,
  Download,
  Building2,
  ChevronRight,
  Send,
  HelpCircle,
  Bookmark,
  Share2,
  Bell,
  Calculator,
  QrCode,
  ShieldCheck,
  Bot
} from 'lucide-react';

import {
  MADRASAH_INFO,
  DEPARTMENTS,
  TEACHERS,
  NOTICES,
  SAMPLE_RESULTS,
  FAQS,
  Notice,
  ResultRecord
} from './data/madrasahData';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'about' | 'departments' | 'admission' | 'results' | 'donation' | 'notices' | 'prayer' | 'contact'>('home');

  // Result Search State
  const [searchRoll, setSearchRoll] = useState('');
  const [foundResult, setFoundResult] = useState<ResultRecord | null>(null);
  const [resultError, setResultError] = useState('');

  // Admission Form State
  const [admissionForm, setAdmissionForm] = useState({
    studentName: '',
    fatherName: '',
    motherName: '',
    guardianPhone: '',
    dob: '',
    department: 'hifz',
    previousMadrasah: '',
    address: ''
  });
  const [admissionSlip, setAdmissionSlip] = useState<{ id: string; date: string; data: typeof admissionForm } | null>(null);

  // Donation State
  const [donorName, setDonorName] = useState('');
  const [donorPhone, setDonorPhone] = useState('');
  const [donationAmount, setDonationAmount] = useState('1000');
  const [donationPurpose, setDonationPurpose] = useState('এতিমখানা খাবার তহবিল');
  const [paymentMethod, setPaymentMethod] = useState('bkash');
  const [transactionId, setTransactionId] = useState('');
  const [donationReceipt, setDonationReceipt] = useState<{ id: string; date: string; name: string; amount: string; purpose: string; trx: string } | null>(null);

  // Zakat Calculator State
  const [cashValue, setCashValue] = useState<number>(0);
  const [goldGrams, setGoldGrams] = useState<number>(0);
  const [silverGrams, setSilverGrams] = useState<number>(0);

  // Notice Filter & Modal
  const [selectedCategory, setSelectedCategory] = useState<string>('সকল');
  const [selectedNotice, setSelectedNotice] = useState<Notice | null>(null);

  // Fatwa Question State
  const [fatwaQuestion, setFatwaQuestion] = useState('');
  const [fatwaName, setFatwaName] = useState('');
  const [fatwaSubmitted, setFatwaSubmitted] = useState(false);

  // AI Assistant State (Server Proxy `/api/gemini/generate`)
  const [aiQuery, setAiQuery] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState('');

  // Toast / Copy Notification State
  const [copiedText, setCopiedText] = useState(false);

  // Prayer Times (Dhaka relative mock/dynamic)
  const [prayerTimes] = useState({
    Fajr: '৪:১৮ AM',
    Sunrise: '৫:৩৩ AM',
    Dhuhr: '১২:১২ PM',
    Asr: '৪:৩০ PM',
    Maghrib: '৬:৫২ PM',
    Isha: '৮:১২ PM'
  });

  // Result Search Handler
  const handleResultSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setResultError('');
    setFoundResult(null);

    const roll = searchRoll.trim();
    if (!roll) {
      setResultError('অনুগ্রহ করে রোল নম্বর প্রদান করুন।');
      return;
    }

    if (SAMPLE_RESULTS[roll]) {
      setFoundResult(SAMPLE_RESULTS[roll]);
    } else {
      setResultError(`রোল নম্বর '${roll}'-এর কোনো ফলাফল পাওয়া যায়নি। নমুনা দেখতে ১০০১, ১০০২ বা ২০০১ দিয়ে চেষ্টা করুন।`);
    }
  };

  // Admission Submit
  const handleAdmissionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!admissionForm.studentName || !admissionForm.guardianPhone) return;

    const slip = {
      id: 'ADM-' + Math.floor(100000 + Math.random() * 900000),
      date: new Date().toLocaleDateString('bn-BD', { year: 'numeric', month: 'long', day: 'numeric' }),
      data: { ...admissionForm }
    };

    setAdmissionSlip(slip);
  };

  // Donation Submit
  const handleDonationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!donorName || !donationAmount || !donorPhone) return;

    const receipt = {
      id: 'DON-' + Math.floor(100000 + Math.random() * 900000),
      date: new Date().toLocaleDateString('bn-BD', { year: 'numeric', month: 'long', day: 'numeric' }),
      name: donorName,
      amount: donationAmount,
      purpose: donationPurpose,
      trx: transactionId || 'TRX' + Math.floor(10000000 + Math.random() * 90000000)
    };

    setDonationReceipt(receipt);
  };

  // Zakat Calculation logic
  // 1 gram gold ~ 11,000 BDT, 1 gram silver ~ 180 BDT
  const calculateZakat = () => {
    const goldValue = goldGrams * 11000;
    const silverValue = silverGrams * 180;
    const totalWealth = (cashValue || 0) + goldValue + silverValue;
    const nisabThreshold = 52.5 * 180 * 110; // Approx silver nisab in BDT ~ 1,00,000
    
    if (totalWealth >= 85000) {
      return Math.round(totalWealth * 0.025);
    }
    return 0;
  };

  // Fatwa Submission
  const handleFatwaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fatwaQuestion.trim()) return;
    setFatwaSubmitted(true);
    setTimeout(() => {
      setFatwaQuestion('');
      setFatwaName('');
      setFatwaSubmitted(false);
      alert('আপনার প্রশ্নটি সফলভাবে মুফতি সাহেবের কাছে পাঠানো হয়েছে। উত্তরটি শীঘ্রই প্রদান করা হবে।');
    }, 1500);
  };

  // AI Assistant Query (Calls /api/gemini/generate)
  const handleAiAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiQuery.trim()) return;

    setAiLoading(true);
    setAiError('');
    setAiResponse('');

    const systemPrompt = `আপনি 'জামিয়াতুল আমিন আল-মাদানীয়া' কওমী মাদ্রাসার একজন নম্র, অভিজ্ঞ ও আলেম সহকারী। 
মাদ্রাসার তথ্য:
- নাম: জামিয়াতুল আমিন আল-মাদানীয়া
- অবস্থান: মাদানী অ্যাভিনিউ, রামপুরা-বাড্ডা লিংক রোড, ঢাকা
- বিভাগসমূহ: নূরানী ও বুনিয়াদী মক্তব, হিফজুল কুরআন, কিতাব বিভাগ (ইবতেদায়ী থেকে দাওরায়ে হাদীস), এবং উচ্চতর ইফতা (ফাতওয়া)।
- বৈশিষ্ট্য: সুন্নাহ ভিত্তিক দ্বীনি শিক্ষা, এতিম ছাত্রদের ১০০% বিনামূল্যে লালন-পালন ও অনলাইন হাদিয়া/সাদাকাহ ব্যবস্থা।

ব্যবহারকারীর প্রশ্নটি নম্র ও সুন্দর বাংলায় উত্তর দিন। প্রয়োজনে প্রাসঙ্গিক ইসলামিক আমল ও আদাব সংক্ষেপে যুক্ত করুন।`;

    try {
      const res = await fetch('/api/gemini/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `${systemPrompt}\n\nপ্রশ্ন: ${aiQuery}`,
          model: 'gemini-3.6-flash'
        })
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'এআই উত্তর তৈরিতে ত্রুটি হয়েছে।');
      }

      setAiResponse(data.text || 'কোনো উত্তর পাওয়া যায়নি।');
    } catch (err: any) {
      setAiError(err.message || 'নেটওয়ার্ক বা সার্ভার ত্রুটি ঘটেছে।');
    } finally {
      setAiLoading(false);
    }
  };

  const copyToClip = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#fdfbf7] text-neutral-900 font-sans antialiased flex flex-col selection:bg-emerald-100 selection:text-emerald-900">
      
      {/* Top Banner (Bismillah & Contact) */}
      <div className="bg-emerald-950 text-emerald-100 text-xs py-2 px-4 border-b border-emerald-900">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="font-serif text-sm tracking-widest text-amber-300 font-semibold text-center sm:text-left">
            بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ
          </div>
          <div className="flex items-center gap-4 flex-wrap justify-center text-emerald-200">
            <span className="flex items-center gap-1.5">
              <Phone className="h-3.5 w-3.5 text-amber-400" />
              {MADRASAH_INFO.phone}
            </span>
            <span className="hidden md:inline-block text-emerald-700">|</span>
            <span className="hidden md:flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-amber-400" />
              {MADRASAH_INFO.address}
            </span>
            <button
              onClick={() => setActiveTab('donation')}
              className="bg-amber-600 hover:bg-amber-500 text-white font-medium px-3 py-0.5 rounded text-xs transition-colors shadow-2xs flex items-center gap-1"
            >
              <HeartHandshake className="h-3 w-3" />
              অনলাইন দান / হাদিয়া
            </button>
          </div>
        </div>
      </div>

      {/* Main Header / Branding */}
      <header className="bg-white border-b border-emerald-100 sticky top-0 z-30 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Logo & Name */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('home')}>
            <div className="h-14 w-14 rounded-full bg-emerald-900 border-2 border-amber-400 flex items-center justify-center text-amber-300 shadow-md flex-shrink-0">
              <Building2 className="h-8 w-8" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-emerald-950 tracking-tight leading-snug">
                {MADRASAH_INFO.name}
              </h1>
              <p className="text-xs font-serif text-amber-700 font-medium">
                {MADRASAH_INFO.arabicName} &bull; {MADRASAH_INFO.englishName}
              </p>
              <p className="text-xs text-neutral-500 hidden sm:block">
                {MADRASAH_INFO.tagline} (স্থাপিত: {MADRASAH_INFO.established})
              </p>
            </div>
          </div>

          {/* Header Quick Buttons */}
          <div className="flex items-center gap-2 flex-wrap justify-center">
            <button
              onClick={() => setActiveTab('admission')}
              className="bg-emerald-800 hover:bg-emerald-900 text-white font-medium px-4 py-2 rounded-lg text-xs transition-all flex items-center gap-1.5 shadow-2xs"
            >
              <GraduationCap className="h-4 w-4 text-amber-300" />
              অনলাইন ভর্তি
            </button>
            <button
              onClick={() => setActiveTab('results')}
              className="bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 font-medium px-3.5 py-2 rounded-lg text-xs transition-all flex items-center gap-1.5"
            >
              <Search className="h-4 w-4 text-amber-700" />
              ফলাফল অনুসন্ধান
            </button>
          </div>

        </div>

        {/* Navigation Bar */}
        <div className="bg-emerald-900 text-white border-t border-emerald-800">
          <div className="max-w-7xl mx-auto px-4 overflow-x-auto scrollbar-none">
            <nav className="flex items-center gap-1 py-1 text-xs whitespace-nowrap">
              <button
                onClick={() => setActiveTab('home')}
                className={`px-3.5 py-2 rounded-md font-medium transition-colors ${
                  activeTab === 'home' ? 'bg-amber-500 text-emerald-950 font-bold' : 'hover:bg-emerald-800 text-emerald-100'
                }`}
              >
                মূল পাতা
              </button>
              <button
                onClick={() => setActiveTab('about')}
                className={`px-3.5 py-2 rounded-md font-medium transition-colors ${
                  activeTab === 'about' ? 'bg-amber-500 text-emerald-950 font-bold' : 'hover:bg-emerald-800 text-emerald-100'
                }`}
              >
                আমাদের কথা
              </button>
              <button
                onClick={() => setActiveTab('departments')}
                className={`px-3.5 py-2 rounded-md font-medium transition-colors ${
                  activeTab === 'departments' ? 'bg-amber-500 text-emerald-950 font-bold' : 'hover:bg-emerald-800 text-emerald-100'
                }`}
              >
                শিক্ষা বিভাগ
              </button>
              <button
                onClick={() => setActiveTab('admission')}
                className={`px-3.5 py-2 rounded-md font-medium transition-colors ${
                  activeTab === 'admission' ? 'bg-amber-500 text-emerald-950 font-bold' : 'hover:bg-emerald-800 text-emerald-100'
                }`}
              >
                ভর্তি তথ্য
              </button>
              <button
                onClick={() => setActiveTab('results')}
                className={`px-3.5 py-2 rounded-md font-medium transition-colors ${
                  activeTab === 'results' ? 'bg-amber-500 text-emerald-950 font-bold' : 'hover:bg-emerald-800 text-emerald-100'
                }`}
              >
                পরীক্ষার ফলাফল
              </button>
              <button
                onClick={() => setActiveTab('donation')}
                className={`px-3.5 py-2 rounded-md font-medium transition-colors ${
                  activeTab === 'donation' ? 'bg-amber-500 text-emerald-950 font-bold' : 'hover:bg-emerald-800 text-emerald-100'
                }`}
              >
                দান ও যাকাত
              </button>
              <button
                onClick={() => setActiveTab('notices')}
                className={`px-3.5 py-2 rounded-md font-medium transition-colors ${
                  activeTab === 'notices' ? 'bg-amber-500 text-emerald-950 font-bold' : 'hover:bg-emerald-800 text-emerald-100'
                }`}
              >
                নোটিশ বোর্ড
              </button>
              <button
                onClick={() => setActiveTab('prayer')}
                className={`px-3.5 py-2 rounded-md font-medium transition-colors ${
                  activeTab === 'prayer' ? 'bg-amber-500 text-emerald-950 font-bold' : 'hover:bg-emerald-800 text-emerald-100'
                }`}
              >
                সালাতের সময়সূচী
              </button>
              <button
                onClick={() => setActiveTab('contact')}
                className={`px-3.5 py-2 rounded-md font-medium transition-colors ${
                  activeTab === 'contact' ? 'bg-amber-500 text-emerald-950 font-bold' : 'hover:bg-emerald-800 text-emerald-100'
                }`}
              >
                যোগাযোগ ও ফতোয়া
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Urgent Notice Ticker */}
      <div className="bg-amber-100 border-b border-amber-200 text-amber-950 text-xs py-1.5 px-4 flex items-center">
        <div className="max-w-7xl mx-auto w-full flex items-center gap-2">
          <span className="bg-amber-700 text-white px-2 py-0.5 rounded text-2xs font-bold uppercase flex-shrink-0 flex items-center gap-1">
            <Bell className="h-3 w-3" /> জরুরি নোটিশ
          </span>
          <div className="overflow-hidden whitespace-nowrap text-xs text-amber-900 font-medium">
            <span className="inline-block animate-pulse">
              ১৪৪৬ হিজরী শিক্ষাবর্ষের নূরানী, হিফজ ও কিতাব বিভাগে অনলাইনে ভর্তি ফরম পূরণ চলছে। আগামী ১৫ শাওয়াল পর্যন্ত আসন খালি থাকা সাপেক্ষে ভর্তি গ্রহণ করা হবে।
            </span>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">

        {/* ==================== HOME TAB ==================== */}
        {activeTab === 'home' && (
          <div className="space-y-8">
            
            {/* Hero Banner Section */}
            <div className="relative rounded-2xl bg-gradient-to-r from-emerald-950 via-emerald-900 to-emerald-950 text-white p-6 sm:p-10 overflow-hidden shadow-md border border-emerald-800">
              <div className="absolute top-0 right-0 -mt-10 -mr-10 h-64 w-64 rounded-full bg-amber-500/10 blur-3xl pointer-events-none"></div>
              
              <div className="relative z-10 max-w-3xl space-y-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/20 text-amber-300 border border-amber-400/30">
                  <Sparkles className="h-3.5 w-3.5" />
                  ঐতিহ্যবাহী কওমী দ্বীনি শিক্ষাঙ্গন
                </span>

                <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-amber-100 leading-tight">
                  কুরআন ও সুন্নাহর আলোয় আলোকিত ভবিষ্যৎ আলেম গড়ার বিশ্বস্ত আঙিনা
                </h2>

                <p className="text-sm sm:text-base text-emerald-100 leading-relaxed font-light">
                  {MADRASAH_INFO.about}
                </p>

                <div className="pt-2 flex flex-wrap gap-3">
                  <button
                    onClick={() => setActiveTab('admission')}
                    className="bg-amber-500 hover:bg-amber-400 text-emerald-950 font-bold px-5 py-2.5 rounded-lg text-xs sm:text-sm transition-all shadow-sm flex items-center gap-2"
                  >
                    <GraduationCap className="h-4 w-4" />
                    অনলাইন ভর্তি আবেদন
                  </button>

                  <button
                    onClick={() => setActiveTab('donation')}
                    className="bg-emerald-800/80 hover:bg-emerald-800 text-white font-medium border border-emerald-700 px-5 py-2.5 rounded-lg text-xs sm:text-sm transition-all flex items-center gap-2"
                  >
                    <HeartHandshake className="h-4 w-4 text-amber-300" />
                    এতিম তহবিলে অনুদান
                  </button>

                  <button
                    onClick={() => setActiveTab('results')}
                    className="bg-white/10 hover:bg-white/20 text-white font-medium px-4 py-2.5 rounded-lg text-xs sm:text-sm transition-all flex items-center gap-2"
                  >
                    <Search className="h-4 w-4" />
                    পরীক্ষার রেজাল্ট
                  </button>
                </div>
              </div>

              {/* Stats Bar */}
              <div className="mt-8 pt-6 border-t border-emerald-800/80 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                <div className="bg-emerald-900/60 p-3 rounded-lg border border-emerald-800/50">
                  <p className="text-xl sm:text-2xl font-bold text-amber-300">{MADRASAH_INFO.stats.students}</p>
                  <p className="text-2xs text-emerald-200 mt-0.5">বর্তমান ছাত্র সংখ্যা</p>
                </div>
                <div className="bg-emerald-900/60 p-3 rounded-lg border border-emerald-800/50">
                  <p className="text-xl sm:text-2xl font-bold text-amber-300">{MADRASAH_INFO.stats.huffaz}</p>
                  <p className="text-2xs text-emerald-200 mt-0.5">কুরআনের হাফেজ</p>
                </div>
                <div className="bg-emerald-900/60 p-3 rounded-lg border border-emerald-800/50">
                  <p className="text-xl sm:text-2xl font-bold text-amber-300">{MADRASAH_INFO.stats.yatimStudents}</p>
                  <p className="text-2xs text-emerald-200 mt-0.5">এতিম ও অসহায় ছাত্র</p>
                </div>
                <div className="bg-emerald-900/60 p-3 rounded-lg border border-emerald-800/50">
                  <p className="text-xl sm:text-2xl font-bold text-amber-300">{MADRASAH_INFO.stats.teachers}</p>
                  <p className="text-2xs text-emerald-200 mt-0.5">অভিজ্ঞ শিক্ষকবৃন্দ</p>
                </div>
              </div>
            </div>

            {/* Daily Hadith / Ayah & Prayer Times Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Daily Ayah Card */}
              <div className="lg:col-span-2 bg-white rounded-xl border border-emerald-100 p-6 shadow-2xs space-y-4">
                <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-5 w-5 text-emerald-700" />
                    <h3 className="font-bold text-emerald-950 text-base">আজকের নূরানী বাণী ও হাদীস</h3>
                  </div>
                  <span className="text-xs text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full font-medium border border-amber-200">
                    প্রতিদিনের আমল
                  </span>
                </div>

                <div className="bg-amber-50/50 border border-amber-200/60 rounded-xl p-5 space-y-3">
                  <p className="text-right text-lg sm:text-xl font-serif text-emerald-950 font-medium leading-loose">
                    خيركم من تعلم القرآن وعلمه
                  </p>
                  <p className="text-xs sm:text-sm text-neutral-800 leading-relaxed font-medium">
                    <strong>অর্থ:</strong> "তোমাদের মধ্যে সর্বোত্তম ওই ব্যক্তি যিনি নিজে কুরআন শেখে এবং অন্যকে শিক্ষা দেয়।"
                  </p>
                  <p className="text-2xs text-neutral-500 italic">
                    — সহীহ বুখারী, হাদীস নং: ৫০২৭
                  </p>
                </div>

                <div className="flex justify-between items-center text-xs text-neutral-500 pt-1">
                  <span>সর্বদা সালাত ও তাজবীদের সাথে তিলাওয়াত বজায় রাখুন।</span>
                  <button
                    onClick={() => copyToClip("خيركم من تعلم القرآن وعلمه - তোমাদের মধ্যে সর্বোত্তম ওই ব্যক্তি যিনি নিজে কুরআন শেখে এবং অন্যকে শিক্ষা দেয়। (সহীহ বুখারী: ৫০২৭)")}
                    className="flex items-center gap-1 text-emerald-800 hover:text-emerald-950 font-medium bg-emerald-50 px-2.5 py-1 rounded border border-emerald-200 transition-colors"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    {copiedText ? 'কপি হয়েছে!' : 'বাণী কপি করুন'}
                  </button>
                </div>
              </div>

              {/* Prayer Widget */}
              <div className="bg-emerald-900 text-white rounded-xl p-6 shadow-2xs space-y-4 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between border-b border-emerald-800 pb-3 mb-3">
                    <h3 className="font-bold text-amber-300 text-base flex items-center gap-2">
                      <Clock className="h-5 w-5" />
                      আজকের নামাজের সময়সূচী
                    </h3>
                    <span className="text-2xs bg-emerald-800 px-2 py-0.5 rounded text-emerald-200">ঢাকা</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="bg-emerald-950/60 p-2 rounded border border-emerald-800/60 flex justify-between">
                      <span className="text-emerald-200">ফজর:</span>
                      <span className="font-semibold text-amber-200">{prayerTimes.Fajr}</span>
                    </div>
                    <div className="bg-emerald-950/60 p-2 rounded border border-emerald-800/60 flex justify-between">
                      <span className="text-emerald-200">জোহর:</span>
                      <span className="font-semibold text-amber-200">{prayerTimes.Dhuhr}</span>
                    </div>
                    <div className="bg-emerald-950/60 p-2 rounded border border-emerald-800/60 flex justify-between">
                      <span className="text-emerald-200">আসর:</span>
                      <span className="font-semibold text-amber-200">{prayerTimes.Asr}</span>
                    </div>
                    <div className="bg-emerald-950/60 p-2 rounded border border-emerald-800/60 flex justify-between">
                      <span className="text-emerald-200">মাগরিব:</span>
                      <span className="font-semibold text-amber-200">{prayerTimes.Maghrib}</span>
                    </div>
                    <div className="bg-emerald-950/60 p-2 rounded border border-emerald-800/60 flex justify-between col-span-2">
                      <span className="text-emerald-200">এশা:</span>
                      <span className="font-semibold text-amber-200">{prayerTimes.Isha}</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setActiveTab('prayer')}
                  className="w-full py-2 bg-amber-500 hover:bg-amber-400 text-emerald-950 font-bold rounded text-xs transition-colors text-center"
                >
                  পূর্ণাঙ্গ রুটিন ও সময়ের বিস্তারিত
                </button>
              </div>

            </div>

            {/* Department Cards Overview */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-emerald-950">শিক্ষা বিভাগসমূহ</h3>
                  <p className="text-xs text-neutral-500">ইবতেদায়ী থেকে উচ্চতর ফাতওয়া ও হাদীস শিক্ষা পাঠ্যক্রম</p>
                </div>
                <button
                  onClick={() => setActiveTab('departments')}
                  className="text-xs font-semibold text-emerald-800 hover:text-emerald-950 flex items-center gap-1"
                >
                  সবগুলো বিভাগ দেখুন <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {DEPARTMENTS.map((dept) => (
                  <div
                    key={dept.id}
                    className="bg-white rounded-xl border border-emerald-100 p-5 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-2xs font-semibold bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded border border-emerald-200 mb-2 inline-block">
                        {dept.duration}
                      </span>
                      <h4 className="font-bold text-neutral-900 text-sm mb-1">{dept.name}</h4>
                      <p className="text-xs font-serif text-amber-700 mb-2">{dept.arabicName}</p>
                      <p className="text-xs text-neutral-600 line-clamp-3 leading-relaxed mb-3">
                        {dept.description}
                      </p>
                    </div>

                    <button
                      onClick={() => setActiveTab('admission')}
                      className="w-full mt-2 py-1.5 bg-neutral-100 hover:bg-emerald-800 hover:text-white text-neutral-800 rounded text-xs font-medium transition-colors text-center"
                    >
                      ভর্তি ফরম পূরণ করুন
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Madrasah Assistant Panel */}
            <div className="bg-gradient-to-br from-white to-emerald-50/60 border border-emerald-200 rounded-2xl p-6 shadow-2xs space-y-4">
              <div className="flex items-center gap-3 border-b border-emerald-100 pb-3">
                <div className="h-10 w-10 rounded-xl bg-emerald-800 text-amber-300 flex items-center justify-center shadow-2xs">
                  <Bot className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold text-emerald-950 text-base flex items-center gap-2">
                    মাদ্রাসা তথ্য ও ইসলামিক এআই সহকারী
                    <span className="text-2xs bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full font-semibold border border-amber-200">
                      Gemini Powered
                    </span>
                  </h3>
                  <p className="text-xs text-neutral-500">ভর্তি প্রক্রিয়া, কারিকুলাম, কওমী শিক্ষা ব্যবস্থা ও দৈনন্দিন মাসআলা সম্পর্কে জিজ্ঞাসা করুন</p>
                </div>
              </div>

              <form onSubmit={handleAiAsk} className="flex gap-2">
                <input
                  type="text"
                  placeholder="যেমন: কিতাব বিভাগে ভর্তির শিক্ষাগত যোগ্যতা কী? অথবা হাদিয়া দেওয়ার নিয়ম কী?"
                  className="flex-1 rounded-lg border border-neutral-300 p-2.5 text-xs focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600 outline-none bg-white"
                  value={aiQuery}
                  onChange={(e) => setAiQuery(e.target.value)}
                />
                <button
                  type="submit"
                  disabled={aiLoading || !aiQuery.trim()}
                  className="bg-emerald-800 hover:bg-emerald-900 disabled:opacity-50 text-white px-4 py-2.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 shadow-2xs flex-shrink-0"
                >
                  {aiLoading ? (
                    <>
                      <div className="h-3.5 w-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      খুঁজছে...
                    </>
                  ) : (
                    <>
                      <Send className="h-3.5 w-3.5" />
                      জিজ্ঞাসা করুন
                    </>
                  )}
                </button>
              </form>

              {aiError && (
                <div className="p-3 bg-rose-50 border border-rose-200 rounded-lg text-xs text-rose-800">
                  {aiError}
                </div>
              )}

              {aiResponse && (
                <div className="bg-white border border-emerald-200 rounded-xl p-4 text-xs text-neutral-800 space-y-2 leading-relaxed shadow-2xs">
                  <span className="font-bold text-emerald-900 block border-b border-neutral-100 pb-1">
                    উত্তর:
                  </span>
                  <p className="whitespace-pre-wrap">{aiResponse}</p>
                </div>
              )}
            </div>

          </div>
        )}

        {/* ==================== ABOUT TAB ==================== */}
        {activeTab === 'about' && (
          <div className="space-y-8">
            <div className="bg-white rounded-xl border border-emerald-100 p-6 sm:p-8 shadow-2xs space-y-6">
              <div>
                <span className="text-xs font-semibold bg-emerald-50 text-emerald-800 px-3 py-1 rounded-full border border-emerald-200">
                  প্রতিষ্ঠানের পরিচয়
                </span>
                <h2 className="text-2xl font-bold text-emerald-950 mt-2">আমাদের ইতিহাস ও লক্ষ্য</h2>
              </div>

              <div className="prose prose-emerald text-xs sm:text-sm text-neutral-700 leading-relaxed space-y-4">
                <p>
                  <strong>{MADRASAH_INFO.name} ({MADRASAH_INFO.arabicName})</strong> {MADRASAH_INFO.established} সালে রাজধানীর রামপুরা-বাড্ডা সংলগ্ন মাদানী অ্যাভিনিউতে প্রতিষ্ঠা লাভ করে। প্রতিষ্ঠা লগ্ন থেকেই প্রতিষ্ঠানটি আহলে সুন্নাত ওয়াল জামাআতের আকিদা ও দারুল উলুম দেওবন্দের মহান নীতি-আদর্শের ওপর ভিত্তি করে পরিচালিত হয়ে আসছে।
                </p>
                <p>
                  সুন্নাতে নববীর পূর্ণ অনুসরণ, ছাত্রদের সুন্দর নৈতিক চরিত্র গঠন এবং যুগোপযোগী হক্কানী রাব্বানী আলেম তৈরির লক্ষ্যে জামিয়া নিরলসভাবে কাজ করে যাচ্ছে।
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-neutral-100">
                <div className="bg-amber-50/60 p-5 rounded-xl border border-amber-200/60">
                  <h3 className="font-bold text-emerald-950 text-sm mb-2 flex items-center gap-2">
                    <Award className="h-4 w-4 text-amber-700" />
                    আমাদের লক্ষ্য (Vision)
                  </h3>
                  <p className="text-xs text-neutral-700 leading-relaxed">
                    {MADRASAH_INFO.vision}
                  </p>
                </div>

                <div className="bg-emerald-50/60 p-5 rounded-xl border border-emerald-200/60">
                  <h3 className="font-bold text-emerald-950 text-sm mb-2 flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-emerald-700" />
                    বিশেষ বৈশিষ্ট্যসমূহ
                  </h3>
                  <ul className="text-xs text-neutral-700 space-y-1.5 list-disc list-inside">
                    <li>আন্তর্জাতিক খ্যাতিসম্পন্ন অভিজ্ঞ শায়খুল হাদীস ও ক্বারীগণ কর্তৃক দরস</li>
                    <li>এতিম ও দরিদ্র ছাত্রদের বিনামূল্যে লালন-পালন ও কুতুবখানা সুবিধা</li>
                    <li>আধুনিক মানসম্মত সুপরিসর ও সিসিটিভি নিয়ন্ত্রিত নিজস্ব ক্যাম্পাস</li>
                    <li>নিয়মিত মাহফিল, তাফসীর সভা ও বিতর্ক প্রতিযোগিতা</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Teachers & Shura Section */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-emerald-950">সম্মানিত আসাতেজায়ে কিরাম ও শুরা পর্ষদ</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {TEACHERS.map((teacher) => (
                  <div key={teacher.id} className="bg-white rounded-xl border border-neutral-200 p-4 text-center shadow-2xs space-y-2">
                    <div className="h-20 w-20 mx-auto rounded-full bg-emerald-100 border-2 border-emerald-700 overflow-hidden">
                      <img src={teacher.image} alt={teacher.name} className="h-full w-full object-cover" />
                    </div>
                    <h4 className="font-bold text-neutral-900 text-xs sm:text-sm">{teacher.name}</h4>
                    <p className="text-2xs font-semibold text-emerald-800">{teacher.title}</p>
                    <p className="text-2xs text-neutral-500">{teacher.qualification}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ==================== DEPARTMENTS TAB ==================== */}
        {activeTab === 'departments' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-emerald-950">শিক্ষা বিভাগ ও পাঠ্যক্রম সূচী</h2>
              <p className="text-xs text-neutral-500">জামিয়াতুল আমিনের সকল শিক্ষাক্রম দরসে নেজামী ও আন্তর্জাতিক মানদণ্ডে পরিচালিত</p>
            </div>

            <div className="space-y-6">
              {DEPARTMENTS.map((dept) => (
                <div key={dept.id} className="bg-white rounded-xl border border-emerald-100 p-6 shadow-2xs space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-neutral-100 pb-3">
                    <div>
                      <span className="text-2xs font-bold text-amber-800 bg-amber-50 px-2.5 py-0.5 rounded border border-amber-200">
                        মেয়াদ: {dept.duration}
                      </span>
                      <h3 className="text-lg font-bold text-emerald-950 mt-1">{dept.name}</h3>
                      <p className="text-xs font-serif text-amber-700">{dept.arabicName}</p>
                    </div>

                    <button
                      onClick={() => {
                        setAdmissionForm(prev => ({ ...prev, department: dept.id }));
                        setActiveTab('admission');
                      }}
                      className="bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-medium px-4 py-2 rounded-lg transition-colors shadow-2xs self-start sm:self-auto"
                    >
                      এই বিভাগে ভর্তি আবেদন
                    </button>
                  </div>

                  <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed">
                    {dept.description}
                  </p>

                  <div className="bg-neutral-50 p-4 rounded-lg border border-neutral-200">
                    <h4 className="text-xs font-bold text-emerald-900 mb-2">বিশেষ সুবিধা ও পাঠ্যবিষয়:</h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-neutral-700">
                      {dept.features.map((feat, idx) => (
                        <li key={idx} className="flex items-center gap-1.5">
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 flex-shrink-0" />
                          {feat}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== ADMISSION TAB ==================== */}
        {activeTab === 'admission' && (
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="bg-white rounded-xl border border-emerald-100 p-6 shadow-2xs space-y-6">
              <div>
                <span className="text-xs font-semibold bg-emerald-50 text-emerald-800 px-3 py-1 rounded-full border border-emerald-200">
                  ভর্তি ফরম ১৪৪৬ হিজরী
                </span>
                <h2 className="text-xl font-bold text-emerald-950 mt-2">অনলাইন ভর্তি আবেদন ফরম</h2>
                <p className="text-xs text-neutral-500">সঠিক তথ্য দিয়ে ফরমটি পূরণ করুন। তথ্য জমা শেষে অটোমেটিক স্লিপ তৈরি হবে।</p>
              </div>

              {admissionSlip ? (
                <div className="bg-emerald-50 border-2 border-emerald-600 rounded-xl p-6 space-y-4 text-emerald-950">
                  <div className="flex items-center justify-between border-b border-emerald-200 pb-3">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-6 w-6 text-emerald-600" />
                      <h3 className="font-bold text-base">ভর্তি আবেদন সফলভাবে গৃহীত হয়েছে!</h3>
                    </div>
                    <span className="text-xs font-mono font-bold bg-white px-2.5 py-1 rounded border border-emerald-300">
                      {admissionSlip.id}
                    </span>
                  </div>

                  <div className="bg-white p-4 rounded-lg border border-emerald-200 space-y-2 text-xs font-mono">
                    <p><strong>আবেদনকারীর নাম:</strong> {admissionSlip.data.studentName}</p>
                    <p><strong>পিতার নাম:</strong> {admissionSlip.data.fatherName}</p>
                    <p><strong>আবেদনের বিভাগ:</strong> {admissionSlip.data.department}</p>
                    <p><strong>অভিভাবকের মোবাইল:</strong> {admissionSlip.data.guardianPhone}</p>
                    <p><strong>তারিখ:</strong> {admissionSlip.date}</p>
                  </div>

                  <p className="text-xs text-emerald-800">
                    * উক্ত ট্র্যাকিং নম্বর বা স্লিপটি মাদ্রাসা অফিসে জমা দিয়ে ভাইভা ও সাক্ষাৎকারে অংশগ্রহণ করুন।
                  </p>

                  <div className="flex gap-2 pt-2">
                    <button
                      onClick={() => window.print()}
                      className="bg-emerald-800 hover:bg-emerald-900 text-white font-medium px-4 py-2 rounded text-xs transition-colors flex items-center gap-1.5"
                    >
                      <Printer className="h-3.5 w-3.5" /> স্লিপ প্রিন্ট করুন
                    </button>
                    <button
                      onClick={() => setAdmissionSlip(null)}
                      className="bg-white border border-emerald-300 text-emerald-900 font-medium px-4 py-2 rounded text-xs transition-colors"
                    >
                      নতুন আবেদন করুন
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleAdmissionSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-neutral-700 mb-1">
                        ছাত্রের পূর্ণ নাম *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="যেমন: মুহাম্মদ আব্দুল্লাহ"
                        className="w-full rounded-lg border border-neutral-300 p-2.5 text-xs focus:ring-2 focus:ring-emerald-600 outline-none"
                        value={admissionForm.studentName}
                        onChange={(e) => setAdmissionForm({ ...admissionForm, studentName: e.target.value })}
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-neutral-700 mb-1">
                        পিতার নাম *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="যেমন: আব্দুল কুদ্দুস"
                        className="w-full rounded-lg border border-neutral-300 p-2.5 text-xs focus:ring-2 focus:ring-emerald-600 outline-none"
                        value={admissionForm.fatherName}
                        onChange={(e) => setAdmissionForm({ ...admissionForm, fatherName: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-neutral-700 mb-1">
                        অভিভাবকের মোবাইল নম্বর *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="০১৭০০০০০১১১"
                        className="w-full rounded-lg border border-neutral-300 p-2.5 text-xs focus:ring-2 focus:ring-emerald-600 outline-none"
                        value={admissionForm.guardianPhone}
                        onChange={(e) => setAdmissionForm({ ...admissionForm, guardianPhone: e.target.value })}
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-neutral-700 mb-1">
                        আকাঙ্ক্ষিত শিক্ষা বিভাগ *
                      </label>
                      <select
                        className="w-full rounded-lg border border-neutral-300 p-2.5 text-xs bg-white focus:ring-2 focus:ring-emerald-600 outline-none"
                        value={admissionForm.department}
                        onChange={(e) => setAdmissionForm({ ...admissionForm, department: e.target.value })}
                      >
                        <option value="maktab">নূরানী ও বুনিয়াদী মক্তব বিভাগ</option>
                        <option value="hifz">হিফজুল কুরআন বিভাগ</option>
                        <option value="kitab">কিতাব বিভাগ (ইবতেদায়ী হতে দাওরায়ে হাদীস)</option>
                        <option value="ifta">উচ্চতর ইফতা ও ফিকহ গবেষণা</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1">
                      বর্তমান স্থায়ী ঠিকানা
                    </label>
                    <textarea
                      rows={2}
                      placeholder="গ্রাম/রোড, ডাকঘর, থানা ও জেলা..."
                      className="w-full rounded-lg border border-neutral-300 p-2.5 text-xs focus:ring-2 focus:ring-emerald-600 outline-none"
                      value={admissionForm.address}
                      onChange={(e) => setAdmissionForm({ ...admissionForm, address: e.target.value })}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-emerald-800 hover:bg-emerald-900 text-white font-bold rounded-lg text-xs transition-colors shadow-2xs"
                  >
                    ভর্তি আবেদন জমা দিন
                  </button>
                </form>
              )}
            </div>
          </div>
        )}

        {/* ==================== RESULTS TAB ==================== */}
        {activeTab === 'results' && (
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="bg-white rounded-xl border border-emerald-100 p-6 shadow-2xs space-y-6">
              <div>
                <h2 className="text-xl font-bold text-emerald-950">পরীক্ষার অনলাইন ফলাফল পোর্টাল</h2>
                <p className="text-xs text-neutral-500">শিক্ষার্থীর রোল নম্বর দিয়ে বার্ষিক বা সাময়িক পরীক্ষার নম্বরপত্র দেখুন (নমুনা রোল: ১০০১, ১০০২, ২০০১)</p>
              </div>

              <form onSubmit={handleResultSearch} className="flex gap-2">
                <input
                  type="text"
                  placeholder="রোল নম্বর লিখুন (যেমন: 1001)"
                  className="flex-1 rounded-lg border border-neutral-300 p-2.5 text-xs font-mono focus:ring-2 focus:ring-emerald-600 outline-none"
                  value={searchRoll}
                  onChange={(e) => setSearchRoll(e.target.value)}
                />
                <button
                  type="submit"
                  className="bg-emerald-800 hover:bg-emerald-900 text-white font-semibold px-5 py-2.5 rounded-lg text-xs transition-colors shadow-2xs flex items-center gap-1.5"
                >
                  <Search className="h-4 w-4" /> রেজাল্ট খুঁজুন
                </button>
              </form>

              {resultError && (
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-900 flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 text-amber-600 flex-shrink-0" />
                  {resultError}
                </div>
              )}

              {foundResult && (
                <div className="border border-emerald-200 rounded-xl p-6 bg-emerald-50/30 space-y-5">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-emerald-200 pb-4 gap-2">
                    <div>
                      <h3 className="text-lg font-bold text-emerald-950">{foundResult.name}</h3>
                      <p className="text-xs text-neutral-600">পিতার নাম: {foundResult.fatherName} &bull; রোল: {foundResult.roll}</p>
                      <p className="text-xs text-emerald-800 font-semibold mt-0.5">{foundResult.className} - {foundResult.year}</p>
                    </div>

                    <div className="text-right sm:text-right">
                      <span className="text-xs font-bold bg-amber-500 text-emerald-950 px-3 py-1 rounded-full inline-block shadow-2xs">
                        গ্রেড: {foundResult.grade}
                      </span>
                      <p className="text-xs text-neutral-600 mt-1">মোট নম্বর: {foundResult.totalMarks}</p>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-xs text-left">
                      <thead className="bg-emerald-900 text-white">
                        <tr>
                          <th className="p-2.5 rounded-tl-lg">বিষয় / কিতাবের নাম</th>
                          <th className="p-2.5 text-center">প্রাপ্ত নম্বর</th>
                          <th className="p-2.5 text-right rounded-tr-lg">গ্রেড/মান</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-emerald-100 bg-white">
                        {foundResult.subjects.map((sub, idx) => (
                          <tr key={idx}>
                            <td className="p-2.5 font-medium text-neutral-800">{sub.subject}</td>
                            <td className="p-2.5 text-center font-mono font-bold text-emerald-900">{sub.marks}</td>
                            <td className="p-2.5 text-right font-medium text-amber-700">{sub.grade}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="flex justify-end pt-2">
                    <button
                      onClick={() => window.print()}
                      className="bg-emerald-800 text-white font-medium px-4 py-2 rounded text-xs hover:bg-emerald-900 transition-colors flex items-center gap-1.5"
                    >
                      <Printer className="h-3.5 w-3.5" /> নম্বরপত্র প্রিন্ট করুন
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ==================== DONATION & ZAKAT TAB ==================== */}
        {activeTab === 'donation' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Online Donation Form */}
              <div className="bg-white rounded-xl border border-emerald-100 p-6 shadow-2xs space-y-5">
                <div>
                  <span className="text-2xs font-semibold bg-amber-100 text-amber-900 px-2.5 py-0.5 rounded border border-amber-200">
                    লিল্লাহ ফান্ড ও এতিম তহবিল
                  </span>
                  <h2 className="text-xl font-bold text-emerald-950 mt-1">অনলাইন অনুদান প্রদান</h2>
                  <p className="text-xs text-neutral-500">আপনার সদাকাহ ও হাদিয়া এতিম ছাত্রদের খাদ্য ও সুশিক্ষায় ব্যবহৃত হয়</p>
                </div>

                {donationReceipt ? (
                  <div className="bg-amber-50 border border-amber-300 rounded-xl p-5 space-y-3 text-xs text-amber-950">
                    <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm">
                      <CheckCircle2 className="h-5 w-5" /> অনুদানের রসিদ তৈরি হয়েছে!
                    </div>
                    <div className="bg-white p-3 rounded border border-amber-200 space-y-1 font-mono">
                      <p><strong>রসিদ নং:</strong> {donationReceipt.id}</p>
                      <p><strong>দাতা:</strong> {donationReceipt.name}</p>
                      <p><strong>পরিমাণ:</strong> ৳ {donationReceipt.amount}</p>
                      <p><strong>খাত:</strong> {donationReceipt.purpose}</p>
                      <p><strong>ট্রানজেকশন ID:</strong> {donationReceipt.trx}</p>
                    </div>
                    <p className="text-2xs text-neutral-600">
                      আল্লাহ তা'আলা আপনার দানকে কবুল فرمান ও বরকত দান করুন। আমীন।
                    </p>
                    <button
                      onClick={() => setDonationReceipt(null)}
                      className="w-full py-2 bg-emerald-800 text-white font-medium rounded text-xs"
                    >
                      পুনরায় দান করুন
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleDonationSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-neutral-700 mb-1">অনুদানের খাত</label>
                      <select
                        className="w-full rounded-lg border border-neutral-300 p-2.5 text-xs bg-white"
                        value={donationPurpose}
                        onChange={(e) => setDonationPurpose(e.target.value)}
                      >
                        <option value="এতিমখানা খাবার তহবিল">এতিমখানা খাবার তহবিল (সাধারণ সদাকাহ)</option>
                        <option value="বাৎসরিক যাকাত ফান্ড">বাৎসরিক যাকাত ফান্ড</option>
                        <option value="মাদ্রাসা ও মসজিদ নির্মাণ ফান্ড">মাদ্রাসা ও মসজিদ নির্মাণ ফান্ড</option>
                        <option value="কুতুবখানা (বইপুস্তক ফান্ড)">কুতুবখানা (বইপুস্তক ফান্ড)</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-neutral-700 mb-1">দাতার নাম *</label>
                        <input
                          type="text"
                          required
                          placeholder="আপনার নাম"
                          className="w-full rounded-lg border border-neutral-300 p-2.5 text-xs"
                          value={donorName}
                          onChange={(e) => setDonorName(e.target.value)}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-neutral-700 mb-1">মোবাইল *</label>
                        <input
                          type="tel"
                          required
                          placeholder="০১৭০০০০০১১১"
                          className="w-full rounded-lg border border-neutral-300 p-2.5 text-xs"
                          value={donorPhone}
                          onChange={(e) => setDonorPhone(e.target.value)}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-neutral-700 mb-1">অনুদানের পরিমাণ (টাকা) *</label>
                      <input
                        type="number"
                        required
                        className="w-full rounded-lg border border-neutral-300 p-2.5 text-xs font-mono font-bold text-emerald-950"
                        value={donationAmount}
                        onChange={(e) => setDonationAmount(e.target.value)}
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-neutral-700 mb-1">পেমেন্ট মাধ্যম</label>
                      <div className="grid grid-cols-3 gap-2 text-xs">
                        <button
                          type="button"
                          onClick={() => setPaymentMethod('bkash')}
                          className={`p-2 rounded border text-center font-bold ${
                            paymentMethod === 'bkash' ? 'bg-pink-50 border-pink-500 text-pink-700' : 'border-neutral-200'
                          }`}
                        >
                          বিকাশ
                        </button>
                        <button
                          type="button"
                          onClick={() => setPaymentMethod('nagad')}
                          className={`p-2 rounded border text-center font-bold ${
                            paymentMethod === 'nagad' ? 'bg-orange-50 border-orange-500 text-orange-700' : 'border-neutral-200'
                          }`}
                        >
                          নগদ
                        </button>
                        <button
                          type="button"
                          onClick={() => setPaymentMethod('bank')}
                          className={`p-2 rounded border text-center font-bold ${
                            paymentMethod === 'bank' ? 'bg-emerald-50 border-emerald-500 text-emerald-800' : 'border-neutral-200'
                          }`}
                        >
                          ব্যাংক
                        </button>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 bg-amber-600 hover:bg-amber-500 text-white font-bold rounded-lg text-xs shadow-2xs transition-colors"
                    >
                      দান জমা করুন ও রসিদ পান
                    </button>
                  </form>
                )}
              </div>

              {/* Bank & Mobile Banking Info & Zakat Calculator */}
              <div className="space-y-6">
                
                {/* Mobile Banking Accounts */}
                <div className="bg-emerald-950 text-white rounded-xl p-6 shadow-2xs space-y-3">
                  <h3 className="font-bold text-amber-300 text-sm flex items-center gap-2">
                    <QrCode className="h-4 w-4" /> অফিশিয়াল পেমেন্ট অ্যাকাউন্টসমূহ
                  </h3>
                  <div className="space-y-2 text-xs text-emerald-100">
                    <p><strong>বিকাশ (মার্চেন্ট):</strong> {MADRASAH_INFO.bkash}</p>
                    <p><strong>নগদ (পার্সোনাল):</strong> {MADRASAH_INFO.nagad}</p>
                    <p><strong>রকেট:</strong> {MADRASAH_INFO.rocket}</p>
                    <p><strong>ব্যাংক অ্যাকাউন্ট:</strong> {MADRASAH_INFO.bankAccount}</p>
                  </div>
                </div>

                {/* Quick Zakat Calculator */}
                <div className="bg-white rounded-xl border border-neutral-200 p-6 shadow-2xs space-y-4">
                  <h3 className="font-bold text-emerald-950 text-sm flex items-center gap-2">
                    <Calculator className="h-4 w-4 text-emerald-700" />
                    সহজ যাকাত ক্যালকুলেটর (আকর্ষণীয় হিসাব)
                  </h3>

                  <div className="space-y-3 text-xs">
                    <div>
                      <label className="block text-neutral-600 mb-1">নগদ টাকা ও সেভিংস (BDT)</label>
                      <input
                        type="number"
                        className="w-full rounded border border-neutral-300 p-2 text-xs font-mono"
                        value={cashValue}
                        onChange={(e) => setCashValue(Number(e.target.value))}
                      />
                    </div>
                    <div>
                      <label className="block text-neutral-600 mb-1">স্বর্ণ (গ্রাম হিসাব)</label>
                      <input
                        type="number"
                        className="w-full rounded border border-neutral-300 p-2 text-xs font-mono"
                        value={goldGrams}
                        onChange={(e) => setGoldGrams(Number(e.target.value))}
                      />
                    </div>

                    <div className="p-3 bg-amber-50 rounded border border-amber-200 flex justify-between items-center font-bold text-amber-950">
                      <span>আনুমানিক দেয় যাকাত (২.৫%):</span>
                      <span className="text-sm font-mono text-emerald-800">৳ {calculateZakat()}</span>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          </div>
        )}

        {/* ==================== NOTICES TAB ==================== */}
        {activeTab === 'notices' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <h2 className="text-xl font-bold text-emerald-950">নোটিশ বোর্ড ও সংবাদ</h2>
                <p className="text-xs text-neutral-500">মাদ্রাসার সাম্প্রতিক ঘোষণা, পরীক্ষার সময়সূচী ও ছুটি সম্পর্কিত নোটিশ</p>
              </div>

              <div className="flex gap-1.5 flex-wrap">
                {['সকল', 'ভর্তি', 'পরীক্ষা', 'ছুটি', 'অন্যান্য'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                      selectedCategory === cat ? 'bg-emerald-800 text-white' : 'bg-white border border-neutral-200 text-neutral-700'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {NOTICES.filter(n => selectedCategory === 'সকল' || n.category === selectedCategory).map((notice) => (
                <div key={notice.id} className="bg-white rounded-xl border border-neutral-200 p-5 shadow-2xs hover:border-emerald-300 transition-all space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-2xs font-semibold bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded border border-emerald-200">
                      {notice.category}
                    </span>
                    <span className="text-2xs text-neutral-400 flex items-center gap-1">
                      <Calendar className="h-3 w-3" /> {notice.date}
                    </span>
                  </div>

                  <h3 className="font-bold text-neutral-900 text-sm sm:text-base">{notice.title}</h3>
                  <p className="text-xs text-neutral-600 leading-relaxed">{notice.content}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== PRAYER TAB ==================== */}
        {activeTab === 'prayer' && (
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="bg-white rounded-xl border border-emerald-100 p-6 shadow-2xs space-y-6">
              <div>
                <h2 className="text-xl font-bold text-emerald-950">সালাতের সময়সূচী ও মাসনুন দোয়া</h2>
                <p className="text-xs text-neutral-500">ঢাকা ও পার্শ্ববর্তী এলাকার জন্য দৈনন্দিন সালাতের স্থায়ী সময়সূচী</p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {Object.entries(prayerTimes).map(([pName, pTime]) => (
                  <div key={pName} className="bg-emerald-900 text-white p-4 rounded-xl text-center space-y-1">
                    <p className="text-xs text-amber-300 font-semibold">{pName}</p>
                    <p className="text-lg font-bold font-mono text-emerald-100">{pTime}</p>
                  </div>
                ))}
              </div>

              <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-5 space-y-3">
                <h3 className="font-bold text-amber-950 text-sm">দৈনন্দিন গুরুত্বপূর্ণ মাসনুন দোয়া</h3>
                <p className="text-xs text-neutral-800 leading-relaxed">
                  <strong>মসজিদে প্রবেশের দোয়া:</strong> اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ (হে আল্লাহ! আমার জন্য তোমার রহমতের দরজাসমূহ খুলে দাও।)
                </p>
                <p className="text-xs text-neutral-800 leading-relaxed">
                  <strong>মসজিদ হতে বের হওয়ার দোয়া:</strong> اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ (হে আল্লাহ! আমি তোমার অনুগ্রহ প্রার্থনা করছি।)
                </p>
              </div>
            </div>
          </div>
        )}

        {/* ==================== CONTACT & FATWA TAB ==================== */}
        {activeTab === 'contact' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Ask Fatwa Form */}
              <div className="bg-white rounded-xl border border-emerald-100 p-6 shadow-2xs space-y-4">
                <div>
                  <span className="text-2xs font-semibold bg-emerald-50 text-emerald-800 px-2.5 py-0.5 rounded border border-emerald-200">
                    ইফতা ও গবেষণা বিভাগ
                  </span>
                  <h2 className="text-xl font-bold text-emerald-950 mt-1">অনলাইন ফতোয়া ও মাসআলা প্রশ্ন</h2>
                  <p className="text-xs text-neutral-500">আপনার শরয়ী জিজ্ঞাসা লিখে পাঠান। মুফতি সাহেবগণ শীঘ্রই সমাধান প্রদান করবেন।</p>
                </div>

                <form onSubmit={handleFatwaSubmit} className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1">আপনার নাম (ঐচ্ছিক)</label>
                    <input
                      type="text"
                      placeholder="মুহাম্মদ আবদুল্লাহ"
                      className="w-full rounded-lg border border-neutral-300 p-2.5 text-xs"
                      value={fatwaName}
                      onChange={(e) => setFatwaName(e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1">আপনার প্রশ্ন / বিষয় *</label>
                    <textarea
                      rows={4}
                      required
                      placeholder="মাসআলাটি বিস্তারিত লিখুন..."
                      className="w-full rounded-lg border border-neutral-300 p-2.5 text-xs"
                      value={fatwaQuestion}
                      onChange={(e) => setFatwaQuestion(e.target.value)}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white font-bold rounded-lg text-xs shadow-2xs transition-colors"
                  >
                    প্রশ্ন পাঠান
                  </button>
                </form>
              </div>

              {/* Address & FAQs */}
              <div className="space-y-6">
                
                <div className="bg-white rounded-xl border border-neutral-200 p-6 shadow-2xs space-y-3">
                  <h3 className="font-bold text-emerald-950 text-sm">যোগাযোগের ঠিকানা</h3>
                  <div className="space-y-2 text-xs text-neutral-700">
                    <p className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-emerald-700" />
                      {MADRASAH_INFO.address}
                    </p>
                    <p className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-emerald-700" />
                      {MADRASAH_INFO.phone}
                    </p>
                    <p className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-emerald-700" />
                      {MADRASAH_INFO.email}
                    </p>
                  </div>
                </div>

                {/* FAQ List */}
                <div className="bg-white rounded-xl border border-neutral-200 p-6 shadow-2xs space-y-3">
                  <h3 className="font-bold text-emerald-950 text-sm">সাধারণ প্রশ্নাবলী (FAQs)</h3>
                  <div className="space-y-3">
                    {FAQS.map((faq, idx) => (
                      <div key={idx} className="border-b border-neutral-100 pb-2">
                        <p className="text-xs font-bold text-neutral-800">{faq.q}</p>
                        <p className="text-2xs text-neutral-600 mt-1">{faq.a}</p>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="bg-emerald-950 text-emerald-200 border-t border-emerald-900 py-8 mt-auto text-xs">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-3 gap-6 mb-6">
          <div className="space-y-2">
            <h4 className="font-bold text-amber-300 text-sm">{MADRASAH_INFO.name}</h4>
            <p className="text-2xs text-emerald-300 leading-relaxed">
              {MADRASAH_INFO.arabicName} &bull; {MADRASAH_INFO.tagline}
            </p>
            <p className="text-2xs text-emerald-400">
              {MADRASAH_INFO.address}
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-amber-300 text-sm">দ্রুত লিঙ্ক</h4>
            <ul className="space-y-1 text-2xs text-emerald-300">
              <li><button onClick={() => setActiveTab('admission')} className="hover:underline">অনলাইন ভর্তি ফরম</button></li>
              <li><button onClick={() => setActiveTab('results')} className="hover:underline">পরীক্ষার ফলাফল পোর্টাল</button></li>
              <li><button onClick={() => setActiveTab('donation')} className="hover:underline">এতিম তহবিলে দান</button></li>
              <li><button onClick={() => setActiveTab('notices')} className="hover:underline">নোটিশ বোর্ড</button></li>
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-amber-300 text-sm">পেমেন্ট হেল্পলাইন</h4>
            <p className="text-2xs text-emerald-300">
              অনলাইন ফি বা অনুদান সংক্রান্ত যেকোনো সহায়তায় যোগাযোগ করুন:
            </p>
            <p className="text-xs font-mono font-bold text-amber-200">
              {MADRASAH_INFO.phone}
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 pt-4 border-t border-emerald-900 text-center text-2xs text-emerald-400 flex flex-col sm:flex-row justify-between items-center gap-2">
          <span>&copy; {new Date().getFullYear()} {MADRASAH_INFO.name}। সর্বস্বত্ব সংরক্ষিত।</span>
          <span>Google AI Studio Platform</span>
        </div>
      </footer>

      {/* Floating Action Buttons */}
      <div 
        id="floating-action-buttons"
        className="fixed bottom-4 left-1/2 -translate-x-1/2 sm:translate-x-0 sm:left-auto sm:right-6 sm:bottom-6 z-50 flex items-center sm:flex-col gap-3 p-2 sm:p-0 rounded-full sm:rounded-none bg-emerald-950/20 sm:bg-transparent backdrop-blur-md sm:backdrop-blur-none border border-white/20 sm:border-none shadow-2xl sm:shadow-none transition-all duration-300"
      >
        {/* WhatsApp Button */}
        <a
          id="btn-floating-whatsapp"
          href="https://wa.me/8801957311472"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
          className="group relative flex items-center justify-center w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-emerald-500/90 hover:bg-emerald-600 text-white shadow-lg shadow-emerald-500/30 backdrop-blur-md border border-white/30 hover:scale-110 active:scale-95 transition-all duration-300"
        >
          <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
            <path d="M12.012 2c-5.506 0-9.989 4.478-9.989 9.984 0 1.758.459 3.474 1.33 4.982L2 22l5.176-1.348a9.982 9.982 0 004.836 1.251h.004c5.505 0 9.989-4.478 9.989-9.984 0-2.667-1.037-5.176-2.922-7.062A9.925 9.925 0 0012.012 2zm5.835 14.195c-.247.692-1.222 1.28-1.723 1.362-.464.076-1.07.135-3.096-.698-2.585-1.061-4.24-3.693-4.368-3.864-.128-.171-1.045-1.39-1.045-2.652 0-1.262.661-1.884.897-2.141.236-.257.514-.321.685-.321.171 0 .343.002.493.008.16.007.375-.06.586.446.214.514.729 1.777.793 1.906.064.128.107.278.021.45-.085.171-.128.278-.257.428-.128.15-.27.335-.385.45-.128.128-.261.268-.112.524.15.257.666 1.097 1.428 1.775.98.873 1.808 1.144 2.065 1.272.257.128.407.107.557-.064.15-.171.642-.75.813-1.007.171-.257.343-.214.578-.128.236.085 1.5.707 1.757.835.257.128.428.192.492.3.064.107.064.62-.183 1.312z" />
          </svg>
          <span className="hidden sm:block absolute right-15 opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-emerald-950 text-white text-2xs px-2.5 py-1 rounded shadow-md whitespace-nowrap pointer-events-none">
            হোয়াটসঅ্যাপে যোগাযোগ
          </span>
        </a>

        {/* Facebook Button */}
        <a
          id="btn-floating-facebook"
          href="https://www.facebook.com/share/1E8TpfgRzU/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Facebook"
          className="group relative flex items-center justify-center w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-blue-600/90 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/30 backdrop-blur-md border border-white/30 hover:scale-110 active:scale-95 transition-all duration-300"
        >
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
          </svg>
          <span className="hidden sm:block absolute right-15 opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-emerald-950 text-white text-2xs px-2.5 py-1 rounded shadow-md whitespace-nowrap pointer-events-none">
            ফেসবুক পেজ দেখুন
          </span>
        </a>

        {/* Call Button */}
        <a
          id="btn-floating-call"
          href="tel:+8801957311472"
          aria-label="Call Now"
          className="group relative flex items-center justify-center w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-amber-600/90 hover:bg-amber-700 text-white shadow-lg shadow-amber-600/30 backdrop-blur-md border border-white/30 hover:scale-110 active:scale-95 transition-all duration-300"
        >
          <Phone className="w-5 h-5" />
          <span className="hidden sm:block absolute right-15 opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-emerald-950 text-white text-2xs px-2.5 py-1 rounded shadow-md whitespace-nowrap pointer-events-none">
            সরাসরি কল করুন
          </span>
        </a>
      </div>

    </div>
  );
}
