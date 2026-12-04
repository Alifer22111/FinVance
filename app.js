// FinVance — Aplicação Completa em JavaScript Puro (Root)

const DATA_VERSION = 'v6_fresh_start';

const CURRENCY_RATES = {
  BRL: 1.0,
  USD: 0.18,
  EUR: 0.17,
  BTC: 0.00000274,
};

const CURRENCY_SYMBOLS = {
  BRL: 'R$',
  USD: 'US$',
  EUR: '€',
  BTC: '₿',
};

const INITIAL_CATEGORIES = [
  { category: 'Alimentação', monthlyLimit: 0, color: '#f59e0b' },
  { category: 'Moradia', monthlyLimit: 0, color: '#3b82f6' },
  { category: 'Transporte', monthlyLimit: 0, color: '#10b981' },
  { category: 'Lazer e Assinaturas', monthlyLimit: 0, color: '#ec4899' },
  { category: 'Saúde e Cuidados', monthlyLimit: 0, color: '#ef4444' },
  { category: 'Educação e Cursos', monthlyLimit: 0, color: '#8b5cf6' },
  { category: 'Contas Fixas e Serviços', monthlyLimit: 0, color: '#6366f1' },
  { category: 'Outros Gastos', monthlyLimit: 0, color: '#64748b' },
];

const INITIAL_BANKS = [
  { id: 'nubank', name: 'Nubank', code: '260', color: '#820ad1', connected: false, accountNumber: '', balance: 0, creditLimit: 0, currentInvoice: 0, lastSync: null },
  { id: 'itau', name: 'Itaú Unibanco', code: '341', color: '#ec7000', connected: false, accountNumber: '', balance: 0, creditLimit: 0, currentInvoice: 0, lastSync: null },
  { id: 'inter', name: 'Banco Inter', code: '077', color: '#ff7a00', connected: false, accountNumber: '', balance: 0, creditLimit: 0, currentInvoice: 0, lastSync: null },
  { id: 'btg', name: 'BTG Pactual', code: '208', color: '#001e3d', connected: false, accountNumber: '', balance: 0, creditLimit: 0, currentInvoice: 0, lastSync: null },
  { id: 'bradesco', name: 'Bradesco', code: '237', color: '#cc092f', connected: false, accountNumber: '', balance: 0, creditLimit: 0, currentInvoice: 0, lastSync: null },
  { id: 'santander', name: 'Santander Brasil', code: '033', color: '#ec0000', connected: false, accountNumber: '', balance: 0, creditLimit: 0, currentInvoice: 0, lastSync: null },
  { id: 'bb', name: 'Banco do Brasil', code: '001', color: '#ca8a04', connected: false, accountNumber: '', balance: 0, creditLimit: 0, currentInvoice: 0, lastSync: null },
];

const INITIAL_NOTIFICATIONS = [
  {
    id: 'notif-welcome',
    title: 'Bem-vindo ao FinVance!',
    message: 'Seu sistema está limpo e pronto para você cadastrar seus lançamentos, carteira do Investidor 10 e devedores.',
    type: 'info',
    timestamp: new Date().toISOString(),
    read: false,
    actionLink: 'dashboard',
  },
];

const POPULAR_ASSET_PRESETS = [
  { ticker: 'PETR4', name: 'Petrobras PN', type: 'Ação', sector: 'Petróleo e Gás', price: 38.45, dy12m: 14.8, p_l: 4.82, p_vp: 1.15, bazinPrice: 42.5, grahamPrice: 46.2, lastDividend: 1.42, nextDividendDate: '2026-10-15' },
  { ticker: 'VALE3', name: 'Vale ON', type: 'Ação', sector: 'Mineração', price: 61.20, dy12m: 9.4, p_l: 6.10, p_vp: 1.28, bazinPrice: 68.0, grahamPrice: 74.8, lastDividend: 2.10, nextDividendDate: '2026-11-20' },
  { ticker: 'ITUB4', name: 'Itaú Unibanco', type: 'Ação', sector: 'Financeiro', price: 35.80, dy12m: 7.2, p_l: 8.50, p_vp: 1.62, bazinPrice: 38.0, grahamPrice: 39.5, lastDividend: 0.32, nextDividendDate: '2026-10-01' },
  { ticker: 'WEGE3', name: 'WEG ON', type: 'Ação', sector: 'Bens Industriais', price: 52.30, dy12m: 1.8, p_l: 32.4, p_vp: 10.8, bazinPrice: 22.0, grahamPrice: 28.5, lastDividend: 0.18, nextDividendDate: '2026-10-25' },
  { ticker: 'MXRF11', name: 'Maxi Renda FII', type: 'FII', sector: 'FII Papel / CRI', price: 9.85, dy12m: 12.6, p_vp: 0.98, bazinPrice: 11.2, lastDividend: 0.09, nextDividendDate: '2026-10-14' },
  { ticker: 'HGLG11', name: 'CSHG Logística', type: 'FII', sector: 'FII Logístico', price: 159.40, dy12m: 9.1, p_vp: 0.96, bazinPrice: 175.0, lastDividend: 1.10, nextDividendDate: '2026-10-15' },
  { ticker: 'XPML11', name: 'XP Malls FII', type: 'FII', sector: 'Shopping Centers', price: 108.70, dy12m: 9.8, p_vp: 0.94, bazinPrice: 120.0, lastDividend: 0.92, nextDividendDate: '2026-10-25' },
  { ticker: 'BTC', name: 'Bitcoin', type: 'Cripto', sector: 'Criptoativos', price: 365200.0, dy12m: 0 },
];

const TAB_TITLES = {
  dashboard: 'Visão Geral',
  transactions: 'Transações & Extrato',
  budgets: 'Orçamentos por Categoria',
  investments: 'Investidor 10 & Carteira',
  debtors: 'Valores a Receber & Devedores',
  openfinance: 'Open Finance Brasil',
  ai: 'Assistente Financeiro IA',
  reports: 'Relatórios & Projeções',
};

// Limpeza automática de versão antiga se necessário
(function ensureCleanVersion() {
  if (localStorage.getItem('finvance_data_version') !== DATA_VERSION) {
    [
      'finvance_transactions',
      'finvance_investments',
      'finvance_debtors',
      'finvance_banks',
      'finvance_categories',
      'finvance_notifications',
      'finvance_current_user',
      'finvance_registered_users',
      'finvance_ai_expenses',
      'finvance_ai_investments',
    ].forEach((k) => localStorage.removeItem(k));
    localStorage.setItem('finvance_data_version', DATA_VERSION);
  }
})();

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key, val) {
  localStorage.setItem(key, JSON.stringify(val));
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function todayISO() {
  return new Date().toISOString().split('T')[0];
}

function currentMonthPrefix() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
}

function recalculateDebtStatuses(list) {
  const today = todayISO();
  return list.map((d) => {
    if (d.amountPaid >= d.agreedAmount) return { ...d, status: 'pago' };
    if (d.dueDate < today && d.amountPaid < d.agreedAmount) return { ...d, status: 'atrasado' };
    if (d.amountPaid > 0) return { ...d, status: 'parcial' };
    return { ...d, status: 'pendente' };
  });
}

// Estado Global da Aplicação
const state = {
  currentUser: loadJSON('finvance_current_user', null) || (() => {
    try {
      const s = sessionStorage.getItem('finvance_session_user');
      return s ? JSON.parse(s) : null;
    } catch {
      return null;
    }
  })(),
  authMode: 'register',
  isDarkMode: loadJSON('finvance_dark_mode', true),
  activeTab: 'dashboard',
  currentCurrency: 'BRL',
  budgetBannerDismissed: false,

  transactions: loadJSON('finvance_transactions', []),
  categories: loadJSON('finvance_categories', INITIAL_CATEGORIES),
  investments: loadJSON('finvance_investments', []),
  banks: loadJSON('finvance_banks', INITIAL_BANKS),
  debtors: recalculateDebtStatuses(loadJSON('finvance_debtors', [])),
  notifications: loadJSON('finvance_notifications', INITIAL_NOTIFICATIONS),

  // Filtros e estados de tela
  txFilters: { search: '', type: 'all', category: 'all', bank: 'all' },
  txModalType: 'despesa',
  editingBudgetCat: null,

  invFilterType: 'all',
  invSearch: '',
  isSyncingInvestidor10: false,
  lastInvestidor10Sync: null,

  debtorFilter: 'all',
  debtorSearch: '',
  activePaymentDebtorId: null,

  editingBankId: null,
  syncingBankId: null,
  connectingBankId: null,

  aiSubTab: 'expenses',
  aiExpensesAnalysis: null,
  aiInvestmentsAnalysis: null,
  aiExpensesError: '',
  aiInvestmentsError: '',
  isLoadingAiExpenses: false,
  isLoadingAiInvestments: false,
  chatMessages: [
    {
      sender: 'assistant',
      text: 'Olá! Sou o FinVance AI, especialista em finanças pessoais brasileiras, B3 e Investidor 10. Como posso ajudar hoje?',
      time: 'Agora',
    },
  ],
  isSendingChat: false,

  simulatorAporte: 500,
};

// Persistência Central
function persistAll() {
  saveJSON('finvance_transactions', state.transactions);
  saveJSON('finvance_categories', state.categories);
  saveJSON('finvance_investments', state.investments);
  saveJSON('finvance_banks', state.banks);
  saveJSON('finvance_debtors', state.debtors);
  saveJSON('finvance_notifications', state.notifications);
  saveJSON('finvance_dark_mode', state.isDarkMode);
}

// Formatação Monetária Multi-Moeda
function formatMoney(amountInBRL) {
  const rate = CURRENCY_RATES[state.currentCurrency] || 1;
  const converted = (Number(amountInBRL) || 0) * rate;
  switch (state.currentCurrency) {
    case 'USD':
      return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(converted);
    case 'EUR':
      return new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' }).format(converted);
    case 'BTC':
      return `₿ ${converted.toFixed(6)}`;
    default:
      return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(converted);
  }
}

function showToast(message) {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => el.remove(), 3500);
}

function addNotification(title, message, type = 'info', actionLink = 'dashboard') {
  state.notifications.unshift({
    id: `notif-${Date.now()}-${Math.random().toString(16).slice(2, 6)}`,
    title,
    message,
    type,
    timestamp: new Date().toISOString(),
    read: false,
    actionLink,
  });
  persistAll();
}

function computeBudgetAlerts() {
  const monthPrefix = currentMonthPrefix();
  const alerts = [];
  for (const cat of state.categories) {
    if (!cat.monthlyLimit || cat.monthlyLimit <= 0) continue;
    const spent = state.transactions
      .filter((t) => t.category === cat.category && t.type === 'despesa' && t.date.startsWith(monthPrefix))
      .reduce((s, t) => s + t.amount, 0);
    const percent = (spent / cat.monthlyLimit) * 100;
    if (percent >= 100) {
      alerts.push({ category: cat.category, spent, limit: cat.monthlyLimit, percent, status: 'danger' });
    } else if (percent >= 75) {
      alerts.push({ category: cat.category, spent, limit: cat.monthlyLimit, percent, status: 'warning' });
    }
  }
  return alerts;
}

// Tema Claro / Escuro
function applyTheme() {
  document.documentElement.setAttribute('data-theme', state.isDarkMode ? 'dark' : 'light');
  const sun = document.getElementById('theme-icon-sun');
  const moon = document.getElementById('theme-icon-moon');
  if (sun && moon) {
    sun.classList.toggle('hidden', !state.isDarkMode);
    moon.classList.toggle('hidden', state.isDarkMode);
  }
}

// Ações de Negócio
function addTransaction(tx) {
  const record = { ...tx, id: `tx-${Date.now()}-${Math.random().toString(16).slice(2, 6)}` };
  state.transactions.unshift(record);

  if (record.type === 'despesa') {
    const catObj = state.categories.find((c) => c.category === record.category);
    if (catObj && catObj.monthlyLimit > 0) {
      const monthPrefix = currentMonthPrefix();
      const spent = state.transactions
        .filter((t) => t.category === record.category && t.type === 'despesa' && t.date.startsWith(monthPrefix))
        .reduce((s, t) => s + t.amount, 0);
      const pct = (spent / catObj.monthlyLimit) * 100;
      if (pct >= 100) {
        addNotification(
          `Estouro em ${record.category}`,
          `Você atingiu ${pct.toFixed(0)}% do orçamento mensal de ${record.category}.`,
          'alert',
          'budgets'
        );
        state.budgetBannerDismissed = false;
      } else if (pct >= 80) {
        addNotification(
          `Alerta de Orçamento: ${record.category}`,
          `A categoria ${record.category} já consumiu ${pct.toFixed(0)}% do teto mensal.`,
          'alert',
          'budgets'
        );
        state.budgetBannerDismissed = false;
      }
    }
  }

  persistAll();
  renderApp();
}

function recordDebtorPayment(debtorId, amount, method, notes) {
  const today = todayISO();
  state.debtors = state.debtors.map((d) => {
    if (d.id !== debtorId) return d;
    const newPaid = d.amountPaid + amount;
    const isPaidOff = newPaid >= d.agreedAmount;
    const updatedStatus = isPaidOff ? 'pago' : d.dueDate < today ? 'atrasado' : 'parcial';

    addTransaction({
      description: `Recebimento de Empréstimo - ${d.debtorName}`,
      amount,
      type: 'receita',
      category: 'Valores a Receber',
      date: today,
      paymentMethod: method || 'Pix',
      bankId: state.banks[0]?.id || 'nubank',
      notes: notes || 'Amortização de dívida',
    });

    addNotification(
      isPaidOff ? `Dívida Quitada: ${d.debtorName}` : `Pagamento Recebido: ${d.debtorName}`,
      `Recebido ${formatMoney(amount)} de ${d.debtorName}.${
        isPaidOff ? ' Dívida 100% liquidada!' : ` Restam ${formatMoney(Math.max(0, d.agreedAmount - newPaid))}.`
      }`,
      'success',
      'debtors'
    );

    return {
      ...d,
      amountPaid: newPaid,
      status: updatedStatus,
      paymentHistory: [
        { date: today, amount, method: method || 'Pix', notes: notes || 'Pagamento registrado' },
        ...d.paymentHistory,
      ],
    };
  });

  persistAll();
  renderApp();
}

async function syncInvestidor10() {
  if (state.isSyncingInvestidor10) return;
  state.isSyncingInvestidor10 = true;
  renderApp();
  try {
    let quotes = null;
    let isStaticMode = false;

    try {
      const res = await fetch('./api/investidor10/sync', { method: 'POST' });
      const contentType = res.headers.get('content-type') || '';
      if (res.ok && contentType.includes('application/json')) {
        const data = await res.json();
        quotes = data.quotes || null;
      } else {
        isStaticMode = true;
      }
    } catch {
      isStaticMode = true;
    }

    if (quotes) {
      state.investments = state.investments.map((inv) => {
        const q = quotes[inv.ticker.toUpperCase()];
        if (!q) return inv;
        return {
          ...inv,
          currentPrice: q.price,
          change24h: q.change24h,
          p_l: q.p_l ?? inv.p_l,
          p_vp: q.p_vp ?? inv.p_vp,
          dy12m: q.dy12m ?? inv.dy12m,
          bazinPrice: q.bazinPrice ?? inv.bazinPrice,
          grahamPrice: q.grahamPrice ?? inv.grahamPrice,
          lastDividend: q.lastDividend ?? inv.lastDividend,
          nextDividendDate: q.nextDividendDate ?? inv.nextDividendDate,
        };
      });
    } else {
      const presetMap = Object.fromEntries(POPULAR_ASSET_PRESETS.map((p) => [p.ticker, p]));
      state.investments = state.investments.map((inv) => {
        const preset = presetMap[inv.ticker.toUpperCase()];
        const basePrice = preset ? preset.price : inv.currentPrice || inv.avgPrice;
        const deltaPercent = Math.random() * 0.8 - 0.38;
        const newPrice = +(basePrice * (1 + deltaPercent / 100)).toFixed(2);
        return {
          ...inv,
          currentPrice: newPrice,
          change24h: +((inv.change24h || 0) + (Math.random() * 0.4 - 0.2)).toFixed(2),
          p_l: preset?.p_l ?? inv.p_l,
          p_vp: preset?.p_vp ?? inv.p_vp,
          dy12m: preset?.dy12m ?? inv.dy12m,
          bazinPrice: preset?.bazinPrice ?? inv.bazinPrice,
          grahamPrice: preset?.grahamPrice ?? inv.grahamPrice,
          lastDividend: preset?.lastDividend ?? inv.lastDividend,
          nextDividendDate: preset?.nextDividendDate ?? inv.nextDividendDate,
        };
      });
    }

    const now = new Date();
    state.lastInvestidor10Sync = `Hoje às ${now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}${isStaticMode ? ' (Offline)' : ''}`;
    addNotification(
      'Investidor 10: Carteira Atualizada',
      isStaticMode
        ? 'Cotações atualizadas com base local (modo estático GitHub Pages).'
        : 'Cotações da B3, FIIs e dividendos sincronizados com sucesso.',
      'success',
      'investments'
    );
    showToast(isStaticMode ? 'Cotações atualizadas em modo local.' : 'Cotações sincronizadas com Investidor 10.');
  } catch (err) {
    showToast('Falha ao sincronizar com Investidor 10.');
  } finally {
    state.isSyncingInvestidor10 = false;
    persistAll();
    renderApp();
  }
}

// Renderização Principal
function renderApp() {
  applyTheme();

  const authScreen = document.getElementById('auth-screen');
  const appShell = document.getElementById('app-shell');

  if (!state.currentUser) {
    authScreen.classList.remove('hidden');
    appShell.classList.add('hidden');
    renderAuthFormState();
    return;
  }

  authScreen.classList.add('hidden');
  appShell.classList.remove('hidden');

  renderChrome();
  renderActiveView();
}

function renderAuthFormState() {
  const tabLogin = document.getElementById('auth-tab-login');
  const tabReg = document.getElementById('auth-tab-register');
  const nameGroup = document.getElementById('auth-name-group');
  const nameInput = document.getElementById('auth-name');
  const submitBtn = document.getElementById('auth-submit-btn');

  const isReg = state.authMode === 'register';
  tabReg.classList.toggle('active', isReg);
  tabLogin.classList.toggle('active', !isReg);
  tabReg.setAttribute('aria-selected', String(isReg));
  tabLogin.setAttribute('aria-selected', String(!isReg));
  nameGroup.classList.toggle('hidden', !isReg);
  nameInput.required = isReg;
  submitBtn.textContent = isReg ? 'Concluir Cadastro e Entrar' : 'Entrar no Sistema';
}

function renderChrome() {
  // Sidebar links
  document.querySelectorAll('#sidebar-nav .nav-link').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === state.activeTab);
  });

  // Badge de atrasados no menu
  const overdueCount = state.debtors.filter((d) => d.status === 'atrasado').length;
  const navOverdue = document.getElementById('nav-debtors-overdue');
  if (navOverdue) {
    navOverdue.textContent = String(overdueCount);
    navOverdue.classList.toggle('hidden', overdueCount === 0);
  }

  // Breadcrumb
  const titleEl = document.getElementById('topbar-section-title');
  if (titleEl) titleEl.textContent = TAB_TITLES[state.activeTab] || 'Visão Geral';

  // Moeda
  document.getElementById('currency-symbol').textContent = CURRENCY_SYMBOLS[state.currentCurrency];
  document.getElementById('currency-code').textContent = state.currentCurrency;

  // Perfil do usuário
  const name = state.currentUser?.name || 'Usuário';
  document.getElementById('user-avatar-initial').textContent = name.slice(0, 1).toUpperCase();
  document.getElementById('user-name-label').textContent = name;
  document.getElementById('user-menu-fullname').textContent = name;
  document.getElementById('user-menu-email').textContent = state.currentUser?.email || '';

  // Notificações
  const unread = state.notifications.filter((n) => !n.read).length;
  const badge = document.getElementById('notif-unread-badge');
  badge.textContent = String(unread);
  badge.classList.toggle('hidden', unread === 0);

  const notifList = document.getElementById('notif-list');
  if (state.notifications.length === 0) {
    notifList.innerHTML = '<p class="muted" style="text-align:center;padding:18px 0;font-size:12.5px;">Nenhum alerta recente.</p>';
  } else {
    notifList.innerHTML = state.notifications
      .map(
        (n) => `
      <div class="notif-item ${n.read ? '' : 'unread'}" data-notif-id="${escapeHtml(n.id)}" data-notif-link="${escapeHtml(n.actionLink || 'dashboard')}">
        <strong>${escapeHtml(n.title)}</strong>
        <p>${escapeHtml(n.message)}</p>
        <time>${new Date(n.timestamp).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</time>
      </div>`
      )
      .join('');
  }

  // Banner de alerta de orçamento
  const alerts = computeBudgetAlerts();
  const banner = document.getElementById('budget-alert-banner');
  const bannerText = document.getElementById('budget-alert-text');
  if (!state.budgetBannerDismissed && alerts.length > 0) {
    const top = alerts[0];
    const isDanger = top.status === 'danger';
    banner.classList.remove('hidden');
    banner.classList.toggle('danger', isDanger);
    bannerText.innerHTML = `<strong>${isDanger ? 'Limite excedido:' : 'Atenção ao orçamento:'}</strong> A categoria <strong>${escapeHtml(
      top.category
    )}</strong> consumiu ${top.percent.toFixed(0)}% do teto (${formatMoney(top.spent)} de ${formatMoney(top.limit)}).`;
  } else {
    banner.classList.add('hidden');
  }
}

function renderActiveView() {
  const main = document.getElementById('main-content');
  switch (state.activeTab) {
    case 'dashboard':
      main.innerHTML = buildDashboardHTML();
      break;
    case 'transactions':
      main.innerHTML = buildTransactionsHTML();
      break;
    case 'budgets':
      main.innerHTML = buildBudgetsHTML();
      break;
    case 'investments':
      main.innerHTML = buildInvestmentsHTML();
      break;
    case 'debtors':
      main.innerHTML = buildDebtorsHTML();
      break;
    case 'openfinance':
      main.innerHTML = buildOpenFinanceHTML();
      break;
    case 'ai':
      main.innerHTML = buildAIHTML();
      break;
    case 'reports':
      main.innerHTML = buildReportsHTML();
      break;
  }
}

// ---------------- 1. VISÃO GERAL ----------------
function buildDashboardHTML() {
  const monthPrefix = currentMonthPrefix();
  const monthTx = state.transactions.filter((t) => t.date.startsWith(monthPrefix));
  const totalIncome = monthTx.filter((t) => t.type === 'receita').reduce((s, t) => s + t.amount, 0);
  const totalExpense = monthTx.filter((t) => t.type === 'despesa').reduce((s, t) => s + t.amount, 0);

  const totalBankBalance = state.banks.filter((b) => b.connected).reduce((s, b) => s + b.balance, 0);
  const connectedCount = state.banks.filter((b) => b.connected).length;

  const totalPortfolioValue = state.investments.reduce((s, inv) => s + inv.quantity * inv.currentPrice, 0);
  const totalPortfolioCost = state.investments.reduce((s, inv) => s + inv.quantity * inv.averagePrice, 0);
  const totalPortfolioProfit = totalPortfolioValue - totalPortfolioCost;
  const portfolioPct = totalPortfolioCost > 0 ? (totalPortfolioProfit / totalPortfolioCost) * 100 : 0;

  const totalBudgetLimit = state.categories.reduce((s, c) => s + c.monthlyLimit, 0);
  const budgetPct = totalBudgetLimit > 0 ? (totalExpense / totalBudgetLimit) * 100 : 0;

  // Histórico dos últimos 6 meses calculado a partir das transações reais
  const monthNames = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
  const now = new Date();
  const monthlyFlow = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    const inc = state.transactions.filter((t) => t.type === 'receita' && t.date.startsWith(key)).reduce((s, t) => s + t.amount, 0);
    const exp = state.transactions.filter((t) => t.type === 'despesa' && t.date.startsWith(key)).reduce((s, t) => s + t.amount, 0);
    monthlyFlow.push({ label: monthNames[d.getMonth()], income: inc, expense: exp });
  }
  const maxFlow = Math.max(100, ...monthlyFlow.map((m) => Math.max(m.income, m.expense)));

  // Gastos por categoria
  const catExpenses = state.categories
    .map((c) => {
      const spent = monthTx.filter((t) => t.category === c.category && t.type === 'despesa').reduce((s, t) => s + t.amount, 0);
      return { ...c, spent, percent: c.monthlyLimit > 0 ? (spent / c.monthlyLimit) * 100 : 0 };
    })
    .filter((c) => c.spent > 0)
    .sort((a, b) => b.spent - a.spent);

  // Devedores resumo
  const totalReceivable = state.debtors
    .filter((d) => d.status !== 'pago')
    .reduce((s, d) => s + Math.max(0, d.agreedAmount - d.amountPaid), 0);
  const totalDebtProfit = state.debtors.reduce((s, d) => {
    const interest = Math.max(0, d.agreedAmount - d.originalAmount);
    if (d.status === 'pago') return s + interest;
    if (d.amountPaid > d.originalAmount) return s + (d.amountPaid - d.originalAmount);
    return s;
  }, 0);
  const overdueDebtors = state.debtors.filter((d) => d.status === 'atrasado').length;

  const aiInsightText =
    state.transactions.length === 0 && state.investments.length === 0
      ? 'Cadastre seus primeiros lançamentos, orçamentos e ativos do Investidor 10 para receber diagnósticos financeiros e sugestões de economia com IA.'
      : catExpenses.length > 0
      ? `Sua maior despesa do mês está em ${escapeHtml(catExpenses[0].category)} (${formatMoney(
          catExpenses[0].spent
        )}). Abra o Assistente IA para sugestões práticas de economia.`
      : `Você monitora ${state.investments.length} ativo(s) da B3. Acesse o Assistente IA para analisar múltiplos e oportunidades do dia.`;

  return `
    <div class="page-header">
      <div>
        <h1 class="page-title">Painel Financeiro e Investimentos</h1>
        <p class="page-subtitle">Resumo consolidado das suas finanças pessoais, carteira B3 e cobranças</p>
      </div>
      <div class="page-actions">
        <button type="button" class="btn btn-outline btn-sm" data-action="sync-inv10" ${state.isSyncingInvestidor10 ? 'disabled' : ''}>
          ${state.isSyncingInvestidor10 ? 'Sincronizando...' : 'Sync Investidor 10'}
        </button>
        <button type="button" class="btn btn-primary btn-sm" data-action="open-new-tx">+ Novo Lançamento</button>
      </div>
    </div>

    <div class="kpi-grid">
      <div class="card">
        <span class="kpi-label">Saldo em Bancos</span>
        <div class="kpi-value">${formatMoney(totalBankBalance)}</div>
        <div class="kpi-meta"><span>${connectedCount} banco(s) conectado(s)</span></div>
      </div>

      <div class="card">
        <span class="kpi-label">Receitas do Mês</span>
        <div class="kpi-value positive">${formatMoney(totalIncome)}</div>
        <div class="kpi-meta"><span>${totalIncome > 0 ? 'Entradas registradas no mês' : 'Aguardando lançamentos'}</span></div>
      </div>

      <div class="card">
        <span class="kpi-label">Despesas do Mês</span>
        <div class="kpi-value negative">${formatMoney(totalExpense)}</div>
        <div class="progress-track">
          <div class="progress-fill ${budgetPct >= 100 ? 'danger' : budgetPct >= 75 ? 'warning' : ''}" style="width:${Math.min(budgetPct, 100)}%"></div>
        </div>
        <div class="kpi-meta">
          <span>${budgetPct.toFixed(0)}% do orçamento</span>
          <span class="num">Teto: ${formatMoney(totalBudgetLimit)}</span>
        </div>
      </div>

      <div class="card">
        <span class="kpi-label">Patrimônio Investidor 10</span>
        <div class="kpi-value">${formatMoney(totalPortfolioValue)}</div>
        <div class="kpi-meta">
          <span class="num ${totalPortfolioProfit >= 0 ? 'positive' : 'negative'}">${totalPortfolioProfit >= 0 ? '+' : ''}${formatMoney(
            totalPortfolioProfit
          )} (${portfolioPct.toFixed(1)}%)</span>
          <span>${state.investments.length} ativo(s)</span>
        </div>
      </div>
    </div>

    <div class="feature-strip">
      <div class="feature-strip-body">
        <span class="feature-strip-kicker">FinVance AI Advisor · Diagnóstico e Radar B3</span>
        <p class="feature-strip-text">${aiInsightText}</p>
      </div>
      <button type="button" class="btn btn-primary btn-sm" data-goto-tab="ai">Abrir Assistente IA</button>
    </div>

    <div class="feature-strip">
      <div class="feature-strip-body">
        <span class="feature-strip-kicker">Valores a Receber e Empréstimos Pessoais</span>
        <p class="feature-strip-text">
          Em aberto: <strong class="num">${formatMoney(totalReceivable)}</strong>
          · Lucro ganho com juros: <strong class="num positive">+${formatMoney(totalDebtProfit)}</strong>
          ${overdueDebtors > 0 ? `· <strong class="negative">${overdueDebtors} atrasado(s)</strong>` : '· Nenhum atraso'}
        </p>
      </div>
      <button type="button" class="btn btn-outline btn-sm" data-goto-tab="debtors">Gerenciar Devedores</button>
    </div>

    <div class="split-grid-2-1">
      <div class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">Evolução Mensal (Receitas vs Despesas)</h2>
            <p class="card-subtitle">Últimos 6 meses baseados nos seus lançamentos</p>
          </div>
          <div class="chart-legend">
            <span><span class="legend-dot" style="background:var(--accent)"></span>Receitas</span>
            <span><span class="legend-dot" style="background:var(--danger)"></span>Despesas</span>
          </div>
        </div>
        <div class="bar-chart">
          ${monthlyFlow
            .map((m) => {
              const incH = Math.max(2, (m.income / maxFlow) * 100);
              const expH = Math.max(2, (m.expense / maxFlow) * 100);
              return `
              <div class="bar-col">
                <div class="bar-pair">
                  <div class="bar-item bar-income" style="height:${incH}%" title="Receitas ${m.label}: ${formatMoney(m.income)}"></div>
                  <div class="bar-item bar-expense" style="height:${expH}%" title="Despesas ${m.label}: ${formatMoney(m.expense)}"></div>
                </div>
                <span class="bar-label">${m.label}</span>
              </div>`;
            })
            .join('')}
        </div>
        <div class="kpi-meta" style="padding-top:12px;border-top:1px solid var(--border)">
          <span>Poupança líquida no mês: <strong class="num">${formatMoney(totalIncome - totalExpense)}</strong></span>
          <button type="button" class="link-btn" data-goto-tab="reports">Ver relatórios detalhados</button>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h2 class="card-title">Gastos por Categoria</h2>
          <button type="button" class="link-btn" data-goto-tab="budgets">Definir Tetos</button>
        </div>
        ${
          catExpenses.length === 0
            ? `<div class="empty-state">
                <p>Nenhuma despesa registrada neste mês.</p>
                <button type="button" class="btn btn-outline btn-sm" data-action="open-new-tx">Adicionar Despesa</button>
              </div>`
            : `<div class="list-rows">
                ${catExpenses
                  .slice(0, 5)
                  .map(
                    (c) => `
                  <div class="list-row" style="flex-direction:column;align-items:stretch;gap:6px;">
                    <div style="display:flex;justify-content:space-between;font-size:13px;">
                      <strong>${escapeHtml(c.category)}</strong>
                      <span class="num"><strong>${formatMoney(c.spent)}</strong></span>
                    </div>
                    <div class="progress-track">
                      <div class="progress-fill ${c.percent >= 100 ? 'danger' : c.percent >= 75 ? 'warning' : ''}" style="width:${Math.min(
                      c.percent,
                      100
                    )}%;background-color:${c.color}"></div>
                    </div>
                    <div class="kpi-meta">
                      <span>${c.monthlyLimit > 0 ? `${c.percent.toFixed(0)}% do limite` : 'Sem teto definido'}</span>
                      <span class="num">Meta: ${formatMoney(c.monthlyLimit)}</span>
                    </div>
                  </div>`
                  )
                  .join('')}
              </div>`
        }
      </div>
    </div>

    <div class="split-grid-1-1">
      <div class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">Ativos Investidor 10</h2>
            <p class="card-subtitle">Último sync: ${escapeHtml(state.lastInvestidor10Sync || 'Ainda não sincronizado')}</p>
          </div>
          <button type="button" class="link-btn" data-goto-tab="investments">Ver Carteira</button>
        </div>
        ${
          state.investments.length === 0
            ? `<div class="empty-state">
                <p>Nenhum ativo cadastrado na carteira.</p>
                <button type="button" class="btn btn-primary btn-sm" data-goto-tab="investments">+ Cadastrar Primeiro Ativo</button>
              </div>`
            : `<div class="list-rows">
                ${state.investments
                  .slice(0, 4)
                  .map((inv) => {
                    const total = inv.quantity * inv.currentPrice;
                    const pct = inv.averagePrice > 0 ? ((inv.currentPrice - inv.averagePrice) / inv.averagePrice) * 100 : 0;
                    return `
                    <div class="list-row">
                      <div>
                        <strong>${escapeHtml(inv.ticker)}</strong>
                        <div class="row-meta">${escapeHtml(inv.type)} · ${escapeHtml(inv.name)}</div>
                      </div>
                      <div style="text-align:right">
                        <div class="num"><strong>${formatMoney(total)}</strong></div>
                        <div class="row-meta num ${pct >= 0 ? 'positive' : 'negative'}">${inv.quantity} cotas · ${pct >= 0 ? '+' : ''}${pct.toFixed(1)}%</div>
                      </div>
                    </div>`;
                  })
                  .join('')}
              </div>`
        }
      </div>

      <div class="card">
        <div class="card-header">
          <h2 class="card-title">Últimos Lançamentos</h2>
          <button type="button" class="link-btn" data-goto-tab="transactions">Ver Extrato</button>
        </div>
        ${
          state.transactions.length === 0
            ? `<div class="empty-state">
                <p>Nenhum lançamento registrado ainda.</p>
                <button type="button" class="btn btn-primary btn-sm" data-action="open-new-tx">+ Cadastrar Primeiro Lançamento</button>
              </div>`
            : `<div class="list-rows">
                ${state.transactions
                  .slice(0, 5)
                  .map(
                    (tx) => `
                  <div class="list-row">
                    <div>
                      <strong>${escapeHtml(tx.description)}</strong>
                      <div class="row-meta">${escapeHtml(tx.category)} · ${new Date(tx.date).toLocaleDateString('pt-BR')} · ${escapeHtml(tx.paymentMethod)}</div>
                    </div>
                    <div class="num ${tx.type === 'receita' ? 'positive' : tx.type === 'despesa' ? 'negative' : ''}">
                      <strong>${tx.type === 'receita' ? '+' : '-'} ${formatMoney(tx.amount)}</strong>
                    </div>
                  </div>`
                  )
                  .join('')}
              </div>`
        }
      </div>
    </div>
  `;
}

// ---------------- 2. TRANSAÇÕES & EXTRATO ----------------
function buildTransactionsHTML() {
  const { search, type, category, bank } = state.txFilters;
  const filtered = state.transactions.filter((tx) => {
    const q = search.toLowerCase();
    const matchSearch =
      !q ||
      tx.description.toLowerCase().includes(q) ||
      tx.category.toLowerCase().includes(q) ||
      (tx.notes && tx.notes.toLowerCase().includes(q));
    const matchType = type === 'all' || tx.type === type;
    const matchCat = category === 'all' || tx.category === category;
    const matchBank = bank === 'all' || tx.bankId === bank;
    return matchSearch && matchType && matchCat && matchBank;
  });

  const sumInc = filtered.filter((t) => t.type === 'receita').reduce((s, t) => s + t.amount, 0);
  const sumExp = filtered.filter((t) => t.type === 'despesa').reduce((s, t) => s + t.amount, 0);

  return `
    <div class="page-header">
      <div>
        <h1 class="page-title">Extrato e Lançamentos</h1>
        <p class="page-subtitle">Filtre receitas, despesas e aportes por categoria, banco ou busca</p>
      </div>
      <div class="page-actions">
        <button type="button" class="btn btn-outline btn-sm" data-action="export-csv">Exportar CSV</button>
        <button type="button" class="btn btn-primary btn-sm" data-action="open-new-tx">+ Novo Lançamento</button>
      </div>
    </div>

    <div class="toolbar">
      <div class="toolbar-filters">
        <input type="text" class="toolbar-input" id="tx-filter-search" placeholder="Buscar descrição ou nota..." value="${escapeHtml(search)}" />
        <select class="toolbar-select" id="tx-filter-type">
          <option value="all" ${type === 'all' ? 'selected' : ''}>Todos os Tipos</option>
          <option value="despesa" ${type === 'despesa' ? 'selected' : ''}>Despesas</option>
          <option value="receita" ${type === 'receita' ? 'selected' : ''}>Receitas</option>
          <option value="investimento" ${type === 'investimento' ? 'selected' : ''}>Investimentos</option>
        </select>
        <select class="toolbar-select" id="tx-filter-category">
          <option value="all" ${category === 'all' ? 'selected' : ''}>Todas Categorias</option>
          ${state.categories
            .map((c) => `<option value="${escapeHtml(c.category)}" ${category === c.category ? 'selected' : ''}>${escapeHtml(c.category)}</option>`)
            .join('')}
          <option value="Valores a Receber" ${category === 'Valores a Receber' ? 'selected' : ''}>Valores a Receber</option>
        </select>
        <select class="toolbar-select" id="tx-filter-bank">
          <option value="all" ${bank === 'all' ? 'selected' : ''}>Todos os Bancos</option>
          ${state.banks
            .map((b) => `<option value="${escapeHtml(b.id)}" ${bank === b.id ? 'selected' : ''}>${escapeHtml(b.name)}</option>`)
            .join('')}
        </select>
      </div>
      <div class="kpi-meta" style="gap:16px">
        <span>Entradas: <strong class="num positive">${formatMoney(sumInc)}</strong></span>
        <span>Saídas: <strong class="num negative">${formatMoney(sumExp)}</strong></span>
        <span>Saldo: <strong class="num">${formatMoney(sumInc - sumExp)}</strong></span>
      </div>
    </div>

    <div class="table-card">
      <div class="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Data</th>
              <th>Descrição</th>
              <th>Categoria</th>
              <th>Pagamento e Conta</th>
              <th class="th-right">Valor</th>
              <th class="th-center">Ações</th>
            </tr>
          </thead>
          <tbody>
            ${
              filtered.length === 0
                ? `<tr><td colspan="6"><div class="empty-state"><h3>Nenhum lançamento encontrado</h3><p>Cadastre um novo lançamento ou ajuste os filtros acima.</p></div></td></tr>`
                : filtered
                    .map((tx) => {
                      const bankObj = state.banks.find((b) => b.id === tx.bankId);
                      return `
                      <tr>
                        <td class="num">${new Date(tx.date).toLocaleDateString('pt-BR')}</td>
                        <td>
                          <strong>${escapeHtml(tx.description)}</strong>
                          ${tx.notes ? `<div class="row-meta">${escapeHtml(tx.notes)}</div>` : ''}
                        </td>
                        <td>${escapeHtml(tx.category)}</td>
                        <td>${escapeHtml(tx.paymentMethod)}${bankObj ? ` · ${escapeHtml(bankObj.name)}` : ''}</td>
                        <td class="td-right num ${tx.type === 'receita' ? 'positive' : tx.type === 'despesa' ? 'negative' : ''}">
                          <strong>${tx.type === 'receita' ? '+' : '-'} ${formatMoney(tx.amount)}</strong>
                        </td>
                        <td class="td-center">
                          <button type="button" class="btn btn-outline btn-sm danger-text" data-delete-tx="${escapeHtml(tx.id)}">Excluir</button>
                        </td>
                      </tr>`;
                    })
                    .join('')
            }
          </tbody>
        </table>
      </div>
    </div>
  `;
}

// ---------------- 3. ORÇAMENTOS PERSONALIZADOS ----------------
function buildBudgetsHTML() {
  const now = new Date();
  const monthPrefix = currentMonthPrefix();
  const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  const daysLeft = Math.max(1, daysInMonth - now.getDate());

  const stats = state.categories.map((cat) => {
    const spent = state.transactions
      .filter((t) => t.category === cat.category && t.type === 'despesa' && t.date.startsWith(monthPrefix))
      .reduce((s, t) => s + t.amount, 0);
    const pct = cat.monthlyLimit > 0 ? (spent / cat.monthlyLimit) * 100 : 0;
    const remaining = Math.max(0, cat.monthlyLimit - spent);
    return {
      ...cat,
      spent,
      percent: pct,
      remaining,
      dailySuggested: remaining / daysLeft,
      isOver: cat.monthlyLimit > 0 && spent > cat.monthlyLimit,
      isWarning: cat.monthlyLimit > 0 && pct >= 75 && pct <= 100,
    };
  });

  const totalBudget = state.categories.reduce((s, c) => s + c.monthlyLimit, 0);
  const totalSpent = stats.reduce((s, c) => s + c.spent, 0);
  const globalPct = totalBudget > 0 ? (totalSpent / totalBudget) * 100 : 0;

  return `
    <div class="page-header">
      <div>
        <h1 class="page-title">Orçamentos Personalizados por Categoria</h1>
        <p class="page-subtitle">Defina limites mensais e receba alertas preventivos ao atingir 75% ou 100% do teto</p>
      </div>
      <div class="page-actions">
        <button type="button" class="btn btn-outline btn-sm" data-goto-tab="ai">Sugerir Orçamentos com IA</button>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <div>
          <span class="kpi-label">Orçamento Global Mensal</span>
          <div class="kpi-value" style="margin-top:4px">${formatMoney(totalSpent)} <span class="muted" style="font-size:13px;font-weight:500;">de ${formatMoney(totalBudget)} planejado</span></div>
        </div>
        <div style="text-align:right">
          <span class="kpi-label">Saldo Livre Restante</span>
          <div class="kpi-value positive" style="font-size:20px">${formatMoney(Math.max(0, totalBudget - totalSpent))}</div>
        </div>
      </div>
      <div class="progress-track">
        <div class="progress-fill ${globalPct >= 100 ? 'danger' : globalPct >= 75 ? 'warning' : ''}" style="width:${Math.min(globalPct, 100)}%"></div>
      </div>
      <div class="kpi-meta">
        <span class="num">${globalPct.toFixed(1)}% utilizado</span>
        <span class="num">${daysLeft} dias restantes (${formatMoney(Math.max(0, totalBudget - totalSpent) / daysLeft)}/dia)</span>
      </div>
    </div>

    <div class="cards-grid-3">
      ${stats
        .map((item) => {
          const isEditing = state.editingBudgetCat === item.category;
          const statusText =
            item.monthlyLimit === 0
              ? 'Sem limite definido'
              : item.isOver
              ? `Estourado (${item.percent.toFixed(0)}%)`
              : item.isWarning
              ? `Atenção (${item.percent.toFixed(0)}%)`
              : `No limite (${item.percent.toFixed(0)}%)`;
          const statusClass = item.monthlyLimit === 0 ? 'muted' : item.isOver ? 'negative' : item.isWarning ? 'warning-text' : 'positive';

          return `
          <div class="card">
            <div class="card-header">
              <div>
                <h3 class="card-title">${escapeHtml(item.category)}</h3>
                <span class="status-label ${statusClass}">${statusText}</span>
              </div>
              <button type="button" class="btn btn-outline btn-sm" data-edit-budget="${escapeHtml(item.category)}">Editar</button>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:flex-end;gap:12px;">
              <div>
                <span class="kpi-label">Gasto Atual</span>
                <div class="num" style="font-size:18px;font-weight:700">${formatMoney(item.spent)}</div>
              </div>
              <div style="text-align:right">
                <span class="kpi-label">Teto Mensal</span>
                ${
                  isEditing
                    ? `<div class="inline-edit-row" style="margin-top:4px;">
                        <input type="number" step="10" min="0" class="inline-edit-input" id="budget-limit-input" value="${item.monthlyLimit}" />
                        <button type="button" class="btn btn-primary btn-sm" data-save-budget="${escapeHtml(item.category)}">OK</button>
                      </div>`
                    : `<div class="num" style="font-size:15px;font-weight:700">${formatMoney(item.monthlyLimit)}</div>`
                }
              </div>
            </div>
            <div class="progress-track">
              <div class="progress-fill ${item.isOver ? 'danger' : item.isWarning ? 'warning' : ''}" style="width:${Math.min(item.percent, 100)}%;background-color:${item.isOver || item.isWarning ? '' : item.color}"></div>
            </div>
            <div class="kpi-meta">
              <span class="num">Restante: ${formatMoney(item.remaining)}</span>
              <span class="num">${item.monthlyLimit > 0 ? `${formatMoney(item.dailySuggested)}/dia` : 'Clique em Editar'}</span>
            </div>
          </div>`;
        })
        .join('')}
    </div>
  `;
}

// ---------------- 4. INVESTIMENTOS & INVESTIDOR 10 ----------------
function investidor10Url(asset) {
  const t = asset.ticker.toLowerCase();
  if (asset.type === 'FII') return `https://investidor10.com.br/fiis/${t}/`;
  if (asset.type === 'Ação') return `https://investidor10.com.br/acoes/${t}/`;
  if (asset.type === 'BDR') return `https://investidor10.com.br/bdrs/${t}/`;
  return 'https://investidor10.com.br/';
}

function buildInvestmentsHTML() {
  const totalVal = state.investments.reduce((s, inv) => s + inv.quantity * inv.currentPrice, 0);
  const totalCost = state.investments.reduce((s, inv) => s + inv.quantity * inv.averagePrice, 0);
  const profit = totalVal - totalCost;
  const profitPct = totalCost > 0 ? (profit / totalCost) * 100 : 0;
  const weightedDy =
    totalVal > 0 ? state.investments.reduce((s, inv) => s + inv.quantity * inv.currentPrice * (inv.dy12m || 0), 0) / totalVal : 0;
  const annualDiv = (totalVal * weightedDy) / 100;

  const filtered = state.investments.filter((inv) => {
    const matchType = state.invFilterType === 'all' || inv.type === state.invFilterType;
    const q = state.invSearch.toLowerCase();
    const matchSearch = !q || inv.ticker.toLowerCase().includes(q) || inv.name.toLowerCase().includes(q) || inv.sector.toLowerCase().includes(q);
    return matchType && matchSearch;
  });

  return `
    <div class="page-header">
      <div>
        <h1 class="page-title">Carteira e Sincronização Investidor 10</h1>
        <p class="page-subtitle">Acompanhe cotações da B3, P/VP, P/L, Dividend Yield e links diretos por ativo</p>
      </div>
      <div class="page-actions">
        <a href="https://investidor10.com.br" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">
          Acessar Site Investidor 10
        </a>
        <button type="button" class="btn btn-outline btn-sm" data-action="sync-inv10" ${state.isSyncingInvestidor10 ? 'disabled' : ''}>
          ${state.isSyncingInvestidor10 ? 'Sincronizando...' : 'Sincronizar API'}
        </button>
        <button type="button" class="btn btn-primary btn-sm" data-action="open-new-inv">+ Novo Ativo</button>
      </div>
    </div>

    <div class="kpi-grid">
      <div class="card">
        <span class="kpi-label">Patrimônio Total</span>
        <div class="kpi-value">${formatMoney(totalVal)}</div>
        <div class="kpi-meta"><span class="num">Custo: ${formatMoney(totalCost)}</span></div>
      </div>
      <div class="card">
        <span class="kpi-label">Lucro / Prejuízo</span>
        <div class="kpi-value ${profit >= 0 ? 'positive' : 'negative'}">${profit >= 0 ? '+' : ''}${formatMoney(profit)}</div>
        <div class="kpi-meta"><span class="num">${profitPct >= 0 ? '+' : ''}${profitPct.toFixed(2)}% de retorno</span></div>
      </div>
      <div class="card">
        <span class="kpi-label">DY Médio Ponderado</span>
        <div class="kpi-value positive">${weightedDy.toFixed(2)}%</div>
        <div class="kpi-meta"><span>Proventos anuais estimados</span></div>
      </div>
      <div class="card">
        <span class="kpi-label">Renda Passiva Projetada</span>
        <div class="kpi-value">${formatMoney(annualDiv / 12)}</div>
        <div class="kpi-meta"><span class="num">${formatMoney(annualDiv)} / ano</span></div>
      </div>
    </div>

    <div class="cards-grid-3">
      <div class="card">
        <div class="card-header">
          <strong class="mono">MXRF11 · FII CRI</strong>
          <span class="status-label positive">HORA DE COMPRAR</span>
        </div>
        <div class="kpi-meta num"><span>Cotação: R$ 9,85</span><span>P/VP: 0,98 · DY: 12,6%</span></div>
        <p class="card-subtitle">Negociando abaixo do valor patrimonial com proventos mensais consistentes e teto Bazin de R$ 11,20.</p>
      </div>
      <div class="card">
        <div class="card-header">
          <strong class="mono">PETR4 · Ação</strong>
          <span class="status-label positive">OPORTUNIDADE</span>
        </div>
        <div class="kpi-meta num"><span>Cotação: R$ 38,45</span><span>P/L: 4,82 · DY: 14,8%</span></div>
        <p class="card-subtitle">Margem de segurança positiva frente ao preço justo de Graham (R$ 46,20) e forte geração de caixa.</p>
      </div>
      <div class="card">
        <div class="card-header">
          <strong class="mono">HGLG11 · FII Logístico</strong>
          <span class="status-label positive">ACUMULAR</span>
        </div>
        <div class="kpi-meta num"><span>Cotação: R$ 159,40</span><span>P/VP: 0,96 · DY: 9,1%</span></div>
        <p class="card-subtitle">Galpões logísticos de alto padrão com vacância reduzida e preço teto Bazin em R$ 175,00.</p>
      </div>
    </div>

    <div class="toolbar">
      <div class="segmented-control" style="display:flex;flex-wrap:wrap;width:auto;">
        ${['all', 'Ação', 'FII', 'Renda Fixa', 'Cripto', 'BDR']
          .map(
            (t) =>
              `<button type="button" class="segmented-btn ${state.invFilterType === t ? 'active' : ''}" data-inv-filter="${t}">${
                t === 'all' ? 'Todos' : t
              }</button>`
          )
          .join('')}
      </div>
      <input type="text" class="toolbar-input" id="inv-search-input" placeholder="Buscar ticker ou setor..." value="${escapeHtml(state.invSearch)}" />
    </div>

    <div class="table-card">
      <div class="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Ativo (Link Investidor 10)</th>
              <th>Classe e Setor</th>
              <th class="th-right">Qtd / PM</th>
              <th class="th-right">Cotação Atual</th>
              <th class="th-right">Patrimônio</th>
              <th class="th-right">Lucro/Prejuízo</th>
              <th class="th-center">DY 12M</th>
              <th class="th-center">Sinal IA</th>
              <th class="th-center">Ações</th>
            </tr>
          </thead>
          <tbody>
            ${
              filtered.length === 0
                ? `<tr><td colspan="9"><div class="empty-state"><h3>Nenhum ativo cadastrado</h3><p>Adicione suas ações, FIIs, renda fixa ou criptos para acompanhar cotações do Investidor 10.</p><button type="button" class="btn btn-primary btn-sm" data-action="open-new-inv">+ Cadastrar Primeiro Ativo</button></div></td></tr>`
                : filtered
                    .map((asset) => {
                      const val = asset.quantity * asset.currentPrice;
                      const cost = asset.quantity * asset.averagePrice;
                      const prof = val - cost;
                      const profPct = cost > 0 ? (prof / cost) * 100 : 0;
                      const isBuy =
                        (asset.type === 'FII' && asset.p_vp && asset.p_vp < 1) ||
                        (asset.type === 'Ação' && asset.p_l && asset.p_l < 10) ||
                        (asset.bazinPrice && asset.currentPrice < asset.bazinPrice);

                      return `
                      <tr>
                        <td>
                          <a href="${investidor10Url(asset)}" target="_blank" rel="noopener noreferrer" class="ticker-link" title="Abrir ${escapeHtml(asset.ticker)} no Investidor 10">
                            ${escapeHtml(asset.ticker)} ↗
                          </a>
                          <div class="row-meta">${escapeHtml(asset.name)}</div>
                        </td>
                        <td>${escapeHtml(asset.type)} · ${escapeHtml(asset.sector)}</td>
                        <td class="td-right num">${asset.quantity} · PM ${formatMoney(asset.averagePrice)}</td>
                        <td class="td-right num">
                          <strong>${formatMoney(asset.currentPrice)}</strong>
                          <div class="row-meta ${asset.change24h >= 0 ? 'positive' : 'negative'}">${asset.change24h >= 0 ? '+' : ''}${asset.change24h.toFixed(2)}%</div>
                        </td>
                        <td class="td-right num"><strong>${formatMoney(val)}</strong></td>
                        <td class="td-right num ${prof >= 0 ? 'positive' : 'negative'}">
                          <strong>${prof >= 0 ? '+' : ''}${formatMoney(prof)}</strong>
                          <div class="row-meta">${profPct >= 0 ? '+' : ''}${profPct.toFixed(1)}%</div>
                        </td>
                        <td class="td-center num">${asset.dy12m > 0 ? `${asset.dy12m.toFixed(1)}%` : '-'}</td>
                        <td class="td-center">
                          <span class="status-label ${isBuy ? 'positive' : 'muted'}">${isBuy ? 'COMPRAR' : 'MANTER'}</span>
                        </td>
                        <td class="td-center">
                          <button type="button" class="btn btn-outline btn-sm danger-text" data-delete-inv="${escapeHtml(asset.id)}">Remover</button>
                        </td>
                      </tr>`;
                    })
                    .join('')
            }
          </tbody>
        </table>
      </div>
    </div>
  `;
}

// ---------------- 5. VALORES A RECEBER & DEVEDORES ----------------
function buildDebtorsHTML() {
  const today = todayISO();
  const totalAgreed = state.debtors.reduce((s, d) => s + d.agreedAmount, 0);
  const totalPaid = state.debtors.reduce((s, d) => s + d.amountPaid, 0);
  const totalOpen = state.debtors.filter((d) => d.status !== 'pago').reduce((s, d) => s + Math.max(0, d.agreedAmount - d.amountPaid), 0);
  const totalProfit = state.debtors.reduce((s, d) => {
    const interest = Math.max(0, d.agreedAmount - d.originalAmount);
    if (d.status === 'pago') return s + interest;
    if (d.amountPaid > d.originalAmount) return s + (d.amountPaid - d.originalAmount);
    return s;
  }, 0);
  const overdueList = state.debtors.filter((d) => d.status === 'atrasado');
  const totalOverdue = overdueList.reduce((s, d) => s + Math.max(0, d.agreedAmount - d.amountPaid), 0);

  const filtered = state.debtors.filter((d) => {
    const matchFilter =
      state.debtorFilter === 'all'
        ? true
        : state.debtorFilter === 'atrasado'
        ? d.status === 'atrasado'
        : state.debtorFilter === 'pago'
        ? d.status === 'pago'
        : d.status === 'pendente' || d.status === 'parcial';
    const q = state.debtorSearch.toLowerCase();
    const matchSearch =
      !q || d.debtorName.toLowerCase().includes(q) || d.description.toLowerCase().includes(q) || (d.phone && d.phone.includes(q));
    return matchFilter && matchSearch;
  });

  return `
    <div class="page-header">
      <div>
        <h1 class="page-title">Valores a Receber e Devedores</h1>
        <p class="page-subtitle">Anote quem ainda te deve, acompanhe juros ganhos, parcelas recebidas e vencimentos atrasados</p>
      </div>
      <div class="page-actions">
        <button type="button" class="btn btn-primary btn-sm" data-action="open-new-debtor">+ Novo Empréstimo / Devedor</button>
      </div>
    </div>

    <div class="kpi-grid">
      <div class="card">
        <span class="kpi-label">Total a Receber</span>
        <div class="kpi-value">${formatMoney(totalOpen)}</div>
        <div class="kpi-meta"><span>Total em aberto</span></div>
      </div>
      <div class="card">
        <span class="kpi-label">Lucro Ganho com Juros</span>
        <div class="kpi-value positive">+${formatMoney(totalProfit)}</div>
        <div class="kpi-meta"><span>Rendimento realizado</span></div>
      </div>
      <div class="card">
        <span class="kpi-label">Total Já Recebido</span>
        <div class="kpi-value">${formatMoney(totalPaid)}</div>
        <div class="kpi-meta"><span class="num">${totalAgreed > 0 ? ((totalPaid / totalAgreed) * 100).toFixed(0) : 0}% liquidado</span></div>
      </div>
      <div class="card">
        <span class="kpi-label">Cobranças Atrasadas</span>
        <div class="kpi-value negative">${formatMoney(totalOverdue)}</div>
        <div class="kpi-meta"><span class="negative">${overdueList.length} pessoa(s) atrasada(s)</span></div>
      </div>
    </div>

    <div class="toolbar">
      <div class="segmented-control" style="display:flex;flex-wrap:wrap;width:auto;">
        <button type="button" class="segmented-btn ${state.debtorFilter === 'all' ? 'active' : ''}" data-debtor-filter="all">Todos (${state.debtors.length})</button>
        <button type="button" class="segmented-btn ${state.debtorFilter === 'atrasado' ? 'active' : ''}" data-debtor-filter="atrasado">Atrasados (${overdueList.length})</button>
        <button type="button" class="segmented-btn ${state.debtorFilter === 'pendente' ? 'active' : ''}" data-debtor-filter="pendente">Em Aberto</button>
        <button type="button" class="segmented-btn ${state.debtorFilter === 'pago' ? 'active' : ''}" data-debtor-filter="pago">Quitados (${state.debtors.filter((d) => d.status === 'pago').length})</button>
      </div>
      <input type="text" class="toolbar-input" id="debtor-search-input" placeholder="Buscar por nome ou motivo..." value="${escapeHtml(state.debtorSearch)}" />
    </div>

    ${
      state.debtors.length === 0
        ? `<div class="card"><div class="empty-state">
            <h3>Nenhum devedor cadastrado</h3>
            <p>Registre empréstimos pessoais, vendas fiadas ou valores a receber com cálculo automático de lucro e vencimento.</p>
            <button type="button" class="btn btn-primary btn-sm" data-action="open-new-debtor">+ Cadastrar Pessoa Que Me Deve</button>
          </div></div>`
        : filtered.length === 0
        ? `<div class="card"><div class="empty-state"><p>Nenhum registro encontrado para o filtro selecionado.</p></div></div>`
        : `<div class="cards-grid-2">
            ${filtered
              .map((d) => {
                const remaining = Math.max(0, d.agreedAmount - d.amountPaid);
                const pct = d.agreedAmount > 0 ? Math.min(100, (d.amountPaid / d.agreedAmount) * 100) : 0;
                const interest = Math.max(0, d.agreedAmount - d.originalAmount);
                const diffDays = Math.round((new Date(today).getTime() - new Date(d.dueDate).getTime()) / 86400000);
                const statusLabel =
                  d.status === 'pago'
                    ? 'Quitado'
                    : d.status === 'atrasado'
                    ? `Atrasado há ${diffDays} dia(s)`
                    : d.status === 'parcial'
                    ? 'Pago parcialmente'
                    : diffDays === 0
                    ? 'Vence hoje'
                    : `Vence em ${Math.abs(diffDays)} dia(s)`;
                const statusCls = d.status === 'pago' ? 'positive' : d.status === 'atrasado' ? 'negative' : 'warning-text';

                const cleanPhone = (d.phone || '').replace(/\D/g, '');
                const waText = encodeURIComponent(
                  `Olá ${d.debtorName}, passando para lembrar do combinado (${d.description}). Restante: ${formatMoney(remaining)}.${
                    d.pixKey ? ` Minha chave Pix: ${d.pixKey}` : ''
                  }`
                );
                const waHref = cleanPhone ? `https://wa.me/55${cleanPhone}?text=${waText}` : `https://wa.me/?text=${waText}`;

                return `
                <div class="card">
                  <div class="card-header">
                    <div>
                      <h3 class="card-title">${escapeHtml(d.debtorName)}</h3>
                      <p class="card-subtitle">${escapeHtml(d.description)} · Emprestado em ${new Date(d.loanDate).toLocaleDateString('pt-BR')}</p>
                    </div>
                    <span class="status-label ${statusCls}">${statusLabel}</span>
                  </div>

                  <div class="kpi-meta num">
                    <span>Emprestado: ${formatMoney(d.originalAmount)}</span>
                    <span>Acordado: <strong>${formatMoney(d.agreedAmount)}</strong></span>
                    <span class="positive">Lucro: +${formatMoney(interest)}</span>
                  </div>

                  <div class="progress-track">
                    <div class="progress-fill ${d.status === 'atrasado' ? 'danger' : ''}" style="width:${pct}%"></div>
                  </div>

                  <div class="kpi-meta num">
                    <span>Recebido: <strong>${formatMoney(d.amountPaid)}</strong> (${pct.toFixed(0)}%)</span>
                    <span>Falta: <strong class="${remaining > 0 ? 'negative' : 'positive'}">${formatMoney(remaining)}</strong></span>
                  </div>

                  <div class="row-meta">Vencimento: ${new Date(d.dueDate).toLocaleDateString('pt-BR')}${d.pixKey ? ` · Pix: ${escapeHtml(d.pixKey)}` : ''}</div>

                  <div class="page-actions" style="padding-top:6px;">
                    ${
                      d.status !== 'pago'
                        ? `<button type="button" class="btn btn-primary btn-sm" data-open-pay="${escapeHtml(d.id)}">Receber Pagamento</button>
                           <a href="${waHref}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">Cobrar WhatsApp</a>`
                        : ''
                    }
                    <button type="button" class="btn btn-outline btn-sm danger-text" data-delete-debtor="${escapeHtml(d.id)}">Excluir</button>
                  </div>
                </div>`;
              })
              .join('')}
          </div>`
    }
  `;
}

// ---------------- 6. OPEN FINANCE BRASIL ----------------
function buildOpenFinanceHTML() {
  const connected = state.banks.filter((b) => b.connected);
  const totalBalance = connected.reduce((s, b) => s + b.balance, 0);
  const totalInvoices = connected.reduce((s, b) => s + b.currentInvoice, 0);
  const totalLimit = connected.reduce((s, b) => s + b.creditLimit, 0);

  return `
    <div class="page-header">
      <div>
        <h1 class="page-title">Open Finance Brasil</h1>
        <p class="page-subtitle">Conecte suas instituições financeiras brasileiras, ajuste saldos reais e puxe extratos</p>
      </div>
    </div>

    <div class="kpi-grid-3">
      <div class="card">
        <span class="kpi-label">Saldo Disponível em Bancos</span>
        <div class="kpi-value">${formatMoney(totalBalance)}</div>
        <div class="kpi-meta"><span>${connected.length} conta(s) ativa(s)</span></div>
      </div>
      <div class="card">
        <span class="kpi-label">Faturas de Cartão Abertas</span>
        <div class="kpi-value negative">${formatMoney(totalInvoices)}</div>
        <div class="kpi-meta"><span>Soma dos cartões conectados</span></div>
      </div>
      <div class="card">
        <span class="kpi-label">Limite de Crédito Total</span>
        <div class="kpi-value">${formatMoney(totalLimit)}</div>
        <div class="kpi-meta"><span>Limite disponível consolidado</span></div>
      </div>
    </div>

    <div class="cards-grid-3">
      ${state.banks
        .map((bank) => {
          const isEditing = state.editingBankId === bank.id;
          const isSyncing = state.syncingBankId === bank.id;
          const isConnecting = state.connectingBankId === bank.id;

          return `
          <div class="card">
            <div class="card-header">
              <div>
                <h3 class="card-title">${escapeHtml(bank.name)}</h3>
                <p class="card-subtitle">Código COMPE ${escapeHtml(bank.code)}</p>
              </div>
              <span class="status-label ${bank.connected ? 'positive' : 'muted'}">${bank.connected ? 'Conectado' : 'Não vinculado'}</span>
            </div>

            ${
              bank.connected
                ? `
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                  <span class="kpi-label">Saldo em Conta</span>
                  ${
                    isEditing
                      ? `<div class="inline-edit-row">
                          <input type="number" step="0.01" class="inline-edit-input" id="bank-balance-input" value="${bank.balance}" />
                          <button type="button" class="btn btn-primary btn-sm" data-save-bank="${escapeHtml(bank.id)}">OK</button>
                        </div>`
                      : `<div style="display:flex;align-items:center;gap:8px;">
                          <strong class="num" style="font-size:17px">${formatMoney(bank.balance)}</strong>
                          <button type="button" class="btn btn-outline btn-sm" data-edit-bank="${escapeHtml(bank.id)}">Editar</button>
                        </div>`
                  }
                </div>
                <div class="kpi-meta num">
                  <span>Conta: ${escapeHtml(bank.accountNumber)}</span>
                  <span>Sync: ${bank.lastSync ? new Date(bank.lastSync).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) : 'Agora'}</span>
                </div>
                <div class="page-actions" style="padding-top:6px;">
                  <button type="button" class="btn btn-outline btn-sm" data-sync-bank="${escapeHtml(bank.id)}" ${isSyncing ? 'disabled' : ''}>
                    ${isSyncing ? 'Sincronizando...' : 'Sincronizar'}
                  </button>
                  <button type="button" class="btn btn-primary btn-sm" data-import-bank="${escapeHtml(bank.id)}">Puxar Extrato</button>
                  <button type="button" class="link-btn danger-text" data-toggle-bank="${escapeHtml(bank.id)}">Desconectar</button>
                </div>`
                : `
                <p class="card-subtitle">Conecte sua conta do ${escapeHtml(bank.name)} para consolidar saldo e importar lançamentos.</p>
                <button type="button" class="btn btn-outline btn-full" data-toggle-bank="${escapeHtml(bank.id)}" ${isConnecting ? 'disabled' : ''}>
                  ${isConnecting ? 'Autenticando...' : 'Conectar via Open Finance'}
                </button>`
            }
          </div>`;
        })
        .join('')}
    </div>
  `;
}

// ---------------- 7. ASSISTENTE IA (GEMINI) ----------------
function buildAIHTML() {
  return `
    <div class="page-header">
      <div>
        <h1 class="page-title">Assistente Financeiro Inteligente</h1>
        <p class="page-subtitle">Diagnóstico mensal de gastos, radar de compras na B3 e consultoria interativa com Gemini</p>
      </div>
      <div class="segmented-control segmented-3" style="width:auto;">
        <button type="button" class="segmented-btn ${state.aiSubTab === 'expenses' ? 'active' : ''}" data-ai-tab="expenses">Análise de Gastos</button>
        <button type="button" class="segmented-btn ${state.aiSubTab === 'investments' ? 'active' : ''}" data-ai-tab="investments">Radar B3</button>
        <button type="button" class="segmented-btn ${state.aiSubTab === 'chat' ? 'active' : ''}" data-ai-tab="chat">Chat IA</button>
      </div>
    </div>

    ${
      state.aiSubTab === 'expenses'
        ? buildAIExpensesHTML()
        : state.aiSubTab === 'investments'
        ? buildAIInvestmentsHTML()
        : buildAIChatHTML()
    }
  `;
}

function buildAIExpensesHTML() {
  const a = state.aiExpensesAnalysis;
  return `
    ${state.aiExpensesError ? `<div class="alert-box alert-danger">${escapeHtml(state.aiExpensesError)}</div>` : ''}
    ${
      !a
        ? `<div class="card"><div class="empty-state">
            <h3>Diagnóstico Inteligente dos Gastos Mensais</h3>
            <p>A IA analisa seus lançamentos e limites para calcular a regra 50-30-20 e sugerir economias reais por categoria.</p>
            <button type="button" class="btn btn-primary" data-action="run-ai-expenses" ${state.isLoadingAiExpenses ? 'disabled' : ''}>
              ${state.isLoadingAiExpenses ? 'Analisando com Gemini...' : 'Iniciar Análise de Gastos'}
            </button>
          </div></div>`
        : `<div class="kpi-grid-3">
            <div class="card">
              <span class="kpi-label">Saúde Financeira</span>
              <div class="kpi-value positive">${Number(a.overallHealthScore || 0)} / 100</div>
              <p class="card-subtitle">${escapeHtml(a.summary)}</p>
            </div>
            <div class="card" style="grid-column:span 2;">
              <div class="card-header">
                <h3 class="card-title">Principais Insights</h3>
                <button type="button" class="btn btn-outline btn-sm" data-action="run-ai-expenses" ${state.isLoadingAiExpenses ? 'disabled' : ''}>
                  ${state.isLoadingAiExpenses ? 'Atualizando...' : 'Atualizar Análise'}
                </button>
              </div>
              <div class="list-rows">
                ${(a.keyInsights || []).map((ins) => `<div class="list-row"><span>${escapeHtml(ins)}</span></div>`).join('')}
              </div>
            </div>
          </div>

          <div class="cards-grid-3">
            ${(a.monthlySavingsTips || [])
              .map(
                (tip) => `
              <div class="card">
                <div class="card-header">
                  <strong>${escapeHtml(tip.category)}</strong>
                  <span class="status-label positive">Impacto ${escapeHtml(tip.impact)}</span>
                </div>
                <p class="card-subtitle">${escapeHtml(tip.action)}</p>
                <div class="kpi-meta num">
                  <span>Economia estimada</span>
                  <strong class="positive">+${formatMoney(tip.potentialMonthlySaving)}/mês</strong>
                </div>
              </div>`
              )
              .join('')}
          </div>

          ${
            a.rule50_30_20
              ? `<div class="card">
                  <div class="card-header">
                    <h3 class="card-title">Distribuição Regra 50 - 30 - 20</h3>
                    <span class="card-subtitle">${escapeHtml(a.rule50_30_20.assessment)}</span>
                  </div>
                  <div class="kpi-grid-3">
                    <div><span class="kpi-label">Necessidades (Ideal 50%)</span><div class="kpi-value">${a.rule50_30_20.needsPercentage}%</div></div>
                    <div><span class="kpi-label">Desejos (Ideal 30%)</span><div class="kpi-value warning-text">${a.rule50_30_20.wantsPercentage}%</div></div>
                    <div><span class="kpi-label">Poupança (Ideal 20%)</span><div class="kpi-value positive">${a.rule50_30_20.savingsPercentage}%</div></div>
                  </div>
                </div>`
              : ''
          }`
    }
  `;
}

function buildAIInvestmentsHTML() {
  const a = state.aiInvestmentsAnalysis;
  return `
    ${state.aiInvestmentsError ? `<div class="alert-box alert-danger">${escapeHtml(state.aiInvestmentsError)}</div>` : ''}
    ${
      !a
        ? `<div class="card"><div class="empty-state">
            <h3>Radar de Compras e Oportunidades do Dia</h3>
            <p>A IA avalia sua carteira e indicadores do Investidor 10 (P/VP, P/L, Dividend Yield, Bazin e Graham) para indicar quando comprar.</p>
            <button type="button" class="btn btn-primary" data-action="run-ai-investments" ${state.isLoadingAiInvestments ? 'disabled' : ''}>
              ${state.isLoadingAiInvestments ? 'Consultando múltiplos com Gemini...' : 'Escanear Carteira e Oportunidades'}
            </button>
          </div></div>`
        : `<div class="card">
            <div class="card-header">
              <div>
                <h3 class="card-title">Visão de Mercado e Estratégia B3</h3>
                <p class="card-subtitle">${escapeHtml(a.marketSentiment)} · ${escapeHtml(a.portfolioHealth)}</p>
              </div>
              <button type="button" class="btn btn-outline btn-sm" data-action="run-ai-investments" ${state.isLoadingAiInvestments ? 'disabled' : ''}>
                ${state.isLoadingAiInvestments ? 'Atualizando...' : 'Atualizar Sinais'}
              </button>
            </div>
          </div>

          <div class="cards-grid-3">
            ${(a.opportunities || [])
              .map(
                (op) => `
              <div class="card">
                <div class="card-header">
                  <strong class="mono">${escapeHtml(op.ticker)} · ${escapeHtml(op.type)}</strong>
                  <span class="status-label positive">${escapeHtml(op.recommendation)}</span>
                </div>
                <div class="kpi-meta num">
                  <span>Atual: ${escapeHtml(op.currentPrice)}</span>
                  <span>Justo: ${escapeHtml(op.fairPrice)}</span>
                </div>
                <div class="kpi-meta num">
                  <span class="positive">Potencial: ${escapeHtml(op.upsidePotential)}</span>
                  <span>DY: ${escapeHtml(op.dividendYield)}</span>
                </div>
                <p class="card-subtitle">${escapeHtml(op.reason)}</p>
              </div>`
              )
              .join('')}
          </div>

          ${
            a.assetSignals && a.assetSignals.length > 0
              ? `<div class="table-card"><div class="table-scroll"><table>
                  <thead><tr><th>Ativo</th><th>Sinal</th><th>Recomendação</th></tr></thead>
                  <tbody>
                    ${a.assetSignals
                      .map(
                        (s) => `<tr>
                        <td class="mono"><strong>${escapeHtml(s.ticker)}</strong></td>
                        <td><span class="status-label ${s.signal === 'COMPRAR' ? 'positive' : ''}">${escapeHtml(s.signal)}</span></td>
                        <td>${escapeHtml(s.note)}</td>
                      </tr>`
                      )
                      .join('')}
                  </tbody>
                </table></div></div>`
              : ''
          }`
    }
  `;
}

function buildAIChatHTML() {
  return `
    <div class="chat-panel">
      <div class="chat-messages" id="chat-messages-box">
        ${state.chatMessages
          .map(
            (m) => `
          <div class="chat-msg ${m.sender}">
            <div>${escapeHtml(m.text)}</div>
            <time>${escapeHtml(m.time)}</time>
          </div>`
          )
          .join('')}
      </div>
      <form class="chat-form" id="ai-chat-form">
        <input type="text" id="ai-chat-input" placeholder="Pergunte sobre economia, FIIs, ações do Investidor 10 ou dívidas..." ${
          state.isSendingChat ? 'disabled' : ''
        } />
        <button type="submit" class="btn btn-primary btn-sm" ${state.isSendingChat ? 'disabled' : ''}>
          ${state.isSendingChat ? 'Enviando...' : 'Enviar'}
        </button>
      </form>
    </div>
  `;
}

// ---------------- 8. RELATÓRIOS & PROJEÇÕES ----------------
function buildReportsHTML() {
  const totalIncome = state.transactions.filter((t) => t.type === 'receita').reduce((s, t) => s + t.amount, 0);
  const totalExpense = state.transactions.filter((t) => t.type === 'despesa').reduce((s, t) => s + t.amount, 0);
  const netSavings = totalIncome - totalExpense;
  const savingsRate = totalIncome > 0 ? (netSavings / totalIncome) * 100 : 0;

  const totalInvested = state.investments.reduce((s, inv) => s + inv.quantity * inv.currentPrice, 0);
  const totalBanks = state.banks.filter((b) => b.connected).reduce((s, b) => s + b.balance, 0);

  const catRank = state.categories
    .map((c) => {
      const spent = state.transactions.filter((t) => t.category === c.category && t.type === 'despesa').reduce((s, t) => s + t.amount, 0);
      return { ...c, spent, pct: totalExpense > 0 ? (spent / totalExpense) * 100 : 0 };
    })
    .filter((c) => c.spent > 0)
    .sort((a, b) => b.spent - a.spent);

  const allocMap = state.investments.reduce((acc, inv) => {
    const val = inv.quantity * inv.currentPrice;
    acc[inv.type] = (acc[inv.type] || 0) + val;
    return acc;
  }, {});

  const monthlyRate = Math.pow(1.105, 1 / 12) - 1;
  const futureVal = (months) => {
    let v = totalInvested;
    for (let i = 0; i < months; i++) v = v * (1 + monthlyRate) + (Number(state.simulatorAporte) || 0);
    return v;
  };

  const p1 = futureVal(12);
  const p3 = futureVal(36);
  const p5 = futureVal(60);

  return `
    <div class="page-header">
      <div>
        <h1 class="page-title">Relatórios e Análise Gráfica</h1>
        <p class="page-subtitle">Consolidado patrimonial, ranking de categorias e simulador de juros compostos</p>
      </div>
      <div class="page-actions print-hide">
        <button type="button" class="btn btn-outline btn-sm" data-action="print-report">Imprimir Relatório</button>
      </div>
    </div>

    <div class="kpi-grid-3">
      <div class="card">
        <span class="kpi-label">Economia Líquida Acumulada</span>
        <div class="kpi-value ${netSavings >= 0 ? 'positive' : 'negative'}">${formatMoney(netSavings)}</div>
        <div class="kpi-meta"><span>Receitas menos despesas</span></div>
      </div>
      <div class="card">
        <span class="kpi-label">Taxa de Poupança</span>
        <div class="kpi-value">${savingsRate.toFixed(1)}%</div>
        <div class="kpi-meta"><span>${
          totalIncome === 0
            ? 'Aguardando receitas'
            : savingsRate >= 20
            ? 'Acima da meta (20%)'
            : 'Abaixo da meta (20%)'
        }</span></div>
      </div>
      <div class="card">
        <span class="kpi-label">Patrimônio Líquido Geral</span>
        <div class="kpi-value">${formatMoney(totalInvested + totalBanks)}</div>
        <div class="kpi-meta"><span>Bancos + Investidor 10</span></div>
      </div>
    </div>

    <div class="split-grid-1-1">
      <div class="card">
        <div class="card-header"><h3 class="card-title">Distribuição de Gastos por Categoria</h3></div>
        ${
          catRank.length === 0
            ? `<div class="empty-state"><p>Nenhuma despesa lançada para compor o ranking.</p></div>`
            : `<div class="list-rows">
                ${catRank
                  .map(
                    (c) => `
                  <div class="list-row" style="flex-direction:column;align-items:stretch;gap:6px;">
                    <div style="display:flex;justify-content:space-between;font-size:13px;">
                      <strong>${escapeHtml(c.category)}</strong>
                      <span class="num">${c.pct.toFixed(1)}% · <strong>${formatMoney(c.spent)}</strong></span>
                    </div>
                    <div class="progress-track">
                      <div class="progress-fill" style="width:${c.pct}%;background-color:${c.color}"></div>
                    </div>
                  </div>`
                  )
                  .join('')}
              </div>`
        }
      </div>

      <div class="card">
        <div class="card-header"><h3 class="card-title">Alocação da Carteira de Investimentos</h3></div>
        ${
          Object.keys(allocMap).length === 0
            ? `<div class="empty-state"><p>Nenhum ativo cadastrado para análise de alocação.</p></div>`
            : `<div class="list-rows">
                ${Object.entries(allocMap)
                  .map(([type, val]) => {
                    const pct = totalInvested > 0 ? (val / totalInvested) * 100 : 0;
                    return `
                    <div class="list-row" style="flex-direction:column;align-items:stretch;gap:6px;">
                      <div style="display:flex;justify-content:space-between;font-size:13px;">
                        <strong>${escapeHtml(type)}</strong>
                        <span class="num">${pct.toFixed(1)}% · <strong>${formatMoney(val)}</strong></span>
                      </div>
                      <div class="progress-track">
                        <div class="progress-fill" style="width:${pct}%"></div>
                      </div>
                    </div>`;
                  })
                  .join('')}
              </div>`
        }
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <div>
          <h3 class="card-title">Simulador de Juros Compostos (10,5% a.a.)</h3>
          <p class="card-subtitle">Projeção considerando seu patrimônio investido atual + aporte mensal</p>
        </div>
        <div class="inline-edit-row">
          <label for="sim-aporte-input" style="font-size:12.5px;font-weight:600;">Aporte Mensal (R$):</label>
          <input type="number" step="50" min="0" id="sim-aporte-input" class="inline-edit-input" value="${state.simulatorAporte}" />
        </div>
      </div>
      <div class="kpi-grid-3" id="sim-results-grid">
        <div>
          <span class="kpi-label">Em 1 Ano</span>
          <div class="kpi-value positive">${formatMoney(p1)}</div>
        </div>
        <div>
          <span class="kpi-label">Em 3 Anos</span>
          <div class="kpi-value positive">${formatMoney(p3)}</div>
          <div class="kpi-meta num">Renda passiva ~${formatMoney((p3 * 0.09) / 12)}/mês</div>
        </div>
        <div>
          <span class="kpi-label">Em 5 Anos</span>
          <div class="kpi-value positive">${formatMoney(p5)}</div>
          <div class="kpi-meta num">Renda passiva ~${formatMoney((p5 * 0.09) / 12)}/mês</div>
        </div>
      </div>
    </div>
  `;
}

// ---------------- MODAIS ----------------
function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.remove('hidden');
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.add('hidden');
}

function openNewTransactionModal() {
  state.txModalType = 'despesa';
  document.querySelectorAll('#tx-form [data-tx-type]').forEach((b) => {
    b.classList.toggle('active', b.dataset.txType === 'despesa');
  });
  const catSel = document.getElementById('tx-category');
  catSel.innerHTML =
    state.categories.map((c) => `<option value="${escapeHtml(c.category)}">${escapeHtml(c.category)}</option>`).join('') +
    '<option value="Salário / Renda">Salário / Renda</option><option value="Investimentos">Investimentos</option>';

  const bankSel = document.getElementById('tx-bank');
  bankSel.innerHTML = state.banks.map((b) => `<option value="${escapeHtml(b.id)}">${escapeHtml(b.name)}</option>`).join('');

  document.getElementById('tx-date').value = todayISO();
  document.getElementById('tx-description').value = '';
  document.getElementById('tx-amount').value = '';
  document.getElementById('tx-notes').value = '';
  openModal('modal-transaction');
}

function openNewInvestmentModal() {
  const presetsWrap = document.getElementById('inv-presets');
  presetsWrap.innerHTML = POPULAR_ASSET_PRESETS.map(
    (p, idx) => `<button type="button" class="preset-btn" data-preset-idx="${idx}">${escapeHtml(p.ticker)}</button>`
  ).join('');
  document.getElementById('inv-ticker').value = '';
  document.getElementById('inv-name').value = '';
  document.getElementById('inv-qty').value = '';
  document.getElementById('inv-avg').value = '';
  document.getElementById('inv-sector').value = '';
  document.getElementById('inv-broker').value = '';
  openModal('modal-investment');
}

function openNewDebtorModal() {
  const today = todayISO();
  const due = new Date();
  due.setDate(due.getDate() + 15);
  document.getElementById('deb-name').value = '';
  document.getElementById('deb-desc').value = '';
  document.getElementById('deb-original').value = '';
  document.getElementById('deb-agreed').value = '';
  document.getElementById('deb-loan-date').value = today;
  document.getElementById('deb-due-date').value = due.toISOString().split('T')[0];
  document.getElementById('deb-phone').value = '';
  document.getElementById('deb-pix').value = '';
  document.getElementById('deb-notes').value = '';
  document.getElementById('deb-profit-preview').textContent = 'Lucro previsto: R$ 0,00 (0,0%)';
  openModal('modal-debtor');
}

function openDebtorPaymentModal(debtorId) {
  const debtor = state.debtors.find((d) => d.id === debtorId);
  if (!debtor) return;
  state.activePaymentDebtorId = debtorId;
  const remaining = Math.max(0, debtor.agreedAmount - debtor.amountPaid);
  document.getElementById('pay-debtor-summary').textContent = `${debtor.debtorName} · Falta receber ${formatMoney(remaining)}`;
  document.getElementById('pay-amount').value = remaining.toFixed(2);
  document.getElementById('pay-notes').value = '';
  openModal('modal-debtor-payment');
}

// ---------------- INICIALIZAÇÃO DE EVENTOS ----------------
function setupEventListeners() {
  // Autenticação: abas login vs cadastro
  document.getElementById('auth-tab-login').addEventListener('click', () => {
    state.authMode = 'login';
    document.getElementById('auth-feedback').classList.add('hidden');
    renderAuthFormState();
  });

  document.getElementById('auth-tab-register').addEventListener('click', () => {
    state.authMode = 'register';
    document.getElementById('auth-feedback').classList.add('hidden');
    renderAuthFormState();
  });

  document.getElementById('auth-toggle-password').addEventListener('click', (e) => {
    const pwd = document.getElementById('auth-password');
    const isPwd = pwd.type === 'password';
    pwd.type = isPwd ? 'text' : 'password';
    e.target.textContent = isPwd ? 'Ocultar' : 'Exibir';
  });

  document.getElementById('auth-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('auth-name').value.trim();
    const email = document.getElementById('auth-email').value.trim();
    const password = document.getElementById('auth-password').value;
    const remember = document.getElementById('auth-remember').checked;
    const feedback = document.getElementById('auth-feedback');

    if (!email) {
      feedback.textContent = 'Informe seu e-mail.';
      feedback.classList.remove('hidden');
      return;
    }

    const users = loadJSON('finvance_registered_users', []);
    let user = users.find((u) => u.email.toLowerCase() === email.toLowerCase());

    if (state.authMode === 'register') {
      if (!name) {
        feedback.textContent = 'Informe seu nome completo.';
        feedback.classList.remove('hidden');
        return;
      }
      if (password.length < 4) {
        feedback.textContent = 'A senha deve ter no mínimo 4 caracteres.';
        feedback.classList.remove('hidden');
        return;
      }
      if (!user) {
        user = { id: `usr-${Date.now()}`, name, email, password, registeredAt: new Date().toISOString() };
        users.push(user);
        saveJSON('finvance_registered_users', users);
      }
    } else {
      if (user && user.password && user.password !== password) {
        feedback.textContent = 'Senha incorreta para este e-mail.';
        feedback.classList.remove('hidden');
        return;
      }
      if (!user) {
        const prefix = email.split('@')[0];
        user = {
          id: `usr-${Date.now()}`,
          name: prefix.charAt(0).toUpperCase() + prefix.slice(1),
          email,
          password,
          registeredAt: new Date().toISOString(),
        };
        users.push(user);
        saveJSON('finvance_registered_users', users);
      }
    }

    const sessionUser = { id: user.id, name: user.name, email: user.email, registeredAt: user.registeredAt };
    state.currentUser = sessionUser;
    if (remember) {
      saveJSON('finvance_current_user', sessionUser);
    } else {
      localStorage.removeItem('finvance_current_user');
      sessionStorage.setItem('finvance_session_user', JSON.stringify(sessionUser));
    }
    feedback.classList.add('hidden');
    renderApp();
  });

  // Navegação Sidebar e Mobile Drawer
  const sidebar = document.getElementById('sidebar');
  const backdrop = document.getElementById('sidebar-backdrop');
  const closeSidebar = () => {
    sidebar.classList.remove('open');
    backdrop.classList.add('hidden');
  };

  document.getElementById('sidebar-open-btn').addEventListener('click', () => {
    sidebar.classList.add('open');
    backdrop.classList.remove('hidden');
  });
  document.getElementById('sidebar-close-btn').addEventListener('click', closeSidebar);
  backdrop.addEventListener('click', closeSidebar);

  document.getElementById('brand-home-btn').addEventListener('click', () => {
    state.activeTab = 'dashboard';
    closeSidebar();
    renderApp();
  });

  document.getElementById('sidebar-nav').addEventListener('click', (e) => {
    const btn = e.target.closest('.nav-link');
    if (!btn) return;
    state.activeTab = btn.dataset.tab;
    closeSidebar();
    renderApp();
  });

  // Dropdowns Topbar
  const closeDropdowns = () => {
    document.getElementById('currency-menu').classList.add('hidden');
    document.getElementById('notif-menu').classList.add('hidden');
    document.getElementById('user-menu').classList.add('hidden');
  };

  document.getElementById('currency-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    const menu = document.getElementById('currency-menu');
    const wasHidden = menu.classList.contains('hidden');
    closeDropdowns();
    if (wasHidden) menu.classList.remove('hidden');
  });

  document.getElementById('currency-menu').addEventListener('click', (e) => {
    const item = e.target.closest('[data-currency]');
    if (!item) return;
    state.currentCurrency = item.dataset.currency;
    closeDropdowns();
    renderApp();
  });

  document.getElementById('theme-toggle-btn').addEventListener('click', () => {
    state.isDarkMode = !state.isDarkMode;
    persistAll();
    applyTheme();
  });

  document.getElementById('notif-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    const menu = document.getElementById('notif-menu');
    const wasHidden = menu.classList.contains('hidden');
    closeDropdowns();
    if (wasHidden) menu.classList.remove('hidden');
  });

  document.getElementById('notif-mark-all-btn').addEventListener('click', () => {
    state.notifications = state.notifications.map((n) => ({ ...n, read: true }));
    persistAll();
    renderChrome();
  });

  document.getElementById('notif-list').addEventListener('click', (e) => {
    const item = e.target.closest('[data-notif-id]');
    if (!item) return;
    state.notifications = state.notifications.map((n) => (n.id === item.dataset.notifId ? { ...n, read: true } : n));
    state.activeTab = item.dataset.notifLink || 'dashboard';
    persistAll();
    closeDropdowns();
    renderApp();
  });

  document.getElementById('user-menu-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    const menu = document.getElementById('user-menu');
    const wasHidden = menu.classList.contains('hidden');
    closeDropdowns();
    if (wasHidden) menu.classList.remove('hidden');
  });

  document.getElementById('logout-btn').addEventListener('click', () => {
    localStorage.removeItem('finvance_current_user');
    sessionStorage.removeItem('finvance_session_user');
    state.currentUser = null;
    closeDropdowns();
    renderApp();
  });

  document.getElementById('reset-data-trigger-btn').addEventListener('click', () => {
    closeDropdowns();
    openModal('modal-confirm-reset');
  });

  document.getElementById('confirm-reset-btn').addEventListener('click', () => {
    [
      'finvance_transactions',
      'finvance_investments',
      'finvance_debtors',
      'finvance_banks',
      'finvance_categories',
      'finvance_notifications',
      'finvance_current_user',
      'finvance_registered_users',
    ].forEach((k) => localStorage.removeItem(k));
    sessionStorage.removeItem('finvance_session_user');

    state.transactions = [];
    state.investments = [];
    state.debtors = [];
    state.banks = JSON.parse(JSON.stringify(INITIAL_BANKS));
    state.categories = JSON.parse(JSON.stringify(INITIAL_CATEGORIES));
    state.notifications = JSON.parse(JSON.stringify(INITIAL_NOTIFICATIONS));
    state.aiExpensesAnalysis = null;
    state.aiInvestmentsAnalysis = null;
    state.currentUser = null;
    closeModal('modal-confirm-reset');
    renderApp();
  });

  document.addEventListener('click', closeDropdowns);

  document.getElementById('open-new-tx-btn').addEventListener('click', openNewTransactionModal);

  document.getElementById('budget-alert-goto-btn').addEventListener('click', () => {
    state.activeTab = 'budgets';
    renderApp();
  });

  document.getElementById('budget-alert-dismiss-btn').addEventListener('click', () => {
    state.budgetBannerDismissed = true;
    renderChrome();
  });

  // Fechamento de modais
  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
  });
  document.querySelectorAll('.modal-overlay').forEach((overlay) => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) overlay.classList.add('hidden');
    });
  });

  // Form Novo Lançamento
  document.querySelectorAll('#tx-form [data-tx-type]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.txModalType = btn.dataset.txType;
      document.querySelectorAll('#tx-form [data-tx-type]').forEach((b) => b.classList.toggle('active', b === btn));
    });
  });

  document.getElementById('tx-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const amount = parseFloat(document.getElementById('tx-amount').value);
    if (!amount || amount <= 0) return;
    const desc = document.getElementById('tx-description').value.trim();
    addTransaction({
      description: desc || (state.txModalType === 'receita' ? 'Receita' : 'Despesa'),
      amount,
      type: state.txModalType,
      category: document.getElementById('tx-category').value,
      date: document.getElementById('tx-date').value || todayISO(),
      paymentMethod: document.getElementById('tx-method').value,
      bankId: document.getElementById('tx-bank').value,
      notes: document.getElementById('tx-notes').value.trim() || undefined,
    });
    closeModal('modal-transaction');
    showToast('Lançamento salvo com sucesso.');
  });

  // Form Novo Ativo
  document.getElementById('inv-presets').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-preset-idx]');
    if (!btn) return;
    const p = POPULAR_ASSET_PRESETS[Number(btn.dataset.presetIdx)];
    if (!p) return;
    document.getElementById('inv-ticker').value = p.ticker;
    document.getElementById('inv-name').value = p.name;
    document.getElementById('inv-type').value = p.type;
    document.getElementById('inv-sector').value = p.sector;
    document.getElementById('inv-avg').value = String(p.price);
  });

  document.getElementById('inv-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const ticker = document.getElementById('inv-ticker').value.trim().toUpperCase();
    const qty = parseFloat(document.getElementById('inv-qty').value);
    const avg = parseFloat(document.getElementById('inv-avg').value);
    if (!ticker || !qty || !avg) return;

    const type = document.getElementById('inv-type').value;
    const preset = POPULAR_ASSET_PRESETS.find((p) => p.ticker === ticker);
    state.investments.unshift({
      id: `inv-${Date.now()}`,
      ticker,
      name: document.getElementById('inv-name').value.trim() || ticker,
      type,
      quantity: qty,
      averagePrice: avg,
      currentPrice: preset ? preset.price : avg,
      change24h: 0,
      dy12m: type === 'FII' ? 11.2 : type === 'Ação' ? 8.0 : 0,
      sector: document.getElementById('inv-sector').value.trim() || 'Geral',
      broker: document.getElementById('inv-broker').value.trim() || 'Corretora',
    });
    persistAll();
    closeModal('modal-investment');
    renderApp();
    showToast(`${ticker} adicionado à sua carteira.`);
  });

  // Form Novo Devedor + prévia de lucro
  const updateProfitPreview = () => {
    const orig = parseFloat(document.getElementById('deb-original').value) || 0;
    const agreed = parseFloat(document.getElementById('deb-agreed').value) || orig;
    const profit = Math.max(0, agreed - orig);
    const pct = orig > 0 ? (profit / orig) * 100 : 0;
    document.getElementById('deb-profit-preview').textContent = `Lucro previsto: ${formatMoney(profit)} (${pct.toFixed(1)}%)`;
  };
  document.getElementById('deb-original').addEventListener('input', updateProfitPreview);
  document.getElementById('deb-agreed').addEventListener('input', updateProfitPreview);

  document.getElementById('deb-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const orig = parseFloat(document.getElementById('deb-original').value);
    const agreed = parseFloat(document.getElementById('deb-agreed').value) || orig;
    const name = document.getElementById('deb-name').value.trim();
    if (!name || !orig || orig <= 0) return;

    const dueDate = document.getElementById('deb-due-date').value || todayISO();
    const status = dueDate < todayISO() ? 'atrasado' : 'pendente';

    state.debtors.unshift({
      id: `deb-${Date.now()}`,
      debtorName: name,
      description: document.getElementById('deb-desc').value.trim() || 'Empréstimo Pessoal',
      originalAmount: orig,
      agreedAmount: agreed,
      amountPaid: 0,
      loanDate: document.getElementById('deb-loan-date').value || todayISO(),
      dueDate,
      status,
      phone: document.getElementById('deb-phone').value.trim(),
      pixKey: document.getElementById('deb-pix').value.trim(),
      notes: document.getElementById('deb-notes').value.trim(),
      paymentHistory: [],
    });

    addNotification('Novo Registro a Receber', `${name} adicionado: ${formatMoney(agreed)}.`, 'info', 'debtors');
    persistAll();
    closeModal('modal-debtor');
    renderApp();
    showToast('Devedor cadastrado.');
  });

  // Form Pagamento de Devedor
  document.getElementById('pay-fill-all-btn').addEventListener('click', () => {
    const d = state.debtors.find((x) => x.id === state.activePaymentDebtorId);
    if (!d) return;
    document.getElementById('pay-amount').value = Math.max(0, d.agreedAmount - d.amountPaid).toFixed(2);
  });

  document.getElementById('pay-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const amount = parseFloat(document.getElementById('pay-amount').value);
    if (!amount || amount <= 0 || !state.activePaymentDebtorId) return;
    recordDebtorPayment(
      state.activePaymentDebtorId,
      amount,
      document.getElementById('pay-method').value,
      document.getElementById('pay-notes').value.trim()
    );
    state.activePaymentDebtorId = null;
    closeModal('modal-debtor-payment');
    showToast('Pagamento registrado e adicionado às receitas.');
  });

  // Delegação de eventos para o conteúdo dinâmico (#main-content)
  const main = document.getElementById('main-content');

  main.addEventListener('click', async (e) => {
    const target = e.target;

    const gotoBtn = target.closest('[data-goto-tab]');
    if (gotoBtn) {
      state.activeTab = gotoBtn.dataset.gotoTab;
      renderApp();
      return;
    }

    const actionBtn = target.closest('[data-action]');
    if (actionBtn) {
      const act = actionBtn.dataset.action;
      if (act === 'open-new-tx') openNewTransactionModal();
      if (act === 'open-new-inv') openNewInvestmentModal();
      if (act === 'open-new-debtor') openNewDebtorModal();
      if (act === 'sync-inv10') syncInvestidor10();
      if (act === 'print-report') window.print();
      if (act === 'export-csv') exportTransactionsCSV();
      if (act === 'run-ai-expenses') runAIExpenses();
      if (act === 'run-ai-investments') runAIInvestments();
      return;
    }

    const delTx = target.closest('[data-delete-tx]');
    if (delTx) {
      state.transactions = state.transactions.filter((t) => t.id !== delTx.dataset.deleteTx);
      persistAll();
      renderApp();
      return;
    }

    const editBudget = target.closest('[data-edit-budget]');
    if (editBudget) {
      state.editingBudgetCat = editBudget.dataset.editBudget;
      renderApp();
      return;
    }

    const saveBudget = target.closest('[data-save-budget]');
    if (saveBudget) {
      const catName = saveBudget.dataset.saveBudget;
      const val = parseFloat(document.getElementById('budget-limit-input')?.value);
      if (!isNaN(val) && val >= 0) {
        state.categories = state.categories.map((c) => (c.category === catName ? { ...c, monthlyLimit: val } : c));
        persistAll();
      }
      state.editingBudgetCat = null;
      renderApp();
      return;
    }

    const invFilter = target.closest('[data-inv-filter]');
    if (invFilter) {
      state.invFilterType = invFilter.dataset.invFilter;
      renderApp();
      return;
    }

    const delInv = target.closest('[data-delete-inv]');
    if (delInv) {
      state.investments = state.investments.filter((i) => i.id !== delInv.dataset.deleteInv);
      persistAll();
      renderApp();
      return;
    }

    const debFilter = target.closest('[data-debtor-filter]');
    if (debFilter) {
      state.debtorFilter = debFilter.dataset.debtorFilter;
      renderApp();
      return;
    }

    const openPay = target.closest('[data-open-pay]');
    if (openPay) {
      openDebtorPaymentModal(openPay.dataset.openPay);
      return;
    }

    const delDebtor = target.closest('[data-delete-debtor]');
    if (delDebtor) {
      state.debtors = state.debtors.filter((d) => d.id !== delDebtor.dataset.deleteDebtor);
      persistAll();
      renderApp();
      return;
    }

    const toggleBank = target.closest('[data-toggle-bank]');
    if (toggleBank) {
      const bId = toggleBank.dataset.toggleBank;
      const bank = state.banks.find((b) => b.id === bId);
      if (!bank) return;
      if (!bank.connected) {
        state.connectingBankId = bId;
        renderApp();
        await new Promise((r) => setTimeout(r, 800));
        state.connectingBankId = null;
      }
      state.banks = state.banks.map((b) => {
        if (b.id !== bId) return b;
        const next = !b.connected;
        return {
          ...b,
          connected: next,
          accountNumber: next ? b.accountNumber || `${Math.floor(10000 + Math.random() * 89999)}-${Math.floor(Math.random() * 9)}` : '',
          balance: next ? b.balance : 0,
          lastSync: next ? new Date().toISOString() : null,
        };
      });
      persistAll();
      renderApp();
      return;
    }

    const editBank = target.closest('[data-edit-bank]');
    if (editBank) {
      state.editingBankId = editBank.dataset.editBank;
      renderApp();
      return;
    }

    const saveBank = target.closest('[data-save-bank]');
    if (saveBank) {
      const bId = saveBank.dataset.saveBank;
      const val = parseFloat(document.getElementById('bank-balance-input')?.value);
      if (!isNaN(val)) {
        state.banks = state.banks.map((b) => (b.id === bId ? { ...b, balance: val, lastSync: new Date().toISOString() } : b));
        persistAll();
      }
      state.editingBankId = null;
      renderApp();
      return;
    }

    const syncBank = target.closest('[data-sync-bank]');
    if (syncBank) {
      const bId = syncBank.dataset.syncBank;
      state.syncingBankId = bId;
      renderApp();
      await new Promise((r) => setTimeout(r, 900));
      state.syncingBankId = null;
      state.banks = state.banks.map((b) => (b.id === bId ? { ...b, lastSync: new Date().toISOString() } : b));
      persistAll();
      renderApp();
      showToast('Conta bancária sincronizada via Open Finance.');
      return;
    }

    const importBank = target.closest('[data-import-bank]');
    if (importBank) {
      const bId = importBank.dataset.importBank;
      const bank = state.banks.find((b) => b.id === bId);
      if (!bank) return;
      addTransaction({
        description: `Compra Débito (${bank.name})`,
        amount: 85.0,
        type: 'despesa',
        category: 'Alimentação',
        date: todayISO(),
        paymentMethod: 'Cartão de Débito',
        bankId: bank.id,
      });
      showToast(`Lançamento importado de ${bank.name}.`);
      return;
    }

    const aiTab = target.closest('[data-ai-tab]');
    if (aiTab) {
      state.aiSubTab = aiTab.dataset.aiTab;
      renderApp();
      return;
    }
  });

  main.addEventListener('input', (e) => {
    const t = e.target;
    if (t.id === 'tx-filter-search') {
      state.txFilters.search = t.value;
      renderApp();
      document.getElementById('tx-filter-search')?.focus();
    } else if (t.id === 'inv-search-input') {
      state.invSearch = t.value;
      renderApp();
      document.getElementById('inv-search-input')?.focus();
    } else if (t.id === 'debtor-search-input') {
      state.debtorSearch = t.value;
      renderApp();
      document.getElementById('debtor-search-input')?.focus();
    } else if (t.id === 'sim-aporte-input') {
      state.simulatorAporte = Number(t.value) || 0;
      const totalInvested = state.investments.reduce((s, inv) => s + inv.quantity * inv.currentPrice, 0);
      const monthlyRate = Math.pow(1.105, 1 / 12) - 1;
      const futureVal = (months) => {
        let v = totalInvested;
        for (let i = 0; i < months; i++) v = v * (1 + monthlyRate) + state.simulatorAporte;
        return v;
      };
      const grid = document.getElementById('sim-results-grid');
      if (grid) {
        const p1 = futureVal(12);
        const p3 = futureVal(36);
        const p5 = futureVal(60);
        grid.innerHTML = `
          <div><span class="kpi-label">Em 1 Ano</span><div class="kpi-value positive">${formatMoney(p1)}</div></div>
          <div><span class="kpi-label">Em 3 Anos</span><div class="kpi-value positive">${formatMoney(p3)}</div><div class="kpi-meta num">Renda passiva ~${formatMoney((p3 * 0.09) / 12)}/mês</div></div>
          <div><span class="kpi-label">Em 5 Anos</span><div class="kpi-value positive">${formatMoney(p5)}</div><div class="kpi-meta num">Renda passiva ~${formatMoney((p5 * 0.09) / 12)}/mês</div></div>
        `;
      }
    }
  });

  main.addEventListener('change', (e) => {
    const t = e.target;
    if (t.id === 'tx-filter-type') {
      state.txFilters.type = t.value;
      renderApp();
    } else if (t.id === 'tx-filter-category') {
      state.txFilters.category = t.value;
      renderApp();
    } else if (t.id === 'tx-filter-bank') {
      state.txFilters.bank = t.value;
      renderApp();
    }
  });

  main.addEventListener('submit', async (e) => {
    if (e.target.id === 'ai-chat-form') {
      e.preventDefault();
      const input = document.getElementById('ai-chat-input');
      const msg = input?.value.trim();
      if (!msg || state.isSendingChat) return;

      const time = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
      state.chatMessages.push({ sender: 'user', text: msg, time });
      state.isSendingChat = true;
      renderApp();

      try {
        const data = await callGeminiEndpoint('./api/gemini/chat', {
          messages: [{ content: msg }],
          context: {
            totalPortfolioAssets: state.investments.length,
            currency: state.currentCurrency,
            totalTransactions: state.transactions.length,
          },
        });
        state.chatMessages.push({
          sender: 'assistant',
          text: data.reply || 'Pronto para ajudar com suas finanças!',
          time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
        });
      } catch (err) {
        state.chatMessages.push({
          sender: 'assistant',
          text: `Aviso: ${err.message}`,
          time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
        });
      } finally {
        state.isSendingChat = false;
        renderApp();
        const box = document.getElementById('chat-messages-box');
        if (box) box.scrollTop = box.scrollHeight;
      }
    }
  });
}

async function callGeminiEndpoint(endpoint, payload) {
  let res;
  try {
    res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new Error(
      'Servidor Express indisponível neste endereço. Para usar a IA Gemini, execute o app via servidor Node/Express.'
    );
  }

  const contentType = res.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    throw new Error(
      'A IA Gemini requer o servidor Node/Express ativo (não disponível em hospedagem estática no GitHub Pages).'
    );
  }

  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Erro ao consultar o servidor Gemini.');
  return data;
}

async function runAIExpenses() {
  state.isLoadingAiExpenses = true;
  state.aiExpensesError = '';
  renderApp();
  try {
    const monthPrefix = currentMonthPrefix();
    const expenses = state.transactions.filter((t) => t.type === 'despesa' && t.date.startsWith(monthPrefix));
    const income = state.transactions
      .filter((t) => t.type === 'receita' && t.date.startsWith(monthPrefix))
      .reduce((s, t) => s + t.amount, 0);

    state.aiExpensesAnalysis = await callGeminiEndpoint('./api/gemini/analyze-expenses', {
      income,
      expenses,
      budgets: state.categories,
      month: monthPrefix,
    });
  } catch (err) {
    state.aiExpensesError = err.message;
  } finally {
    state.isLoadingAiExpenses = false;
    renderApp();
  }
}

async function runAIInvestments() {
  state.isLoadingAiInvestments = true;
  state.aiInvestmentsError = '';
  renderApp();
  try {
    state.aiInvestmentsAnalysis = await callGeminiEndpoint('./api/gemini/analyze-investments', {
      portfolio: state.investments,
    });
  } catch (err) {
    state.aiInvestmentsError = err.message;
  } finally {
    state.isLoadingAiInvestments = false;
    renderApp();
  }
}

function exportTransactionsCSV() {
  const headers = 'ID,Data,Descrição,Tipo,Categoria,Valor (R$),Forma de Pagamento,Conta\n';
  const rows = state.transactions
    .map(
      (t) =>
        `"${t.id}","${t.date}","${String(t.description).replace(/"/g, '""')}","${t.type}","${t.category}","${t.amount.toFixed(2)}","${t.paymentMethod}","${t.bankId}"`
    )
    .join('\n');
  const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `finvance_extrato_${todayISO()}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

setupEventListeners();
renderApp();
