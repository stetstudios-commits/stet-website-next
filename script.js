// STET — next site. Vanilla JS: scroll reveal + Signal/Strength self-check.
(function () {
  "use strict";

  /* Scroll reveal, respecting reduced motion */
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var revealEls = document.querySelectorAll(".reveal");
  if (reduced || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* Signal / Strength self-check.
     A reading, not a score: each side is summed (0-6) and described
     in words. No invented precision. */
  var form = document.getElementById("check-form");
  if (!form) return;
  var error = document.getElementById("check-error");
  var result = document.getElementById("check-result");

  function sideTotal(side) {
    var total = 0, answered = 0;
    form.querySelectorAll('fieldset[data-side="' + side + '"]').forEach(function (fs) {
      var chosen = fs.querySelector("input:checked");
      if (chosen) { total += Number(chosen.value); answered += 1; }
    });
    return { total: total, answered: answered };
  }

  function word(total) {
    if (total >= 5) return "holding";
    if (total >= 3) return "uneven";
    return "thin";
  }

  function reading(signal, strength) {
    var gap = signal - strength;
    if (signal <= 2 && strength <= 2) {
      return {
        title: "Both sides are thin. That is the honest starting point.",
        body: "The market cannot read you clearly, and the structure underneath is not yet carrying the promise either. This is not a branding exercise yet. It is a foundations question, and it is better answered before more money is spent on surfaces. A diagnosis will tell you which side to build first, and in what order."
      };
    }
    if (gap >= 2) {
      return {
        title: "Signal is running ahead of strength.",
        body: "You present better than the structure currently supports. That works until a careful buyer, partner or investor checks, and then the same polish that won attention starts to invite suspicion. The fix is rarely more signal. It is closing the specific places where the record does not stand behind the claim."
      };
    }
    if (gap <= -2) {
      return {
        title: "Strength is running ahead of signal.",
        body: "The work holds up, but the market cannot see it clearly enough to act. Referrals may carry you while strangers quietly choose a clearer, weaker competitor. This is the most fixable gap of the four: the substance exists, and what it needs is order, proof and prices that match the level of the work."
      };
    }
    if (signal >= 5 && strength >= 5) {
      return {
        title: "The two sides are close. Guard that.",
        body: "What the market perceives and what the business is appear to agree. The risk at this level is drift: growth adding offers, arms or cities faster than the public order is updated. A periodic reading keeps the gap from reopening unnoticed."
      };
    }
    return {
      title: "Uneven on both sides. The gap is in the details.",
      body: "Neither side is failing outright, which is exactly why the leak is hard to see from inside. Buyers meet the inconsistencies one surface at a time and go quiet without explaining why. The work here is precision: find where the reading breaks, and fix those points in sequence."
    };
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var signal = sideTotal("signal");
    var strength = sideTotal("strength");

    if (signal.answered < 3 || strength.answered < 3) {
      error.hidden = false;
      result.hidden = true;
      var firstUnanswered = null;
      form.querySelectorAll("fieldset").forEach(function (fs) {
        if (!firstUnanswered && !fs.querySelector("input:checked")) firstUnanswered = fs;
      });
      if (firstUnanswered) {
        var input = firstUnanswered.querySelector("input");
        if (input) input.focus();
      }
      return;
    }

    error.hidden = true;
    var r = reading(signal.total, strength.total);
    document.getElementById("result-title").textContent = r.title;
    document.getElementById("result-body").textContent = r.body;
    document.getElementById("word-signal").textContent = word(signal.total);
    document.getElementById("word-strength").textContent = word(strength.total);
    result.hidden = false;

    // Bars are qualitative width only (total / 6), labelled in words beside them.
    requestAnimationFrame(function () {
      document.getElementById("bar-signal").style.width = (signal.total / 6 * 100) + "%";
      document.getElementById("bar-strength").style.width = (strength.total / 6 * 100) + "%";
    });

    result.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "nearest" });
  });

  form.addEventListener("change", function () {
    if (!error.hidden) error.hidden = true;
  });
})();
