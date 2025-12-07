function initCharts() {
            // Industry Chart
            const industryCtx = document.getElementById('industryChart').getContext('2d');
            new Chart(industryCtx, {
                type: 'doughnut',
                data: {
                    labels: ['Energy', 'Manufacturing', 'Transport', 'Agriculture', 'Others'],
                    datasets: [{
                        data: [27.5, 8.2, 4.1, 2.1, 0.6],
                        backgroundColor: ['#667eea', '#764ba2', '#f093fb', '#4facfe', '#43e97b'],
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { position: 'bottom' } }
                }
            });

            // Sector Chart
            const sectorCtx = document.getElementById('sectorChart').getContext('2d');
            new Chart(sectorCtx, {
                type: 'bar',
                data: {
                    labels: ['Industrial', 'Residential', 'Commercial', 'Transportation'],
                    datasets: [{
                        label: 'Emissions (Gt CO₂)',
                        data: [15, 12, 8, 7],
                        backgroundColor: '#667eea'
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: { y: { beginAtZero: true } },
                    plugins: { legend: { display: false } }
                }
            });

            // Trend Chart
            const trendCtx = document.getElementById('trendChart').getContext('2d');
            new Chart(trendCtx, {
                type: 'line',
                data: {
                    labels: ['2018', '2019', '2020', '2021', '2022', '2023'],
                    datasets: [{
                        label: 'CO₂ Emissions (Gt)',
                        data: [38.5, 39.2, 37.8, 39.5, 41.2, 42.5],
                        borderColor: '#667eea',
                        backgroundColor: 'rgba(102, 126, 234, 0.1)',
                        tension: 0.4,
                        fill: true
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { display: false } }
                }
            });
        }

        // Chat Functionality
        const knowledgeBase = {
            'emissions': 'Global CO₂ emissions are currently at 42.5 billion metric tons annually, primarily from energy production, industrial processes, and transportation.',
            'energy': 'The energy sector accounts for ~65% of global emissions, with fossil fuels being the primary source.',
            'reduce': 'To reduce emissions: switch to renewable energy, improve energy efficiency, use sustainable transport, and support carbon capture technologies.',
            'industry': 'Major industries contributing to emissions include energy generation, manufacturing, cement production, and agriculture.',
            'transport': 'Transportation accounts for ~25% of energy-related emissions, with road transport being the largest contributor.',
            'renewable': 'Renewable energy sources like solar and wind can reduce emissions by up to 70% compared to fossil fuels.'
        };

        function sendMessage() {
            const input = document.getElementById('chatInput');
            const message = input.value.trim();
            
            if (!message) return;

            const chatMessages = document.getElementById('chatMessages');
            
            // Add user message
            const userMsg = document.createElement('div');
            userMsg.className = 'message user';
            userMsg.textContent = message;
            chatMessages.appendChild(userMsg);

            input.value = '';
            chatMessages.scrollTop = chatMessages.scrollHeight;

            // Simulate typing and generate response
            setTimeout(() => {
                const response = generateResponse(message);
                const botMsg = document.createElement('div');
                botMsg.className = 'message bot';
                botMsg.textContent = response;
                chatMessages.appendChild(botMsg);
                chatMessages.scrollTop = chatMessages.scrollHeight;
            }, 500);
        }

        function generateResponse(userMessage) {
            const lower = userMessage.toLowerCase();
            
            for (const [key, value] of Object.entries(knowledgeBase)) {
                if (lower.includes(key)) {
                    return value;
                }
            }

            return 'That\'s an interesting question! Based on current data, global emissions are driven primarily by energy production and industrial activities. Would you like to know more about specific sectors or mitigation strategies?';
        }

        // Allow Enter key to send message
        document.getElementById('chatInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') sendMessage();
        });

        // Initialize on load
        window.addEventListener('load', initCharts);