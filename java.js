<script>
document.addEventListener("DOMContentLoaded", function() {
  // =========================
  // Floating Contact Widget
  // =========================
  var widget = document.querySelector('.contact-widget');
  if (widget) {
    var toggle = widget.querySelector('.contact-toggle');
    if (toggle) {
      toggle.addEventListener('click', function(e) {
        e.preventDefault();
        widget.classList.toggle('open');
      });
    }
  }

  // =========================
  // زر "اعرف أكثر" يفتح واتس آب مع تأثير الضغط
  // =========================
  var heroBtn = document.querySelector('.hero-btn');
  if (heroBtn) {
    heroBtn.addEventListener('click', function(e) {
      e.preventDefault();
      var whatsappLink = "https://wa.me/966598397550"; // ضع رقمك هنا

      // تأثير ضغط سريع
      heroBtn.style.transition = "transform 0.15s";
      heroBtn.style.transform = "scale(0.9)";
      setTimeout(function() {
        heroBtn.style.transform = "scale(1)";
        window.open(whatsappLink, "_blank");
      }, 150);
    });
  }
});
</script>
