document.getElementById("envelope").addEventListener("click", openEnvelope);

// Lấy thẻ audio cho nhạc nền
const backgroundMusic = document.getElementById("background-music");
const hint = document.getElementById("hint");
let isOpened = false;

// 🌟 THÊM KHAI BÁO AUDIO CHO FILE LỜI CHÚC ĐÃ GHÉP
const compiledWishes = new Audio("loi_chuc_ghep.mp3");

// Danh sách 4 bài nhạc cần phát tuần tự (KHÔNG CẦN DÙNG NỮA)
// const songs = ["1.mp3", "2.mp3", "3.mp3", "4.mp3"];
// Bỏ qua biến songs

function openEnvelope() {
  if (isOpened) return;

  const envelope = document.getElementById("envelope");
  const letter = document.getElementById("letter"); // 1️⃣ Phong bì tan biến

  envelope.classList.add("envelope-open");
  hint.style.opacity = "0";
  setTimeout(() => {
    hint.style.display = "none";
    envelope.style.display = "none";
  }, 1000); // 2️⃣ Lá thư hiện ra và chạy lên

  letter.classList.add("letter-open"); // 3️⃣ Hiệu ứng chữ dần xuất hiện

  const paragraphs = document.querySelectorAll(".letter-content .hidden-text");
  const baseDelay = 1500;
  paragraphs.forEach((p, index) => {
    const delay = baseDelay + index * 1200;
    setTimeout(() => {
      p.style.opacity = "1";
    }, delay);
  }); // 🌟 BẮT ĐẦU PHÁT NHẠC NỀN NGAY LẬP TỨC

  playBackgroundMusic(); // 4️⃣ Sau 2 giây, bắt đầu phát file lời chúc đã ghép

  setTimeout(() => {
    // 🌟 THAY THẾ: GỌI HÀM PHÁT FILE ĐÃ GHÉP DUY NHẤT
    playCompiledWishes();
  }, 2000);

  isOpened = true;
}

/* === HÀM PHÁT NHẠC NỀN (LOOP) - TỐI ƯU ÂM LƯỢNG MOBILE === */
function playBackgroundMusic() {
  // Tăng âm lượng ban đầu (để vượt qua chặn)
  backgroundMusic.volume = 0.1; // Thiết lập lặp lại (loop)
  backgroundMusic.loop = true;
  backgroundMusic
    .play()
    .then(() => {
      // Nếu phát thành công, tăng âm lượng lên mức mong muốn
      backgroundMusic.volume = 0.7;
    })
    .catch((e) => console.error("Không phát được nhạc nền:", e));
}

// 🌟 HÀM MỚI: PHÁT LỜI CHÚC ĐÃ GHÉP (loi_chuc_ghep.mp3)
function playCompiledWishes() {
  compiledWishes.volume = 1.0; // Tối đa âm lượng cho lời chúc
  compiledWishes
    .play()
    .catch((e) => console.error("Không phát được file lời chúc đã ghép:", e));
}

/* === HÀM PHÁT LỜI CHÚC LIÊN TIẾP (BỎ ĐI, KHÔNG DÙNG NỮA) === */
// async function playSongsSequentially(list) { ... }
// function playSingleSong(src) { ... }

/* === HÀM CHỜ (Giữ lại vì vẫn dùng trong setTimeout) === */
function wait(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

/* === DỪNG NHẠC KHI THOÁT TRANG === */
window.addEventListener("beforeunload", () => {
  // Dừng nhạc nền
  backgroundMusic.pause(); // 🌟 Dừng nhạc lời chúc đã ghép
  compiledWishes.pause();
});
