"use server";

export type ContactState = {
  status: "idle" | "error" | "sent";
  message: string;
  errors?: Partial<Record<"name" | "email" | "message", string>>;
  values?: Record<string, string>;
};

export async function sendMessage(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const values = {
    name: String(formData.get("name") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    type: String(formData.get("type") ?? ""),
    budget: String(formData.get("budget") ?? ""),
    message: String(formData.get("message") ?? "").trim(),
  };

  const errors: ContactState["errors"] = {};
  if (!values.name) errors.name = "Adınızı yazın.";
  if (!/^\S+@\S+\.\S+$/.test(values.email)) errors.email = "Geçerli bir e-posta adresi yazın, örneğin ad@ornek.com.";
  if (values.message.length < 10) errors.message = "Mesaj en az 10 karakter olmalı.";

  if (Object.keys(errors).length) {
    return { status: "error", message: "Formda düzeltilmesi gereken alanlar var.", errors, values };
  }

  // TODO: Gerçek gönderim için burada bir e-posta servisi (Resend, Postmark vb.) çağırın.
  console.log("Yeni iletişim mesajı:", values);

  return { status: "sent", message: `Mesajınız gönderildi, ${values.name}. 48 saat içinde yanıt vereceğim.` };
}
