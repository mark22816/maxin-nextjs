// Reusable admin notification (email + SMS) via /api/notify.
// Never throws, so a notification failure cannot block a form submission.
export async function notifyAdmin(
  formData,
  formName,
  fields = { fullName: "fullName", email: "email", mobile: "mobile" }
) {
  try {
    if (!formData) {
      console.error(
        "notifyAdmin: formData is missing. Call it as notifyAdmin(formData, 'Form Name')."
      );
      return;
    }

    const read = (name) =>
      typeof formData.get === "function" ? formData.get(name) : formData[name];

    const map = { fullName: "fullName", email: "email", mobile: "mobile", ...fields };

    const res = await fetch("/api/notify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        formName,
        fullName: read(map.fullName),
        email: read(map.email),
        mobile: read(map.mobile),
      }),
    });

    const text = await res.text();
    if (!res.ok) console.error("Notify API error:", res.status, text);
    else console.log("Notify API response:", text);
  } catch (err) {
    console.error("Notification failed:", err);
  }
}