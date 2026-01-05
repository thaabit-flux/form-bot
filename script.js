const form = document.getElementById("form");

//waiting on orrie
const N8N_WEBHOOK_URL = "https://example.com/webhook/form-bot";

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = new FormData(form);

  const payload = Object.fromEntries(formData.entries());

  console.log("Sending to n8n:", payload);

  try {
    const res = await fetch(N8N_WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    if (!res.ok) throw new Error("Request failed");

    alert("Form submitted successfully!");
    form.reset();

  } catch (err) {
    console.error(err);
    alert("Something went wrong");
  }
});
