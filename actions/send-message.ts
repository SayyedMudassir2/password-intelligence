"use me";
"use server";

export interface FormState {
  success: boolean;
  message: string;
  errors?: { [key: string]: string };
}

export async function sendContactMessage(
  prevState: FormState,
  formData: FormData,
): Promise<FormState> {
  const name = formData.get("name")?.toString().trim();
  const email = formData.get("email")?.toString().trim();
  const message = formData.get("message")?.toString().trim();

  // Basic validation
  if (!name || name.length < 2) {
    return {
      success: false,
      message: "Please enter a valid name (at least 2 characters).",
    };
  }

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { success: false, message: "Please enter a valid email address." };
  }

  if (!message || message.length < 10) {
    return {
      success: false,
      message: "Message must be at least 10 characters long.",
    };
  }

  // Simulate server processing (e.g., SendGrid, Resend, or Webhook execution)
  await new Promise((resolve) => setTimeout(resolve, 800));

  return {
    success: true,
    message: "Thank you for reaching out! I will respond within 24 hours.",
  };
}
