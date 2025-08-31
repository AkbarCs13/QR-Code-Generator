const qrText = document.getElementById('qr-text');
const sizes = document.getElementById('sizes');
const Generatebtn = document.getElementById('Generatebtn');
const Downloadbtn = document.getElementById('Downloadbtn');

const qrContainer = document.querySelector('.qr-body');

let size = sizes.value;

// Generate button click
Generatebtn.addEventListener('click', (e) => {
    e.preventDefault();
    isEmptyInput();
});

// Update size when changed
sizes.addEventListener('change', (e) => {
    size = e.target.value;
    isEmptyInput();
});

// Download QR
Downloadbtn.addEventListener('click', () => {
    let img = document.querySelector('.qr-body img');

    if (img !== null) {
        let imgAttr = img.getAttribute('src');
        Downloadbtn.setAttribute("href", imgAttr);
        Downloadbtn.setAttribute("download", "qrcode.png");
    } else {
        let canvas = document.querySelector('canvas');
        if (canvas) {
            Downloadbtn.setAttribute("href", canvas.toDataURL());
            Downloadbtn.setAttribute("download", "qrcode.png");
        }
    }
});

// Check input
function isEmptyInput() {
    if (qrText.value.length > 0) {
        GenerateQRCode();
    } else {
        alert("Enter the text or URL to generate your QR code");
    }
}

// Generate QR code
function GenerateQRCode() {
    qrContainer.innerHTML = "";
    new QRCode(qrContainer, {
        text: qrText.value,
        height: size,
        width: size,
        colorLight: "#fff",
        colorDark: "#000"
    });
}
