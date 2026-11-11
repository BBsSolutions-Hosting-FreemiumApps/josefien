(() => {
  "use strict";

  const config = window.JOSIE_DEMO_CONFIG || { DEMO_MODE: true, showUnconfirmedPrices: false };
  const form = document.querySelector("#request-form");
  if (!form) return;

  const serviceType = document.querySelector("#service-type");
  const sessionFormat = document.querySelector("#session-format");
  const preferredTime = document.querySelector("#preferred-time");
  const timezone = document.querySelector("#visitor-timezone");
  const formError = document.querySelector("#form-error");
  const summary = document.querySelector("#request-summary");
  const summaryList = document.querySelector("#summary-list");
  const confirmation = document.querySelector("#demo-confirmation");
  const formats = {
    reading: [
      ["video", "Video call"],
      ["recorded", "Prerecorded video"],
      ["face", "Face to face — Netherlands only"]
    ],
    meditation: [
      ["individual-online", "Individual — online"],
      ["individual-in-person", "Individual — in person"],
      ["small-group-online", "Small group — online"],
      ["small-group-in-person", "Small group — in person"]
    ]
  };
  const formatLabels = new Map(Object.values(formats).flat().map(([value, label]) => [value, label]));
  const serviceLabels = { reading: "Reading", meditation: "Meditation" };

  function populateFormats(selectedValue = "") {
    sessionFormat.replaceChildren(new Option("Choose a format", ""));
    (formats[serviceType.value] || []).forEach(([value, label]) => {
      sessionFormat.add(new Option(label, value));
    });
    sessionFormat.value = [...formatLabels.keys()].includes(selectedValue) &&
      (formats[serviceType.value] || []).some(([value]) => value === selectedValue)
      ? selectedValue
      : "";
    sessionFormat.disabled = !serviceType.value;
    clearFieldError(sessionFormat);
  }

  function setFieldError(field, message) {
    field.setAttribute("aria-invalid", "true");
    const error = document.getElementById(`${field.id}-error`);
    if (error) error.textContent = message;
  }

  function clearFieldError(field) {
    field.removeAttribute("aria-invalid");
    const error = document.getElementById(`${field.id}-error`);
    if (error) error.textContent = "";
  }

  function resetView() {
    summary.hidden = true;
    confirmation.hidden = true;
    form.hidden = false;
    formError.hidden = true;
    formError.textContent = "";
    form.querySelectorAll("input, select, textarea").forEach(clearFieldError);
    populateFormats();
    try {
      timezone.value = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    } catch {
      timezone.value = "";
    }
  }

  function formatPreferredDate(value) {
    const parsed = new Date(`${value}:00Z`);
    if (Number.isNaN(parsed.getTime())) return value;
    return new Intl.DateTimeFormat("en", {
      dateStyle: "long",
      timeStyle: "short",
      timeZone: "UTC"
    }).format(parsed);
  }

  function dateTimeInZone(value, zone) {
    const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/.exec(value);
    if (!match) return Number.NaN;
    const wanted = Date.UTC(
      Number(match[1]), Number(match[2]) - 1, Number(match[3]),
      Number(match[4]), Number(match[5])
    );
    const formatter = new Intl.DateTimeFormat("en", {
      timeZone: zone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23"
    });
    let instant = wanted;
    for (let attempt = 0; attempt < 4; attempt += 1) {
      const parts = Object.fromEntries(
        formatter.formatToParts(new Date(instant))
          .filter(({ type }) => type !== "literal")
          .map(({ type, value: part }) => [type, Number(part)])
      );
      const represented = Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute);
      const difference = wanted - represented;
      if (difference === 0) return instant;
      instant += difference;
    }
    return Number.NaN;
  }

  function validateRequest() {
    let valid = true;
    form.querySelectorAll("[required]").forEach((field) => {
      clearFieldError(field);
      if (!field.checkValidity()) {
        const message = field.validity.valueMissing
          ? "Please complete this field."
          : field.validity.typeMismatch
            ? "Enter a valid email address."
            : "Please check this value.";
        setFieldError(field, message);
        valid = false;
      }
    });
    if (timezone.value.trim()) {
      try {
        new Intl.DateTimeFormat("en", { timeZone: timezone.value.trim() });
      } catch {
        setFieldError(timezone, "Enter a valid time zone, such as Europe/Amsterdam.");
        valid = false;
      }
    }
    if (preferredTime.value && timezone.value.trim()) {
      try {
        const instant = dateTimeInZone(preferredTime.value, timezone.value.trim());
        if (!Number.isFinite(instant)) {
          setFieldError(preferredTime, "This preferred time is not valid in the selected time zone.");
          valid = false;
        } else if (instant <= Date.now()) {
          setFieldError(preferredTime, "Choose a future preferred date and time.");
          valid = false;
        }
      } catch {
        valid = false;
      }
    }
    if (!valid) {
      formError.textContent = "Please correct the highlighted fields before reviewing.";
      formError.hidden = false;
      form.querySelector('[aria-invalid="true"]')?.focus();
    }
    return valid;
  }

  function appendSummaryRow(label, value) {
    const term = document.createElement("dt");
    const description = document.createElement("dd");
    term.textContent = label;
    description.textContent = value;
    summaryList.append(term, description);
  }

  function showSummary() {
    summaryList.replaceChildren();
    appendSummaryRow("Service", serviceLabels[serviceType.value]);
    appendSummaryRow("Format", formatLabels.get(sessionFormat.value));
    appendSummaryRow("Preferred date and time", `${formatPreferredDate(preferredTime.value)} (${timezone.value.trim()})`);
    appendSummaryRow("Name", document.querySelector("#visitor-name").value.trim());
    appendSummaryRow("Email", document.querySelector("#visitor-email").value.trim());
    const note = document.querySelector("#practical-note").value.trim();
    if (note) appendSummaryRow("Practical note", note);
    form.hidden = true;
    summary.hidden = false;
    summary.querySelector("button")?.focus();
  }

  serviceType.addEventListener("change", () => populateFormats());
  form.addEventListener("input", (event) => {
    if (event.target.matches("input, select, textarea")) {
      clearFieldError(event.target);
      formError.hidden = true;
    }
  });
  form.addEventListener("reset", () => {
    window.setTimeout(resetView, 0);
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!config.DEMO_MODE) {
      formError.textContent = "This local concept is demo-only. No request endpoint is configured.";
      formError.hidden = false;
      return;
    }
    if (validateRequest()) showSummary();
  });

  document.querySelector("#simulate-button").addEventListener("click", () => {
    summary.hidden = true;
    confirmation.hidden = false;
    confirmation.focus();
  });
  document.querySelector("#edit-button").addEventListener("click", () => {
    summary.hidden = true;
    form.hidden = false;
    document.querySelector("#visitor-name").focus();
  });
  document.querySelector("#start-over-button").addEventListener("click", () => {
    form.reset();
    document.querySelector("#service-type").focus();
  });

  document.querySelectorAll("[data-service]").forEach((link) => {
    link.addEventListener("click", () => {
      serviceType.value = link.dataset.service;
      populateFormats(link.dataset.format || "");
    });
  });

  const guideQuestion = document.querySelector("#guide-question");
  const guideAnswer = document.querySelector("#guide-answer");
  const answers = [
    { match: /\b(format|video call|prerecorded|face.to.face|meditation|group|individual)\b/i, text: "Readings are offered by video call, prerecorded video, or face to face in the Netherlands. Meditation is available individually or in small groups, online or in person. Josie can confirm the right details personally." },
    { match: /\b(international|outside|netherlands|country|online|abroad)\b/i, text: "Online formats can be requested from outside the Netherlands; Josie must confirm availability personally. Face-to-face readings are stated as available in the Netherlands only." },
    { match: /\b(request|book|booking|appointment|availability|confirm)\b/i, text: "A request is only a preference, not an appointment. In a real service, Josie would contact you personally to confirm details and availability. This demo sends nothing." },
    { match: /\b(price|cost|pricing|€7\.77|€77|rate)\b/i, text: "Prices need to be confirmed by Josie. Based on source information and Ben's input (not yet verified with Josie): €7.77 for a short prerecorded video reading (1-3 cards), €77 for a session (30-60 minutes, live or via videocall). Donation-based sessions are also available for those with lower incomes via Instagram and YouTube. This demo does not take payment." },
    { match: /\b(privacy|data|store|save|sent|personal information)\b/i, text: "This demo keeps what you type in page memory only. It sends nothing, saves no chat history, and a refresh clears the form. Please do not enter sensitive personal information." },
    { match: /\b(contact|email|reach|message)\b/i, text: "You can contact Josie at stargazerjosie@gmail.com. The demo request form itself does not send messages." }
    { match: /\b(donation|low income)\b/i, text: "Yes, for those with lower incomes, Josie offers sessions on a donation basis via Instagram or YouTube. These are arranged directly with Josie and not through this request form." },
  ];

  function answerGuide() {
    const question = guideQuestion.value.trim();
    if (!question) {
      guideAnswer.textContent = "Type a practical question about formats, requests, privacy, or contact.";
      return;
    }
    const restricted = /\b(predict(?:ion)?|medical|health|therapy|treat|cure|diagnos\w*|anxiet\w*|depress\w*|trauma\w*|symptom\w*|pain|stress|sleep|heal\w*|wellbeing|legal|financial|investment|feelings?|partner|someone else|another person|tarot|cards?|recommend\w*|should i|buy|purchase|more sessions|another session)\b/i;
    if (restricted.test(question)) {
      guideAnswer.textContent = "Please ask Josie directly so she can confirm.";
      guideQuestion.value = "";
      return;
    }
    const answer = answers.find(({ match }) => match.test(question));
    guideAnswer.textContent = answer
      ? answer.text
      : "Please ask Josie directly so she can confirm.";
    guideQuestion.value = "";
  }

  document.querySelector("#guide-ask").addEventListener("click", answerGuide);
  guideQuestion.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      answerGuide();
    }
  });
  document.querySelectorAll(".card-price").forEach((element) => {
    if (config.showUnconfirmedPrices && config.prices) {
      element.textContent = "Source listing — owner approval required; not a confirmed current price";
    }
  });

  resetView();
  if (!config.DEMO_MODE) {
    document.querySelector("#review-button").disabled = true;
    formError.textContent = "This concept is configured as demo-only; no live request service is available.";
    formError.hidden = false;
  }
})();
