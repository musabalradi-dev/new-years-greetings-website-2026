// انتظر حتى يتم تحميل الصفحة بالكامل
document.addEventListener("DOMContentLoaded", function () {
  // تهيئة الرسوم المتحركة
  initAnimations();

  // إعداد العد التنازلي
  setupCountdown();

  // إعداد التفاعلات
  setupInteractions();

  // إنشاء مؤثرات الألعاب النارية
  createFireworks();

  // تحميل الأمنيات المخزنة
  loadWishes();
});

// تهيئة الرسوم المتحركة
function initAnimations() {
  // إضافة تأثيرات عند التمرير
  const animateOnScroll = () => {
    const elements = document.querySelectorAll(
      ".photo-card, .friend-card, .wish-card"
    );

    elements.forEach((element) => {
      const elementPosition = element.getBoundingClientRect().top;
      const screenPosition = window.innerHeight / 1.2;

      if (elementPosition < screenPosition) {
        element.classList.add("animate__fadeInUp");
      }
    });
  };

  // تشغيل عند التحميل وعند التمرير
  window.addEventListener("scroll", animateOnScroll);
  animateOnScroll();

  // إضافة تأثيرات عشوائية للعناصر العائمة
  const floatingIcons = document.querySelectorAll(".floating-icon");
  floatingIcons.forEach((icon, index) => {
    // تأخير عشوائي لكل أيقونة
    icon.style.animationDelay = `${index * 0.5}s`;
  });
}

// إعداد العد التنازلي للعام الجديد 2026
function setupCountdown() {
  // تاريخ بداية عام 2026
  const targetDate = new Date("January 1, 2026 00:00:00").getTime();

  // تحديث العد التنازلي كل ثانية
  const countdownInterval = setInterval(() => {
    const now = new Date().getTime();
    const distance = targetDate - now;

    // حساب الأيام، الساعات، الدقائق، الثواني
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
      (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // عرض النتائج في الصفحة
    document.getElementById("days").textContent = days
      .toString()
      .padStart(2, "0");
    document.getElementById("hours").textContent = hours
      .toString()
      .padStart(2, "0");
    document.getElementById("minutes").textContent = minutes
      .toString()
      .padStart(2, "0");
    document.getElementById("seconds").textContent = seconds
      .toString()
      .padStart(2, "0");

    // إذا انتهى العد التنازلي
    if (distance < 0) {
      clearInterval(countdownInterval);
      document.querySelector(".countdown-container").innerHTML =
        '<h2 style="color: var(--accent-color);">🎉 عام 2026 قد بدأ! 🎉</h2>';
    }
  }, 1000);
}

// إعداد التفاعلات
function setupInteractions() {
  // تفاعل أزرار إرسال التهنئة للأصدقاء
  const wishButtons = document.querySelectorAll(".wish-btn");
  wishButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const friendName = this.getAttribute("data-friend");
      sendWishToFriend(friendName);
    });
  });

  // تفاعل إضافة أمنية جديدة
  const addWishBtn = document.getElementById("add-wish-btn");
  const wishInput = document.getElementById("wish-input");

  addWishBtn.addEventListener("click", addNewWish);
  wishInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      addNewWish();
    }
  });

  // تفاعل الصور عند النقر
  const photoCards = document.querySelectorAll(".photo-card");
  photoCards.forEach((card) => {
    card.addEventListener("click", function () {
      // تأثير اهتزاز بسيط عند النقر
      this.style.transform = "scale(0.95)";
      setTimeout(() => {
        this.style.transform = "";
      }, 200);
    });
  });
}

// إرسال تهنئة لصديق
function sendWishToFriend(friendName) {
  // إنشاء عنصر للتهنئة
  const wishElement = document.createElement("div");
  wishElement.className = "wish-notification";
  wishElement.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-check-circle"></i>
            <p>تم إرسال تهنئة بعام 2026 إلى <strong>${friendName}</strong>!</p>
        </div>
    `;

  // إضافة التنسيق
  wishElement.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: var(--success-color);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 1000;
        animation: slideIn 0.3s ease, fadeOut 0.3s ease 2.7s forwards;
    `;

  // إضافة إلى الصفحة
  document.body.appendChild(wishElement);

  // إنشاء تأثيرات بصرية
  createConfetti();

  // إزالة الإشعار بعد 3 ثوان
  setTimeout(() => {
    if (wishElement.parentNode) {
      wishElement.parentNode.removeChild(wishElement);
    }
  }, 3000);

  // حفظ في التخزين المحلي
  saveWishToHistory(friendName);
}

// إنشاء تأثير الألعاب النارية
function createFireworks() {
  const container = document.querySelector(".fireworks-container");

  // عدد الألعاب النارية
  for (let i = 0; i < 20; i++) {
    createFirework(container);
  }

  // إضافة المزيد من الألعاب النارية بشكل دوري
  setInterval(() => {
    if (document.querySelectorAll(".firework").length < 30) {
      createFirework(container);
    }
  }, 2000);
}

// إنشاء لعبة نارية واحدة
function createFirework(container) {
  const firework = document.createElement("div");
  firework.className = "firework";

  // موقع عشوائي
  const left = Math.random() * 100;
  const size = Math.random() * 6 + 3;
  const color = getRandomColor();

  // تخصيص الخصائص
  firework.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        background-color: ${color};
        border-radius: 50%;
        left: ${left}%;
        top: 100%;
        box-shadow: 0 0 10px ${color};
        z-index: 1;
    `;

  // إضافة إلى الحاوية
  container.appendChild(firework);

  // إنشاء حركة باستخدام GSAP
  gsap.to(firework, {
    y: -Math.random() * 100 - 50,
    x: (Math.random() - 0.5) * 100,
    duration: Math.random() * 2 + 1,
    ease: "power1.out",
    onComplete: function () {
      // انفجار اللعبة النارية
      explodeFirework(firework, color);
    },
  });
}

// انفجار لعبة نارية
function explodeFirework(firework, color) {
  const container = firework.parentNode;
  const x = firework.offsetLeft;
  const y = firework.offsetTop;

  // إزالة اللعبة النارية الأصلية
  firework.remove();

  // إنشاء جزيئات الانفجار
  const particleCount = 30;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement("div");
    particle.className = "firework-particle";

    const size = Math.random() * 4 + 1;
    const angle = Math.random() * Math.PI * 2;
    const distance = Math.random() * 50 + 20;

    particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background-color: ${color};
            border-radius: 50%;
            left: ${x}px;
            top: ${y}px;
            box-shadow: 0 0 5px ${color};
            z-index: 1;
        `;

    container.appendChild(particle);

    // تحريك الجزيئات
    gsap.to(particle, {
      x: Math.cos(angle) * distance,
      y: Math.sin(angle) * distance,
      opacity: 0,
      duration: Math.random() * 1 + 0.5,
      ease: "power2.out",
      onComplete: function () {
        if (particle.parentNode) {
          particle.parentNode.removeChild(particle);
        }
      },
    });
  }
}

// إنشاء تأثيرات الكونفيتي
function createConfetti() {
  const confettiCount = 50;
  const colors = ["#3498db", "#e74c3c", "#2ecc71", "#f39c12", "#9b59b6"];

  for (let i = 0; i < confettiCount; i++) {
    const confetti = document.createElement("div");
    confetti.className = "confetti";

    const color = colors[Math.floor(Math.random() * colors.length)];
    const left = Math.random() * 100;
    const size = Math.random() * 10 + 5;
    const shape = Math.random() > 0.5 ? "circle" : "square";

    confetti.style.cssText = `
            position: fixed;
            width: ${size}px;
            height: ${size}px;
            background-color: ${color};
            border-radius: ${shape === "circle" ? "50%" : "0"};
            left: ${left}%;
            top: -10px;
            z-index: 9999;
        `;

    document.body.appendChild(confetti);

    // حركة الكونفيتي
    gsap.to(confetti, {
      y: window.innerHeight + 10,
      x: (Math.random() - 0.5) * 200,
      rotation: Math.random() * 360,
      duration: Math.random() * 2 + 1,
      ease: "power2.in",
      onComplete: function () {
        if (confetti.parentNode) {
          confetti.parentNode.removeChild(confetti);
        }
      },
    });
  }
}

// إضافة أمنية جديدة
function addNewWish() {
  const wishInput = document.getElementById("wish-input");
  const wishText = wishInput.value.trim();

  if (wishText === "") {
    alert("يرجى كتابة أمنية قبل الإضافة");
    return;
  }

  // إنشاء عنصر الأمنية
  const wishItem = document.createElement("div");
  wishItem.className = "wish-item";
  wishItem.innerHTML = `
        <span>${wishText}</span>
        <button class="delete-wish"><i class="fas fa-times"></i></button>
    `;

  // إضافة إلى القائمة
  const wishList = document.getElementById("wish-list");
  wishList.appendChild(wishItem);

  // إضافة تأثير
  wishItem.style.animation = "fadeIn 0.5s ease";

  // إضافة حدث الحذف
  const deleteBtn = wishItem.querySelector(".delete-wish");
  deleteBtn.addEventListener("click", function () {
    wishItem.style.animation = "fadeOut 0.3s ease";
    setTimeout(() => {
      if (wishItem.parentNode) {
        wishItem.parentNode.removeChild(wishItem);
        saveWishesToStorage();
      }
    }, 300);
  });

  // حفظ في التخزين المحلي
  saveWishesToStorage();

  // تفريغ حقل الإدخال
  wishInput.value = "";

  // إظهار رسالة نجاح
  showMessage("تمت إضافة أمنيتك بنجاح!", "success");
}

// حفظ الأمنيات في التخزين المحلي
function saveWishesToStorage() {
  const wishItems = document.querySelectorAll(".wish-item span");
  const wishes = Array.from(wishItems).map((item) => item.textContent);
  localStorage.setItem("friendshipWishes2026", JSON.stringify(wishes));
}

// تحميل الأمنيات من التخزين المحلي
function loadWishes() {
  const savedWishes = localStorage.getItem("friendshipWishes2026");
  if (savedWishes) {
    const wishes = JSON.parse(savedWishes);
    const wishList = document.getElementById("wish-list");

    wishes.forEach((wishText) => {
      const wishItem = document.createElement("div");
      wishItem.className = "wish-item";
      wishItem.innerHTML = `
                <span>${wishText}</span>
                <button class="delete-wish"><i class="fas fa-times"></i></button>
            `;

      wishList.appendChild(wishItem);

      // إضافة حدث الحذف
      const deleteBtn = wishItem.querySelector(".delete-wish");
      deleteBtn.addEventListener("click", function () {
        wishItem.style.animation = "fadeOut 0.3s ease";
        setTimeout(() => {
          if (wishItem.parentNode) {
            wishItem.parentNode.removeChild(wishItem);
            saveWishesToStorage();
          }
        }, 300);
      });
    });
  }
}

// حفظ تهنئة في سجل التخزين المحلي
function saveWishToHistory(friendName) {
  const history = JSON.parse(localStorage.getItem("wishHistory2026")) || [];
  const wishRecord = {
    friend: friendName,
    date: new Date().toISOString(),
  };

  history.push(wishRecord);
  localStorage.setItem("wishHistory2026", JSON.stringify(history));
}

// عرض رسالة للمستخدم
function showMessage(text, type) {
  const message = document.createElement("div");
  message.className = "user-message";
  message.textContent = text;

  message.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background-color: ${type === "success" ? "#2ecc71" : "#e74c3c"};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 1000;
        animation: slideIn 0.3s ease, fadeOut 0.3s ease 2.7s forwards;
    `;

  document.body.appendChild(message);

  setTimeout(() => {
    if (message.parentNode) {
      message.parentNode.removeChild(message);
    }
  }, 3000);
}

// الحصول على لون عشوائي
function getRandomColor() {
  const colors = [
    "#3498db",
    "#e74c3c",
    "#2ecc71",
    "#f39c12",
    "#9b59b6",
    "#1abc9c",
    "#d35400",
    "#c0392b",
  ];
  return colors[Math.floor(Math.random() * colors.length)];
}

// إضافة أنماط CSS للحركات
const styleSheet = document.createElement("style");
styleSheet.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
    }
`;
document.head.appendChild(styleSheet);
