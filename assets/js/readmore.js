// "Read more" regions (used on the ANC page).
// Without JavaScript everything stays visible. With it, each [data-readmore]
// region collapses to a faded preview of its first paragraph plus a toggle button.
document.querySelectorAll("[data-readmore]").forEach(function (box) {
  var body = box.querySelector(".readmore-body");
  var button = box.querySelector(".readmore-toggle");
  if (!body || !button) return;
  var label = button.querySelector(".readmore-label");
  var icon = button.querySelector(".readmore-icon");
  var rest = Array.prototype.slice.call(body.children, 1); // everything after the preview paragraph

  function set(open) {
    box.classList.toggle("is-collapsed", !open);
    rest.forEach(function (el) { el.hidden = !open; });
    button.setAttribute("aria-expanded", open ? "true" : "false");
    label.textContent = open ? "Show less" : "Read more";
    icon.innerHTML = open ? "&uarr;" : "&darr;";
  }

  button.hidden = false;
  set(false);

  button.addEventListener("click", function () {
    var open = button.getAttribute("aria-expanded") !== "true";
    set(open);
    if (!open && box.getBoundingClientRect().top < 0) {
      box.scrollIntoView({ block: "start" });
    }
  });
});
