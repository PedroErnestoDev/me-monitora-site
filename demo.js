(() => {
  const root = document.querySelector("#app-demo");
  if (!root) return;
  root.hidden = false;
  document.querySelector(".demo-links").hidden = false;
  const content = root.querySelector("#app-content"),
    nav = root.querySelector("#app-nav");
  let screen = "inicio",
    tab = "Metas",
    feedback = "";
  let habits = [
    { name: "Beber água", done: true },
    { name: "Treinar", done: true },
    { name: "Estudar", done: false },
    { name: "Meditar", done: false },
  ];
  const esc = (s) =>
    s.replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  const item = (a, b = "") =>
    '<div class="item"><span>' + a + "</span><small>" + b + "</small></div>";
  const benefits = [
    "Histórico completo, mês a mês",
    "Evolução: metas e análises",
    "Exportar seus dados",
    "Reordenar os hábitos",
    "Até 50 hábitos",
    "Sem anúncios",
  ];
  function render() {
    const done = habits.filter((h) => h.done).length,
      pct = Math.round((done / habits.length) * 100);
    let h = "";
    if (screen === "inicio") {
      h =
        '<h3>Olá, Atleta!</h3><p>Acompanhe seus hábitos de hoje.</p><div class="week">' +
        ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"]
          .map(
            (d, i) =>
              '<span class="' +
              (i === 3 ? "today" : "") +
              '">' +
              d +
              "<br>" +
              (9 + i) +
              "</span>",
          )
          .join("") +
        '</div><div class="white"><h4>Visão geral</h4><div class="overview"><div class="dial" style="background:conic-gradient(#000 ' +
        pct +
        '%,#ddd 0)"><b>' +
        pct +
        "%</b></div><div><strong>" +
        done +
        " de " +
        habits.length +
        "</strong><p>Hábitos concluídos<br>" +
        (habits.length - done) +
        " pendentes</p></div></div></div><h4>Hábitos de hoje</h4>" +
        habits
          .map(
            (a, i) =>
              '<button class="habit-row" data-habit="' +
              i +
              '" aria-pressed="' +
              a.done +
              '">' +
              esc(a.name) +
              '<span class="check">' +
              (a.done ? "✓" : "") +
              "</span></button>",
          )
          .join("") +
        '<p class="feedback" role="status">' +
        feedback +
        "</p>";
    } else if (screen === "historico") {
      h =
        '<h3>Histórico</h3><p>Veja como foram os seus dias.</p><h4>Dezembro de 2026</h4><div class="calendar">' +
        ["D", "S", "T", "Q", "Q", "S", "S"]
          .map((d) => "<span>" + d + "</span>")
          .join("") +
        Array.from(
          { length: 31 },
          (_, i) =>
            '<span class="' +
            (i === 11 ? "today" : "") +
            '">' +
            (i + 1) +
            "</span>",
        ).join("") +
        '</div><div class="white"><h4>8 dias completos</h4><p>75% de aproveitamento</p></div>' +
        item("Hoje", done + " de " + habits.length);
    } else if (screen === "evolucao") {
      h =
        '<h3>Evolução</h3><div class="tabs">' +
        ["Metas", "Análises"]
          .map(
            (t) =>
              '<button data-tab="' +
              t +
              '" aria-pressed="' +
              (t === tab) +
              '" class="' +
              (tab === t ? "active" : "") +
              '">' +
              t +
              "</button>",
          )
          .join("") +
        "</div>" +
        (tab === "Metas"
          ? '<div class="white"><h4>Meta semanal</h4><div class="overview"><strong>4 de 7 dias</strong></div></div>' +
            item("Dias completos", "4")
          : '<h4>Seu progresso</h4><div class="mini-bars">' +
            [40, 80, 65, 90, 55, 70, 85]
              .map((v) => '<i style="height:' + v + '%"></i>')
              .join("") +
            "</div>" +
            item("Aproveitamento", "75%"));
    } else if (screen === "ranking") {
      h =
        '<h3>Ranking do dia</h3><p>Zera à meia-noite.</p><div class="white"><h4>Você no ranking</h4><strong>' +
        pct +
        "%</strong><p>" +
        done +
        " de " +
        habits.length +
        " hábitos concluídos hoje.</p></div><h4>Top do dia</h4>" +
        ["1 · Atleta A", "2 · Atleta B", "3 · Atleta C"]
          .map((n, i) => item(n, [100, 90, 80][i] + "%"))
          .join("") +
        "<p>Exemplo de ranking fictício.</p>";
    } else if (screen === "perfil") {
      h =
        "<h3>Perfil</h3><p>Gerencie a sua conta.</p>" +
        item("Atleta", "Plano grátis") +
        '<button class="pill" data-screen="pro">Conhecer o Pro</button><h4>Conta</h4>' +
        [
          "Alterar nome",
          "Alterar senha",
          "Ranking diário",
          "Bloqueio do app",
          "Exportar meus dados",
          "Sair da conta",
          "Excluir conta",
        ]
          .map((n) => item(n, "›"))
          .join("");
    } else if (screen === "pro") {
      h =
        "<h3>Me Monitora Pro</h3><p>Benefícios previstos para o lançamento.</p><h4>O que você ganha</h4>" +
        benefits.map((n) => item(n, "✓")).join("") +
        "<p>Assinaturas não disponíveis nesta demonstração.</p>";
    } else if (screen === "login") {
      h =
        '<h3 style="margin-top:55px">Seus hábitos.<br>Seu ritmo.</h3><p>Entre para acompanhar seus hábitos de hoje.</p><div class="fake-input">E-mail</div><div class="fake-input">Senha</div><p>Esqueceu sua senha?</p><button class="pill" data-screen="inicio">Entrar na demonstração</button><div class="item">Continuar com o Google</div><p>Criar conta · exemplo visual, sem autenticação.</p>';
    } else if (screen === "conquistas") {
      h =
        "<h3>Conquistas</h3><p>Exemplo ilustrativo de progresso.</p>" +
        item("Primeiro hábito", "✓") +
        item("Uma semana de foco", "☆");
    } else if (screen === "add") {
      h =
        '<h3>Novo hábito</h3><p>Escolha um hábito para testar.</p><button class="pill" data-new="Ler um livro">Adicionar: Ler um livro</button><button class="pill" data-new="Caminhar">Adicionar: Caminhar</button>';
    }
    content.innerHTML = h;
    nav.innerHTML = [
      ["inicio", "⌂", "Início"],
      ["historico", "▦", "Histórico"],
      ["add", "+", ""],
      ["evolucao", "↗", "Evolução"],
      ["perfil", "♙", "Perfil"],
    ]
      .map(
        ([s, i, l]) =>
          '<button data-screen="' +
          s +
          '" class="' +
          (s === "add" ? "add" : screen === s ? "active" : "") +
          '" aria-pressed="' +
          (s === screen) +
          '" aria-label="' +
          (l || "Adicionar hábito") +
          '"><b>' +
          i +
          "</b>" +
          l +
          "</button>",
      )
      .join("");
  }
  document.querySelector(".demo-wrap").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.screen) {
      screen = b.dataset.screen;
      feedback = "";
      content.scrollTop = 0;
    } else if (b.dataset.habit !== undefined) {
      const a = habits[Number(b.dataset.habit)];
      a.done = !a.done;
      feedback = a.done ? "Hábito concluído!" : "";
    } else if (b.dataset.tab) {
      tab = b.dataset.tab;
    } else if (b.dataset.new) {
      const exists = habits.some((a) => a.name === b.dataset.new);
      if (!exists) habits.push({ name: b.dataset.new, done: false });
      screen = "inicio";
      feedback = exists
        ? "Esse hábito já está na lista."
        : "Hábito adicionado!";
    }
    render();
    const next = b.hasAttribute("data-habit")
      ? content.querySelector('[data-habit="' + b.dataset.habit + '"]')
      : b.dataset.tab
        ? content.querySelector("[data-tab].active")
        : b.dataset.new
          ? content.querySelector(
              '[data-habit="' +
                habits.findIndex((a) => a.name === b.dataset.new) +
                '"]',
            )
          : content.querySelector("h3");
    if (next.tagName === "H3") next.tabIndex = -1;
    next.focus({ preventScroll: true });
    next.scrollIntoView({ block: "nearest", behavior: "instant" });
  });
  render();
})();
