export async function onRequestPost(context) {
  // Ambil URL Apps Script dari tetapan rahsia Cloudflare
  const SCRIPT_URL = context.env.APPS_SCRIPT_URL;

  if (!SCRIPT_URL) {
    return new Response(JSON.stringify({ error: "URL belum ditetapkan" }), { status: 500 });
  }

  try {
    // Ambil data yang dihantar dari index.html
    const body = await context.request.text();

    // Hantar data tersebut ke Google Apps Script dari pelayan Cloudflare
    const response = await fetch(SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: body,
    });

    const result = await response.text();

    // Pulangkan jawapan Google Apps Script semula ke index.html
    return new Response(result, {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
}
