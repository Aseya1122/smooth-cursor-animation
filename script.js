const cursor = document.querySelector(".cursor");

let x = 0;
let y = 0;
let targetX = 0;
let targetY = 0;

document.addEventListener("mousemove", function(e) {
  targetX = e.clientX;
  targetY = e.clientY;
});

function animate() {
  x += (targetX - x) * 0.1;
  y += (targetY - y) * 0.1;

  cursor.style.left = x + "px";
  cursor.style.top = y + "px";

  requestAnimationFrame(animate);
}

animate();