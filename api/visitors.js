// Visitor counter. Needs an Upstash Redis database connected to the Vercel project,
// which sets these variables. Without one it answers 503 and the site hides the counter.
const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

async function run(command, cache) {
  if (!url || !token) return Response.json({ error: "No database connected" }, { status: 503 });
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(command),
    });
    if (!response.ok) throw new Error(`Upstash answered ${response.status}`);
    const { result } = await response.json();
    return Response.json({ count: Number(result) || 0 }, { headers: { "Cache-Control": cache } });
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Counter unavailable" }, { status: 502 });
  }
}

export const GET = () => run(["GET", "visitors"], "public, max-age=0, s-maxage=30");
export const POST = () => run(["INCR", "visitors"], "no-store");
