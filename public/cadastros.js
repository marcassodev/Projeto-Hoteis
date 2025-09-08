document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("reservaForm");

  form.addEventListener("submit", async (e) => {
    e.preventDefault(); // evita reload da página

    const dados = {
      nome: form.nome.value,
      email: form.email.value,
      dataEntrada: form.dataEntrada.value,
      dataSaida: form.dataSaida.value,
      observacoes: form.observacoes.value,
      qtdAdultos: form.qtdAdultos.value,
      qtdCriancas: form.qtdCriancas.value
    };

    try {
      const resposta = await fetch("http://localhost:3000/cadastros", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dados)
      });

      if (resposta.ok) {
        alert("Reserva salva com sucesso!");
        form.reset();
      } else {
        alert("Erro ao salvar reserva.");
      }
    } catch (err) {
      console.error(err);
      alert("Erro de conexão com o servidor.");
    }
  });
});

