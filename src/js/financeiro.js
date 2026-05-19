document.addEventListener('DOMContentLoaded', function() {
    // Cores padrão para os gráficos
    const CORES_PRIMARIAS = [
        'rgb(59, 130, 246)',  // blue-500
        'rgb(16, 185, 129)',  // emerald-500
        'rgb(245, 158, 11)',  // amber-500
        'rgb(147, 51, 234)',  // violet-600
        'rgb(244, 63, 94)',   // rose-500
        'rgb(6, 182, 212)',   // cyan-500
        'rgb(107, 114, 128)'  // gray-500
    ];

    // Função auxiliar para criar e renderizar um gráfico
    function criarGrafico(ctxId, type, data, options) {
        const ctx = document.getElementById(ctxId);
        if (ctx) {
            new Chart(ctx, {
                type: type,
                data: data,
                options: options
            });
        }
    }

    // --- 1. Gráfico de Linhas: Fluxo de Caixa Mensal (Receita e Despesa) ---
    const fluxoCaixaData = {
        labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'],
        datasets: [
            {
                label: 'Receita (R$ Mil)',
                data: [50, 65, 70, 80, 75, 90, 100, 95, 110, 105, 120, 130],
                fill: false,
                borderColor: CORES_PRIMARIAS[1], // Verde
                tension: 0.3,
                pointBackgroundColor: CORES_PRIMARIAS[1]
            },
            {
                label: 'Despesa (R$ Mil)',
                data: [35, 40, 45, 50, 48, 55, 60, 58, 65, 70, 75, 80],
                fill: false,
                borderColor: CORES_PRIMARIAS[4], // Vermelho
                tension: 0.3,
                pointBackgroundColor: CORES_PRIMARIAS[4]
            }
        ]
    };

    criarGrafico('fluxoCaixaChart', 'line', fluxoCaixaData, {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            y: {
                beginAtZero: true
            }
        }
    });

    // --- 2. Gráfico de Barras Verticais: Orçamento vs. Realizado (Por Trimestre) ---
    const orcamentoRealizadoData = {
        labels: ['Q1', 'Q2', 'Q3', 'Q4'],
        datasets: [
            {
                label: 'Orçado',
                data: [200, 220, 250, 280],
                backgroundColor: CORES_PRIMARIAS[0], // Azul
                stack: 'stack0'
            },
            {
                label: 'Realizado',
                data: [210, 215, 240, 290],
                backgroundColor: CORES_PRIMARIAS[1], // Verde
                stack: 'stack0'
            }
        ]
    };

    criarGrafico('orcamentoRealizadoChart', 'bar', orcamentoRealizadoData, {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            y: {
                beginAtZero: true
            }
        }
    });

    // --- 3. Gráfico de Dispersão (Scatter Plot): Análise Risco vs. Retorno ---
    const riscoRetornoData = {
        datasets: [
            {
                label: 'Investimentos',
                data: [
                    {x: 5, y: 12, label: 'Fundo A (Alto Retorno)'},
                    {x: 2, y: 5, label: 'CDB (Baixo Risco)'},
                    {x: 3.5, y: 8, label: 'Ações B'},
                    {x: 7, y: 10, label: 'Startup C (Alto Risco)'},
                    {x: 1, y: 2, label: 'Poupança'}
                ],
                backgroundColor: CORES_PRIMARIAS[3], // Roxo
                pointRadius: 8
            }
        ]
    };

    const riscoRetornoOptions = {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            x: {
                type: 'linear',
                position: 'bottom',
                title: {
                    display: true,
                    text: 'Volatilidade Anual (%)'
                },
                min: 0,
                max: 8
            },
            y: {
                title: {
                    display: true,
                    text: 'Retorno Anual (%)'
                },
                beginAtZero: true
            }
        },
        plugins: {
            tooltip: {
                callbacks: {
                    label: function(context) {
                        const dataPoint = context.dataset.data[context.dataIndex];
                        return `${dataPoint.label || 'Ponto'}: Risco ${dataPoint.x}%, Retorno ${dataPoint.y}%`;
                    }
                }
            }
        }
    };

    criarGrafico('riscoRetornoChart', 'scatter', riscoRetornoData, riscoRetornoOptions);

    // --- 4. Gráfico de Donut: Distribuição de Despesas ---
    const distribuicaoDespesasData = {
        labels: ['Salários', 'Marketing', 'Aluguel/Infra', 'Impostos', 'Outros'],
        datasets: [{
            label: 'Despesas (%)',
            data: [45, 15, 10, 15, 15],
            backgroundColor: [
                '#DC2626', // Vermelho (Salários)
                '#FB923C', // Laranja
                '#3B82F6', // Azul
                '#6B7280', // Cinza
                '#10B981'  // Verde
            ],
            hoverOffset: 4
        }]
    };

    criarGrafico('distribuicaoDespesasChart', 'doughnut', distribuicaoDespesasData, {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom',
            }
        }
    });
    
    // --- 5. Gráfico de Pizza: Origem da Receita ---
    const origemReceitaData = {
        labels: ['Vendas de Produtos', 'Serviços Recorrentes', 'Licenciamento'],
        datasets: [{
            label: 'Receita (%)',
            data: [60, 30, 10],
            backgroundColor: [
                CORES_PRIMARIAS[2], // Amarelo
                CORES_PRIMARIAS[0], // Azul
                CORES_PRIMARIAS[5]  // Cyan
            ],
            hoverOffset: 4
        }]
    };

    criarGrafico('origemReceitaChart', 'pie', origemReceitaData, {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'right',
            }
        }
    });

    
    // Incluir o script de navegação lateral (copiado de landpage.html e vendas.html)
    // Este código é essencial para o funcionamento do menu em telas móveis e submenus.
    const sidebar = document.getElementById('sidebar');
    const menuToggle = document.getElementById('menu-toggle');
    const menuCloseToggle = document.getElementById('menu-close-toggle');
    const menuButtons = document.querySelectorAll('.menu-btn');
    const menuItems = document.querySelectorAll('.menu-item');

    // Toggle para o menu principal (mobile)
    if(menuToggle && menuCloseToggle && sidebar) {
        menuToggle.addEventListener('click', () => {
            sidebar.classList.remove('-translate-x-full');
        });
        menuCloseToggle.addEventListener('click', () => {
            sidebar.classList.add('-translate-x-full');
        });
    }

    // Toggle para os submenus
    menuButtons.forEach(button => {
        button.addEventListener('click', () => {
            const submenuId = button.getAttribute('aria-controls');
            const submenu = document.getElementById(submenuId);
            const isExpanded = button.getAttribute('aria-expanded') === 'true' || false;
            
            // Fecha todos os outros submenus e remove a classe ativa
            menuItems.forEach(item => {
                const itemButton = item.querySelector('.menu-btn');
                const itemSubmenu = item.querySelector('.submenu-content');

                if (itemButton !== button) {
                    itemButton.setAttribute('aria-expanded', 'false');
                    itemButton.querySelector('svg:last-child').classList.remove('rotate-180');
                    if(itemSubmenu) {
                        itemSubmenu.classList.add('hidden');
                        itemSubmenu.classList.remove('block');
                    }
                    itemButton.classList.remove('bg-gray-700', 'text-white');
                    itemButton.classList.add('text-gray-300', 'hover:bg-gray-700');
                    item.classList.remove('active-menu');
                }
            });

            // Alterna o submenu clicado
            button.setAttribute('aria-expanded', !isExpanded);
            button.querySelector('svg:last-child').classList.toggle('rotate-180');
            button.classList.toggle('bg-gray-700', !isExpanded);
            button.classList.toggle('text-white', !isExpanded);
            button.classList.toggle('text-gray-300', isExpanded);
            button.classList.toggle('hover:bg-gray-700', isExpanded);
            button.closest('.menu-item').classList.toggle('active-menu', !isExpanded);

            if (submenu) {
                submenu.classList.toggle('hidden');
                submenu.classList.toggle('block');
            }
        });
    });

    // Garante que o menu "Relatórios > Financeiro" fique ativo na página financeiro.html
    const relatoriosMenuItem = document.querySelector('.active-menu');
    if (relatoriosMenuItem) {
        const relatoriosButton = relatoriosMenuItem.querySelector('.menu-btn');
        relatoriosButton.setAttribute('aria-expanded', 'true');
        relatoriosButton.querySelector('svg:last-child').classList.add('rotate-180');
        const relatoriosSubmenu = document.getElementById('submenu-3');
        if (relatoriosSubmenu) {
            relatoriosSubmenu.classList.remove('hidden');
            relatoriosSubmenu.classList.add('block');
        }
    }

});