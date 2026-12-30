// عناصر التحكم
const cardTitleInput = document.getElementById('cardTitleInput');
const cardSubInput = document.getElementById('cardSubInput');
const cardAuthorInput = document.getElementById('cardAuthorInput');

const previewTitle = document.getElementById('previewTitle');
const previewSub = document.getElementById('previewSub');
const previewAuthor = document.getElementById('previewAuthor');
const previewFriendsGrid = document.getElementById('previewFriendsGrid');
const storyCard = document.getElementById('storyCard');

const friendForm = document.getElementById('friendForm');
const friendNameInput = document.getElementById('friendName');
const friendRoleInput = document.getElementById('friendRole');
const friendImageInput = document.getElementById('friendImage');
const friendsList = document.getElementById('friendsList');

const themeBtns = document.querySelectorAll('.theme-btn');
const randomVibeBtn = document.getElementById('randomVibeBtn');
const downloadBtn = document.getElementById('downloadBtn');

// صورة افتراضية إيلا ماختارش المستخدم صورة
const defaultAvatar = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120'><rect width='120' height='120' fill='%2327272a'/><text x='50%25' y='55%25' dominant-baseline='middle' text-anchor='middle' font-size='48' fill='%23d4af37'>👤</text></svg>";

// قائمة افتراضية باش يبان الموقع عامر من أول مرة
let friends = [
  { name: "أمين", role: "خويا فالله", img: defaultAvatar },
  { name: "ياسين", role: "صاحب الضحكة", img: defaultAvatar },
  { name: "سلمى", role: "ديما حاضرة", img: defaultAvatar },
  { name: "حمزة", role: "الأسطورة", img: defaultAvatar }
];

const randomRoles = [
  "خويا فالله", "مول الضحكة", "ديما واجد", "الأسطورة", "سيد الجلسة", "الگادور", "الضو ديال الفرقة"
];
const randomSubs = [
  "شكراً لأنكم كنتو أحسن حاجة هاد العام.. 2027 جاية ومازالين مجموعين! 🤍",
  "الله يدوم العشرة ديالنا، عام زوين وسنة سعيدة ليكم كاملين! 🔥",
  "الناس اللي كتفرح معاك من القلب.. تحياتي للفرقة! 👑"
];

// تحديث النصوص مباشرة
cardTitleInput.addEventListener('input', () => {
  previewTitle.textContent = cardTitleInput.value || "أحسن صحاب فـ 2026";
});

cardSubInput.addEventListener('input', () => {
  previewSub.textContent = cardSubInput.value;
});

cardAuthorInput.addEventListener('input', () => {
  previewAuthor.textContent = cardAuthorInput.value;
});

// تغيير الستايل
themeBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    themeBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const selectedTheme = btn.getAttribute('data-theme');
    storyCard.className = `story-card ${selectedTheme}`;
  });
});

// اقتراح بالدارجة
randomVibeBtn.addEventListener('click', () => {
  const randomRole = randomRoles[Math.floor(Math.random() * randomRoles.length)];
  const randomSub = randomSubs[Math.floor(Math.random() * randomSubs.length)];
  friendRoleInput.value = randomRole;
  cardSubInput.value = randomSub;
  previewSub.textContent = randomSub;
});

// رسم الأصدقاء في القائمة وفي السطوري
function renderFriends() {
  friendsList.innerHTML = '';
  previewFriendsGrid.innerHTML = '';

  friends.forEach((friend, index) => {
    // 1. في لوحة التحكم
    const item = document.createElement('div');
    item.className = 'friend-item';
    item.innerHTML = `
      <div class="friend-item-info">
        <img src="${friend.img}" alt="${friend.name}" />
        <div>
          <span>${friend.name}</span>
          <small>${friend.role}</small>
        </div>
      </div>
      <button class="btn-del" onclick="removeFriend(${index})">حذف</button>
    `;
    friendsList.appendChild(item);

    // 2. في بطاقة السطوري
    const card = document.createElement('div');
    card.className = 'story-friend-card';
    card.innerHTML = `
      <img src="${friend.img}" alt="${friend.name}" />
      <div class="name">${friend.name}</div>
      <div class="role">${friend.role}</div>
    `;
    previewFriendsGrid.appendChild(card);
  });
}

// حذف صديق
window.removeFriend = function(index) {
  friends.splice(index, 1);
  renderFriends();
};

// إضافة صديق جديد مع الصورة
friendForm.addEventListener('submit', (e) => {
  e.preventDefault();
  if (friends.length >= 6) {
    alert("الحد الأقصى هو 6 أصدقاء باش تبقى البطاقة مقادة فـ السطوري!");
    return;
  }

  const name = friendNameInput.value.trim();
  const role = friendRoleInput.value.trim() || "صاحب عزيز";
  const file = friendImageInput.files[0];

  if (file) {
    const reader = new FileReader();
    reader.onload = function(event) {
      friends.push({ name, role, img: event.target.result });
      renderFriends();
      friendForm.reset();
    };
    reader.readAsDataURL(file);
  } else {
    friends.push({ name, role, img: defaultAvatar });
    renderFriends();
    friendForm.reset();
  }
});

// تحميل البطاقة كصورة PNG بجودة عالية
downloadBtn.addEventListener('click', () => {
  downloadBtn.textContent = "⏳ جاري تجهيز الصورة...";
  downloadBtn.disabled = true;

  html2canvas(storyCard, {
    scale: 3, // جودة HD
    useCORS: true,
    backgroundColor: null
  }).then(canvas => {
    const link = document.createElement('a');
    link.download = `best-friends-story-2027.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();

    downloadBtn.textContent = "📥 تحميل البطاقة للسطوري (PNG)";
    downloadBtn.disabled = false;
  }).catch(() => {
    alert("وقع مشكل صغير، عاود جرب من بعد.");
    downloadBtn.textContent = "📥 تحميل البطاقة للسطوري (PNG)";
    downloadBtn.disabled = false;
  });
});

// تشغيل أولي
renderFriends();
