
"use strict";

// ======================================
// DEAR CLOSET - OUTFIT RANDOMIZER
// ======================================

// ใช้ Local Storage เก็บข้อมูล
const STORAGE_KEY = "dearClosetClothes";

let clothes = loadClothes();
let selectedPreset = null;

// ======================================
// 1. ชุดสำเร็จรูป 15 ลุค 5 สไตล์
// ======================================

const outfitCollection = {
  "เกาหลี": [
    {
      name: "Korean Pink Day",
      items: [
        ["🧶", "เสื้อไหมพรมสีชมพู", "เสื้อ"],
        ["👗", "กระโปรงพลีทสีขาว", "กระโปรง"],
        ["👟", "รองเท้าผ้าใบสีขาว", "รองเท้า"],
        ["👜", "กระเป๋าสะพายสีครีม", "กระเป๋า"]
      ]
    },
    {
      name: "Sweet Seoul",
      items: [
        ["🧥", "เสื้อคาร์ดิแกนสีม่วง", "เสื้อ"],
        ["👗", "กระโปรงยีนส์", "กระโปรง"],
        ["👟", "รองเท้าผ้าใบสีชมพู", "รองเท้า"],
        ["🎀", "กิ๊บติดผมโบว์", "เครื่องประดับ"]
      ]
    },
    {
      name: "Korean Cafe",
      items: [
        ["👚", "เสื้อเบลาส์สีครีม", "เสื้อ"],
        ["👖", "กางเกงขายาวสีเบจ", "กางเกง"],
        ["👞", "รองเท้าโลฟเฟอร์", "รองเท้า"],
        ["👜", "กระเป๋าสีน้ำตาล", "กระเป๋า"]
      ]
    }
  ],

  "มินิมอล": [
    {
      name: "Clean Girl",
      items: [
        ["👕", "เสื้อยืดสีขาว", "เสื้อ"],
        ["👖", "กางเกงขายาวสีดำ", "กางเกง"],
        ["👟", "รองเท้าผ้าใบสีขาว", "รองเท้า"],
        ["👜", "กระเป๋าสีดำ", "กระเป๋า"]
      ]
    },
    {
      name: "Cream Minimal",
      items: [
        ["👔", "เสื้อเชิ้ตสีครีม", "เสื้อ"],
        ["👖", "กางเกงผ้าสีเบจ", "กางเกง"],
        ["🩴", "รองเท้าสีครีม", "รองเท้า"],
        ["📿", "สร้อยคอสีทอง", "เครื่องประดับ"]
      ]
    },
    {
      name: "Simple Weekend",
      items: [
        ["👚", "เสื้อแขนยาวสีเทา", "เสื้อ"],
        ["👗", "กระโปรงยาวสีขาว", "กระโปรง"],
        ["👟", "รองเท้าผ้าใบสีเทา", "รองเท้า"],
        ["👜", "กระเป๋าผ้าสีขาว", "กระเป๋า"]
      ]
    }
  ],

  "น่ารัก": [
    {
      name: "Lovely Pink",
      items: [
        ["🧶", "เสื้อคาร์ดิแกนสีชมพู", "เสื้อ"],
        ["👗", "กระโปรงระบายสีขาว", "กระโปรง"],
        ["👞", "รองเท้าแมรีเจน", "รองเท้า"],
        ["🎀", "โบว์สีชมพู", "เครื่องประดับ"]
      ]
    },
    {
      name: "Purple Dream",
      items: [
        ["👚", "เสื้อแขนตุ๊กตาสีม่วง", "เสื้อ"],
        ["👗", "กระโปรงสีม่วงอ่อน", "กระโปรง"],
        ["👟", "รองเท้าสีขาว", "รองเท้า"],
        ["💗", "กระเป๋ารูปหัวใจ", "กระเป๋า"]
      ]
    },
    {
      name: "Sweet Ribbon",
      items: [
        ["👚", "เสื้อคอปกสีขาว", "เสื้อ"],
        ["👗", "กระโปรงลายตารางชมพู", "กระโปรง"],
        ["👟", "รองเท้าสีชมพู", "รองเท้า"],
        ["🎀", "กิ๊บโบว์สีขาว", "เครื่องประดับ"]
      ]
    }
  ],

  "วินเทจ": [
    {
      name: "Vintage Brown",
      items: [
        ["👚", "เสื้อคอปกสีน้ำตาล", "เสื้อ"],
        ["👗", "กระโปรงยาวสีน้ำตาล", "กระโปรง"],
        ["👞", "รองเท้าหนังสีน้ำตาล", "รองเท้า"],
        ["👜", "กระเป๋าหนัง", "กระเป๋า"]
      ]
    },
    {
      name: "Retro Girl",
      items: [
        ["👚", "เสื้อแขนพองสีครีม", "เสื้อ"],
        ["👖", "กางเกงยีนส์เอวสูง", "กางเกง"],
        ["👞", "รองเท้าหนังสีดำ", "รองเท้า"],
        ["🕶️", "แว่นตาวินเทจ", "เครื่องประดับ"]
      ]
    },
    {
      name: "Flower Vintage",
      items: [
        ["👗", "เดรสลายดอกไม้", "เดรส"],
        ["👠", "รองเท้าคัทชูสีครีม", "รองเท้า"],
        ["👜", "กระเป๋าสาน", "กระเป๋า"],
        ["🌸", "กิ๊บดอกไม้", "เครื่องประดับ"]
      ]
    }
  ],

  "เท่": [
    {
      name: "Street Style",
      items: [
        ["👕", "เสื้อโอเวอร์ไซซ์สีดำ", "เสื้อ"],
        ["👖", "กางเกงคาร์โก้", "กางเกง"],
        ["👟", "รองเท้าผ้าใบสีดำ", "รองเท้า"],
        ["🧢", "หมวกแก๊ป", "เครื่องประดับ"]
      ]
    },
    {
      name: "Cool Denim",
      items: [
        ["👕", "เสื้อยืดสีเทา", "เสื้อ"],
        ["👖", "กางเกงยีนส์", "กางเกง"],
        ["👟", "รองเท้าผ้าใบสีขาว", "รองเท้า"],
        ["👜", "กระเป๋าสะพายสีดำ", "กระเป๋า"]
      ]
    },
    {
      name: "Black Mood",
      items: [
        ["👔", "เสื้อเชิ้ตสีดำ", "เสื้อ"],
        ["👖", "กางเกงขายาวสีดำ", "กางเกง"],
        ["👢", "รองเท้าบูทสีดำ", "รองเท้า"],
        ["📿", "สร้อยคอสีเงิน", "เครื่องประดับ"]
      ]
    }
  ]
};

// ======================================
// 2. โหลดและบันทึกข้อมูล
// ======================================

function loadClothes() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error("อ่านข้อมูลไม่สำเร็จ:", error);
    return [];
  }
}

function saveData() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(clothes));
    updateAllPages();
  } catch (error) {
    alert("ไม่สามารถบันทึกข้อมูลได้ กรุณาตรวจสอบพื้นที่จัดเก็บ");
    console.error(error);
  }
}

// ======================================
// 3. เปลี่ยนหน้าเว็บไซต์
// ======================================

function showPage(pageId) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });

  const target = document.getElementById(pageId);

  if (!target) {
    console.error("ไม่พบหน้า:", pageId);
    return;
  }

  target.classList.add("active");

  document.querySelectorAll(".nav-link").forEach(button => {
    button.classList.remove("active");
  });

  const pageNames = ["home", "closet", "random", "favorites"];
  const index = pageNames.indexOf(pageId);
  const buttons = document.querySelectorAll(".nav-link");

  if (index >= 0 && buttons[index]) {
    buttons[index].classList.add("active");
  }

  updateAllPages();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ======================================
// 4. เพิ่มเสื้อผ้า
// ======================================

function addClothes(event) {
  event.preventDefault();

  const name = document.getElementById("clothesName").value.trim();
  const type = document.getElementById("clothesType").value;
  const color = document.getElementById("clothesColor").value.trim();
  const style = document.getElementById("clothesStyle").value;
  const image = document.getElementById("clothesImage").value.trim();

  if (!name || !type) {
    alert("กรุณากรอกชื่อเสื้อผ้าและเลือกประเภท");
    return;
  }

  const newItem = {
    id: Date.now(),
    name,
    type,
    color: color || "ไม่ระบุสี",
    style: style || "ทุกสไตล์",
    image,
    favorite: false
  };

  clothes.push(newItem);
  saveData();

  document.getElementById("clothesForm").reset();

  alert("เพิ่มเสื้อผ้าสำเร็จแล้ว 💗");
}

// ======================================
// 5. สร้างการ์ดเสื้อผ้า
// ======================================

function createClothingCard(item) {
  const card = document.createElement("article");
  card.className = "clothing-card";

  const imageArea = document.createElement("div");
  imageArea.className = "clothing-image";

  if (item.image) {
    const img = document.createElement("img");
    img.src = item.image;
    img.alt = item.name;

    img.onerror = function () {
      imageArea.innerHTML = '<span class="placeholder">👗</span>';
    };

    imageArea.appendChild(img);
  } else {
    imageArea.innerHTML = '<span class="placeholder">👗</span>';
  }

  const info = document.createElement("div");
  info.className = "card-info";

  const title = document.createElement("h3");
  title.textContent = item.name;

  const description = document.createElement("p");
  description.textContent = `${item.type} · ${item.color}`;

  const tag = document.createElement("span");
  tag.className = "tag";
  tag.textContent = item.style;

  const actions = document.createElement("div");
  actions.className = "card-actions";

  const favoriteButton = document.createElement("button");
  favoriteButton.textContent = item.favorite ? "♥ ถูกใจแล้ว" : "♡ ถูกใจ";

  favoriteButton.addEventListener("click", () => {
    toggleFavorite(item.id);
  });

  const deleteButton = document.createElement("button");
  deleteButton.className = "delete-btn";
  deleteButton.textContent = "ลบ";

  deleteButton.addEventListener("click", () => {
    deleteClothes(item.id);
  });

  actions.append(favoriteButton, deleteButton);
  info.append(title, description, tag, actions);
  card.append(imageArea, info);

  return card;
}

// ======================================
// 6. แสดงรายการเสื้อผ้า
// ======================================

function renderClothes(list, containerId) {
  const container = document.getElementById(containerId);

  if (!container) return;

  container.innerHTML = "";

  if (list.length === 0) {
    container.innerHTML =
      '<div class="empty-message">🎀 ยังไม่มีเสื้อผ้าในรายการนี้</div>';
    return;
  }

  list.forEach(item => {
    container.appendChild(createClothingCard(item));
  });
}

// ======================================
// 7. ค้นหาและกรองเสื้อผ้า
// ======================================

function filterClothes() {
  const searchInput = document.getElementById("searchInput");
  const filterType = document.getElementById("filterType");

  if (!searchInput || !filterType) return;

  const keyword = searchInput.value.toLowerCase().trim();
  const type = filterType.value;

  const result = clothes.filter(item => {
    const text = [
      item.name,
      item.type,
      item.color,
      item.style
    ].join(" ").toLowerCase();

    return text.includes(keyword) &&
      (!type || item.type === type);
  });

  renderClothes(result, "closetClothes");
}

// ======================================
// 8. ระบบรายการโปรด
// ======================================

function toggleFavorite(id) {
  const item = clothes.find(item => item.id === id);

  if (!item) return;

  item.favorite = !item.favorite;
  saveData();
}

// ======================================
// 9. ลบเสื้อผ้า
// ======================================

function deleteClothes(id) {
  const confirmed = confirm("ต้องการลบเสื้อผ้าชิ้นนี้ใช่ไหม?");

  if (!confirmed) return;

  clothes = clothes.filter(item => item.id !== id);
  saveData();
}

// ======================================
// 10. ระบบสุ่มชุดสำเร็จรูป
// ======================================

function randomOutfit() {
  const styleSelect = document.getElementById("randomStyle");
  const result = document.getElementById("randomResult");

  if (!styleSelect || !result) {
    console.error("ไม่พบส่วนสุ่มชุดใน HTML");
    return;
  }

  const style = styleSelect.value;
  let outfits = [];

  if (style === "ทุกสไตล์") {
    Object.keys(outfitCollection).forEach(key => {
      outfitCollection[key].forEach(outfit => {
        outfits.push({
          ...outfit,
          style: key
        });
      });
    });
  } else if (outfitCollection[style]) {
    outfits = outfitCollection[style].map(outfit => ({
      ...outfit,
      style
    }));
  }

  if (outfits.length === 0) {
    result.innerHTML = "<h2>ไม่พบชุดที่เลือก</h2>";
    return;
  }

  const randomIndex = Math.floor(Math.random() * outfits.length);
  selectedPreset = outfits[randomIndex];

  result.innerHTML = `
    <div class="empty-illustration">💗</div>
    <span class="eyebrow">${selectedPreset.style}</span>
    <h2>${selectedPreset.name}</h2>
    <p>ลุคที่ Dear Closet เลือกให้คุณ ♡</p>

    <div class="random-items" id="randomItems"></div>

    <button type="button" class="primary-btn" id="savePresetButton">
      ♡ บันทึกชุดโปรด
    </button>

    <button type="button" class="outline-btn" id="againButton">
      🔄 สุ่มชุดใหม่
    </button>
  `;

  const itemContainer = document.getElementById("randomItems");

  selectedPreset.items.forEach(item => {
    const card = document.createElement("div");
    card.className = "random-item";

    const picture = document.createElement("div");
    picture.className = "placeholder";
    picture.textContent = item[0];

    const details = document.createElement("div");
    details.textContent = `${item[1]} · ${item[2]}`;

    card.append(picture, details);
    itemContainer.appendChild(card);
  });

  document.getElementById("savePresetButton")
    .addEventListener("click", saveRandomOutfit);

  document.getElementById("againButton")
    .addEventListener("click", randomOutfit);
}

// ======================================
// 11. บันทึกชุดสุ่มลงรายการโปรด
// ======================================

function saveRandomOutfit() {
  if (!selectedPreset) {
    alert("กรุณาสุ่มชุดก่อนนะคะ");
    return;
  }

  selectedPreset.items.forEach((item, index) => {
    const existing = clothes.find(saved =>
      saved.name === item[1] &&
      saved.type === item[2] &&
      saved.style === selectedPreset.style
    );

    if (existing) {
      existing.favorite = true;
    } else {
      clothes.push({
        id: Date.now() + index,
        name: item[1],
        type: item[2],
        color: "ไม่ระบุ",
        style: selectedPreset.style,
        image: "",
        favorite: true
      });
    }
  });

  saveData();
  alert("บันทึกชุดโปรดเรียบร้อยแล้ว 💗");
}

// ======================================
// 12. อัปเดตทุกหน้า
// ======================================

function updateAllPages() {
  renderClothes(clothes, "closetClothes");

  const favorites = clothes.filter(item => item.favorite);
  renderClothes(favorites, "favoriteClothes");

  renderClothes(
    [...clothes].reverse().slice(0, 4),
    "homeClothes"
  );

  const totalClothes = document.getElementById("totalClothes");
  const totalFavorites = document.getElementById("totalFavorites");

  if (totalClothes) {
    totalClothes.textContent = clothes.length;
  }

  if (totalFavorites) {
    totalFavorites.textContent = favorites.length;
  }

  const searchInput = document.getElementById("searchInput");

  if (searchInput && searchInput.value) {
    filterClothes();
  }
}

// ======================================
// 13. เริ่มต้นเว็บไซต์และเชื่อมปุ่ม
// ======================================

function initializeWebsite() {
  const clothesForm = document.getElementById("clothesForm");

  if (clothesForm) {
    clothesForm.addEventListener("submit", addClothes);
  }

  const searchInput = document.getElementById("searchInput");

  if (searchInput) {
    searchInput.addEventListener("input", filterClothes);
  }

  const filterType = document.getElementById("filterType");

  if (filterType) {
    filterType.addEventListener("change", filterClothes);
  }

  const randomButton = document.getElementById("randomButton");

  if (randomButton) {
    randomButton.addEventListener("click", randomOutfit);
  }

  updateAllPages();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeWebsite);
} else {
  initializeWebsite();
}