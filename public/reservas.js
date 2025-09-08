const API_URL = 'http://localhost:3000/cadastros';

document.addEventListener('DOMContentLoaded', () => {
  const tabelaBody = document.querySelector('#tabelaReservas tbody');
  const alerta = document.getElementById('alerta');
  const vazio = document.getElementById('vazio');
  const btnRecarregar = document.getElementById('btnRecarregar');

  // Botão para recarregar a tabela manualmente
  btnRecarregar.addEventListener('click', carregarReservas);

  // Carrega reservas ao abrir a página
  carregarReservas();

  async function carregarReservas() {
    limpaTabela();
    alerta.classList.add('d-none');
    vazio.classList.add('d-none');

    try {
      const resp = await fetch(API_URL);
      if (!resp.ok) throw new Error('Erro ao buscar reservas');
      const dados = await resp.json();

      if (!dados.length) {
        vazio.classList.remove('d-none');
        return;
      }

      dados.forEach((reserva, index) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td>${reserva.id ?? index + 1}</td>
          <td>${reserva.nome ?? ''}</td>
          <td>${reserva.email ?? ''}</td>
          <td>${formatarData(reserva.dataEntrada)}</td>
          <td>${formatarData(reserva.dataSaida)}</td>
          <td>${reserva.qtdAdultos ?? ''}</td>
          <td>${reserva.qtdCriancas ?? ''}</td>
          <td>${reserva.observacoes ?? ''}</td>
        `;
        tabelaBody.appendChild(tr);
      });

    } catch (erro) {
      alerta.textContent = 'Erro ao carregar reservas. Verifique se o json-server está rodando.';
      alerta.classList.remove('d-none');
      alerta.classList.add('alert', 'alert-danger');
      console.error(erro);
    }
  }

  function limpaTabela() {
    while (tabelaBody.firstChild) {
      tabelaBody.removeChild(tabelaBody.firstChild);
    }
  }

  function formatarData(data) {
    if (!data) return '';
    const partes = data.split('-');
    if (partes.length !== 3) return data;
    return `${partes[2]}/${partes[1]}/${partes[0]}`;
  }
});

