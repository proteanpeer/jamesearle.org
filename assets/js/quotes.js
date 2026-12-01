// Quote carousel (used on the ANC page).
// Without JavaScript the quotes still scroll sideways; this adds the arrow button,
// which moves one quote at a time and loops back to the first.
document.querySelectorAll(".quotes").forEach(function (box) {
  var track = box.querySelector(".quotes-track");
  var next = box.querySelector(".quotes-next");
  if (!track || !next) return;

  box.classList.add("js");
  next.hidden = false;

  var smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  next.addEventListener("click", function () {
    var card = track.querySelector(".quote");
    if (!card) return;
    var step = card.getBoundingClientRect().width +
      parseFloat(getComputedStyle(track).columnGap || 0);
    var atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
    track.scrollTo({
      left: atEnd ? 0 : track.scrollLeft + step,
      behavior: smooth ? "smooth" : "auto"
    });
  });

  // Hide the button when every quote already fits on screen.
  function update() {
    next.hidden = track.scrollWidth <= track.clientWidth + 4;
  }
  update();
  window.addEventListener("resize", update);
});
