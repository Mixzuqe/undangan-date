import React, { useState, useEffect, useRef } from 'react';
import { 
  Heart, Mail, CalendarHeart, Clock, Utensils, Coffee, 
  Film, Footprints, TentTree, Gamepad2, ShoppingBag, 
  Sofa, Share2, MessageCircle, RotateCcw, Check
} from 'lucide-react';

// --- KONFIGURASI NAMA ---
const PARTNER_NAME = "Afrillia";
const MY_NAME = "Pengagum Rahasiamu";

// --- KOMPONEN UTAMA ---
export default function App() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    date: '',
    timeOfDay: '',
    exactTime: '',
    activity: '',
    customActivity: '',
    dressCode: '',
    customDressCode: '',
    message: ''
  });

  const nextStep = () => setStep((prev) => prev + 1);
  const resetForm = () => {
    setStep(1);
    setFormData({
      date: '', timeOfDay: '', exactTime: '', activity: '', customActivity: '',
      dressCode: '', customDressCode: '', message: ''
    });
  };

  const updateData = (key, value) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="min-h-[100dvh] w-full bg-[#FDFBF7] flex justify-center items-center font-sans text-slate-700 relative overflow-x-hidden">
      {/* Import Font dari Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@400..700&family=Nunito:ital,wght@0,200..1000;1,200..1000&display=swap');
        .font-handwriting { font-family: 'Caveat', cursive; }
        .font-sans { font-family: 'Nunito', sans-serif; }
        
        .fade-in { animation: fadeIn 0.6s ease-in-out forwards; }
        .slide-up { animation: slideUp 0.5s ease-out forwards; }
        
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .heart-particle {
          position: absolute;
          top: -10vh;
          animation: fall linear forwards;
        }
        @keyframes fall {
          to { transform: translateY(110vh) rotate(360deg); }
        }
      `}</style>

      <div className="w-full max-w-md min-h-[100dvh] bg-[#EDF1F4] sm:bg-[#FDFBF7] sm:shadow-2xl sm:border border-slate-100 relative overflow-hidden flex flex-col items-center justify-center p-6">
        
        {step === 1 && <Step1_Envelope onOpen={nextStep} />}
        {step === 2 && <Step2_Question onYes={nextStep} />}
        {step === 3 && <Step3_Yay onComplete={nextStep} />}
        {step === 4 && <Step4_DateTime data={formData} updateData={updateData} onNext={nextStep} />}
        {step === 5 && <Step5_Activity data={formData} updateData={updateData} onNext={nextStep} />}
        {step === 6 && <Step6_DressCode data={formData} updateData={updateData} onNext={nextStep} />}
        {step === 7 && <Step7_Message data={formData} updateData={updateData} onNext={nextStep} />}
        {step === 8 && <Step8_Ticket data={formData} onReset={resetForm} />}

      </div>
    </div>
  );
}

// --- KOMPONEN STEP 1: AMPLOP ---
function Step1_Envelope({ onOpen }) {
  return (
    <div className="flex flex-col items-center text-center fade-in cursor-pointer" onClick={onOpen}>
      <div className="relative mb-8 transform transition hover:scale-105 active:scale-95 animate-pulse">
        {/* SVG Amplop */}
        <svg width="180" height="120" viewBox="0 0 180 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="0" y="0" width="180" height="120" rx="10" fill="#FFE5E5"/>
          <path d="M0 10C0 4.47715 4.47715 0 10 0H170C175.523 0 180 4.47715 180 10V60L90 100L0 60V10Z" fill="#FFD1D1"/>
          <path d="M0 120L80 70L0 20V120Z" fill="#FFC2C2"/>
          <path d="M180 120L100 70L180 20V120Z" fill="#FFC2C2"/>
          <circle cx="90" cy="65" r="18" fill="#FF4D4D" className="shadow-md" />
          <Heart className="absolute text-white w-5 h-5" style={{ top: '56px', left: '80px', fill: 'white' }} />
        </svg>
      </div>
      <h1 className="font-handwriting text-3xl font-bold text-slate-700 mb-1">UNDANGAN PRIBADI</h1>
      <p className="font-handwriting text-xl text-slate-500 mb-8">buat {PARTNER_NAME}</p>
      <p className="text-sm text-slate-400 max-w-xs animate-bounce mt-4">
        Ada sesuatu buat kamu sayangku. Tap amplopnya buat buka. 💌
      </p>
    </div>
  );
}

// --- KOMPONEN STEP 2: AJAKAN KENCAN ---
function Step2_Question({ onYes }) {
  const [noStyle, setNoStyle] = useState({});
  const containerRef = useRef(null);

  const moveButton = () => {
    if (!containerRef.current) return;
    const container = containerRef.current.getBoundingClientRect();
    // Generate random position within safe bounds
    const x = Math.random() * (container.width - 100); 
    const y = Math.random() * (container.height - 50);
    
    setNoStyle({
      position: 'absolute',
      left: `${x}px`,
      top: `${y}px`,
      transition: 'all 0.2s ease-out'
    });
  };

  return (
    <div className="flex flex-col items-center w-full h-full justify-center fade-in relative py-10" ref={containerRef}>
      {/* Polaroid Frame */}
      <div className="bg-white p-3 pb-10 shadow-lg rounded-sm transform rotate-[-3deg] mb-8 w-48 relative">
        <div className="w-full h-48 bg-slate-200 overflow-hidden mb-2 rounded-sm">
          {/* Foto Pasangan dari file yang diupload */}
          <img 
            src="afril.jpeg"
            alt="Foto Pasangan" 
            className="w-full h-full object-cover"
          />
        </div>
        <p className="font-handwriting text-center text-lg text-slate-600 absolute bottom-2 left-0 w-full">buat {PARTNER_NAME}</p>
      </div>

      <h2 className="font-handwriting text-4xl text-center font-bold text-slate-800 mb-2 leading-tight">
        Mau enggaa kamu<br/>pergi kencan<br/>denganku?
      </h2>
      <p className="font-handwriting text-lg text-slate-500 mb-10">udaa, pencet aja tombol "mau banget"</p>

      {/* Buttons */}
      <div className="flex flex-col items-center gap-4 w-full h-32 relative">
        <button 
          onClick={onYes}
          className="bg-[#5D80A6] text-white font-bold py-3 px-10 rounded-full shadow-lg hover:bg-[#4a6b8c] active:scale-95 transition text-lg z-10"
        >
          mau buanget!
        </button>
        
        <button 
          style={noStyle}
          onMouseEnter={moveButton}
          onTouchStart={moveButton}
          onClick={moveButton} // In case they somehow manage to click it
          className="bg-slate-100 text-slate-500 font-semibold py-2 px-6 rounded-full shadow-sm hover:bg-slate-200 transition text-sm z-20"
        >
          ga ah
        </button>
      </div>
    </div>
  );
}

// --- KOMPONEN STEP 3: ANIMASI KONFIRMASI ---
function Step3_Yay({ onComplete }) {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    // Generate particles
    const newParticles = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      animationDuration: `${Math.random() * 2 + 2}s`,
      animationDelay: `${Math.random() * 1}s`,
      size: `${Math.random() * 20 + 10}px`
    }));
    setParticles(newParticles);

    const timer = setTimeout(() => {
      onComplete();
    }, 3000); // Lanjut setelah 3 detik

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="flex flex-col items-center justify-center w-full h-full fade-in">
      {particles.map(p => (
        <Heart 
          key={p.id} 
          className="heart-particle text-pink-400 opacity-70"
          style={{ 
            left: p.left, 
            width: p.size, 
            height: p.size,
            animationDuration: p.animationDuration,
            animationDelay: p.animationDelay,
            fill: '#FFB6C1'
          }} 
        />
      ))}
      <div className="z-10 bg-white/60 backdrop-blur-sm p-6 rounded-3xl shadow-xl text-center transform scale-110">
        <h2 className="font-handwriting text-5xl font-bold text-[#D9777F] mb-2">Yeay!</h2>
        <p className="font-handwriting text-3xl text-slate-700">{PARTNER_NAME} bilang iya 💕</p>
      </div>
    </div>
  );
}

// --- KOMPONEN STEP 4: PEMILIHAN WAKTU ---
function Step4_DateTime({ data, updateData, onNext }) {
  const times = ["Pagi", "Siang", "Sore", "Malam"];
  
  const isComplete = data.date && data.timeOfDay;

  return (
    <div className="w-full flex flex-col slide-up">
      <h2 className="font-handwriting text-4xl font-bold text-center text-slate-800 mb-8">Kapan sayangku free?</h2>
      
      <div className="space-y-6 flex-grow">
        {/* Date Picker */}
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
          <label className="flex items-center text-sm font-bold text-slate-500 mb-2">
            <CalendarHeart className="w-4 h-4 mr-2 text-pink-400" /> Tanggal
          </label>
          <input 
            type="date" 
            value={data.date}
            onChange={(e) => updateData('date', e.target.value)}
            className="w-full p-3 rounded-xl bg-[#FDFBF7] border border-slate-200 focus:outline-none focus:ring-2 focus:ring-pink-300 text-slate-700"
          />
        </div>

        {/* Time of Day Pills */}
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
          <label className="flex items-center text-sm font-bold text-slate-500 mb-3">
            <Clock className="w-4 h-4 mr-2 text-blue-400" /> Waktu
          </label>
          <div className="flex flex-wrap gap-2">
            {times.map(t => (
              <button
                key={t}
                onClick={() => updateData('timeOfDay', t)}
                className={`py-2 px-4 rounded-full text-sm font-semibold transition ${
                  data.timeOfDay === t 
                  ? 'bg-[#5D80A6] text-white shadow-md' 
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          
          {/* Specific Time (Optional) */}
          <div className="mt-4 pt-4 border-t border-slate-100">
            <label className="text-xs text-slate-400 mb-2 block">Jam pastinya (opsional)</label>
            <input 
              type="time" 
              value={data.exactTime}
              onChange={(e) => updateData('exactTime', e.target.value)}
              className="w-full p-2 rounded-xl bg-[#FDFBF7] border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-300 text-slate-700 text-sm"
            />
          </div>
        </div>
      </div>

      <button 
        onClick={onNext}
        disabled={!isComplete}
        className={`mt-10 w-full py-4 rounded-2xl font-bold text-lg transition-all ${
          isComplete ? 'bg-[#D9777F] text-white shadow-lg hover:bg-[#c6646c]' : 'bg-slate-200 text-slate-400 cursor-not-allowed'
        }`}
      >
        Lanjut
      </button>
    </div>
  );
}

// --- KOMPONEN STEP 5: PEMILIHAN AKTIVITAS ---
function Step5_Activity({ data, updateData, onNext }) {
  const activities = [
    { id: 'Makan bareng', icon: <Utensils className="w-6 h-6 mb-2" /> },
    { id: 'Ngopi cantik', icon: <Coffee className="w-6 h-6 mb-2" /> },
    { id: 'Nonton', icon: <Film className="w-6 h-6 mb-2" /> },
    { id: 'Jalan sore', icon: <Footprints className="w-6 h-6 mb-2" /> },
    { id: 'Piknik', icon: <TentTree className="w-6 h-6 mb-2" /> },
    { id: 'Seru-seruan', icon: <Gamepad2 className="w-6 h-6 mb-2" /> },
    { id: 'Belanja', icon: <ShoppingBag className="w-6 h-6 mb-2" /> },
    { id: 'Mager di rumah', icon: <Sofa className="w-6 h-6 mb-2" /> },
  ];

  const handleSelect = (id) => {
    updateData('activity', id);
    updateData('customActivity', ''); // Clear custom if picking from grid
  };

  const isComplete = data.activity || data.customActivity;

  return (
    <div className="w-full flex flex-col h-full slide-up">
      <p className="font-handwriting text-center text-slate-400 text-xl">rencana kita</p>
      <h2 className="font-handwriting text-4xl font-bold text-center text-slate-800 mb-6">Nanti kita ngapain sayang?</h2>
      
      <div className="grid grid-cols-2 gap-3 mb-4">
        {activities.map(act => (
          <button
            key={act.id}
            onClick={() => handleSelect(act.id)}
            className={`p-4 rounded-2xl flex flex-col items-center justify-center transition-all border-2 ${
              data.activity === act.id && !data.customActivity
              ? 'bg-blue-50 border-[#5D80A6] text-[#5D80A6] shadow-sm transform scale-[1.02]' 
              : 'bg-white border-transparent text-slate-500 hover:bg-slate-50 shadow-sm'
            }`}
          >
            {act.icon}
            <span className="text-sm font-semibold">{act.id}</span>
          </button>
        ))}
      </div>

      <div className="mb-6">
        <input 
          type="text" 
          placeholder="atau tulis ide kamu..." 
          value={data.customActivity}
          onChange={(e) => {
            updateData('customActivity', e.target.value);
            if(e.target.value) updateData('activity', '');
          }}
          className="w-full p-4 rounded-2xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#5D80A6] text-slate-700 shadow-sm"
        />
      </div>

      <div className="mt-auto">
        <button 
          onClick={onNext}
          disabled={!isComplete}
          className={`w-full py-4 rounded-2xl font-bold text-lg transition-all ${
            isComplete ? 'bg-[#5D80A6] text-white shadow-lg hover:bg-[#4a6b8c]' : 'bg-slate-200 text-slate-400 cursor-not-allowed'
          }`}
        >
          Oke
        </button>
      </div>
    </div>
  );
}

// --- KOMPONEN STEP 6: DRESS CODE ---
function Step6_DressCode({ data, updateData, onNext }) {
  const codes = ["Santai aja", "Cutesy / imut", "Rapi / formal", "Couple-an", "Satu warna"];

  const handleSelect = (code) => {
    updateData('dressCode', code);
    updateData('customDressCode', '');
  };

  const isComplete = data.dressCode || data.customDressCode;

  return (
    <div className="w-full flex flex-col slide-up justify-center h-full py-10">
      <p className="font-handwriting text-center text-slate-400 text-xl">biar makin niat</p>
      <h2 className="font-handwriting text-4xl font-bold text-center text-slate-800 mb-8">Dress code-nya?</h2>
      
      <div className="flex flex-wrap gap-3 justify-center mb-8">
        {codes.map(c => (
          <button
            key={c}
            onClick={() => handleSelect(c)}
            className={`py-3 px-5 rounded-full text-sm font-semibold transition-all border-2 ${
              data.dressCode === c && !data.customDressCode
              ? 'bg-pink-50 border-[#D9777F] text-[#D9777F] shadow-sm transform scale-[1.05]' 
              : 'bg-white border-transparent text-slate-500 hover:bg-slate-50 shadow-sm'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mb-10 w-full px-2">
        <input 
          type="text" 
          placeholder="atau tulis sendiri..." 
          value={data.customDressCode}
          onChange={(e) => {
            updateData('customDressCode', e.target.value);
            if(e.target.value) updateData('dressCode', '');
          }}
          className="w-full p-4 rounded-2xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#D9777F] text-slate-700 shadow-sm text-center"
        />
      </div>

      <button 
        onClick={onNext}
        disabled={!isComplete}
        className={`mt-auto w-full py-4 rounded-2xl font-bold text-lg transition-all ${
          isComplete ? 'bg-[#D9777F] text-white shadow-lg hover:bg-[#c6646c]' : 'bg-slate-200 text-slate-400 cursor-not-allowed'
        }`}
      >
        Lanjut
      </button>
    </div>
  );
}

// --- KOMPONEN STEP 7: PESAN TAMBAHAN ---
function Step7_Message({ data, updateData, onNext }) {
  return (
    <div className="w-full flex flex-col slide-up justify-center h-full py-10">
      <p className="font-handwriting text-center text-slate-400 text-xl">terakhir</p>
      <h2 className="font-handwriting text-4xl font-bold text-center text-slate-800 mb-8 leading-tight">
        Ada pesan buat <br/><span className="text-[#5D80A6]">{MY_NAME}</span>?
      </h2>
      
      <div className="w-full mb-8">
        <textarea 
          rows="5"
          placeholder="opsional, boleh kosong kok sayang..." 
          value={data.message}
          onChange={(e) => updateData('message', e.target.value)}
          className="w-full p-4 rounded-3xl bg-white border-2 border-dashed border-slate-300 focus:outline-none focus:border-[#5D80A6] focus:ring-0 text-slate-700 shadow-sm resize-none"
        ></textarea>
      </div>

      <button 
        onClick={onNext}
        className="mt-auto w-full py-4 rounded-2xl font-bold text-lg bg-[#5D80A6] text-white shadow-lg hover:bg-[#4a6b8c] transition-all flex justify-center items-center gap-2"
      >
        Bikin tiketnya <Check className="w-5 h-5" />
      </button>
    </div>
  );
}

// --- KOMPONEN STEP 8: TIKET (HASIL AKHIR) ---
function Step8_Ticket({ data, onReset }) {
  
  // Format data for display
  const finalDate = new Date(data.date).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const finalTime = `${data.timeOfDay} ${data.exactTime ? `(${data.exactTime})` : ''}`;
  const finalActivity = data.customActivity || data.activity;
  const finalDressCode = data.customDressCode || data.dressCode;

  const handleShare = async () => {
    const text = `Hai sayang, ini tiket kencan kita!\n\nKapan: ${finalDate} - ${finalTime}\nAcara: ${finalActivity}\nDress code: ${finalDressCode}\n\nCan't wait! ❤️`;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Tiket Kencan Kita',
          text: text,
        });
      } catch (err) {
        console.log("Error sharing", err);
      }
    } else {
      alert("Browser kamu tidak mendukung fitur share otomatis. Silakan screenshot tiket ini ya!");
    }
  };

  const handleWhatsApp = () => {
    const text = `Halo sayang! Aku udah isi undangannya ya. \n\n*Tiket Kencan Kita*\n📅 Tanggal: ${finalDate}\n⏰ Waktu: ${finalTime}\n🎈 Acara: ${finalActivity}\n👗 Dress code: ${finalDressCode}\n💬 Pesan: ${data.message || '-'}\n\nSee you soon! 💕`;
    window.open(`https://wa.me/6289691115093?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="w-full flex flex-col items-center slide-up pt-4 pb-10">
      
      {/* TICKET COMPONENT */}
      <div className="relative bg-white w-full rounded-2xl shadow-xl overflow-hidden mb-8 border border-slate-200">
        
        {/* Cutout circles for ticket effect */}
        <div className="absolute top-[80px] -left-4 w-8 h-8 bg-[#EDF1F4] sm:bg-[#FDFBF7] rounded-full z-10 border-r border-slate-200"></div>
        <div className="absolute top-[80px] -right-4 w-8 h-8 bg-[#EDF1F4] sm:bg-[#FDFBF7] rounded-full z-10 border-l border-slate-200"></div>
        
        {/* Ticket Header */}
        <div className="bg-[#D9777F] text-white p-5 text-center relative">
          <p className="text-xs tracking-[0.3em] opacity-80 font-bold mb-1">ADMIT TWO</p>
          <h2 className="font-handwriting text-4xl mt-1">Tiket Kencan</h2>
        </div>

        {/* Dashed line */}
        <div className="border-t-2 border-dashed border-slate-300 mx-6 mt-4 relative top-2"></div>

        {/* Ticket Body */}
        <div className="p-6 pt-8 relative">
          
          {/* Polaroid Thumbnail dari file yang diupload */}
          <div className="absolute top-6 right-6 w-16 h-16 bg-white p-1 shadow-md rounded-sm transform rotate-6 border border-slate-100">
            <img 
              src="afril.jpeg"
              alt="Thumbnail" 
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-4 mb-6 pr-14">
            <div>
              <p className="text-xs text-slate-400 font-bold tracking-wider mb-1">UNTUK</p>
              <p className="font-semibold text-slate-800">{PARTNER_NAME}</p>
            </div>
            <div>
              <p className="text-xs text-slate-400 font-bold tracking-wider mb-1">KAPAN</p>
              <p className="font-semibold text-slate-800">{finalDate}</p>
              <p className="text-sm text-slate-600">{finalTime}</p>
            </div>
            <div>
              <p className="text-xs text-slate-400 font-bold tracking-wider mb-1">ACARA</p>
              <p className="font-semibold text-slate-800">{finalActivity}</p>
            </div>
            <div>
              <p className="text-xs text-slate-400 font-bold tracking-wider mb-1">DRESS CODE</p>
              <p className="font-semibold text-slate-800">{finalDressCode}</p>
            </div>
            {data.message && (
              <div>
                <p className="text-xs text-slate-400 font-bold tracking-wider mb-1">PESAN</p>
                <p className="text-sm italic text-slate-600 bg-slate-50 p-3 rounded-lg border border-slate-100">"{data.message}"</p>
              </div>
            )}
          </div>

          <div className="bg-pink-50 p-4 rounded-xl text-center">
             <p className="font-handwriting text-xl text-[#D9777F] leading-tight">
               Yeay, date dengan cewe kesayanganku! Nanti aku jemput pada waktunya ya sayangku. 
               <br/><br/>
               <span className="text-slate-600 text-lg">dari {MY_NAME}, buat {PARTNER_NAME} 💕</span>
             </p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="w-full flex flex-col gap-3 px-2">
        <button 
          onClick={handleShare}
          className="w-full py-4 rounded-2xl font-bold text-slate-700 bg-white border border-slate-200 shadow-sm hover:bg-slate-50 transition-all flex justify-center items-center gap-2"
        >
          <Share2 className="w-5 h-5 text-blue-500" /> Bagikan tiket
        </button>
        
        <button 
          onClick={handleWhatsApp}
          className="w-full py-4 rounded-2xl font-bold text-white bg-[#25D366] shadow-md hover:bg-[#20bd5a] transition-all flex justify-center items-center gap-2"
        >
          <MessageCircle className="w-5 h-5" /> Chat WhatsApp
        </button>

        <button 
          onClick={onReset}
          className="mt-4 flex justify-center items-center gap-2 text-slate-400 text-sm hover:text-slate-600 transition"
        >
          <RotateCcw className="w-4 h-4" /> Ulang dari awal
        </button>
      </div>

    </div>
  );
}