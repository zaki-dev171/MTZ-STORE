/* ==========================================
   حاسبة المعدل الجامعي — منطق الحاسبة والترجمة
   ========================================== */

/* ---------- الترجمة ---------- */
const translations = {
  ar: {
    brand: 'حاسبة المعدل',
    navHome: 'الرئيسية', navBlog: 'المقالات', navAbout: 'من نحن', navContact: 'اتصل بنا',
    navPrivacy: 'سياسة الخصوصية', navTerms: 'شروط الاستخدام',
    badge: 'مجاني • بدون تسجيل • بياناتك محفوظة على جهازك',
    heroTitle: 'حساب المعدل الجامعي بدقة',
    heroSubtitle: 'أداة مجانية لطلبة الجامعة الجزائرية وفق نظام LMD مع دعم كامل للاختبار و TD و TP',
    calcTitle: 'أضف موادك الدراسية',
    addSubject: 'إضافة مادة جديدة',
    calcBtn: 'احسب المعدل النهائي',
    resultsLabel: 'معدلك النهائي',
    resultsScale: 'من 20',
    totalSubjects: 'عدد المواد',
    totalCoeff: 'مجموع المعاملات',
    resetBtn: 'إعادة تعيين',
    aboutTool: 'عن هذه الحاسبة',
    desc1: 'تتيح لك هذه الحاسبة حساب معدلك الجامعي بدقة وفق نظام LMD المعتمد في الجامعات الجزائرية، مع دعم كامل لأنواع التقييم المختلفة: الاختبار فقط، الاختبار مع الأعمال الموجهة (TD)، والاختبار مع الأعمال التطبيقية (TP).',
    desc2: 'الحاسبة مجانية بالكامل، لا تتطلب تسجيلاً، وتبقى جميع بياناتك محفوظة على جهازك فقط. يمكنك تبديل اللغة بين العربية والإنجليزية والفرنسية في أي وقت.',
    learnMore: 'مقالات مفيدة',
    art1Title: 'كيف تحسب معدل السداسي بدقة؟',
    art1Desc: 'شرح مفصل للطريقة الصحيحة مع أمثلة عملية',
    art2Title: 'نظام LMD في الجزائر: دليل شامل',
    art2Desc: 'الوحدات، المعاملات، الامتحانات والاستدراك',
    art3Title: 'جميع المقالات',
    art3Desc: 'اكتشف المزيد من الأدلة والنصائح الدراسية',
    footerAbout: 'حاسبة المعدل الجامعي',
    footerAboutText: 'أداة مجانية لطلبة الجامعة الجزائرية لحساب المعدلات بدقة وسهولة.',
    footerLinks: 'روابط سريعة',
    footerLegal: 'قانوني',
    footerRights: 'جميع الحقوق محفوظة',

    subjectName: 'اسم المادة',
    coefficient: 'المعامل',
    evalType: 'نوع التقييم',
    examOnly: 'اختبار فقط (100%)',
    examTD: 'اختبار + TD (60% / 40%)',
    examTP: 'اختبار + TP (60% / 40%)',
    examTDTP: 'اختبار + TD + TP (60% / 20% / 20%)',
    examGrade100: 'نقطة الاختبار (100%)',
    examGrade60: 'نقطة الاختبار (60%)',
    tdGrade40: 'نقطة TD (40%)',
    tpGrade40: 'نقطة TP (40%)',
    tdGrade20: 'نقطة TD (20%)',
    tpGrade20: 'نقطة TP (20%)',
    deleteSubject: '🗑 حذف',
    subjectGPA: 'معدل المادة',
    alertEmpty: 'الرجاء إضافة مادة واحدة على الأقل',
    alertIncomplete: 'الرجاء إكمال بيانات مادة واحدة على الأقل (الاسم والمعامل)',
    confirmReset: 'هل أنت متأكد من حذف جميع المواد؟'
  },
  en: {
    brand: 'GPA Calculator',
    navHome: 'Home', navBlog: 'Articles', navAbout: 'About', navContact: 'Contact',
    navPrivacy: 'Privacy Policy', navTerms: 'Terms of Use',
    badge: 'Free • No registration • Data saved on your device',
    heroTitle: 'Accurate University GPA Calculation',
    heroSubtitle: 'Free tool for Algerian university students following the LMD system with full support for Exam, TD & TP',
    calcTitle: 'Add Your Subjects',
    addSubject: 'Add New Subject',
    calcBtn: 'Calculate Final GPA',
    resultsLabel: 'Your Final GPA',
    resultsScale: 'out of 20',
    totalSubjects: 'Subjects',
    totalCoeff: 'Total Coefficients',
    resetBtn: 'Reset',
    aboutTool: 'About This Calculator',
    desc1: 'This calculator allows you to accurately compute your university GPA following the LMD system used in Algerian universities, with full support for different evaluation types: exam only, exam with TD, and exam with TP.',
    desc2: 'The calculator is completely free, requires no registration, and all your data stays on your device. You can switch languages between Arabic, English and French at any time.',
    learnMore: 'Useful Articles',
    art1Title: 'How to calculate your semester GPA accurately?',
    art1Desc: 'Detailed explanation with practical examples',
    art2Title: 'The LMD System in Algeria: Complete Guide',
    art2Desc: 'Units, coefficients, exams and resits',
    art3Title: 'All Articles',
    art3Desc: 'Discover more guides and study tips',
    footerAbout: 'GPA Calculator',
    footerAboutText: 'A free tool for Algerian university students to calculate GPAs accurately and easily.',
    footerLinks: 'Quick Links',
    footerLegal: 'Legal',
    footerRights: 'All rights reserved',

    subjectName: 'Subject Name',
    coefficient: 'Coefficient',
    evalType: 'Evaluation Type',
    examOnly: 'Exam only (100%)',
    examTD: 'Exam + TD (60% / 40%)',
    examTP: 'Exam + TP (60% / 40%)',
    examTDTP: 'Exam + TD + TP (60% / 20% / 20%)',
    examGrade100: 'Exam Grade (100%)',
    examGrade60: 'Exam Grade (60%)',
    tdGrade40: 'TD Grade (40%)',
    tpGrade40: 'TP Grade (40%)',
    tdGrade20: 'TD Grade (20%)',
    tpGrade20: 'TP Grade (20%)',
    deleteSubject: '🗑 Delete',
    subjectGPA: 'Subject GPA',
    alertEmpty: 'Please add at least one subject',
    alertIncomplete: 'Please complete data for at least one subject (name & coefficient)',
    confirmReset: 'Are you sure you want to delete all subjects?'
  },
  fr: {
    brand: 'Calculateur de Moyenne',
    navHome: 'Accueil', navBlog: 'Articles', navAbout: 'À Propos', navContact: 'Contact',
    navPrivacy: 'Confidentialité', navTerms: 'Conditions',
    badge: 'Gratuit • Sans inscription • Données locales',
    heroTitle: 'Calcul Précis de la Moyenne Universitaire',
    heroSubtitle: 'Outil gratuit pour les étudiants algériens (système LMD) avec support Examen, TD & TP',
    calcTitle: 'Ajoutez Vos Matières',
    addSubject: 'Ajouter une Matière',
    calcBtn: 'Calculer la Moyenne Finale',
    resultsLabel: 'Votre Moyenne Finale',
    resultsScale: 'sur 20',
    totalSubjects: 'Matières',
    totalCoeff: 'Total Coefficients',
    resetBtn: 'Réinitialiser',
    aboutTool: 'À Propos du Calculateur',
    desc1: "Ce calculateur vous permet de calculer avec précision votre moyenne universitaire selon le système LMD utilisé dans les universités algériennes, avec un support complet pour différents types d'évaluation : examen seul, examen avec TD, et examen avec TP.",
    desc2: "Le calculateur est entièrement gratuit, ne nécessite aucune inscription, et toutes vos données restent sur votre appareil. Vous pouvez changer de langue à tout moment.",
    learnMore: 'Articles Utiles',
    art1Title: 'Comment calculer votre moyenne semestrielle?',
    art1Desc: 'Explication détaillée avec exemples pratiques',
    art2Title: 'Le système LMD en Algérie : Guide complet',
    art2Desc: 'Unités, coefficients, examens et rattrapage',
    art3Title: 'Tous les Articles',
    art3Desc: 'Découvrez plus de guides et conseils',
    footerAbout: 'Calculateur de Moyenne',
    footerAboutText: 'Outil gratuit pour les étudiants algériens pour calculer les moyennes avec précision.',
    footerLinks: 'Liens Rapides',
    footerLegal: 'Légal',
    footerRights: 'Tous droits réservés',

    subjectName: 'Nom de la Matière',
    coefficient: 'Coefficient',
    evalType: "Type d'Évaluation",
    examOnly: 'Examen seul (100%)',
    examTD: 'Examen + TD (60% / 40%)',
    examTP: 'Examen + TP (60% / 40%)',
    examTDTP: 'Examen + TD + TP (60% / 20% / 20%)',
    examGrade100: "Note d'Examen (100%)",
    examGrade60: "Note d'Examen (60%)",
    tdGrade40: 'Note de TD (40%)',
    tpGrade40: 'Note de TP (40%)',
    tdGrade20: 'Note de TD (20%)',
    tpGrade20: 'Note de TP (20%)',
    deleteSubject: '🗑 Supprimer',
    subjectGPA: 'Moyenne Matière',
    alertEmpty: 'Veuillez ajouter au moins une matière',
    alertIncomplete: 'Veuillez compléter les données pour au moins une matière (nom & coefficient)',
    confirmReset: 'Voulez-vous vraiment supprimer toutes les matières ?'
  }
};

/* ---------- الحالة ---------- */
let currentLang = 'ar';
let subjectCounter = 0;
let saveTimer = null;

/* ---------- الحفظ المحلي ---------- */
function saveData() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    const cards = document.querySelectorAll('.subject-card');
    const data = [];
    cards.forEach(c => {
      data.push({
        name: c.querySelector('.subject-name').value,
        coeff: c.querySelector('.subject-coeff').value,
        type: c.querySelector('.eval-type').value,
        exam: c.querySelector('.exam-grade')?.value || '',
        td: c.querySelector('.td-grade')?.value || '',
        tp: c.querySelector('.tp-grade')?.value || ''
      });
    });
    localStorage.setItem('gpaData_v2', JSON.stringify(data));
  }, 400);
}

function loadData() {
  const raw = localStorage.getItem('gpaData_v2');
  if (!raw) return;
  try {
    const data = JSON.parse(raw);
    if (!data.length) return;
    data.forEach(d => {
      addSubject(d.name, d.coeff, d.type, d.exam, d.td, d.tp);
    });
  } catch (e) { console.warn('load error', e); }
}

/* ---------- إضافة مادة ---------- */
function addSubject(name = '', coeff = 1, type = 'exam', exam = '', td = '', tp = '') {
  subjectCounter++;
  const t = translations[currentLang];
  const id = `subject-${subjectCounter}`;
  const container = document.getElementById('subjectsContainer');
  if (!container) return;

  const div = document.createElement('div');
  div.className = 'subject-card fade-in';
  div.id = id;
  div.innerHTML = `
    <div class="subject-top">
      <div class="form-group">
        <label>${t.subjectName}</label>
        <input type="text" class="subject-name" placeholder="${t.subjectName}" value="${name}" oninput="saveData()">
      </div>
      <div class="form-group">
        <label>${t.coefficient}</label>
        <input type="number" class="subject-coeff" min="1" max="10" value="${coeff}" oninput="saveData()">
      </div>
      <div class="form-group">
        <label>${t.evalType}</label>
        <select class="eval-type" onchange="updateFields('${id}'); saveData();">
          <option value="exam" ${type === 'exam' ? 'selected' : ''}>${t.examOnly}</option>
          <option value="exam-td" ${type === 'exam-td' ? 'selected' : ''}>${t.examTD}</option>
          <option value="exam-tp" ${type === 'exam-tp' ? 'selected' : ''}>${t.examTP}</option>
          <option value="exam-td-tp" ${type === 'exam-td-tp' ? 'selected' : ''}>${t.examTDTP}</option>
        </select>
      </div>
    </div>
    <div class="grades-grid" id="grades-${id}"></div>
    <div class="subject-result" id="result-${id}"></div>
    <div class="subject-footer">
      <button class="delete-btn" onclick="deleteSubject('${id}')">${t.deleteSubject}</button>
    </div>
  `;
  container.appendChild(div);

  // Build grade fields after DOM insert
  const selectEl = div.querySelector('.eval-type');
  selectEl.value = type;
  buildGradeFields(id, type, exam, td, tp);
}

function buildGradeFields(id, type, exam = '', td = '', tp = '') {
  const t = translations[currentLang];
  const grid = document.getElementById(`grades-${id}`);
  if (!grid) return;

  let html = '';
  if (type === 'exam') {
    html = `
      <div class="grade-input">
        <label>${t.examGrade100}</label>
        <input type="number" class="exam-grade" min="0" max="20" step="0.25" placeholder="0.00" value="${exam}" oninput="saveData()">
      </div>`;
  } else if (type === 'exam-td') {
    html = `
      <div class="grade-input">
        <label>${t.examGrade60}</label>
        <input type="number" class="exam-grade" min="0" max="20" step="0.25" placeholder="0.00" value="${exam}" oninput="saveData()">
      </div>
      <div class="grade-input">
        <label>${t.tdGrade40}</label>
        <input type="number" class="td-grade" min="0" max="20" step="0.25" placeholder="0.00" value="${td}" oninput="saveData()">
      </div>`;
  } else if (type === 'exam-tp') {
    html = `
      <div class="grade-input">
        <label>${t.examGrade60}</label>
        <input type="number" class="exam-grade" min="0" max="20" step="0.25" placeholder="0.00" value="${exam}" oninput="saveData()">
      </div>
      <div class="grade-input">
        <label>${t.tpGrade40}</label>
        <input type="number" class="tp-grade" min="0" max="20" step="0.25" placeholder="0.00" value="${tp}" oninput="saveData()">
      </div>`;
  } else {
    html = `
      <div class="grade-input">
        <label>${t.examGrade60}</label>
        <input type="number" class="exam-grade" min="0" max="20" step="0.25" placeholder="0.00" value="${exam}" oninput="saveData()">
      </div>
      <div class="grade-input">
        <label>${t.tdGrade20}</label>
        <input type="number" class="td-grade" min="0" max="20" step="0.25" placeholder="0.00" value="${td}" oninput="saveData()">
      </div>
      <div class="grade-input">
        <label>${t.tpGrade20}</label>
        <input type="number" class="tp-grade" min="0" max="20" step="0.25" placeholder="0.00" value="${tp}" oninput="saveData()">
      </div>`;
  }
  grid.innerHTML = html;
}

function updateFields(id) {
  const card = document.getElementById(id);
  const type = card.querySelector('.eval-type').value;
  // Keep existing values
  const exam = card.querySelector('.exam-grade')?.value || '';
  const td = card.querySelector('.td-grade')?.value || '';
  const tp = card.querySelector('.tp-grade')?.value || '';
  buildGradeFields(id, type, exam, td, tp);
}

function deleteSubject(id) {
  const el = document.getElementById(id);
  if (el) { el.remove(); saveData(); }
}

/* ---------- الحساب ---------- */
function computeSubject(card) {
  const type = card.querySelector('.eval-type').value;
  const exam = parseFloat(card.querySelector('.exam-grade')?.value) || 0;
  let gpa = 0;

  if (type === 'exam') {
    gpa = exam;
  } else if (type === 'exam-td') {
    const td = parseFloat(card.querySelector('.td-grade')?.value) || 0;
    gpa = exam * 0.6 + td * 0.4;
  } else if (type === 'exam-tp') {
    const tp = parseFloat(card.querySelector('.tp-grade')?.value) || 0;
    gpa = exam * 0.6 + tp * 0.4;
  } else {
    const td = parseFloat(card.querySelector('.td-grade')?.value) || 0;
    const tp = parseFloat(card.querySelector('.tp-grade')?.value) || 0;
    gpa = exam * 0.6 + td * 0.2 + tp * 0.2;
  }
  return gpa;
}

function calculateGPA() {
  const t = translations[currentLang];
  const cards = document.querySelectorAll('.subject-card');
  if (!cards.length) { alert(t.alertEmpty); return; }

  let totalWeighted = 0, totalCoeff = 0, valid = 0;

  cards.forEach(card => {
    const name = card.querySelector('.subject-name').value.trim();
    const coeff = parseFloat(card.querySelector('.subject-coeff').value) || 0;
    if (!name || coeff <= 0) return;

    const gpa = computeSubject(card);
    totalWeighted += gpa * coeff;
    totalCoeff += coeff;
    valid++;

    const resEl = card.querySelector('.subject-result');
    resEl.textContent = `${t.subjectGPA}: ${gpa.toFixed(2)} / 20`;
    resEl.classList.add('show');
  });

  if (!valid) { alert(t.alertIncomplete); return; }

  const finalGPA = totalWeighted / totalCoeff;
  const gpaEl = document.getElementById('gpaValue');
  gpaEl.textContent = finalGPA.toFixed(2);
  gpaEl.className = 'results-gpa ' + (finalGPA >= 10 ? 'pass' : 'fail');
  document.getElementById('totalSubjects').textContent = valid;
  document.getElementById('totalCoeff').textContent = totalCoeff;
  document.getElementById('results').classList.add('show');
  document.getElementById('results').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  saveData();
}

function resetCalculator() {
  const t = translations[currentLang];
  if (!confirm(t.confirmReset)) return;
  document.getElementById('subjectsContainer').innerHTML = '';
  document.getElementById('results').classList.remove('show');
  localStorage.removeItem('gpaData_v2');
  subjectCounter = 0;
  addSubject(); // start fresh
}

/* ---------- اللغة ---------- */
function setLang(lang) {
  currentLang = lang;
  localStorage.setItem('gpaLang', lang);

  // Direction
  if (lang === 'ar') {
    document.documentElement.setAttribute('lang', 'ar');
    document.documentElement.setAttribute('dir', 'rtl');
  } else {
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', 'ltr');
  }

  // UI
  const flags = { ar: '🇩🇿', en: '🇬🇧', fr: '🇲🇫' };
  const names = { ar: 'العربية', en: 'English', fr: 'Français' };
  const flagEl = document.getElementById('langFlag');
  const nameEl = document.getElementById('langName');
  if (flagEl) flagEl.textContent = flags[lang];
  if (nameEl) nameEl.textContent = names[lang];

  // Translate all [data-i18n]
  const t = translations[lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key]) el.textContent = t[key];
  });

  // Rebuild grade fields labels on existing cards
  document.querySelectorAll('.subject-card').forEach(card => {
    const id = card.id;
    const type = card.querySelector('.eval-type').value;
    const exam = card.querySelector('.exam-grade')?.value || '';
    const td = card.querySelector('.td-grade')?.value || '';
    const tp = card.querySelector('.tp-grade')?.value || '';
    // Update select option texts
    const sel = card.querySelector('.eval-type');
    const opts = sel.querySelectorAll('option');
    const keys = ['examOnly', 'examTD', 'examTP', 'examTDTP'];
    opts.forEach((o, i) => o.textContent = t[keys[i]]);
    buildGradeFields(id, type, exam, td, tp);
  });

  // Update dropdown active
  document.querySelectorAll('.lang-option').forEach(o => {
    o.classList.toggle('active', o.dataset.lang === lang);
  });
}

function toggleLang() {
  document.getElementById('langDropdown')?.classList.toggle('show');
}

/* ---------- القائمة ---------- */
function toggleMenu() {
  document.getElementById('navLinks')?.classList.toggle('open');
}

/* ---------- التهيئة ---------- */
document.addEventListener('DOMContentLoaded', () => {
  // Language
  const saved = localStorage.getItem('gpaLang') || 'ar';
  setLang(saved);

  // Lang options
  document.querySelectorAll('.lang-option').forEach(o => {
    o.addEventListener('click', () => {
      setLang(o.dataset.lang);
      document.getElementById('langDropdown')?.classList.remove('show');
    });
  });

  // Close dropdown outside
  document.addEventListener('click', e => {
    const sw = document.querySelector('.lang-switcher');
    if (sw && !sw.contains(e.target)) {
      document.getElementById('langDropdown')?.classList.remove('show');
    }
  });

  // Load data or add default
  if (document.getElementById('subjectsContainer')) {
    loadData();
    if (!document.querySelectorAll('.subject-card').length) {
      addSubject();
    }
  }
});