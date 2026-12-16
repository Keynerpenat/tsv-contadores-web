/** Existing V14 FormSubmit recipient + the institutional copy requested for TSV. */
const CORREO_EMPRESA = "tsvcontadorespublicossas2@gmail.com";
// Cambiar aquí por info@tsvcontadores.com al activar dominio corporativo

export async function submitInquiry(payload: Record<string, string>) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch("https://formsubmit.co/ajax/keynerpenatorres@gmail.com", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ ...payload, _cc: CORREO_EMPRESA }),
      signal: controller.signal,
    });
    const data = await response.json();
    if (!response.ok || !(data.success === true || data.success === "true")) {
      throw new Error("No se pudo confirmar el envío.");
    }
  } finally { clearTimeout(timeout); }
}
