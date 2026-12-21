// Dear Closet - Outfit Randomizer

const STORAGE_KEY = "dearClosetClothes";

let clothes = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
// ชุดสำเร็จรูป 15 ลุค จาก Dear Closet
const presetOutfits = {
  "เกาหลี": [
    {
      name: "Korean Pink Day",
      items: [
        ["เสื้อไหมพรมสีชมพู", "เสื้อ", "ชมพู", "🧶"],
        ["กระโปรงพลีทสีขาว", "กระโปรง", "ขาว", "👗"],
        ["รองเท้าผ้าใบสีขาว", "รองเท้า", "ขาว", "👟"],
        ["กระเป๋าสะพายสีครีม", "กระเป๋า", "ครีม", "👜"]
      ]
    },
    {
      name: "Sweet Seoul",
      items: [
        ["เสื้อคาร์ดิแกนสีม่วง", "เสื้อ", "ม่วง", "🧥"],
        ["กระโปรงยีนส์", "กระโปรง", "ฟ้า", "👗"],
        ["รองเท้าผ้าใบสีชมพู", "รองเท้า", "ชมพู", "👟"],
        ["กิ๊บติดผมโบว์", "เครื่องประดับ", "ชมพู", "🎀"]
      ]
    },
    {
      name: "Korean Cafe",
      items: [
        ["เสื้อเบลาส์สีครีม", "เสื้อ", "ครีม", "👚"],
        ["กางเกงขายาวสีเบจ", "กางเกง", "เบจ", "👖"],
        ["รองเท้าโลฟเฟอร์", "รองเท้า", "น้ำตาล", "👞"],
        ["กระเป๋าสีน้ำตาล", "กระเป๋า", "น้ำตาล", "👜"]
      ]
    }
  ],

  "มินิมอล": [
    {
      name: "Clean Girl",
      items: [
        ["เสื้อยืดสีขาว", "เสื้อ", "ขาว", "👕"],
        ["กางเกงขายาวสีดำ", "กางเกง", "ดำ", "👖"],
        ["รองเท้าผ้าใบสีขาว", "รองเท้า", "ขาว", "👟"],
        ["กระเป๋าสะพายสีดำ", "กระเป๋า", "ดำ", "👜"]
      ]
    },
    {
      name: "Cream Minimal",
      items: [
        ["เสื้อเชิ้ตสีครีม", "เสื้อ", "ครีม", "👔"],
        ["กางเกงผ้าสีเบจ", "กางเกง", "เบจ", "👖"],
        ["รองเท้าแตะสีครีม", "รองเท้า", "ครีม", "🩴"],
        ["สร้อยคอสีทอง", "เครื่องประดับ", "ทอง", "📿"]
      ]
    },
    {
      name: "Simple Weekend",
      items: [
        ["เสื้อแขนยาวสีเทา", "เสื้อ", "เทา", "👚"],
        ["กระโปรงยาวสีขาว", "กระโปรง", "ขาว", "👗"],
        ["รองเท้าผ้าใบสีเทา", "รองเท้า", "เทา", "👟"],
        ["กระเป๋าผ้าสีขาว", "กระเป๋า", "ขาว", "👜"]
      ]
    }
  ],

  "น่ารัก": [
    {
      name: "Lovely Pink",
      items: [
        ["เสื้อคาร์ดิแกนสีชมพู", "เสื้อ", "ชมพู", "🧶"],
        ["กระโปรงระบายสีขาว", "กระโปรง", "ขาว", "👗"],
        ["รองเท้าแมรีเจน", "รองเท้า", "ดำ", "👞"],
        ["โบว์ติดผมสีชมพู", "เครื่องประดับ", "ชมพู", "🎀"]
      ]
    },
    {
      name: "Purple Dream",
      items: [
        ["เสื้อแขนตุ๊กตาสีม่วง", "เสื้อ", "ม่วง", "👚"],
        ["กระโปรงสีม่วงอ่อน", "กระโปรง", "ม่วง", "👗"],
        ["รองเท้าสีขาว", "รองเท้า", "ขาว", "👟"],
        ["กระเป๋ารูปหัวใจ", "กระเป๋า", "ชมพู", "💗"]
      ]
    },
    {
      name: "Sweet Ribbon",
      items: [
        ["เสื้อคอปกสีขาว", "เสื้อ", "ขาว", "👚"],
        ["กระโปรงลายตารางชมพู", "กระโปรง", "ชมพู", "👗"],
        ["รองเท้าสีชมพู", "รองเท้า", "ชมพู", "👟"],
        ["กิ๊บโบว์สีขาว", "เครื่องประดับ", "ขาว", "🎀"]
      ]
    }
  ],

  "วินเทจ": [
    {
      name: "Vintage Brown",
      items: [
        ["เสื้อคอปกสีน้ำตาล", "เสื้อ", "น้ำตาล", "👚"],
        ["กระโปรงยาวสีน้ำตาล", "กระโปรง", "น้ำตาล", "👗"],
        ["รองเท้าหนังสีน้ำตาล", "รองเท้า", "น้ำตาล", "👞"],
        ["กระเป๋าหนัง", "กระเป๋า", "น้ำตาล", "👜"]
      ]
    },
    {
      name: "Retro Girl",
      items: [
        ["เสื้อแขนพองสีครีม", "เสื้อ", "ครีม", "👚"],
        ["กางเกงยีนส์เอวสูง", "กางเกง", "ฟ้า", "👖"],
        ["รองเท้าหนังสีดำ", "รองเท้า", "ดำ", "👞"],
        ["แว่นตาวินเทจ", "เครื่องประดับ", "ดำ", "🕶️"]
      ]
    },
    {
      name: "Flower Vintage",
      items: [
        ["เดรสลายดอกไม้", "เดรส", "ครีม", "👗"],
        ["รองเท้าคัทชูสีครีม", "รองเท้า", "ครีม", "👠"],
        ["กระเป๋าสาน", "กระเป๋า", "น้ำตาล", "👜"],
        ["กิ๊บดอกไม้", "เครื่องประดับ", "ชมพู", "🌸"]
      ]
    }
  ],

  "เท่": [
    {
      name: "Street Style",
      items: [
        ["เสื้อโอเวอร์ไซซ์สีดำ", "เสื้อ", "ดำ", "👕"],
        ["กางเกงคาร์โก้", "กางเกง", "เขียว", "👖"],
        ["รองเท้าผ้าใบสีดำ", "รองเท้า", "ดำ", "👟"],
        ["หมวกแก๊ป", "เครื่องประดับ", "ดำ", "🧢"]
      ]
    },
    {
      name: "Cool Denim",
      items: [
        ["เสื้อยืดสีเทา", "เสื้อ", "เทา", "👕"],
        ["กางเกงยีนส์", "กางเกง", "ฟ้า", "👖"],
        ["รองเท้าผ้าใบสีขาว", "รองเท้า", "ขาว", "👟"],
        ["กระเป๋าสะพายสีดำ", "กระเป๋า", "ดำ", "👜"]
      ]
    },
    {
      name: "Black Mood",
      items: [
        ["เสื้อเชิ้ตสีดำ", "เสื้อ", "ดำ", "👔"],
        ["กางเกงขายาวสีดำ", "กางเกง", "ดำ", "👖"],
        ["รองเท้าบูทสีดำ", "รองเท้า", "ดำ", "👢"],
        ["สร้อยคอสีเงิน", "เครื่องประดับ", "เงิน", "📿"]
      ]
    }
  ]
};
// บันทึกข้อมูลลงใน Local Storage
function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(clothes));
  updateAllPages();
}

// เปลี่ยนหน้าเว็บไซต์
function showPage(pageId) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });

  document.getElementById(pageId).classList.add("active");

  document.querySelectorAll(".nav-link").forEach(button => {
    button.classList.remove("active");
  });

  const buttons = document.querySelectorAll(".nav-link");
  const pageNames = ["home", "closet", "random", "favorites"];
  const index = pageNames.indexOf(pageId);

  if (index >= 0) buttons[index].classList.add("active");

  updateAllPages();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// เพิ่มเสื้อผ้า
document.getElementById("clothesForm").addEventListener("submit", function(event) {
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

  const newClothes = {
    id: Date.now(),
    name,
    type,
    color: color || "ไม่ระบุสี",
    style,
    image,
    favorite: false
  };

  clothes.push(newClothes);
  saveData();

  this.reset();
  alert("เพิ่มเสื้อผ้าสำเร็จแล้ว ♡");
});
// สุ่มชุดตามสไตล์
function randomOutfit() {
  let currentRandomOutfit = [];

function randomOutfit() {
  const selectedStyle = document.getElementById("randomStyle").value;

  let availableOutfits = [];

  if (selectedStyle === "ทุกสไตล์") {
    Object.keys(presetOutfits).forEach(style => {
      presetOutfits[style].forEach(outfit => {
        availableOutfits.push({
          ...outfit,
          style: style
        });
      });
    });
  } else {
    availableOutfits = presetOutfits[selectedStyle].map(outfit => ({
      ...outfit,
      style: selectedStyle
    }));
  }

  // สุ่มเลือกชุดหนึ่งชุด
  const randomIndex = Math.floor(Math.random() * availableOutfits.length);
  const selectedOutfit = availableOutfits[randomIndex];

  // แปลงเป็นข้อมูลเสื้อผ้า
  currentRandomOutfit = selectedOutfit.items.map((item, index) => ({
    id: Date.now() + index,
    name: item[0],
    type: item[1],
    color: item[2],
    emoji: item[3],
    style: selectedOutfit.style,
    image: "",
    favorite: false
  }));

  const result = document.getElementById("randomResult");

  result.innerHTML = `
    <div class="empty-illustration">🎀</div>
    <span class="eyebrow">${selectedOutfit.style.toUpperCase()} STYLE</span>
    <h2>${selectedOutfit.name}</h2>
    <p>ลุคที่เข้ากันสำหรับวันนี้ ♡</p>
    <div class="random-items" id="randomItems"></div>
    <button class="primary-btn" onclick="saveRandomOutfit()">
      ♡ บันทึกชุดนี้
    </button>
    <button class="outline-btn" onclick="randomOutfit()">
      สุ่มชุดใหม่ ↻
    </button>
  `;

  const container = document.getElementById("randomItems");

  currentRandomOutfit.forEach(item => {
    const card = document.createElement("div");
    card.className = "random-item";

    const picture = document.createElement("div");
    picture.className = "placeholder";
    picture.textContent = item.emoji;

    const details = document.createElement("div");
    details.textContent = `${item.name} · ${item.type}`;

    card.append(picture, details);
    container.appendChild(card);
  });
}

// บันทึกชุดสำเร็จรูปลงรายการโปรด
function saveRandomOutfit() {
  if (currentRandomOutfit.length === 0) return;

  currentRandomOutfit.forEach(item => {
    const alreadySaved = clothes.some(saved =>
      saved.name === item.name &&
      saved.style === item.style &&
      saved.type === item.type
    );

    if (!alreadySaved) {
      clothes.push({
        ...item,
        favorite: true
      });
    } else {
      const saved = clothes.find(saved =>
        saved.name === item.name &&
        saved.style === item.style &&
        saved.type === item.type
      );

      saved.favorite = true;
    }
  });

  saveData();
  alert("บันทึกชุดโปรดเรียบร้อยแล้ว 💗");
}
}
// เริ่มต้นเว็บไซต์
updateAllPages();