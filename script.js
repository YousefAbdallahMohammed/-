// بيانات وهمية
const COMPLAINT_DATA = {
    'C001': {
        id: 'C001',
        date: '20/10/2025',
        status: 'pending',
        student_name: 'أحمد علي',
        student_id: 'S12345',
        department: 'IT',
        level: '4',
        phone: '01012345678',
        complaint_name: 'مشكلة في التسجيل الإلكتروني',
        complaint_details: 'واجهت مشكلة عند محاولة تسجيل المواد للفصل الدراسي القادم. النظام لا يسمح لي بإضافة أي مادة ويظهر رسالة خطأ "المقاعد ممتلئة" على الرغم من وجود أماكن شاغرة. أحتاج للمساعدة العاجلة قبل انتهاء فترة التسجيل.',
        reply: null 
    },
    'C002': {
        id: 'C002',
        date: '15/10/2025',
        status: 'in progress',
        student_name: 'فاطمة محمد',
        student_id: 'S67890',
        department: 'HR',
        level: '3',
        phone: '01198765432',
        complaint_name: 'شكوى بخصوص درجات مادة البرمجة',
        complaint_details: 'لدي استفسار بخصوص درجاتي في مادة البرمجة المتقدمة. يبدو أن هناك خطأ في رصد درجة الاختبار النهائي. أرجو مراجعة الدرجة والتأكد من صحتها في أقرب وقت ممكن.',
        reply: 'تم توجيه شكوتك لرئيس قسم علوم الحاسب الآلي للمراجعة. سيتم الرد عليك في غضون 48 ساعة بعد التحقق من الدرجات.'
    },
    'C003': {
        id: 'C003',
        date: '10/10/2025',
        status: 'resolved',
        student_name: 'يوسف خالد',
        student_id: 'S98765',
        department: 'Engineering',
        level: '2',
        phone: '01255554444',
        complaint_name: 'مشكلة في الوصول للمكتبة الرقمية',
        complaint_details: 'لا أستطيع الدخول إلى المكتبة الرقمية الخاصة بالجامعة. تظهر لي رسالة خطأ عند محاولة تسجيل الدخول باستخدام بياناتي الجامعية.',
        reply: 'تم حل المشكلة. يرجى محاولة تسجيل الدخول مرة أخرى.'
    }
};

let currentComplaintId = null;

// ===================== وظائف تسجيل الدخول والتنقل بين الصفحات =====================

document.getElementById('login-btn').addEventListener('click', () => {
    const userId = document.getElementById('user-id').value;
    const password = document.getElementById('password').value;

    if (userId === 'admin' && password === '123456') {
        document.getElementById('login-page').classList.add('hidden');
        document.getElementById('dashboard-page').classList.remove('hidden');
        document.getElementById('dashboard-page').classList.add('active-page');
        document.getElementById('staff-username').textContent = userId;
        showSection('home');
    } else {
        alert('بيانات تسجيل الدخول غير صحيحة.');
    }
});

function signOut() {
    document.getElementById('dashboard-page').classList.add('hidden');
    document.getElementById('dashboard-page').classList.remove('active-page');
    document.getElementById('login-page').classList.remove('hidden');
    document.getElementById('login-page').classList.add('active-page');
}

function showSection(sectionId) {
    document.querySelectorAll('.main-section').forEach(section => {
        section.classList.add('hidden');
    });
    document.getElementById(sectionId + '-section').classList.remove('hidden');

    document.querySelectorAll('.sidebar li').forEach(item => {
        item.classList.remove('active');
    });
    document.getElementById('nav-' + sectionId.replace('-', '')).classList.add('active');
}

function saveAccountChanges() {
    showToast('Changes saved successfully', 'This is a success');
}

// ===================== وظائف تفاصيل الشكوى =====================

function showComplaintDetails(id) {
    currentComplaintId = id;
    const complaint = COMPLAINT_DATA[id];

    if (!complaint) {
        alert('لم يتم العثور على تفاصيل الشكوى.');
        return;
    }

    // تعبئة البيانات في صفحة التفاصيل
    const detailsBox = document.querySelector('.details-box');
    
    // إزالة القيم القديمة
    const oldValues = detailsBox.querySelectorAll('strong');
    oldValues.forEach(el => el.remove());

    // إضافة القيم الجديدة
    detailsBox.querySelector('.header-row').children[0].insertAdjacentHTML('beforeend', ` <strong>${complaint.id}</strong>`);
    detailsBox.querySelector('.header-row').children[1].insertAdjacentHTML('beforeend', ` <strong>${complaint.date}</strong>`);
    detailsBox.querySelector('.header-row').children[2].insertAdjacentHTML('beforeend', ` <strong>${complaint.status}</strong>`);

    detailsBox.querySelector('.header-row:nth-child(2)').children[0].insertAdjacentHTML('beforeend', ` <strong>${complaint.student_name}</strong>`);
    detailsBox.querySelector('.header-row:nth-child(2)').children[1].insertAdjacentHTML('beforeend', ` <strong>${complaint.student_id}</strong>`);
    detailsBox.querySelector('.header-row:nth-child(2)').children[2].insertAdjacentHTML('beforeend', ` <strong>${complaint.department}</strong>`);
    detailsBox.querySelector('.header-row:nth-child(2)').children[3].insertAdjacentHTML('beforeend', ` <strong>${complaint.level}</strong>`);

    detailsBox.querySelector('.name-row span').insertAdjacentHTML('beforeend', ` <strong>${complaint.complaint_name}</strong>`);
    
    document.getElementById('det-details').textContent = complaint.complaint_details;
    

    // عرض قسم الردود إذا كان هناك رد سابق
    const replySection = document.getElementById('reply-section');
    if (complaint.reply) {
        document.getElementById('last-reply-text').textContent = complaint.reply;
        // محاكاة التاريخ والوقت كما في الصورة 6
        document.getElementById('last-reply-date').textContent = 'date: ' + new Date().toLocaleString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true, day: '2-digit', month: '2-digit', year: 'numeric' });
        replySection.classList.remove('hidden');
    } else {
        replySection.classList.add('hidden');
    }

    // عرض صفحة التفاصيل
    document.getElementById('dashboard-page').classList.add('hidden');
    document.getElementById('dashboard-page').classList.remove('active-page');
    document.getElementById('complaint-details-page').classList.remove('hidden');
    document.getElementById('complaint-details-page').classList.add('active-page');

    // إضافة زر الـ back
    const detailsHeader = document.querySelector('#complaint-details-page .dashboard-header');
    if (!detailsHeader.querySelector('.back-link')) {
        const backLink = document.createElement('div');
        backLink.classList.add('back-link');
        backLink.setAttribute('onclick', 'hideComplaintDetails()');
        backLink.innerHTML = '<i class="fas fa-arrow-left"></i> back';
        detailsHeader.prepend(backLink);
    }
}

function hideComplaintDetails() {
    currentComplaintId = null;
    document.getElementById('complaint-details-page').classList.add('hidden');
    document.getElementById('complaint-details-page').classList.remove('active-page');
    document.getElementById('dashboard-page').classList.remove('hidden');
    document.getElementById('dashboard-page').classList.add('active-page');
    updateComplaintTables(); // تحديث الجداول بعد العودة
}

function callStudent() {
    if (currentComplaintId) {
        const phone = COMPLAINT_DATA[currentComplaintId].phone;
        alert(`جاري الاتصال بالطالب... رقم الهاتف: ${phone}`);
    }
}

function closeComplaint() {
    if (currentComplaintId && confirm('هل أنت متأكد من إغلاق الشكوى؟')) {
        COMPLAINT_DATA[currentComplaintId].status = 'resolved';
        showToast('Complaint closed successfully', 'This is a success');
        hideComplaintDetails();
    }
}

// ===================== وظائف النوافذ المنبثقة والإجراءات =====================

function openRedirectModal() {
    document.getElementById('redirect-modal').classList.remove('hidden');
}

function openReplyModal() {
    document.getElementById('reply-modal').classList.remove('hidden');
    document.getElementById('reply-text').value = '';
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.add('hidden');
}

function sendRedirect() {
    const selectedRecipient = document.querySelector('input[name="redirect-to"]:checked').value;
    console.log(`Complaint redirected to: ${selectedRecipient}`);
    closeModal('redirect-modal');

    // الرسالة المطلوبة من الصورة 5
    showToast('redirected successfully', 'This is a success'); 
}

function sendReply() {
    const replyText = document.getElementById('reply-text').value;
    if (replyText.trim() && currentComplaintId) {
        const complaint = COMPLAINT_DATA[currentComplaintId];
        complaint.status = 'in progress'; 
        complaint.reply = replyText;
        
        // الرسالة المطلوبة من الصورة 5
        showToast('Reply sent successfully', 'This is a success'); 
        
        // تحديث صفحة التفاصيل
        showComplaintDetails(currentComplaintId);

        closeModal('reply-modal');
        document.getElementById('reply-text').value = '';
    } else {
        alert('يرجى كتابة الرد قبل الإرسال.');
    }
}


// ===================== رسالة التنبيه العائمة (Toast) (صورة 5) =====================

function showToast(message, title) {
    const toast = document.getElementById('toast-message');
    const toastSpan = toast.querySelector('span');
    
    // إنشاء هيكل الرسالة كما في الصورة 5
    toast.innerHTML = `
        <i class="fas fa-check-circle"></i> 
        <span style="color: #4CAF50;">${title}</span>
        <p style="margin: 5px 0 15px 0; color: #333; font-size: 0.9em;">${message}</p>
        <button class="close" onclick="closeModal('toast-message')">close</button>
    `;

    toast.classList.remove('hidden');

    // إخفاء الرسالة بعد 5 ثواني في حال عدم إغلاقها يدوياً
    setTimeout(() => {
        if (!toast.classList.contains('hidden')) {
             toast.classList.add('hidden');
        }
    }, 5000);
}


// ===================== تحديث الجداول =====================

function updateComplaintTables() {
    const homeTableBody = document.querySelector('#home-section .data-table tbody');
    const myComplaintsTableBody = document.querySelector('#my-complaints-section .data-table tbody');

    homeTableBody.innerHTML = '';
    myComplaintsTableBody.innerHTML = '';

    // بيانات الشكاوى في قسم "Home" (الأحدث)
    const recentComplaints = Object.values(COMPLAINT_DATA).sort((a,b) => new Date(b.date) - new Date(a.date)).slice(0, 3);
    recentComplaints.forEach(complaint => {
        const row = `
            <tr data-id="${complaint.id}">
                <td>${complaint.id}</td>
                <td>${complaint.complaint_name}</td>
                <td>${complaint.date}</td>
                <td class="status-cell">
                    <span class="status-text">${complaint.status}</span>
                    <span class="show-link" onclick="showComplaintDetails('${complaint.id}')">show</span>
                </td>
            </tr>
        `;
        homeTableBody.insertAdjacentHTML('beforeend', row);
    });

    // بيانات جميع الشكاوى في قسم "My Complaints"
    Object.values(COMPLAINT_DATA).forEach(complaint => {
        const row = `
            <tr data-id="${complaint.id}">
                <td>${complaint.id}</td>
                <td>${complaint.complaint_name}</td>
                <td>${complaint.date}</td>
                <td class="status-cell">
                    <span class="status-text">${complaint.status}</span>
                    <span class="show-link" onclick="showComplaintDetails('${complaint.id}')">show</span>
                </td>
                <td></td>
            </tr>
        `;
        myComplaintsTableBody.insertAdjacentHTML('beforeend', row);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    updateComplaintTables();
});