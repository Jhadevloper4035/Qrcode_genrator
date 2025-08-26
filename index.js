const fs = require("fs");
const path = require("path");
const QRCode = require("qrcode");

const inputFile = "links.txt";
const outputDir = "qrcodes";

// Ensure output directory exists
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir);
}

// Read links and clean them
const links = fs.readFileSync(inputFile, "utf-8")
  .split("\n")
  .map(line => line.trim())   // <-- important fix
  .filter(Boolean);

function extractProductName(link) {
  const lastPart = link.split("/").pop();
  return lastPart.replace(/\.[^/.]+$/, ""); // remove extension
}

links.forEach((link) => {
  const productName = extractProductName(link);
  const fileName = `${productName}.png`;
  const filePath = path.join(outputDir, fileName);

  QRCode.toFile(
    filePath,
    link,
    {
      width: 500, // 500px × 500px
      color: {
        dark: "#000000",
        light: "#ffffff"
      }
    },
    (err) => {
      if (err) {
        console.error(`❌ Error generating QR for ${link}:`, err);
      } else {
        console.log(`✅ QR code saved: ${filePath}`);
      }
    }
  );
});
