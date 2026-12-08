const line = document.getElementById("line");
let angle = 0;

if (line) {
  line.style.transform = `translate(-50%, -50%) rotate(${angle}deg)`;

  setInterval(() => {
    angle = (angle + 2) % 360;
    line.style.transform = `translate(-50%, -50%) rotate(${angle}deg)`;
  }, 20);
}