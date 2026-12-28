export async function loadFighters() {
  const response = await fetch("/data/fighters.json", { cache: "no-store" });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  return response.json();
}
