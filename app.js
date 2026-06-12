// ==================== CONFIGURATION ====================
const CONFIG = {
  PARTNER_NAME: "Afrillia",
  MY_NAME: "Pengagum Rahasiamu",
  WHATSAPP_NUMBER: "62895399999999", // Ganti dengan nomor WhatsApp Anda
  PARTNER_IMAGE: "afril.jpeg", // Ganti dengan path foto Anda
};

// ==================== STATE MANAGEMENT ====================
let appState = {
  step: 1,
  formData: {
    date: '',
    timeOfDay: '',
    exactTime: '',
    activity: '',
    customActivity: '',
    dressCode: '',
    customDressCode: '',
    message: ''
  }
};

// ==================== UTILITY FUNCTIONS ====================
function nextStep() {
  appState.step++;
  render();
}

function resetForm() {
  appState.step = 1;
  appState.formData = {
    date: '', timeOfDay: '', exactTime: '', activity: '', customActivity: '',
    dressCode: '', customDressCode: '', message: ''
  };
  render();
}

function updateData(key, value) {
  appState.formData[key] = value;
  render();
}

function formatDate(dateString) {
  if (!dateString) return '';
  const options = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' };
  return new Date(dateString + 'T00:00:00').toLocaleDateString('id-ID', options);
}

function createSVG(width, height, viewBox) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('width', width);
  svg.setAttribute('height', height);
  svg.setAttribute('viewBox', viewBox);
  svg.setAttribute('fill', 'none');
  svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  return svg;
}

// ==================== ICON FUNCTIONS ====================
function getHeartIcon() {
  return `<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`;
}

function getMailIcon() {
  return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>`;
}

function getCalendarIcon() {
  return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgb(244, 114, 182)" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>`;
}

function getClockIcon() {
  return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgb(96, 165, 250)" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>`;
}

function getShareIcon() {
  return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>`;
}

function getMessageIcon() {
  return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>`;
}

function getCheckIcon() {
  return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
}

function getResetIcon() {
  return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"></path><path d="M21 3v5h-5"></path><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"></path><path d="M3 21v-5h5"></path></svg>`;
}

// ==================== COMPONENT RENDERING ====================

function renderEnvelope() {
  return `
    <div class="envelope-container fade-in" onclick="window.appNextStep()" style="cursor: pointer;">
      <div style="cursor: pointer; transform: scale(1); transition: transform 0.3s ease;" onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'">
        <svg width="180" height="120" viewBox="0 0 180 120" fill="none" xmlns="http://www.w3.org/2000/svg" style="margin-bottom: 2rem;">
          <rect x="0" y="0" width="180" height="120" rx="10" fill="#FFE5E5"/>
          <path d="M0 10C0 4.47715 4.47715 0 10 0H170C175.523 0 180 4.47715 180 10V60L90 100L0 60V10Z" fill="#FFD1D1"/>
          <path d="M0 120L80 70L0 20V120Z" fill="#FFC2C2"/>
          <path d="M180 120L100 70L180 20V120Z" fill="#FFC2C2"/>
          <circle cx="90" cy="65" r="18" fill="#FF4D4D" style="filter: drop-shadow(0 2px 4px rgba(0,0,0,0.1));" />
          <text x="90" y="75" text-anchor="middle" fill="white" font-size="24" font-weight="bold" font-family="serif">♥</text>
        </svg>
      </div>
      <h1 class="font-handwriting text-3xl font-bold text-slate-700 mb-1">UNDANGAN PRIBADI</h1>
      <p class="font-handwriting text-xl text-slate-500 mb-8">buat ${CONFIG.PARTNER_NAME}</p>
      <p class="text-sm text-slate-400 max-w-xs text-bounce mt-4">
        Ada sesuatu buat kamu sayangku. Tap amplopnya buat buka. 💌
      </p>
    </div>
  `;
}

function renderQuestion() {
  let noButtonStyle = 'position: static;';
  
  return `
    <div class="fade-in relative py-10 w-full h-full flex flex-col items-center justify-center" id="questionContainer">
      <div class="polaroid">
        <div class="polaroid-image">
          <img src="${CONFIG.PARTNER_IMAGE}" alt="Foto Pasangan" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22200%22><rect fill=%22%23e2e8f0%22 width=%22200%22 height=%22200%22/><text x=%2250%25%22 y=%2250%25%22 text-anchor=%22middle%22 dy=%22.3em%22 fill=%22%239ca3af%22 font-size=%2214%22>Foto tidak ditemukan</text></svg>'"/>
        </div>
        <p class="polaroid-caption">buat ${CONFIG.PARTNER_NAME}</p>
      </div>

      <h2 class="font-handwriting text-4xl text-center font-bold text-slate-800 mb-2 leading-tight">
        Mau enggaa kamu<br/>pergi kencan<br/>denganku?
      </h2>
      <p class="font-handwriting text-lg text-slate-500 mb-10">udaa, pencet aja tombol "mau banget"</p>

      <div style="display: flex; flex-direction: column; align-items: center; gap: 1rem; width: 100%; height: 8rem; position: relative;">
        <button class="btn btn-primary" onclick="window.appNextStep()">
          mau buanget!
        </button>
        
        <button class="btn btn-secondary" id="noBtn" style="${noButtonStyle}; cursor: pointer; z-index: 20;">
          ga ah
        </button>
      </div>
    </div>
  `;
}

function renderYay() {
  return `
    <div class="flex flex-col items-center justify-center w-full h-full fade-in" id="yayContainer">
      <div id="particlesContainer"></div>
      <div style="z-index: 10; background-color: rgba(255, 255, 255, 0.6); backdrop-filter: blur(4px); padding: 1.5rem; border-radius: 1.875rem; box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1); text-align: center; transform: scale(1.1);">
        <h2 class="font-handwriting text-5xl font-bold text-[#D9777F] mb-2">Yeay!</h2>
        <p class="font-handwriting text-3xl text-slate-700">${CONFIG.PARTNER_NAME} bilang iya 💕</p>
      </div>
    </div>
  `;
}

function renderDateTime() {
  const times = ["Pagi", "Siang", "Sore", "Malam"];
  const isComplete = appState.formData.date && appState.formData.timeOfDay;

  let timePillsHTML = times.map(t => {
    const isActive = appState.formData.timeOfDay === t;
    const className = isActive ? 'pill-button active' : 'pill-button';
    return `<button class="${className}" onclick="window.appUpdateData('timeOfDay', '${t}')">${t}</button>`;
  }).join('');

  return `
    <div class="w-full flex flex-col slide-up">
      <h2 class="font-handwriting text-4xl font-bold text-center text-slate-800 mb-8">Kapan sayangku free?</h2>
      
      <div class="space-y-6 flex-grow">
        <div class="card">
          <label class="card-header flex items-center">
            ${getCalendarIcon()} <span style="margin-left: 0.5rem;">Tanggal</span>
          </label>
          <input 
            type="date" 
            value="${appState.formData.date}"
            onchange="window.appUpdateData('date', this.value)"
            class="input-date"
          />
        </div>

        <div class="card">
          <label class="card-header flex items-center">
            ${getClockIcon()} <span style="margin-left: 0.5rem;">Waktu</span>
          </label>
          <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
            ${timePillsHTML}
          </div>
          
          <div class="card-divider">
            <label style="font-size: 0.75rem; color: #94a3b8; margin-bottom: 0.5rem; display: block;">Jam pastinya (opsional)</label>
            <input 
              type="time" 
              value="${appState.formData.exactTime}"
              onchange="window.appUpdateData('exactTime', this.value)"
              class="input-field"
              style="font-size: 0.875rem;"
            />
          </div>
        </div>
      </div>

      <button 
        onclick="window.appNextStep()"
        ${!isComplete ? 'disabled' : ''}
        class="btn btn-full-width btn-danger mt-10"
        style="${!isComplete ? 'background-color: #cbd5e1; color: #9ca3af; cursor: not-allowed;' : ''}"
      >
        Lanjut
      </button>
    </div>
  `;
}

function renderActivity() {
  const activities = [
    { id: 'Makan bareng', icon: '🍽️' },
    { id: 'Ngopi cantik', icon: '☕' },
    { id: 'Nonton', icon: '🎬' },
    { id: 'Jalan sore', icon: '🚶' },
    { id: 'Piknik', icon: '⛺' },
    { id: 'Seru-seruan', icon: '🎮' },
    { id: 'Belanja', icon: '🛍️' },
    { id: 'Mager di rumah', icon: '🛋️' },
  ];

  const isComplete = appState.formData.activity || appState.formData.customActivity;

  let activityButtonsHTML = activities.map(act => {
    const isActive = appState.formData.activity === act.id && !appState.formData.customActivity;
    const className = isActive ? 'grid-button active' : 'grid-button';
    return `
      <button class="${className}" onclick="window.appUpdateDataActivity('${act.id}')">
        <span style="font-size: 1.5rem; margin-bottom: 0.5rem;">${act.icon}</span>
        <span style="font-size: 0.875rem; font-weight: 600;">${act.id}</span>
      </button>
    `;
  }).join('');

  return `
    <div class="w-full flex flex-col h-full slide-up">
      <p class="font-handwriting text-center text-slate-400 text-xl">rencana kita</p>
      <h2 class="font-handwriting text-4xl font-bold text-center text-slate-800 mb-6">Nanti kita ngapain sayang?</h2>
      
      <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.75rem; margin-bottom: 1rem;">
        ${activityButtonsHTML}
      </div>

      <div class="mb-6">
        <input 
          type="text" 
          placeholder="atau tulis ide kamu..." 
          value="${appState.formData.customActivity}"
          onchange="window.appUpdateDataCustom('customActivity', this.value)"
          class="input-field"
        />
      </div>

      <div style="margin-top: auto;">
        <button 
          onclick="window.appNextStep()"
          ${!isComplete ? 'disabled' : ''}
          class="btn btn-full-width btn-primary"
          style="${!isComplete ? 'background-color: #cbd5e1; color: #9ca3af; cursor: not-allowed;' : ''}"
        >
          Oke
        </button>
      </div>
    </div>
  `;
}

function renderDressCode() {
  const codes = ["Santai aja", "Cutesy / imut", "Rapi / formal", "Couple-an", "Satu warna"];
  const isComplete = appState.formData.dressCode || appState.formData.customDressCode;

  let codeButtonsHTML = codes.map(c => {
    const isActive = appState.formData.dressCode === c && !appState.formData.customDressCode;
    const className = isActive ? 'pill-button active' : 'pill-button';
    return `
      <button class="${className}" style="${isActive ? 'background-color: #fce7f3; border-color: #D9777F; color: #D9777F; transform: scale(1.05);' : ''}" onclick="window.appUpdateDataDressCode('${c}')">
        ${c}
      </button>
    `;
  }).join('');

  return `
    <div class="w-full flex flex-col slide-up justify-center h-full py-10">
      <p class="font-handwriting text-center text-slate-400 text-xl">biar makin niat</p>
      <h2 class="font-handwriting text-4xl font-bold text-center text-slate-800 mb-8">Dress code-nya?</h2>
      
      <div style="display: flex; flex-wrap: wrap; gap: 0.75rem; justify-content: center; margin-bottom: 2rem;">
        ${codeButtonsHTML}
      </div>

      <div class="mb-10 w-full px-2">
        <input 
          type="text" 
          placeholder="atau tulis sendiri..." 
          value="${appState.formData.customDressCode}"
          onchange="window.appUpdateDataCustomDressCode('customDressCode', this.value)"
          class="input-field"
          style="text-align: center;"
        />
      </div>

      <button 
        onclick="window.appNextStep()"
        ${!isComplete ? 'disabled' : ''}
        class="btn btn-full-width btn-danger"
        style="margin-top: auto; ${!isComplete ? 'background-color: #cbd5e1; color: #9ca3af; cursor: not-allowed;' : ''}"
      >
        Lanjut
      </button>
    </div>
  `;
}

function renderMessage() {
  return `
    <div class="w-full flex flex-col slide-up justify-center h-full py-10">
      <p class="font-handwriting text-center text-slate-400 text-xl">terakhir</p>
      <h2 class="font-handwriting text-4xl font-bold text-center text-slate-800 mb-8 leading-tight">
        Ada pesan buat <br/><span style="color: #5D80A6;">${CONFIG.MY_NAME}</span>?
      </h2>
      
      <div class="w-full mb-8">
        <textarea 
          rows="5"
          placeholder="opsional, boleh kosong kok sayang..." 
          value="${appState.formData.message}"
          onchange="window.appUpdateData('message', this.value)"
          class="input-field"
          style="resize: none; border: 2px dashed #cbd5e1;"
        ></textarea>
      </div>

      <button 
        onclick="window.appNextStep()"
        class="btn btn-full-width btn-primary"
        style="margin-top: auto;"
      >
        Bikin tiketnya ${getCheckIcon()}
      </button>
    </div>
  `;
}

function renderTicket() {
  const finalDate = formatDate(appState.formData.date);
  const finalTime = `${appState.formData.timeOfDay} ${appState.formData.exactTime ? `(${appState.formData.exactTime})` : ''}`;
  const finalActivity = appState.formData.customActivity || appState.formData.activity;
  const finalDressCode = appState.formData.customDressCode || appState.formData.dressCode;

  let messageHTML = '';
  if (appState.formData.message) {
    messageHTML = `
      <div>
        <p class="ticket-info-label">PESAN</p>
        <p class="text-sm italic text-slate-600 bg-slate-50 p-3 rounded-lg border border-slate-100">"${appState.formData.message}"</p>
      </div>
    `;
  }

  return `
    <div class="w-full flex flex-col items-center slide-up pt-4 pb-10">
      
      <div class="ticket">
        <div class="ticket-cutout left"></div>
        <div class="ticket-cutout right"></div>
        
        <div class="ticket-header">
          <p class="ticket-header-label">ADMIT TWO</p>
          <h2 class="ticket-header-title">Tiket Kencan</h2>
        </div>

        <div class="ticket-divider"></div>

        <div class="ticket-body">
          
          <div class="ticket-thumbnail">
            <img src="${CONFIG.PARTNER_IMAGE}" alt="Thumbnail" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2260%22 height=%2260%22><rect fill=%22%23e2e8f0%22 width=%2260%22 height=%2260%22/></svg>'"/>
          </div>

          <div class="ticket-info">
            <div class="ticket-info-item">
              <p class="ticket-info-label">UNTUK</p>
              <p class="ticket-info-value">${CONFIG.PARTNER_NAME}</p>
            </div>
            <div class="ticket-info-item">
              <p class="ticket-info-label">KAPAN</p>
              <p class="ticket-info-value">${finalDate}</p>
              <p class="ticket-info-subvalue">${finalTime}</p>
            </div>
            <div class="ticket-info-item">
              <p class="ticket-info-label">ACARA</p>
              <p class="ticket-info-value">${finalActivity}</p>
            </div>
            <div class="ticket-info-item">
              <p class="ticket-info-label">DRESS CODE</p>
              <p class="ticket-info-value">${finalDressCode}</p>
            </div>
            ${messageHTML}
          </div>

          <div class="ticket-footer">
             <p class="ticket-footer-text">
               Yeay, date dengan cewe kesayanganku! Nanti aku jemput pada waktunya ya sayangku. 
               <br/><br/>
               <span class="ticket-footer-signature">dari ${CONFIG.MY_NAME}, buat ${CONFIG.PARTNER_NAME} 💕</span>
             </p>
          </div>
        </div>
      </div>

      <div class="w-full flex flex-col gap-3 px-2">
        <button 
          onclick="window.appShare()"
          class="btn btn-full-width"
          style="background-color: white; color: #475569; border: 1px solid #e2e8f0; box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);"
        >
          ${getShareIcon()} Bagikan tiket
        </button>
        
        <button 
          onclick="window.appWhatsApp()"
          class="btn btn-full-width btn-whatsapp"
        >
          ${getMessageIcon()} Chat WhatsApp
        </button>

        <button 
          onclick="window.appResetForm()"
          style="margin-top: 1rem; display: flex; justify-content: center; align-items: center; gap: 0.5rem; color: #94a3b8; font-size: 0.875rem; background: none; border: none; cursor: pointer; transition: color 0.3s ease;"
          onmouseover="this.style.color='#64748b'"
          onmouseout="this.style.color='#94a3b8'"
        >
          ${getResetIcon()} Ulang dari awal
        </button>
      </div>

    </div>
  `;
}

// ==================== ANIMATION FUNCTIONS ====================
function createHeartParticles() {
  const container = document.getElementById('particlesContainer');
  if (!container) return;
  
  for (let i = 0; i < 40; i++) {
    const heart = document.createElement('div');
    heart.innerHTML = '❤️';
    heart.style.position = 'absolute';
    heart.style.left = Math.random() * 100 + '%';
    heart.style.top = '-10vh';
    heart.style.fontSize = (Math.random() * 20 + 10) + 'px';
    heart.style.opacity = '0.7';
    heart.style.animation = `fall ${Math.random() * 2 + 2}s linear forwards`;
    heart.style.animationDelay = Math.random() + 's';
    container.appendChild(heart);
  }
}

// ==================== BUTTON HANDLERS ====================
function setupNoButton() {
  setTimeout(() => {
    const noBtn = document.getElementById('noBtn');
    if (noBtn) {
      noBtn.addEventListener('mouseenter', moveNoButton);
      noBtn.addEventListener('touchstart', moveNoButton);
      noBtn.addEventListener('click', moveNoButton);
    }
  }, 100);
}

function moveNoButton() {
  const noBtn = document.getElementById('noBtn');
  const container = document.getElementById('questionContainer');
  
  if (!noBtn || !container) return;
  
  const containerRect = container.getBoundingClientRect();
  const x = Math.random() * (containerRect.width - 100);
  const y = Math.random() * (containerRect.height - 50);
  
  noBtn.style.position = 'absolute';
  noBtn.style.left = x + 'px';
  noBtn.style.top = y + 'px';
  noBtn.style.transition = 'all 0.2s ease-out';
}

// ==================== SHARE FUNCTIONS ====================
function appShare() {
  const finalDate = formatDate(appState.formData.date);
  const finalTime = `${appState.formData.timeOfDay} ${appState.formData.exactTime ? `(${appState.formData.exactTime})` : ''}`;
  const finalActivity = appState.formData.customActivity || appState.formData.activity;
  const finalDressCode = appState.formData.customDressCode || appState.formData.dressCode;
  
  const text = `Hai sayang, ini tiket kencan kita!\n\nKapan: ${finalDate} - ${finalTime}\nAcara: ${finalActivity}\nDress code: ${finalDressCode}\n\nCan't wait! ❤️`;
  
  if (navigator.share) {
    navigator.share({
      title: 'Tiket Kencan Kita',
      text: text,
    }).catch(err => console.log("Error sharing:", err));
  } else {
    alert("Browser kamu tidak mendukung fitur share otomatis. Silakan screenshot tiket ini ya!");
  }
}

function appWhatsApp() {
  const finalDate = formatDate(appState.formData.date);
  const finalTime = `${appState.formData.timeOfDay} ${appState.formData.exactTime ? `(${appState.formData.exactTime})` : ''}`;
  const finalActivity = appState.formData.customActivity || appState.formData.activity;
  const finalDressCode = appState.formData.customDressCode || appState.formData.dressCode;
  
  const text = `Halo sayang! Aku udah isi undangannya ya. \n\n*Tiket Kencan Kita*\n📅 Tanggal: ${finalDate}\n⏰ Waktu: ${finalTime}\n🎈 Acara: ${finalActivity}\n👗 Dress code: ${finalDressCode}\n💬 Pesan: ${appState.formData.message || '-'}\n\nSee you soon! 💕`;
  
  window.open(`https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank');
}

// ==================== DATA UPDATE FUNCTIONS ====================
function appUpdateData(key, value) {
  updateData(key, value);
}

function appUpdateDataActivity(activity) {
  appState.formData.activity = activity;
  appState.formData.customActivity = '';
  render();
}

function appUpdateDataCustom(key, value) {
  appState.formData[key] = value;
  if (value) {
    appState.formData.activity = '';
  }
  render();
}

function appUpdateDataDressCode(code) {
  appState.formData.dressCode = code;
  appState.formData.customDressCode = '';
  render();
}

function appUpdateDataCustomDressCode(key, value) {
  appState.formData[key] = value;
  if (value) {
    appState.formData.dressCode = '';
  }
  render();
}

function appNextStep() {
  nextStep();
}

function appResetForm() {
  resetForm();
}

// ==================== MAIN RENDER FUNCTION ====================
function render() {
  const app = document.getElementById('app');
  let content = '';

  switch (appState.step) {
    case 1:
      content = renderEnvelope();
      break;
    case 2:
      content = renderQuestion();
      break;
    case 3:
      content = renderYay();
      break;
    case 4:
      content = renderDateTime();
      break;
    case 5:
      content = renderActivity();
      break;
    case 6:
      content = renderDressCode();
      break;
    case 7:
      content = renderMessage();
      break;
    case 8:
      content = renderTicket();
      break;
    default:
      content = renderEnvelope();
  }

  app.innerHTML = `<div class="main-container">${content}</div>`;

  // Setup event listeners for specific steps
  if (appState.step === 2) {
    setupNoButton();
  } else if (appState.step === 3) {
    createHeartParticles();
    setTimeout(() => {
      nextStep();
    }, 3000);
  }
}

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
  render();
});
