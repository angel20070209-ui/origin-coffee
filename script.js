// ORIGIN COFFEE：全站互動功能
document.addEventListener("DOMContentLoaded", () => {
  // 手機版導覽列：點擊按鈕展開或收合
  const menuToggle = document.querySelector(".menu-toggle");
  const mainNav = document.querySelector(".main-nav");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // 風味推薦：依照使用者選擇更新推薦產地
  const tasteSelect = document.querySelector("#tasteSelect");
  const tasteResultTitle = document.querySelector("#tasteResultTitle");
  const tasteResultText = document.querySelector("#tasteResultText");
  const tasteResultLink = document.querySelector("#tasteResultLink");

  const suggestions = {
    floral: {
      title: "從衣索比亞開始",
      text: "試試帶有花香與柑橘調性的淺焙咖啡，感受明亮而細緻的香氣。",
      href: "origins.html#ethiopia"
    },
    fruity: {
      title: "探索衣索比亞的果香",
      text: "莓果與柑橘般的風味，適合喜歡明亮酸質與活潑層次的你。",
      href: "origins.html#ethiopia"
    },
    nutty: {
      title: "認識哥倫比亞的平衡",
      text: "焦糖甜感與柔和堅果調性，呈現溫和、順口的日常風味。",
      href: "origins.html#colombia"
    },
    chocolate: {
      title: "從巴西的醇厚開始",
      text: "堅果、可可與焦糖的香氣，適合喜歡圓潤厚實口感的你。",
      href: "origins.html#brazil"
    }
  };

  if (tasteSelect && tasteResultTitle && tasteResultText && tasteResultLink) {
    tasteSelect.addEventListener("change", () => {
      const result = suggestions[tasteSelect.value];
      if (!result) return;
      tasteResultTitle.textContent = result.title;
      tasteResultText.textContent = result.text;
      tasteResultLink.href = result.href;
    });
  }

  // 聯絡表單：展示前端互動，不會真的寄出資料
  const contactForm = document.querySelector("#contactForm");
  const formFeedback = document.querySelector("#formFeedback");

  if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = document.querySelector("#name").value.trim();
      formFeedback.textContent = `謝謝你，${name}！這是展示表單，目前不會實際寄送訊息。`;
      contactForm.reset();
    });
  }
});
