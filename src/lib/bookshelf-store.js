// The publishable key grants public reads only. Supabase checks each user's
// access token against the bookshelf_admins policy before allowing writes.
const url = "https://iaiovavqeykxnibwddwo.supabase.co";
const publishableKey = "sb_publishable_MQzQQEh7gR2eS3_NkUtYoA_WWFHUpEp";

export async function supabase(path, { method = "GET", token = "", body = undefined } = {}) {
  return fetch(url + path, {
    method,
    cache: "no-store",
    signal: AbortSignal.timeout(10000),
    headers: {
      apikey: publishableKey,
      ...(token && { Authorization: `Bearer ${token}` }),
      ...(body && { "Content-Type": "application/json" }),
    },
    body: body && JSON.stringify(body),
  });
}

export async function listBooks() {
  const response = await supabase(
    "/rest/v1/bookshelf_books?select=id,title,author,year,isbn,cover,colors,progress,started_on,finished_on,rating,review,favorite_quotes&order=added_at.desc,id.asc"
  );
  if (!response.ok) throw new Error("Cannot read the bookshelf");
  return response.json();
}

export async function isAdmin(token) {
  if (!token) return false;
  const response = await supabase("/rest/v1/bookshelf_admins?select=user_id&limit=1", { token });
  if ([401, 403].includes(response.status)) return false;
  if (!response.ok) throw new Error("Cannot check editor access");
  return (await response.json()).length === 1;
}
