document.addEventListener('DOMContentLoaded', function() {
    // Cores padrão para os gráficos
    const CORES_PRIMARIAS = [
        'rgb(59, 130, 246)',  // blue-500
        'rgb(16, 185, 129)',  // emerald-500
        'rgb(245, 158, 11)',  // amber-500
        'rgb(147, 51, 234)',  // violet-600
        'rgb(244, 63, 94)',   // rose-500
        'rgb(6, 182, 212)'    // cyan-500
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

    // --- 1. Gráfico de Linhas: Vendas Anuais ---
    const vendasAnuaisData = {
        labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'],
        datasets: [{
            label: 'Receita (R$ Milhares)',
            data: [20, 25, 35, 30, 45, 50, 65, 60, 70, 75, 80, 95],
            fill: false,
            borderColor: CORES_PRIMARIAS[0],
            tension: 0.1,
            pointBackgroundColor: CORES_PRIMARIAS[0]
        }]
    };

    criarGrafico('vendasAnuaisChart', 'line', vendasAnuaisData, {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            y: {
                beginAtZero: true
            }
        }
    });

    // --- 2. Gráfico de Barras Verticais: Desempenho por Vendedor ---
    const desempenhoVendedorData = {
        labels: ['Ana', 'Bruno', 'Carla', 'Daniela', 'Eduardo'],
        datasets: [{
            label: 'Total de Vendas (Unidades)',
            data: [150, 180, 120, 210, 165],
            backgroundColor: [
                CORES_PRIMARIAS[1], CORES_PRIMARIAS[1], CORES_PRIMARIAS[1], CORES_PRIMARIAS[1], CORES_PRIMARIAS[1]
            ],
            // Usando uma cor mais escura para a borda
            borderColor: [
                'rgb(4, 120, 87)', 'rgb(4, 120, 87)', 'rgb(4, 120, 87)', 'rgb(4, 120, 87)', 'rgb(4, 120, 87)'
            ],
            borderWidth: 1
        }]
    };

    criarGrafico('desempenhoVendedorChart', 'bar', desempenhoVendedorData, {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            y: {
                beginAtZero: true
            }
        }
    });

    // --- 3. Gráfico de Rosca: Market Share por Região ---
    const marketShareData = {
        labels: ['Sudeste', 'Sul', 'Nordeste', 'Centro-Oeste', 'Norte'],
        datasets: [{
            label: 'Market Share (%)',
            data: [45, 25, 15, 10, 5],
            backgroundColor: [
                CORES_PRIMARIAS[2], '#3B82F6', '#F97316', '#10B981', '#6366F1'
            ],
            hoverOffset: 4
        }]
    };

    criarGrafico('marketShareChart', 'doughnut', marketShareData, {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom',
            }
        }
    });

    // --- 4. Gráfico de Barras Horizontais: Top 5 Produtos ---
    const topProdutosData = {
        labels: ['Produto A', 'Produto B', 'Produto C', 'Produto D', 'Produto E'],
        datasets: [{
            label: 'Lucro (R$ Mil)',
            data: [50, 42, 38, 30, 25],
            backgroundColor: CORES_PRIMARIAS[3],
            borderColor: 'rgb(109, 40, 217)',
            borderWidth: 1
        }]
    };

    criarGrafico('topProdutosChart', 'bar', topProdutosData, {
        responsive: true,
        maintainAspectRatio: false,
        indexAxis: 'y', // Define o eixo como horizontal
        scales: {
            x: {
                beginAtZero: true
            }
        }
    });

    // --- 5. Gráfico de Pizza: Distribuição de Clientes ---
    const distribuicaoClientesData = {
        labels: ['Pequenas Empresas', 'Médias Empresas', 'Grandes Empresas'],
        datasets: [{
            label: 'Clientes',
            data: [60, 30, 10],
            backgroundColor: [
                CORES_PRIMARIAS[4], '#FBBF24', '#0EA5E9'
            ],
            hoverOffset: 4
        }]
    };

    criarGrafico('distribuicaoClientesChart', 'pie', distribuicaoClientesData, {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom',
            }
        }
    });

    // --- 6. Gráfico de Pontos (Scatter): Satisfação do Cliente vs. Gasto Médio ---
    const satisfacaoGastoData = {
        datasets: [{
            label: 'Clientes',
            data: [{x: 8.5, y: 500}, {x: 6.2, y: 120}, {x: 9.5, y: 900}, {x: 7.0, y: 350}, {x: 5.5, y: 80}, {x: 8.0, y: 650}],
            backgroundColor: CORES_PRIMARIAS[5],
            borderColor: 'rgb(8, 145, 178)',
            pointRadius: 6
        }]
    };

    criarGrafico('satisfacaoGastoChart', 'scatter', satisfacaoGastoData, {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            x: {
                type: 'linear',
                position: 'bottom',
                title: {
                    display: true,
                    text: 'Satisfação (0-10)'
                },
                min: 4,
                max: 10
            },
            y: {
                title: {
                    display: true,
                    text: 'Gasto Médio (R$)'
                },
                beginAtZero: true
            }
        }
    });
    
    // Incluir o script de navegação lateral (copiado de landpage.html)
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

    // Garante que o menu "Relatórios > Vendas" fique ativo na página vendas.html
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