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
const friendInstaInput = document.getElementById('friendInsta');
const friendImageInput = document.getElementById('friendImage');
const friendsList = document.getElementById('friendsList');

const avatarOpts = document.querySelectorAll('.avatar-opt');
const themeBtns = document.querySelectorAll('.theme-btn');
const randomVibeBtn = document.getElementById('randomVibeBtn');
const downloadBtn = document.getElementById('downloadBtn');

// تحويل الإيموجي إلى صورة SVG قابلة للتحميل في PNG
function makeEmojiAvatar(emoji) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120'>
    <rect width='120' height='120' fill='#1f1f24'/>
    <text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-size='54'>${emoji}</text>
  </svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

let selectedEmoji = "😎";

// اختيار الأفاتار
avatarOpts.forEach(btn => {
  btn.addEventListener('click', () => {
    avatarOpts.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    selectedEmoji = btn.getAttribute('data-emoji');
  });
});

// تنظيف username إنستغرام
function cleanUsername(value) {
  return value.trim().replace(/^@+/, '').replace(/\s+/g, '');
}

// قائمة افتراضية
let friends = [
  { name: "أمين", role: "خويا فالله", insta: "amine.dev", img: makeEmojiAvatar("👑") },
  { name: "ياسين", role: "صاحب الضحكة", insta: "yassine.b", img: makeEmojiAvatar("😂") },
  { name: "سلمى", role: "ديما حاضرة", insta: "salma.m", img: makeEmojiAvatar("🤍") },
  { name: "حمزة", role: "الأسطورة", insta: "hamza.gg", img: makeEmojiAvatar("🔥") }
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
  friendRoleInput.value = randomRoles[Math.floor(Math.random() * randomRoles.length)];
  const randomSub = randomSubs[Math.floor(Math.random() * randomSubs.length)];
  cardSubInput.value = randomSub;
  previewSub.textContent = randomSub;
});

// رسم الأصدقاء
function renderFriends() {
  friendsList.innerHTML = '';
  previewFriendsGrid.innerHTML = '';

  friends.forEach((friend, index) => {
    const instaClean = cleanUsername(friend.insta || '');

    // 1. في لوحة التحكم
    const item = document.createElement('div');
    item.className = 'friend-item';
    item.innerHTML = `
      <div class="friend-item-info">
        <img src="${friend.img}" alt="${friend.name}" />
        <div class="meta">
          <span>${friend.name}</span>
          <small>${friend.role}${instaClean ? ` • @${instaClean}` : ''}</small>
        </div>
      </div>
      <div class="friend-actions">
        ${instaClean ? `<a class="btn-insta" href="https://instagram.com/${instaClean}" target="_blank" rel="noopener">فتح IG</a>` : ''}
        <button class="btn-del" onclick="removeFriend(${index})">حذف</button>
      </div>
    `;
    friendsList.appendChild(item);

    // 2. في بطاقة السطوري
    const card = document.createElement('div');
    card.className = 'story-friend-card';
    card.innerHTML = `
      <img src="${friend.img}" alt="${friend.name}" />
      <div class="name">${friend.name}</div>
      <div class="role">${friend.role}</div>
      ${instaClean ? `<div class="insta-badge">@${instaClean}</div>` : ''}
    `;
    previewFriendsGrid.appendChild(card);
  });
}

// حذف صديق
window.removeFriend = function(index) {
  friends.splice(index, 1);
  renderFriends();
};

// إضافة صديق جديد
friendForm.addEventListener('submit', (e) => {
  e.preventDefault();
  if (friends.length >= 6) {
    alert("الحد الأقصى هو 6 أصدقاء باش تبقى البطاقة مقادة فـ السطوري!");
    return;
  }

  const name = friendNameInput.value.trim();
  const role = friendRoleInput.value.trim() || "صاحب عزيز";
  const insta = cleanUsername(friendInstaInput.value);
  const file = friendImageInput.files[0];

  if (file) {
    const reader = new FileReader();
    reader.onload = function(event) {
      friends.push({ name, role, insta, img: event.target.result });
      renderFriends();
      friendForm.reset();
    };
    reader.readAsDataURL(file);
  } else {
    friends.push({ name, role, insta, img: makeEmojiAvatar(selectedEmoji) });
    renderFriends();
    friendForm.reset();
  }
});

// تحميل البطاقة كصورة PNG بجودة عالية
downloadBtn.addEventListener('click', () => {
  downloadBtn.textContent = "⏳ جاري تجهيز الصورة...";
  downloadBtn.disabled = true;

  html2canvas(storyCard, {
    scale: 3,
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
