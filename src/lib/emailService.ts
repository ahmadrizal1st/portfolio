export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

/** Resolves to whether the message was sent. */
export async function sendContactEmail(data: ContactFormData) {
  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return response.ok;
  } catch {
    return false;
  }
}
