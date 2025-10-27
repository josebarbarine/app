import React, { useState, useEffect } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { AlertCircle, CheckCircle, Clock, TrendingUp, Users, Activity, FileText, Settings, Play, Pause, AlertTriangle } from 'lucide-react';

const DashboardGestaoTI = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [tickets, setTickets] = useState([
    { id: 'INC001', titulo: 'Sistema de vendas fora do ar', prioridade: 'Alta', status: 'Em Andamento', responsavel: 'João Silva', tempo: '2h 15m', categoria: 'Incidente' },
    { id: 'INC002', titulo: 'Lentidão na aplicação web', prioridade: 'Média', status: 'Aguardando', responsavel: 'Maria Santos', tempo: '45m', categoria: 'Incidente' },
    { id: 'REQ001', titulo: 'Novo acesso ao sistema', prioridade: 'Baixa', status: 'Concluído', responsavel: 'Pedro Costa', tempo: '1h 30m', categoria: 'Requisição' },
    { id: 'CHG001', titulo: 'Atualização servidor produção', prioridade: 'Alta', status: 'Planejado', responsavel: 'Ana Paula', tempo: '3h', categoria: 'Mudança' },
    { id: 'INC003', titulo: 'Erro na integração API', prioridade: 'Alta', status: 'Em Andamento', responsavel: 'Carlos Lima', tempo: '5h 20m', categoria: 'Incidente' },
  ]);

  const [newTicket, setNewTicket] = useState({
    titulo: '',
    prioridade: 'Média',
    categoria: 'Incidente'
  });

  // Dados para os gráficos
  const ticketsPorMes = [
    { mes: 'Jan', incidentes: 45, requisicoes: 78, mudancas: 12 },
    { mes: 'Fev', incidentes: 38, requisicoes: 82, mudancas: 15 },
    { mes: 'Mar', incidentes: 42, requisicoes: 95, mudancas: 18 },
    { mes: 'Abr', incidentes: 35, requisicoes: 88, mudancas: 14 },
    { mes: 'Mai', incidentes: 28, requisicoes: 92, mudancas: 16 },
    { mes: 'Jun', incidentes: 22, requisicoes: 105, mudancas: 20 },
  ];

  const ticketsPorPrioridade = [
    { name: 'Alta', value: 35, color: '#ef4444' },
    { name: 'Média', value: 45, color: '#f59e0b' },
    { name: 'Baixa', value: 20, color: '#10b981' },
  ];

  const tempoResolucao = [
    { categoria: 'Incidentes', tempoMedio: 4.2, meta: 4.0 },
    { categoria: 'Requisições', tempoMedio: 2.8, meta: 3.0 },
    { categoria: 'Mudanças', tempoMedio: 6.5, meta: 8.0 },
  ];

  const metricsData = [
    { 
      title: 'Chamados Abertos', 
      value: '127', 
      change: '-12%', 
      positive: true, 
      icon: <AlertCircle className="w-6 h-6" />,
      color: 'blue'
    },
    { 
      title: 'Tempo Médio Resolução', 
      value: '4.2h', 
      change: '-18%', 
      positive: true, 
      icon: <Clock className="w-6 h-6" />,
      color: 'green'
    },
    { 
      title: 'Taxa de Resolução', 
      value: '94.5%', 
      change: '+5.2%', 
      positive: true, 
      icon: <CheckCircle className="w-6 h-6" />,
      color: 'purple'
    },
    { 
      title: 'SLA Cumprido', 
      value: '96.8%', 
      change: '+2.1%', 
      positive: true, 
      icon: <TrendingUp className="w-6 h-6" />,
      color: 'orange'
    },
  ];

  const handleAddTicket = () => {
    if (newTicket.titulo.trim()) {
      const id = `${newTicket.categoria === 'Incidente' ? 'INC' : newTicket.categoria === 'Requisição' ? 'REQ' : 'CHG'}${String(tickets.length + 1).padStart(3, '0')}`;
      setTickets([...tickets, {
        id,
        titulo: newTicket.titulo,
        prioridade: newTicket.prioridade,
        status: 'Aguardando',
        responsavel: 'Não atribuído',
        tempo: '0m',
        categoria: newTicket.categoria
      }]);
      setNewTicket({ titulo: '', prioridade: 'Média', categoria: 'Incidente' });
    }
  };

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'Alta': return 'bg-red-100 text-red-800 border-red-300';
      case 'Média': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'Baixa': return 'bg-green-100 text-green-800 border-green-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Concluído': return 'bg-green-100 text-green-800';
      case 'Em Andamento': return 'bg-blue-100 text-blue-800';
      case 'Aguardando': return 'bg-yellow-100 text-yellow-800';
      case 'Planejado': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getMetricColorClass = (color) => {
    const colors = {
      blue: 'bg-blue-500',
      green: 'bg-green-500',
      purple: 'bg-purple-500',
      orange: 'bg-orange-500'
    };
    return colors[color] || 'bg-gray-500';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold flex items-center gap-3">
                <Activity className="w-8 h-8" />
                Sistema de Gestão TI
              </h1>
              <p className="text-blue-100 mt-1">Plataforma ITSM - IT Service Management</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-blue-100">Baseado em ITIL 4 & DevOps</p>
              <p className="text-xs text-blue-200 mt-1">ServiceNow | GLPI | Jira Service Management</p>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white shadow-md border-b">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-1">
            {['dashboard', 'chamados', 'metodologias', 'exemplos'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-4 font-medium transition-all ${
                  activeTab === tab
                    ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                {tab === 'dashboard' && '📊 Dashboard'}
                {tab === 'chamados' && '🎫 Gestão de Chamados'}
                {tab === 'metodologias' && '⚙️ Metodologias'}
                {tab === 'exemplos' && '🏢 Casos Corporativos'}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        
        {/* DASHBOARD TAB */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            {/* Metrics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {metricsData.map((metric, index) => (
                <div key={index} className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-6 border border-gray-100">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium">{metric.title}</p>
                      <p className="text-3xl font-bold mt-2 text-gray-900">{metric.value}</p>
                      <div className="flex items-center gap-1 mt-2">
                        <span className={`text-sm font-semibold ${metric.positive ? 'text-green-600' : 'text-red-600'}`}>
                          {metric.change}
                        </span>
                        <span className="text-xs text-gray-500">vs mês anterior</span>
                      </div>
                    </div>
                    <div className={`${getMetricColorClass(metric.color)} p-3 rounded-lg text-white`}>
                      {metric.icon}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Tickets por Mês */}
              <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-blue-600" />
                  Evolução de Chamados (6 meses)
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={ticketsPorMes}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="mes" stroke="#6b7280" />
                    <YAxis stroke="#6b7280" />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                    />
                    <Legend />
                    <Line type="monotone" dataKey="incidentes" stroke="#ef4444" strokeWidth={2} name="Incidentes" />
                    <Line type="monotone" dataKey="requisicoes" stroke="#3b82f6" strokeWidth={2} name="Requisições" />
                    <Line type="monotone" dataKey="mudancas" stroke="#8b5cf6" strokeWidth={2} name="Mudanças" />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Tickets por Prioridade */}
              <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-orange-600" />
                  Distribuição por Prioridade
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={ticketsPorPrioridade}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {ticketsPorPrioridade.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Tempo de Resolução */}
            <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-green-600" />
                Tempo Médio de Resolução vs Meta (horas)
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={tempoResolucao}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="categoria" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                  />
                  <Legend />
                  <Bar dataKey="tempoMedio" fill="#3b82f6" name="Tempo Médio" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="meta" fill="#10b981" name="Meta SLA" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Key Benefits */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-xl shadow-lg p-8 text-white">
              <h3 className="text-2xl font-bold mb-6">🎯 Ganhos e Resultados Comprovados</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white/10 backdrop-blur rounded-lg p-4">
                  <h4 className="font-semibold text-lg mb-2">✅ Redução de Retrabalho</h4>
                  <p className="text-sm text-blue-100">Padronização de processos elimina duplicações</p>
                </div>
                <div className="bg-white/10 backdrop-blur rounded-lg p-4">
                  <h4 className="font-semibold text-lg mb-2">⚡ Tempo de Resposta</h4>
                  <p className="text-sm text-blue-100">Automação reduz tempo médio em até 40%</p>
                </div>
                <div className="bg-white/10 backdrop-blur rounded-lg p-4">
                  <h4 className="font-semibold text-lg mb-2">📊 Rastreabilidade</h4>
                  <p className="text-sm text-blue-100">Histórico completo de todos os incidentes</p>
                </div>
                <div className="bg-white/10 backdrop-blur rounded-lg p-4">
                  <h4 className="font-semibold text-lg mb-2">🤝 Transparência</h4>
                  <p className="text-sm text-blue-100">Visibilidade total entre equipes</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* CHAMADOS TAB */}
        {activeTab === 'chamados' && (
          <div className="space-y-6">
            {/* Formulário de Novo Chamado */}
            <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <FileText className="w-6 h-6 text-blue-600" />
                Abrir Novo Chamado
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <input
                  type="text"
                  placeholder="Título do chamado..."
                  value={newTicket.titulo}
                  onChange={(e) => setNewTicket({...newTicket, titulo: e.target.value})}
                  className="md:col-span-2 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <select
                  value={newTicket.prioridade}
                  onChange={(e) => setNewTicket({...newTicket, prioridade: e.target.value})}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="Baixa">Prioridade Baixa</option>
                  <option value="Média">Prioridade Média</option>
                  <option value="Alta">Prioridade Alta</option>
                </select>
                <select
                  value={newTicket.categoria}
                  onChange={(e) => setNewTicket({...newTicket, categoria: e.target.value})}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="Incidente">Incidente</option>
                  <option value="Requisição">Requisição</option>
                  <option value="Mudança">Mudança</option>
                </select>
              </div>
              <button
                onClick={handleAddTicket}
                className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                + Criar Chamado
              </button>
            </div>

            {/* Lista de Chamados */}
            <div className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden">
              <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-6 py-4 border-b">
                <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <Activity className="w-6 h-6 text-blue-600" />
                  Chamados em Andamento ({tickets.length})
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Título</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Categoria</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Prioridade</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Responsável</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tempo</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {tickets.map((ticket) => (
                      <tr key={ticket.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-blue-600">{ticket.id}</td>
                        <td className="px-6 py-4 text-sm text-gray-900 font-medium">{ticket.titulo}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                          <span className="px-2 py-1 bg-gray-100 rounded text-xs">{ticket.categoria}</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getPriorityColor(ticket.prioridade)}`}>
                            {ticket.prioridade}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(ticket.status)}`}>
                            {ticket.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{ticket.responsavel}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {ticket.tempo}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* METODOLOGIAS TAB */}
        {activeTab === 'metodologias' && (
          <div className="space-y-6">
            {/* ITIL 4 */}
            <div className="bg-white rounded-xl shadow-md p-8 border border-gray-100">
              <div className="flex items-start gap-4">
                <div className="bg-blue-100 p-4 rounded-lg">
                  <Settings className="w-8 h-8 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">ITIL 4 - Information Technology Infrastructure Library</h3>
                  <p className="text-gray-700 mb-4 leading-relaxed">
                    Framework de melhores práticas para gerenciamento de serviços de TI (ITSM). 
                    Foca em criar valor através de serviços e integração com práticas modernas.
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                    <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                      <h4 className="font-bold text-blue-900 mb-2">🎯 Processos Principais</h4>
                      <ul className="space-y-1 text-sm text-blue-800">
                        <li>• Gestão de Incidentes</li>
                        <li>• Gestão de Problemas</li>
                        <li>• Gestão de Mudanças</li>
                        <li>• Gestão de Configuração</li>
                        <li>• Gestão de Liberação</li>
                      </ul>
                    </div>
                    
                    <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                      <h4 className="font-bold text-green-900 mb-2">✅ Benefícios</h4>
                      <ul className="space-y-1 text-sm text-green-800">
                        <li>• Padronização de processos</li>
                        <li>• Melhoria contínua</li>
                        <li>• Redução de custos</li>
                        <li>• Aumento da satisfação</li>
                        <li>• Alinhamento com negócio</li>
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6 bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-6 rounded-lg">
                    <h4 className="font-bold text-lg mb-2">📐 Sistema de Valor de Serviço (SVS)</h4>
                    <p className="text-sm text-blue-100">
                      O ITIL 4 introduziu o conceito de SVS, que representa como todos os componentes e 
                      atividades da organização trabalham juntos para facilitar a criação de valor.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* DevOps */}
            <div className="bg-white rounded-xl shadow-md p-8 border border-gray-100">
              <div className="flex items-start gap-4">
                <div className="bg-green-100 p-4 rounded-lg">
                  <Activity className="w-8 h-8 text-green-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">DevOps - Development + Operations</h3>
                  <p className="text-gray-700 mb-4 leading-relaxed">
                    Cultura e conjunto de práticas que integram desenvolvimento e operações para 
                    acelerar a entrega de software com qualidade e confiabilidade.
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                    <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                      <h4 className="font-bold text-green-900 mb-2">🔄 Práticas-Chave</h4>
                      <ul className="space-y-1 text-sm text-green-800">
                        <li>• CI/CD</li>
                        <li>• Infraestrutura como Código</li>
                        <li>• Monitoramento contínuo</li>
                        <li>• Feedback rápido</li>
                      </ul>
                    </div>
                    
                    <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                      <h4 className="font-bold text-purple-900 mb-2">🛠️ Ferramentas</h4>
                      <ul className="space-y-1 text-sm text-purple-800">
                        <li>• Jenkins / GitLab CI</li>
                        <li>• Docker / Kubernetes</li>
                        <li>• Terraform / Ansible</li>
                        <li>• Prometheus / Grafana</li>
                      </ul>
                    </div>
                    
                    <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                      <h4 className="font-bold text-orange-900 mb-2">📈 Resultados</h4>
                      <ul className="space-y-1 text-sm text-orange-800">
                        <li>• Deploys mais frequentes</li>
                        <li>• Menos falhas</li>
                        <li>• Recuperação rápida</li>
                        <li>• Time-to-market menor</li>
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6 bg-gradient-to-r from-green-500 to-teal-600 text-white p-6 rounded-lg">
                    <h4 className="font-bold text-lg mb-2">🔗 Integração ITIL + DevOps</h4>
                    <p className="text-sm text-green-100">
                      A combinação de ITIL 4 com DevOps cria um ecossistema poderoso onde a governança 
                      e controle do ITIL se unem à agilidade e automação do DevOps, resultando em 
                      operações de TI mais eficientes e resilientes.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Comparação */}
            <div className="bg-gradient-to-r from-indigo-600 to-purple-700 rounded-xl shadow-lg p-8 text-white">
              <h3 className="text-2xl font-bold mb-6 text-center">⚖️ ITIL 4 vs DevOps: Complementares</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white/10 backdrop-blur rounded-lg p-6">
                  <h4 className="font-bold text-lg mb-3">ITIL 4 fornece:</h4>
                  <ul className="space-y-2 text-sm">
                    <li>✓ Estrutura e governança</li>
                    <li>✓ Processos padronizados</li>
                    <li>✓ Gestão de riscos</li>
                    <li>✓ Conformidade e auditoria</li>
                  </ul>
                </div>
                <div className="bg-white/10 backdrop-blur rounded-lg p-6">
                  <h4 className="font-bold text-lg mb-3">DevOps oferece:</h4>
                  <ul className="space-y-2 text-sm">
                    <li>✓ Agilidade e velocidade</li>
                    <li>✓ Automação intensa</li>
                    <li>✓ Colaboração entre times</li>
                    <li>✓ Entrega contínua</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* EXEMPLOS CORPORATIVOS TAB */}
        {activeTab === 'exemplos' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-xl shadow-lg p-8">
              <h2 className="text-3xl font-bold mb-2">🏢 Casos de Sucesso no Brasil</h2>
              <p className="text-blue-100">Empresas líderes que transformaram sua gestão de TI</p>
            </div>

            {/* Ambev */}
            <div className="bg-white rounded-xl shadow-md p-8 border-l-4 border-red-500">
              <div className="flex items-start gap-6">
                <div className="bg-red-100 p-4 rounded-lg flex-shrink-0">
                  <Users className="w-10 h-10 text-red-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Ambev</h3>
                  <p className="text-sm text-gray-600 mb-4">Maior cervejaria da América Latina</p>
                  
                  <div className="bg-red-50 p-4 rounded-lg mb-4 border border-red-200">
                    <h4 className="font-bold text-red-900 mb-2">🎯 Solução Implementada</h4>
                    <p className="text-red-800 text-sm">
                      <strong>ServiceNow</strong> para gestão integrada de TI em todas as operações da empresa
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-gray-900 mb-2">📊 Desafios Enfrentados</h4>
                      <ul className="space-y-1 text-sm text-gray-700">
                        <li>• Operação em múltiplos países</li>
                        <li>• Integração de sistemas legados</li>
                        <li>• Gestão de ativos distribuídos</li>
                        <li>• Alto volume de requisições</li>
                      </ul>
                    </div>
                    
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-gray-900 mb-2">✅ Resultados Obtidos</h4>
                      <ul className="space-y-1 text-sm text-gray-700">
                        <li>• 40% redução no tempo de resolução</li>
                        <li>• Visibilidade total dos ativos</li>
                        <li>• Automação de 60% dos processos</li>
                        <li>• SLA de 98% cumprido</li>
                      </ul>
                    </div>
                  </div>

                  <div className="mt-4 flex gap-2 flex-wrap">
                    <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-xs font-semibold">ITIL 4</span>
                    <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-semibold">ServiceNow</span>
                    <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">Gestão de Ativos</span>
                    <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-xs font-semibold">Automação</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bradesco */}
            <div className="bg-white rounded-xl shadow-md p-8 border-l-4 border-blue-600">
              <div className="flex items-start gap-6">
                <div className="bg-blue-100 p-4 rounded-lg flex-shrink-0">
                  <FileText className="w-10 h-10 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Banco Bradesco</h3>
                  <p className="text-sm text-gray-600 mb-4">Um dos maiores bancos privados do Brasil</p>
                  
                  <div className="bg-blue-50 p-4 rounded-lg mb-4 border border-blue-200">
                    <h4 className="font-bold text-blue-900 mb-2">🎯 Solução Implementada</h4>
                    <p className="text-blue-800 text-sm">
                      <strong>Jira Service Management</strong> para acompanhamento e gestão de demandas internas de TI
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-gray-900 mb-2">📊 Desafios Enfrentados</h4>
                      <ul className="space-y-1 text-sm text-gray-700">
                        <li>• Milhares de requisições diárias</li>
                        <li>• Integração com sistemas bancários</li>
                        <li>• Compliance e segurança</li>
                        <li>• Equipes distribuídas</li>
                      </ul>
                    </div>
                    
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-gray-900 mb-2">✅ Resultados Obtidos</h4>
                      <ul className="space-y-1 text-sm text-gray-700">
                        <li>• 50% aumento na produtividade</li>
                        <li>• Rastreabilidade completa</li>
                        <li>• Integração com DevOps</li>
                        <li>• Satisfação usuários: 92%</li>
                      </ul>
                    </div>
                  </div>

                  <div className="mt-4 flex gap-2 flex-wrap">
                    <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-semibold">Jira Service Management</span>
                    <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">DevOps</span>
                    <span className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-xs font-semibold">Agile</span>
                    <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-xs font-semibold">ITSM</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Outras Ferramentas */}
            <div className="bg-white rounded-xl shadow-md p-8 border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Settings className="w-7 h-7 text-indigo-600" />
                Principais Ferramentas do Mercado
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-lg border border-blue-200">
                  <h4 className="font-bold text-lg text-blue-900 mb-3">ServiceNow</h4>
                  <p className="text-sm text-blue-800 mb-3">Plataforma enterprise completa de ITSM</p>
                  <div className="space-y-1 text-xs text-blue-700">
                    <p>✓ Gestão de incidentes, problemas e mudanças</p>
                    <p>✓ Portal de autoatendimento</p>
                    <p>✓ Automação avançada com IA</p>
                    <p>✓ Integrações nativas</p>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-lg border border-green-200">
                  <h4 className="font-bold text-lg text-green-900 mb-3">GLPI</h4>
                  <p className="text-sm text-green-800 mb-3">Solução open-source de gestão de TI</p>
                  <div className="space-y-1 text-xs text-green-700">
                    <p>✓ Gratuito e personalizável</p>
                    <p>✓ Gestão de ativos e inventário</p>
                    <p>✓ Helpdesk completo</p>
                    <p>✓ Comunidade ativa</p>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-orange-50 to-red-50 p-6 rounded-lg border border-orange-200">
                  <h4 className="font-bold text-lg text-orange-900 mb-3">Freshservice</h4>
                  <p className="text-sm text-orange-800 mb-3">ITSM moderno e intuitivo</p>
                  <div className="space-y-1 text-xs text-orange-700">
                    <p>✓ Interface amigável</p>
                    <p>✓ Implementação rápida</p>
                    <p>✓ Chatbot integrado</p>
                    <p>✓ Gestão de ativos de TI</p>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-lg border border-purple-200">
                  <h4 className="font-bold text-lg text-purple-900 mb-3">Jira Service Management</h4>
                  <p className="text-sm text-purple-800 mb-3">ITSM integrado com desenvolvimento</p>
                  <div className="space-y-1 text-xs text-purple-700">
                    <p>✓ Integração nativa com Jira</p>
                    <p>✓ Práticas DevOps</p>
                    <p>✓ Gestão de conhecimento</p>
                    <p>✓ SLA e relatórios avançados</p>
                  </div>
                </div>
              </div>
            </div>

            {/* ROI e Benefícios */}
            <div className="bg-gradient-to-r from-green-600 to-teal-700 rounded-xl shadow-lg p-8 text-white">
              <h3 className="text-2xl font-bold mb-6 text-center">💰 Retorno sobre Investimento (ROI)</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white/10 backdrop-blur rounded-lg p-6 text-center">
                  <div className="text-4xl font-bold mb-2">35-45%</div>
                  <div className="text-sm text-green-100">Redução de custos operacionais</div>
                </div>
                <div className="bg-white/10 backdrop-blur rounded-lg p-6 text-center">
                  <div className="text-4xl font-bold mb-2">40-60%</div>
                  <div className="text-sm text-green-100">Melhoria no tempo de resolução</div>
                </div>
                <div className="bg-white/10 backdrop-blur rounded-lg p-6 text-center">
                  <div className="text-4xl font-bold mb-2">95%+</div>
                  <div className="text-sm text-green-100">Taxa de satisfação dos usuários</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 mt-12 py-8">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-sm">
            Dashboard desenvolvido para demonstração de Ferramentas de Gestão em TI
          </p>
          <p className="text-xs text-gray-500 mt-2">
            Tecnologias: React | Recharts | Tailwind CSS | Lucide Icons
          </p>
          <p className="text-xs text-gray-600 mt-4">
            Baseado em frameworks ITIL 4 e práticas DevOps para Análise e Desenvolvimento de Sistemas
          </p>
        </div>
      </footer>
    </div>
  );
};

export default DashboardGestaoTI;