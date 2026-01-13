// PLAY MUSIC & SCROLL
function playMusic() {
  const music = document.getElementById("music");
  music.play();

  document.querySelector(".cover").style.display = "none";
  document.body.style.overflowY = "auto";

  window.scrollTo(0, 0);
}


// COUNTDOWN
const eventDate = new Date("September 17, 2026 08:00:00").getTime();

setInterval(() => {
  const now = new Date().getTime();
  const distance = eventDate - now;

  if (distance < 0) return;

  document.getElementById("days").innerHTML = Math.floor(distance / (1000 * 60 * 60 * 24));
  document.getElementById("hours").innerHTML = Math.floor((distance / (1000 * 60 * 60)) % 24);
  document.getElementById("minutes").innerHTML = Math.floor((distance / (1000 * 60)) % 60);
  document.getElementById("seconds").innerHTML = Math.floor((distance / 1000) % 60);
}, 1000);

// COPY REKENING
function copyRek() {
  const text = document.getElementById("rekening").innerText;
  navigator.clipboard.writeText(text);
  alert("Nomor rekening berhasil disalin 💙");
}
