const palette = document.getElementById("palette");
const generateBtn = document.getElementById("generateBtn");
const colorCountSelect = document.getElementById("colorCount");
const formatSelect = document.getElementById("format");

function getRandomColor() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);

  const hex = "#" +
    r.toString(16).padStart(2, "0") +
    g.toString(16).padStart(2, "0") +
    b.toString(16).padStart(2, "0");

  const hsl = rgbToHsl(r, g, b);

  return { hex, hsl };
}

function rgbToHsl(r, g, b) {
  r /= 255;
  g /= 255;
  b /= 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h, s, l = (max + min) / 2;

  if (max === min) {
    h = s = 0;
  } else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0);
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      case b:
        h = (r - g) / d + 4;
        break;
    }

    h /= 6;
  }

  return `hsl(${Math.round(h * 360)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`;
}

function generatePalette() {
  palette.innerHTML = "";
  const count = parseInt(colorCountSelect.value);
  const format = formatSelect.value;

  for (let i = 0; i < count; i++) {
    const color = getRandomColor();
    const colorValue = format === "hex" ? color.hex : color.hsl;

    const card = document.createElement("article");
    card.classList.add("card");

    card.innerHTML = `
      <div class="color" style="background:${color.hex}"></div>
      <div class="info">
        <p>${format.toUpperCase()}</p>
        <p>${colorValue}</p>
      </div>
    `;

    card.addEventListener("click", () => {
      navigator.clipboard.writeText(colorValue);

      const tooltip = document.createElement("span");
      tooltip.textContent = "Copiado ✔";
      tooltip.classList.add("tooltip");

      card.appendChild(tooltip);

      setTimeout(() => {
        tooltip.remove();
      }, 1000);
    });

    palette.appendChild(card);
  }
}

generateBtn.addEventListener("click", generatePalette);

generatePalette();