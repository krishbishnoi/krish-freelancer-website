(function () {
  const form = document.getElementById("contact-form");
  if (!form) return;

  // NOTE: This is a static-site form handler.
  // - If the user submits, we open the user's email client prefilled with the message.
  // - No server-side storage is performed.
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = (form.querySelector('input[name="name"]')?.value || form.querySelector('input[type="text"]')?.value || "").trim();
    const email = (form.querySelector('input[name="email"]')?.value || form.querySelector('input[type="email"]')?.value || "").trim();
    const project = (form.querySelector('textarea[name="project"]')?.value || form.querySelector("textarea")?.value || "").trim();

    const to = "krishjayanibishnoi@gmail.com";
    const subject = `New project inquiry${name ? ` — ${name}` : ""}`;

    const bodyLines = [
      `Name: ${name || "(not provided)"}`,
      `Email: ${email || "(not provided)"}`,
      "",
      "Project details:",
      project || "(not provided)"
    ];

    const body = bodyLines.join("\n");

    // Use mailto to deliver the message to your inbox.
    const mailto = `mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;

    // Optional UX: clear the form after submission.
    form.reset();
  });
})();

