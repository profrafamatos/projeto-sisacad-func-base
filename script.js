import { calcularMedia, determinarStatus } from "./calculos.js";

function calcularMediaExibirStatus() {
  const nota1up = document.getElementById("nota1up").value;
  const nota2up = document.getElementById("nota2up").value;
  const mediaCelula = document.getElementById("media");
  const statusCelula = document.getElementById("status");
  const mensagem = document.getElementById("mensagem");

  if (nota1up === "" || nota2up === "") {
    mensagem.innerText = "O preenchimento das notas é obrigatório";
    mensagem.className = "error";
    mensagem.classList.remove("escondida");
    return;
  } else if (nota1up < 0 || nota2up < 0 || nota1up > 10 || nota2up > 10) {
    mensagem.innerText = "As notas devem estar entre 0,0 e 10,0!";
    mensagem.className = "warning";
    mensagem.classList.remove("escondida");
  } else {
    try {
      const media = calcularMedia(nota1up, nota2up);
      const status = determinarStatus(media);

      mediaCelula.innerText = media.toFixed(1);
      statusCelula.innerText = status;

      statusCelula.classList.remove("error", "warning", "success");
      if (status === "Reprovado por média") {
        statusCelula.classList.add("error");
      } else if (status === "Aguardando a final") {
        statusCelula.classList.add("warning");
      } else if (status === "Aprovado por média") {
        statusCelula.classList.add("success");
      }

      mensagem.innerText = "A operação foi realizada com sucesso";
      mensagem.className = "success";
      mensagem.classList.remove("escondida");
    } catch (error) {
      console.error(error.message);
    }
  }
}

window.calcularMediaExibirStatus = calcularMediaExibirStatus;
