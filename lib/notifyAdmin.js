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

    await fetch("/api/notify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        formName,
        fullName: read(map.fullName),
        email: read(map.email),
        mobile: read(map.mobile),
      }),
    });
  } catch (err) {
    console.error("Notification failed:", err);
  }
}