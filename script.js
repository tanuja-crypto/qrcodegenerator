const textInput = document.getElementById("text");
const sizeInput = document.getElementById("size");
const fgColorInput = document.getElementById("fgColor");
const bgColorInput = document.getElementById("bgColor");
const logoInput = document.getElementById("logoInput");
const logoSizeInput = document.getElementById("logoSize");
const canvas = document.getElementById("qrCanvas");

document.getElementById("generateBtn").addEventListener("click", generateQR);
document.getElementById("downloadBtn").addEventListener("click", downloadQR);

function generateQR() {
    const text = textInput.value.trim();
    if (!text) return;

    const size = sizeInput.value;
    const fg = fgColorInput.value;
    const bg = bgColorInput.value;

    // Generate QR into temp div
    const tempDiv = document.createElement("div");

    new QRCode(tempDiv, {
        text: text,
        width: size,
        height: size,
        colorDark: fg,
        colorLight: bg,
        correctLevel: QRCode.CorrectLevel.H
    });

    const img = tempDiv.querySelector("img");

    img.onload = () => {
        const ctx = canvas.getContext("2d");
        canvas.width = size;
        canvas.height = size;

        ctx.drawImage(img, 0, 0, size, size);

        if (logoInput.files[0]) {
            drawLogo(ctx, size);
        }
    };
}

function drawLogo(ctx, qrSize) {
    const logo = new Image();
    const reader = new FileReader();

    reader.onload = () => {
        logo.src = reader.result;
    };

    logo.onload = () => {
        const logoSizePercent = logoSizeInput.value / 100;
        const logoSize = qrSize * logoSizePercent;
        const x = (qrSize - logoSize) / 2;
        const y = (qrSize - logoSize) / 2;

        ctx.drawImage(logo, x, y, logoSize, logoSize);
    };

    reader.readAsDataURL(logoInput.files[0]);
}

function downloadQR() {
    const link = document.createElement("a");
    link.download = "qr-code.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
}
