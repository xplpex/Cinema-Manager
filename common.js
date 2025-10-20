// Funções utilitárias comuns para o sistema de cinema

// Função para salvar dados no localStorage
function salvarDados(chave, dados) {
    try {
        localStorage.setItem(chave, JSON.stringify(dados));
        return true;
    } catch (error) {
        console.error('Erro ao salvar dados:', error);
        return false;
    }
}

// Alias para compatibilidade
function saveData(chave, dados) {
    return salvarDados(chave, dados);
}

// Função para carregar dados do localStorage
function carregarDados(chave) {
    try {
        const dados = localStorage.getItem(chave);
        return dados ? JSON.parse(dados) : [];
    } catch (error) {
        console.error('Erro ao carregar dados:', error);
        return [];
    }
}

// Alias para compatibilidade
function loadData(chave) {
    return carregarDados(chave);
}

// Função para gerar ID único
function gerarId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// Função para formatar data
function formatarData(data) {
    return new Date(data).toLocaleString('pt-BR');
}

// Função para formatar moeda
function formatarMoeda(valor) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(valor);
}

// Função para validar CPF (básica)
function validarCPF(cpf) {
    cpf = cpf.replace(/[^\d]/g, '');
    return cpf.length === 11;
}

// Função para mostrar alerta
function mostrarAlerta(mensagem, tipo = 'info') {
    // Remove alertas existentes
    const alertasExistentes = document.querySelectorAll('.alert');
    alertasExistentes.forEach(alerta => alerta.remove());

    // Cria novo alerta
    const alerta = document.createElement('div');
    alerta.className = `alert alert-${tipo} fade-in`;
    alerta.textContent = mensagem;

    // Adiciona o alerta no topo da página
    const container = document.querySelector('.container') || document.body;
    container.insertBefore(alerta, container.firstChild);

    // Remove o alerta após 5 segundos
    setTimeout(() => {
        if (alerta.parentNode) {
            alerta.remove();
        }
    }, 5000);
}

// Função para popular select com opções
function popularSelect(selectId, opcoes, valorPadrao = '') {
    const select = document.getElementById(selectId);
    if (!select) return;

    // Limpa opções existentes
    select.innerHTML = '<option value="">Selecione...</option>';

    // Adiciona novas opções
    opcoes.forEach(opcao => {
        const option = document.createElement('option');
        option.value = opcao.value || opcao.id || opcao;
        option.textContent = opcao.text || opcao.nome || opcao.titulo || opcao;
        if (option.value === valorPadrao) {
            option.selected = true;
        }
        select.appendChild(option);
    });
}

// Função para validar formulário
function validarFormulario(formId) {
    const form = document.getElementById(formId);
    if (!form) return false;

    const campos = form.querySelectorAll('[required]');
    let valido = true;

    campos.forEach(campo => {
        if (!campo.value.trim()) {
            campo.style.borderColor = '#dc3545';
            valido = false;
        } else {
            campo.style.borderColor = '#e9ecef';
        }
    });

    return valido;
}

// Função para limpar formulário
function limparFormulario(formId) {
    const form = document.getElementById(formId);
    if (form) {
        form.reset();
        // Remove estilos de erro
        const campos = form.querySelectorAll('.form-control');
        campos.forEach(campo => {
            campo.style.borderColor = '#e9ecef';
        });
    }
}

// Função para obter parâmetros da URL
function obterParametroURL(nome) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(nome);
}

// Função para redirecionar com parâmetros
function redirecionarCom(url, parametros = {}) {
    const urlObj = new URL(url, window.location.origin);
    Object.keys(parametros).forEach(chave => {
        urlObj.searchParams.set(chave, parametros[chave]);
    });
    window.location.href = urlObj.toString();
}

// Função para destacar link ativo na navegação
function destacarLinkAtivo() {
    const links = document.querySelectorAll('.nav-link');
    const paginaAtual = window.location.pathname.split('/').pop() || 'index.html';

    links.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === paginaAtual) {
            link.classList.add('active');
        }
    });
}

// Função para criar elemento com classes e conteúdo
function criarElemento(tag, classes = '', conteudo = '') {
    const elemento = document.createElement(tag);
    if (classes) elemento.className = classes;
    if (conteudo) elemento.textContent = conteudo;
    return elemento;
}

// Função para confirmar ação
function confirmarAcao(mensagem) {
    return confirm(mensagem);
}

// Inicialização quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', function() {
    destacarLinkAtivo();
    resetIfRequested();
    
    // Adiciona animação fade-in aos elementos principais
    const elementos = document.querySelectorAll('.container > *');
    elementos.forEach((elemento, index) => {
        setTimeout(() => {
            elemento.classList.add('fade-in');
        }, index * 100);
    });
});

// Função para buscar dados relacionados
function buscarFilmePorId(id) {
    const filmes = carregarDados('filmes');
    return filmes.find(filme => filme.id === id);
}

function buscarSalaPorId(id) {
    const salas = carregarDados('salas');
    return salas.find(sala => sala.id === id);
}

function buscarSessaoPorId(id) {
    const sessoes = carregarDados('sessoes');
    return sessoes.find(sessao => sessao.id === id);
}

// Função para verificar disponibilidade de assento
function verificarAssentoDisponivel(sessaoId, assento) {
    const ingressos = carregarDados('ingressos');
    return !ingressos.some(ingresso => 
        ingresso.sessaoId === sessaoId && 
        ingresso.assento.toLowerCase() === assento.toLowerCase()
    );
}

// === Reset de dados ===
function resetAllData() {
    try {
        localStorage.clear();
    } catch (e) {
        console.error('Erro ao limpar dados:', e);
    }
}

function resetIfRequested() {
    try {
        const params = new URLSearchParams(window.location.search);
        if (params.get('reset') === '1') {
            resetAllData();
            mostrarAlerta('Histórico de cadastros apagado com sucesso.', 'success');
        }
    } catch (e) {
        console.error('Erro ao verificar reset:', e);
    }
}

// Aliases para compatibilidade com outras páginas
function findMovieById(id) {
    return buscarFilmePorId(id);
}

function findRoomById(id) {
    return buscarSalaPorId(id);
}

function findSessionById(id) {
    return buscarSessaoPorId(id);
}

function formatDate(data) {
    return formatarData(data);
}

function formatCurrency(valor) {
    return formatarMoeda(valor);
}

function generateId() {
    return gerarId();
}

function validateCPF(cpf) {
    return validarCPF(cpf);
}

function showAlert(mensagem, tipo = 'info') {
    return mostrarAlerta(mensagem, tipo);
}

function highlightActiveNav() {
    const currentPage = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.nav-link, .navbar a');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });
}

function getUrlParams() {
    const params = {};
    const urlParams = new URLSearchParams(window.location.search);
    for (const [key, value] of urlParams) {
        params[key] = value;
    }
    return params;
}

function redirect(url) {
    window.location.href = url;
}

function isValidDate(dateString) {
    const date = new Date(dateString);
    return date instanceof Date && !isNaN(date);
}

function isSeatAvailable(sessionId, seat) {
    return verificarAssentoDisponivel(sessionId, seat);
}