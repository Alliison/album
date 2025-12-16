const SENHA = "Florzinha.7";

const btnUpload = document.getElementById("btnUpload");
const btnFinalizar = document.getElementById("btnFinalizar");
const fileInput = document.getElementById("fileInput");
const galeria = document.getElementById("galeria");

const imagens = [];

/* ========= UPLOAD COM SENHA ========= */
btnUpload.addEventListener("click", () => {
  const senha = prompt("Digite a senha 💖");
  if (senha !== SENHA) {
    alert("Senha incorreta 😢");
    return;
  }
  fileInput.click();
});

fileInput.addEventListener("change", () => {
  const file = fileInput.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    imagens.push(reader.result);
    renderizarGaleria();
  };
  reader.readAsDataURL(file);

  fileInput.value = "";
});

/* ========= GALERIA ========= */
function renderizarGaleria() {
  galeria.innerHTML = "";

  imagens.forEach(src => {
    const card = document.createElement("div");
    card.className = "bg-white p-3 rounded-xl shadow-lg";

    card.innerHTML = `
      <img src="${src}" class="w-full h-48 object-cover rounded-lg mb-2">
      <p class="text-center text-pink-600 font-semibold">
        💕 Um momento nosso 💕
      </p>
    `;

    galeria.appendChild(card);
  });
}

/* ========= FINALIZAR ÁLBUM ========= */
btnFinalizar.addEventListener("click", () => {
  if (imagens.length === 0) {
    alert("Adicione ao menos uma foto 💔");
    return;
  }

  let cardsHTML = "";
  imagens.forEach(src => {
    cardsHTML += `
      <div class="bg-white p-3 rounded-xl shadow-lg">
        <img src="${src}" class="w-full h-48 object-cover rounded-lg mb-2">
        <p class="text-center text-pink-600 font-semibold">
          💕 Um momento nosso 💕
        </p>
      </div>
    `;
  });

  const baseHTML = `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<title>Nosso Álbum 💖</title>
<script src="https://cdn.tailwindcss.com"></script>
<style>
body {
  background: linear-gradient(135deg, #fbc2eb, #f472b6);
  font-family: system-ui, sans-serif;
}
</style>
</head>
<body class="min-h-screen p-6 flex flex-col items-center">

<h1 class="text-4xl font-bold text-white mb-6 text-center">
Nosso Álbum 💕
</h1>

<div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 max-w-6xl w-full">
__CARDS__
</div>

<p class="text-white mt-8 text-center">
Feito com amor 💖
</p>

</body>
</html>
`;

  const finalHTML = baseHTML.replace("__CARDS__", cardsHTML);
  const blob = new Blob([finalHTML], { type: "text/html" });

  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "nosso-album.html";
  a.click();
});

/* ========= CORAÇÕES ========= */
setInterval(() => {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.innerText = "💖";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (16 + Math.random() * 20) + "px";

  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 7000);
}, 500);
