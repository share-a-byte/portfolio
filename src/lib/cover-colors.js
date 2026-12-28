// Sample once in the local editor. The public shelf only needs the saved colors.
export async function coverColors(cover) {
  if (!cover) return null;
  const image = new Image();
  image.crossOrigin = "anonymous";
  image.src = `https://covers.openlibrary.org/b/id/${cover}-M.jpg?default=false`;
  const timer = setTimeout(() => image.removeAttribute("src"), 5000);
  try {
    await image.decode();
    const canvas = document.createElement("canvas");
    canvas.width = 32;
    canvas.height = 48;
    const context = canvas.getContext("2d");
    context.drawImage(image, 0, 0, 32, 48);
    return palette(context.getImageData(0, 0, 32, 48).data);
  } catch {
    // A missing cover or blocked image must never prevent adding the book.
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function palette(pixels) {
  // Group similar shades, then average the actual colors in each group.
  const bins = new Map();
  for (let i = 0; i < pixels.length; i += 4) {
    const [r, g, b] = pixels.subarray(i, i + 3);
    const key = (r >> 5) * 64 + (g >> 5) * 8 + (b >> 5);
    const bin = bins.get(key) || { count: 0, r: 0, g: 0, b: 0 };
    bin.count++;
    bin.r += r;
    bin.g += g;
    bin.b += b;
    bins.set(key, bin);
  }

  const colors = Array.from(bins.values(), ({ count, r, g, b }) => ({
    count,
    rgb: [r, g, b].map(value => Math.round(value / count)),
  }));
  colors.sort((a, b) => b.count - a.count);
  const base = colors[0].rgb;
  let accent = null;
  let bestScore = 0;
  for (const { rgb, count } of colors) {
    if (count < 5) continue;
    const distance = Math.hypot(...rgb.map((channel, i) => channel - base[i]));
    const saturation = Math.max(...rgb) - Math.min(...rgb);
    const score = distance * (1 + saturation / 80) * Math.sqrt(count);
    if (distance > 95 && score > bestScore) {
      accent = rgb;
      bestScore = score;
    }
  }
  if (!accent) accent = base[1] > 140 ? [43, 35, 32] : [230, 203, 148];
  const hex = rgb => "#" + rgb.map(n => n.toString(16).padStart(2, "0")).join("");
  return { base: hex(base), accent: hex(accent) };
}
