const newsData = [
  {
    title: "Programa de capacitação 2026 abre inscrições",
    category: "Treinamento",
    date: "2026-03-02",
    content:
      "Estão abertas as inscrições para cursos técnicos e comportamentais com vagas em todos os setores.",
  },
  {
    title: "Campanha de saúde e bem-estar no dia 12/03",
    category: "Qualidade de Vida",
    date: "2026-02-27",
    content:
      "Ação com atendimento preventivo, orientação nutricional e atividades físicas no auditório central.",
  },
  {
    title: "Atualização de política de reembolso",
    category: "RH",
    date: "2026-02-20",
    content:
      "Novo fluxo digital para envio e aprovação de reembolsos já está ativo para toda a empresa.",
  },
  {
    title: "Resultado da pesquisa de clima organizacional",
    category: "Gestão",
    date: "2026-02-15",
    content:
      "O índice geral subiu 8%, com destaque para reconhecimento e desenvolvimento profissional.",
  },
];

const payslipData = [
  {
    month: "Janeiro",
    monthNum: 1,
    year: 2026,
    netValue: "R$ 4.850,00",
    status: "Disponível",
  },
  {
    month: "Dezembro",
    monthNum: 12,
    year: 2025,
    netValue: "R$ 4.790,00",
    status: "Disponível",
  },
  {
    month: "Novembro",
    monthNum: 11,
    year: 2025,
    netValue: "R$ 4.790,00",
    status: "Disponível",
  },
  {
    month: "Outubro",
    monthNum: 10,
    year: 2025,
    netValue: "R$ 4.620,00",
    status: "Disponível",
  },
];

const requestData = [
  {
    type: "Folga",
    start: "2026-02-14",
    end: "2026-02-14",
    reason: "Compensação de horas extras",
    status: "Aprovado",
  },
  {
    type: "Férias",
    start: "2025-12-22",
    end: "2026-01-05",
    reason: "Férias anuais",
    status: "Aprovado",
  },
];

const menuButtons = document.querySelectorAll(".menu-btn");
const panels = document.querySelectorAll(".panel");
const newsList = document.getElementById("news-list");
const payslipList = document.getElementById("payslip-list");
const requestList = document.getElementById("request-list");
const yearFilter = document.getElementById("ano-filter");
const monthFilter = document.getElementById("mes-filter");
const requestForm = document.getElementById("request-form");
const toast = document.getElementById("toast");

const fmtDate = (date) =>
  new Date(date + "T00:00:00").toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

const showToast = (message) => {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
};

const renderNews = () => {
  newsList.innerHTML = "";
  const sorted = [...newsData].sort(
    (a, b) => new Date(b.date) - new Date(a.date),
  );
  const highlight = sorted[0];
  document.getElementById("highlight-title").textContent = highlight.title;
  document.getElementById("highlight-date").textContent = fmtDate(
    highlight.date,
  );

  sorted.forEach((item) => {
    const card = document.createElement("article");
    card.className = "news-card";
    card.innerHTML = `
      <small class="pill">${item.category}</small>
      <h3>${item.title}</h3>
      <p>${item.content}</p>
      <small class="news-date">${fmtDate(item.date)}</small>
    `;
    newsList.appendChild(card);
  });
};

const renderYearFilter = () => {
  const years = [...new Set(payslipData.map((p) => p.year))].sort(
    (a, b) => b - a,
  );
  years.forEach((year) => {
    const option = document.createElement("option");
    option.value = String(year);
    option.textContent = String(year);
    yearFilter.appendChild(option);
  });
};

const renderMonthFilter = () => {
  const months = [...new Set(payslipData.map((p) => p.monthNum))].sort(
    (a, b) => a - b,
  );
  months.forEach((monthNum) => {
    const item = payslipData.find((p) => p.monthNum === monthNum);
    const option = document.createElement("option");
    option.value = String(monthNum);
    option.textContent = item ? item.month : String(monthNum);
    monthFilter.appendChild(option);
  });
};

const renderPayslips = () => {
  const yearValue = yearFilter.value;
  const monthValue = monthFilter.value;

  const filtered = payslipData.filter((p) => {
    const byYear = yearValue === "all" || String(p.year) === yearValue;
    const byMonth = monthValue === "all" || String(p.monthNum) === monthValue;
    return byYear && byMonth;
  });

  payslipList.innerHTML = "";
  if (!filtered.length) {
    payslipList.innerHTML =
      "<p>Nenhum holerite encontrado para esse filtro.</p>";
    return;
  }

  filtered.forEach((payslip) => {
    const card = document.createElement("article");
    card.className = "payslip-card";
    card.innerHTML = `
      <span class="pill">${payslip.status}</span>
      <h3>${payslip.month}/${payslip.year}</h3>
      <p class="payslip-meta">Valor líquido: <strong>${payslip.netValue}</strong></p>
      <button class="outline-btn">Baixar PDF</button>
    `;
    card.querySelector("button").addEventListener("click", () => {
      showToast(`Download iniciado: ${payslip.month}/${payslip.year}`);
    });
    payslipList.appendChild(card);
  });
};

const statusClass = (status) => {
  if (status === "Aprovado") return "aprovado";
  if (status === "Reprovado") return "reprovado";
  return "analise";
};

const renderRequests = () => {
  requestList.innerHTML = "";
  const sorted = [...requestData].sort(
    (a, b) => new Date(b.start) - new Date(a.start),
  );
  sorted.forEach((r) => {
    const item = document.createElement("article");
    item.className = "timeline-item";
    item.innerHTML = `
      <p><strong>${r.type}</strong> - ${fmtDate(r.start)} até ${fmtDate(r.end)}</p>
      <p>${r.reason}</p>
      <span class="status ${statusClass(r.status)}">${r.status}</span>
    `;
    requestList.appendChild(item);
  });
};

const setupMenu = () => {
  menuButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const target = button.dataset.target;
      menuButtons.forEach((b) => b.classList.remove("active"));
      panels.forEach((panel) => panel.classList.remove("active"));
      button.classList.add("active");
      document.getElementById(target).classList.add("active");
    });
  });
};

const setupRequestForm = () => {
  requestForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const type = document.getElementById("tipo").value;
    const start = document.getElementById("inicio").value;
    const end = document.getElementById("fim").value;
    const reason = document.getElementById("motivo").value.trim();
    const replacement = document.getElementById("substituto").value.trim();

    if (new Date(end) < new Date(start)) {
      showToast("A data final não pode ser menor que a inicial.");
      return;
    }

    requestData.push({
      type,
      start,
      end,
      reason: reason || `Cobertura definida por ${replacement}`,
      status: "Em análise",
    });

    renderRequests();
    requestForm.reset();
    showToast("Solicitação enviada com sucesso.");
  });
};

const init = () => {
  setupMenu();
  renderNews();
  renderYearFilter();
  renderMonthFilter();
  renderPayslips();
  renderRequests();
  setupRequestForm();

  yearFilter.addEventListener("change", renderPayslips);
  monthFilter.addEventListener("change", renderPayslips);
};

init();
