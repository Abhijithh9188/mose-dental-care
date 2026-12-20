/* Moses Dental Care — Minimal interactive enhancements.
 * Zero animations, zero transitions; instant state changes only.
 */

(function () {
  "use strict";

  // Mobile navigation toggle
  var navToggle = document.querySelector(".nav-toggle");
  var siteNav = document.getElementById("site-nav");
  if (navToggle && siteNav) {
    navToggle.addEventListener("click", function () {
      var expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      siteNav.classList.toggle("is-open", !expanded);
    });
    siteNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navToggle.setAttribute("aria-expanded", "false");
        siteNav.classList.remove("is-open");
      });
    });
  }

  // Instant category filter (used on services.html and gallery.html)
  var filterGroups = document.querySelectorAll("[data-filter-group]");
  filterGroups.forEach(function (bar) {
    var targetSelector = bar.getAttribute("data-filter-target");
    var items = document.querySelectorAll(targetSelector);
    var buttons = bar.querySelectorAll("[data-filter]");

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var value = btn.getAttribute("data-filter");
        buttons.forEach(function (b) {
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        items.forEach(function (item) {
          var cat = item.getAttribute("data-category") || "";
          var show = value === "all" || cat.split(" ").indexOf(value) !== -1;
          item.hidden = !show;
        });
      });
    });
  });

  // Instant gallery lightbox (no fade/zoom)
  var lightbox = document.getElementById("lightbox");
  var galleryTriggers = Array.prototype.slice.call(
    document.querySelectorAll(".gallery-trigger")
  );
  if (lightbox && galleryTriggers.length > 0) {
    var lbImg = lightbox.querySelector(".lightbox-img");
    var lbCaption = lightbox.querySelector(".lightbox-caption");
    var lbClose = lightbox.querySelector("[data-lb-close]");
    var lbPrev = lightbox.querySelector("[data-lb-prev]");
    var lbNext = lightbox.querySelector("[data-lb-next]");
    var currentIndex = 0;

    function getVisibleTriggers() {
      return galleryTriggers.filter(function (el) {
        var fig = el.closest(".gallery-item");
        return !fig || !fig.hidden;
      });
    }

    function showSlide(index) {
      var visible = getVisibleTriggers();
      if (visible.length === 0) return;
      currentIndex = (index + visible.length) % visible.length;
      var trigger = visible[currentIndex];
      var img = trigger.querySelector("img");
      var cap = trigger.getAttribute("data-caption") || (img ? img.alt : "");
      lbImg.src = trigger.getAttribute("data-full") || (img ? img.src : "");
      lbImg.alt = cap;
      lbCaption.textContent = cap;
    }

    function openLightbox(trigger) {
      var visible = getVisibleTriggers();
      var idx = visible.indexOf(trigger);
      showSlide(idx >= 0 ? idx : 0);
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      if (lbClose) lbClose.focus();
    }

    function closeLightbox() {
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      lbImg.src = "";
    }

    galleryTriggers.forEach(function (trigger) {
      trigger.addEventListener("click", function () {
        openLightbox(trigger);
      });
    });

    if (lbClose) lbClose.addEventListener("click", closeLightbox);
    if (lbPrev) lbPrev.addEventListener("click", function () { showSlide(currentIndex - 1); });
    if (lbNext) lbNext.addEventListener("click", function () { showSlide(currentIndex + 1); });

    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", function (e) {
      if (!lightbox.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showSlide(currentIndex - 1);
      if (e.key === "ArrowRight") showSlide(currentIndex + 1);
    });
  }

  // Appointment request form (client-side preview confirmation)
  var bookingForms = document.querySelectorAll("[data-appointment-form]");
  bookingForms.forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      var nameInput = form.querySelector("[name='name']");
      var dateInput = form.querySelector("[name='date']");
      var deptInput = form.querySelector("[name='service']");
      var status = form.querySelector(".form-status");
      if (status) {
        var name = nameInput && nameInput.value.trim() ? nameInput.value.trim() : "there";
        var dateText = dateInput && dateInput.value ? " for " + dateInput.value : "";
        var deptText = deptInput && deptInput.value ? " (" + deptInput.value + ")" : "";
        status.textContent =
          "Thank you, " +
          name +
          ". Your appointment request" +
          deptText +
          dateText +
          " has been noted in this redesign preview. To confirm directly with the clinic, please call +91 473 422 7778 or +91 944 709 7676, or email info@mosesdental.com.";
        status.classList.add("is-visible");
      }
    });
  });
})();
