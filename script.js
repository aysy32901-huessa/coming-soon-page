// التاريخ المستهدف
const targetDate = new Date("Dec 31, 2025 23:59:59").getTime();

// تحديث العدّاد كل ثانية
const countdown = setInterval(() => {
  const now = new Date().getTime();
  const difference = targetDate - now;

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((difference % (1000 * 60)) / 1000);

  // عرض القيم
  document.getElementById("days").textContent = days.toString().padStart(2, '0');
  document.getElementById("hours").textContent = hours.toString().padStart(2, '0');
  document.getElementById("minutes").textContent = minutes.toString().padStart(2, '0');
  document.getElementById("seconds").textContent = seconds.toString().padStart(2, '0');

  // لو انتهى العدّاد
  if (difference < 0) {
    clearInterval(countdown);
    document.getElementById("countdown").textContent = "Launched!";
  }
}, 1000);
