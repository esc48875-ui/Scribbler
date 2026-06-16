/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Download, Plus, Users, Award, Film, DollarSign, 
  TrendingUp, TrendingDown, Search, Filter, Edit2, 
  Trash2, X, AlertCircle, BarChart3, Clock, Check, RefreshCw 
} from 'lucide-react';
import { Project, FeedItem } from '../types';
import { INITIAL_PROJECTS, INITIAL_FEED } from '../data';

export default function DashboardView() {
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [feed, setFeed] = useState<FeedItem[]>(INITIAL_FEED);
  const [searchTerm, setSearchTerm] = useState('');
  const [notice, setNotice] = useState<string | null>(null);
  
  // Interactive chart filter
  const [chartRange, setChartRange] = useState<'Last 6 Months' | 'Last Year'>('Last 6 Months');
  const [hoveredBarIndex, setHoveredBarIndex] = useState<number | null>(null);

  // Edit / Add modal states
  const [isAddingProject, setIsAddingProject] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  
  // Project form fields
  const [clientName, setClientName] = useState('');
  const [serviceName, setServiceName] = useState('');
  const [projectStatus, setProjectStatus] = useState<'Production' | 'Pending Review' | 'Completed' | 'On Hold'>('Production');

  // Chart values map
  const chartData = {
    'Last 6 Months': [
      { name: 'Jan', val: 45, customers: 110 },
      { name: 'Feb', val: 58, customers: 142 },
      { name: 'Mar', val: 52, customers: 128 },
      { name: 'Apr', val: 78, customers: 195 },
      { name: 'May', val: 88, customers: 220 },
      { name: 'Jun', val: 68, customers: 170 },
    ],
    'Last Year': [
      { name: 'Q1', val: 60, customers: 380 },
      { name: 'Q2', val: 75, customers: 490 },
      { name: 'Q3', val: 90, customers: 560 },
      { name: 'Q4', val: 85, customers: 530 },
    ]
  };

  const handleCreateOrUpdateProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !serviceName.trim()) return;

    if (selectedProject) {
      // Editing
      setProjects(prev =>
        prev.map(p => {
          if (p.id === selectedProject.id) {
            return {
              ...p,
              client: clientName,
              service: serviceName,
              status: projectStatus,
            };
          }
          return p;
        })
      );
    } else {
      // Creating
      const initials = clientName
        .split(' ')
        .map(term => term[0])
        .join('')
        .slice(0, 2)
        .toUpperCase() || 'P';

      const statColors: Record<string, string> = {
        'Production': 'text-tertiary-container bg-tertiary-container/10 border-tertiary-container/30',
        'Pending Review': 'text-secondary bg-secondary/10 border-secondary/30',
        'Completed': 'text-primary-container bg-primary-container/10 border-primary-container/30',
        'On Hold': 'text-error bg-error/10 border-error/30',
      };

      const newProject: Project = {
        id: (Math.floor(Math.random() * 9000) + 1000).toString(),
        client: clientName,
        service: serviceName,
        status: projectStatus,
        initials,
        colorClass: statColors[projectStatus] || statColors.Production,
      };

      setProjects([...projects, newProject]);
    }

    // Reset Form
    setClientName('');
    setServiceName('');
    setProjectStatus('Production');
    setIsAddingProject(false);
    setNotice(selectedProject ? '¡Proyecto actualizado con éxito!' : '¡Nuevo proyecto registrado con éxito!');
    setSelectedProject(null);
    setTimeout(() => setNotice(null), 3000);
  };

  const handleDeleteProject = (id: string) => {
    setProjects(projects.filter(p => p.id !== id));
    setNotice('¡Proyecto eliminado correctamente!');
    setTimeout(() => setNotice(null), 3000);
  };

  const handleStartEdit = (p: Project) => {
    setSelectedProject(p);
    setClientName(p.client);
    setServiceName(p.service);
    setProjectStatus(p.status);
    setIsAddingProject(true);
  };

  const handleAddFeedItem = () => {
    const freshMembers = ['Lucas Art', 'Nia V.', 'Kaelen Studio', 'Tetsuo'];
    const actions = ['Joined "Gold Tier"', 'Subscribed to 3D Assets', 'Commented on Cyber-Dynasty', 'Joined "Silver Tier"'];
    const randomMember = freshMembers[Math.floor(Math.random() * freshMembers.length)];
    const randomAction = actions[Math.floor(Math.random() * actions.length)];

    const item: FeedItem = {
      id: `fed-${Date.now()}`,
      user: randomMember,
      action: randomAction,
      time: 'Inmediato',
      type: 'comment',
    };

    setFeed([item, ...feed]);
  };

  // Filter projects by search
  const filteredProjects = projects.filter(p =>
    p.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.service.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.status.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Dynamic statistics
  const countInCourse = projects.filter(p => p.status !== 'Completed').length;
  const totalClis = 1280 + projects.length;

  return (
    <div className="flex flex-col gap-lg" id="admin-dashboard-container">
      
      {/* Local Feedback Notice Toast */}
      <AnimatePresence>
        {notice && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-primary/20 border border-primary/40 text-on-surface p-3.5 rounded-2xl text-xs font-bold text-center shadow-md flex items-center justify-center gap-2"
          >
            <Check className="w-4 h-4 text-primary" />
            {notice}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dashboard Top Row Header with actions */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-md" id="dashboard-header-block">
        <div>
          <h1 className="font-display text-3xl md:text-4xl font-extrabold text-on-background mb-1">
            Admin Dashboard
          </h1>
          <p className="text-sm md:text-base text-on-surface-variant leading-tight font-medium">
            Supervisión continua de proyectos, ventas y el canal de producción de Scribbler.
          </p>
        </div>

        <div className="flex gap-2">
          <button 
            onClick={() => {
              setNotice('Su reporte en formato PDF ha sido encolado para descarga.');
              setTimeout(() => setNotice(null), 4000);
            }}
            className="h-12 px-5 bg-surface-container-high text-on-surface rounded-2xl font-bold text-xs flex items-center gap-2 hover:-translate-y-0.5 active:scale-95 transition-all cursor-pointer border border-outline-variant/20 shadow-sm"
          >
            <Download className="w-4 h-4 text-on-surface-variant" />
            Exportar Reporte
          </button>
          
          <button 
            onClick={() => {
              setSelectedProject(null);
              setClientName('');
              setServiceName('');
              setProjectStatus('Production');
              setIsAddingProject(true);
            }}
            className="h-12 px-5 bg-primary-container text-on-primary-container rounded-2xl font-bold text-xs flex items-center gap-2 shadow-lg shadow-primary-container/10 hover:-translate-y-0.5 active:scale-95 transition-all cursor-pointer"
            id="admin-new-project-btn"
          >
            <Plus className="w-4 h-4" />
            Nuevos Proyectos
          </button>
        </div>
      </section>

      {/* Grid: 4 Top Stat Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-md" id="stats-grid-row">
        
        {/* Stat Card 1 - Clients */}
        <div className="bg-surface-container-low/70 backdrop-blur-md p-6 rounded-3xl border border-outline-variant/15 relative overflow-hidden group">
          <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-[radial-gradient(circle,currentColor_1px,transparent_1px)] bg-[size:8px_8px] text-primary/10 group-hover:scale-110 transition-transform" />
          <div className="flex items-start justify-between mb-2">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary border border-primary/20">
              <Users className="w-5 h-5" />
            </div>
            <span className="text-tertiary-container text-xs font-bold flex items-center gap-0.5">
              +12% <TrendingUp className="w-3.5 h-3.5" />
            </span>
          </div>
          <p className="text-on-surface-variant text-xs uppercase tracking-widest font-semibold mb-1">Total Clientes</p>
          <h3 className="font-display text-2xl md:text-3xl font-black text-on-surface">{totalClis}</h3>
        </div>

        {/* Stat Card 2 - Active memberships */}
        <div className="bg-surface-container-low/70 backdrop-blur-md p-6 rounded-3xl border border-outline-variant/15 relative overflow-hidden group">
          <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-[radial-gradient(circle,currentColor_1px,transparent_1px)] bg-[size:8px_8px] text-secondary/10 group-hover:scale-110 transition-transform" />
          <div className="flex items-start justify-between mb-2">
            <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center text-secondary border border-secondary/20">
              <Award className="w-5 h-5" />
            </div>
            <span className="text-tertiary-container text-xs font-bold flex items-center gap-0.5">
              +5% <TrendingUp className="w-3.5 h-3.5" />
            </span>
          </div>
          <p className="text-on-surface-variant text-xs uppercase tracking-widest font-semibold mb-1">Membresías Activas</p>
          <h3 className="font-display text-2xl md:text-3xl font-black text-on-surface">856</h3>
        </div>

        {/* Stat Card 3 - In Course */}
        <div className="bg-surface-container-low/70 backdrop-blur-md p-6 rounded-3xl border border-outline-variant/15 relative overflow-hidden group">
          <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-[radial-gradient(circle,currentColor_1px,transparent_1px)] bg-[size:8px_8px] text-tertiary/10 group-hover:scale-110 transition-transform" />
          <div className="flex items-start justify-between mb-2">
            <div className="w-12 h-12 bg-tertiary/10 rounded-xl flex items-center justify-center text-tertiary border border-tertiary/20">
              <Film className="w-5 h-5" />
            </div>
            <span className="text-error text-xs font-bold flex items-center gap-0.5">
              -2% <TrendingDown className="w-3.5 h-3.5" />
            </span>
          </div>
          <p className="text-on-surface-variant text-xs uppercase tracking-widest font-semibold mb-1">Proyectos en Curso</p>
          <h3 className="font-display text-2xl md:text-3xl font-black text-on-surface">{countInCourse}</h3>
        </div>

        {/* Stat Card 4 - Monthly income */}
        <div className="bg-surface-container-low/70 backdrop-blur-md p-6 rounded-3xl border border-outline-variant/15 relative overflow-hidden group">
          <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-[radial-gradient(circle,currentColor_1px,transparent_1px)] bg-[size:8px_8px] text-primary/10 group-hover:scale-110 transition-transform" />
          <div className="flex items-start justify-between mb-2">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary border border-primary/20">
              <DollarSign className="w-5 h-5" />
            </div>
            <span className="text-tertiary-container text-xs font-bold flex items-center gap-0.5">
              +24% <TrendingUp className="w-3.5 h-3.5" />
            </span>
          </div>
          <p className="text-on-surface-variant text-xs uppercase tracking-widest font-semibold mb-1">Ingresos Mensuales</p>
          <h3 className="font-display text-2xl md:text-3xl font-black text-on-surface">$148.5k</h3>
        </div>

      </section>

      {/* Grid: Chart (2/3) + Activity Feed (1/3) */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-md" id="graph-activities-row">
        
        {/* Dynamic Interactive Bar Chart */}
        <div className="lg:col-span-2 bg-surface-container-low p-6 rounded-3xl border border-outline-variant/15 shadow-md flex flex-col relative overflow-hidden">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2">
              <BarChart3 className="text-primary w-5 h-5" />
              <h2 className="font-headline-md text-body-lg text-on-surface font-extrabold">Growth Performance</h2>
            </div>
            <select 
              value={chartRange}
              onChange={(e) => setChartRange(e.target.value as any)}
              className="bg-surface-container-high text-on-surface border border-outline-variant/30 rounded-xl text-xs py-2 px-3 font-semibold focus:outline-none"
            >
              <option value="Last 6 Months">Last 6 Months</option>
              <option value="Last Year">Last Year</option>
            </select>
          </div>

          {/* Actual Bars */}
          <div className="flex-grow flex items-end justify-between h-64 gap-xs md:gap-md group/chart relative">
            
            {/* Horizontal grids */}
            <div className="absolute inset-x-0 top-0 h-px bg-outline-variant/10" />
            <div className="absolute inset-x-0 top-1/3 h-px bg-outline-variant/10" />
            <div className="absolute inset-x-0 top-2/3 h-px bg-outline-variant/10" />

            {chartData[chartRange].map((bar, idx) => (
              <div 
                key={bar.name} 
                className="flex-1 flex flex-col items-center gap-3 relative group/bar"
                onMouseEnter={() => setHoveredBarIndex(idx)}
                onMouseLeave={() => setHoveredBarIndex(null)}
              >
                {/* Custom tooltip on hover */}
                <AnimatePresence>
                  {hoveredBarIndex === idx && (
                    <motion.div 
                      initial={{ opacity: 0, y: -10, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute bottom-[105%] bg-surface-container-highest border border-outline-variant px-3 py-1.5 rounded-xl text-center shadow-xl z-20 pointer-events-none shrink-0"
                    >
                      <p className="text-[10px] font-black text-secondary tracking-widest uppercase">Ratio: {bar.val}%</p>
                      <p className="text-xs font-bold text-on-surface">{bar.customers} clientes</p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Animated Column */}
                <div className="w-full relative rounded-t-xl bg-surface-variant/30 h-64 flex items-end overflow-hidden">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${bar.val}%` }}
                    transition={{ type: 'spring', stiffness: 100, damping: 15 }}
                    className={`w-full rounded-t-xl transition-all duration-300 ${
                      hoveredBarIndex === idx 
                        ? 'bg-primary-container shadow-lg shadow-primary-container/20' 
                        : 'bg-primary-container/70'
                    }`}
                  />
                </div>
                <span className="text-label-md text-on-surface-variant/80 text-xs font-bold">
                  {bar.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Live Fan Feed */}
        <div className="bg-surface-container-low p-6 rounded-3xl border border-outline-variant/15 shadow-md flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-1.5">
              <Clock className="text-secondary w-5 h-5 animate-pulse" />
              <h2 className="font-headline-md text-body-lg text-on-surface font-extrabold">Fan Club Feed</h2>
            </div>
          </div>

          <div className="space-y-3 flex-grow overflow-y-auto max-h-72 pr-1 scrollbar-thin">
            <AnimatePresence initial={false}>
              {feed.map((f: FeedItem) => (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  key={f.id}
                  className="flex items-center gap-3 p-2 bg-surface-variant/20 hover:bg-surface-variant/40 rounded-2xl transition-colors border border-outline-variant/5"
                >
                  <div className="w-10 h-10 rounded-full bg-secondary-container/10 border border-secondary-container/20 flex items-center justify-center text-secondary shrink-0 text-xs font-black">
                    {f.user.slice(0, 2).toUpperCase()}
                  </div>
                  <div className="flex-grow min-w-0">
                    <p className="font-bold text-on-surface text-xs truncate">{f.user}</p>
                    <p className="text-[10px] text-on-surface-variant/90 leading-tight">{f.action}</p>
                  </div>
                  <span className="text-[9px] font-bold text-tertiary-container whitespace-nowrap">{f.time}</span>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <button 
            onClick={handleAddFeedItem}
            className="w-full mt-4 h-10 border-2 border-outline-variant/40 hover:border-primary-container rounded-2xl font-bold text-xs hover:bg-primary-container/10 hover:text-primary transition-all flex items-center justify-center gap-1.5 cursor-pointer select-none"
          >
            <RefreshCw className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '6s' }} />
            Simular Actividad
          </button>
        </div>

      </section>

      {/* Production Projects Table */}
      <section className="bg-surface-container-low rounded-3xl border border-outline-variant/15 overflow-hidden shadow-xl" id="projects-table-section">
        <div className="p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-md border-b border-outline-variant/20">
          <div>
            <h2 className="font-headline-md text-headline-md text-on-surface">Active Animation Projects</h2>
            <p className="text-body-md text-on-surface-variant text-xs mt-0.5">Historial en tiempo real de los pases y estados de animación.</p>
          </div>

          <div className="flex gap-2 w-full md:w-auto">
            <div className="relative flex-grow md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant w-4 h-4" />
              <input 
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar cliente, servicio o estado..."
                className="w-full bg-surface-container-high rounded-2xl border border-outline-variant/30 pl-9 pr-4 py-2.5 text-xs text-on-surface outline-none focus:ring-1 focus:ring-primary-container placeholder:text-on-surface-variant/40"
              />
            </div>
            
            <button 
              onClick={() => setSearchTerm('')}
              className="p-2 bg-surface-container-high rounded-xl text-on-surface-variant hover:text-primary border border-outline-variant/30 transition-colors"
              title="Restaurar Filtro"
            >
              <Filter className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Real Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left" id="dashboard-data-table">
            <thead className="bg-surface-container-high border-b border-outline-variant/10 text-on-surface-variant uppercase text-[10px] font-black tracking-widest">
              <tr>
                <th className="px-6 py-4">Cliente</th>
                <th className="px-6 py-4">Servicio</th>
                <th className="px-6 py-4">Estado</th>
                <th className="px-6 py-4 text-right">Acciones</th>
              </tr>
            </thead>
            
            <tbody className="divide-y divide-outline-variant/10 text-body-md">
              <AnimatePresence initial={false}>
                {filteredProjects.length > 0 ? (
                  filteredProjects.map((proj: Project) => (
                    <motion.tr 
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0, x: -30 }}
                      key={proj.id}
                      className="hover:bg-surface-variant/10 transition-colors"
                      id={`project-row-${proj.id}`}
                    >
                      {/* Column 1 - Name */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-surface-container-high flex items-center justify-center font-black text-primary border border-outline-variant/20 shadow-sm shrink-0">
                            {proj.initials}
                          </div>
                          <div>
                            <p className="font-extrabold text-on-surface text-xs leading-none mb-1">{proj.client}</p>
                            <p className="text-[10px] text-on-surface-variant leading-none">id: {proj.id}</p>
                          </div>
                        </div>
                      </td>

                      {/* Column 2 - Service */}
                      <td className="px-6 py-4">
                        <span className="text-on-surface-variant text-xs font-semibold">{proj.service}</span>
                      </td>

                      {/* Column 3 - Status badge with pulsing indicator */}
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-extrabold border inline-flex items-center gap-1.5 ${proj.colorClass}`}>
                          {proj.status === 'Production' && (
                            <span className="w-1.5 h-1.5 rounded-full bg-tertiary-container animate-pulse shrink-0" />
                          )}
                          {proj.status === 'Pending Review' && (
                            <span className="w-1.5 h-1.5 rounded-full bg-secondary shrink-0" />
                          )}
                          {proj.status === 'Completed' && (
                            <span className="w-1.5 h-1.5 rounded-full bg-primary-container shrink-0" />
                          )}
                          {proj.status === 'On Hold' && (
                            <span className="w-1.5 h-1.5 rounded-full bg-error shrink-0" />
                          )}
                          {proj.status}
                        </span>
                      </td>

                      {/* Column 4 - Options */}
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-1.5">
                          <button 
                            onClick={() => handleStartEdit(proj)}
                            className="p-2 hover:bg-primary-container/10 hover:text-primary-container text-on-surface-variant rounded-xl transition-all"
                            title="Editar Proyecto"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => handleDeleteProject(proj.id)}
                            className="p-2 hover:bg-error/10 hover:text-error text-on-surface-variant rounded-xl transition-all"
                            title="Eliminar Proyecto"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="px-6 py-12 text-center text-xs text-on-surface-variant">
                      <AlertCircle className="w-8 h-8 text-on-surface-variant/40 mx-auto mb-2" />
                      No se encontraron proyectos activos.
                    </td>
                  </tr>
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </section>

      {/* Dynamic Modal / dialog overlay to Create or Edit Project */}
      <AnimatePresence>
        {isAddingProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            id="edit-project-dialog-backdrop"
          >
            <motion.form
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              onSubmit={handleCreateOrUpdateProject}
              className="bg-surface-container border border-outline-variant p-6 rounded-3xl max-w-sm w-full flex flex-col gap-4 shadow-2xl relative"
              id="admin-project-crud-form"
            >
              <button
                type="button"
                onClick={() => setIsAddingProject(false)}
                className="absolute top-4 right-4 text-on-surface-variant hover:text-on-surface border border-outline-variant/30 rounded-full p-1"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2">
                <BarChart3 className="text-primary-container w-5 h-5" />
                <h3 className="font-display text-lg font-bold text-on-surface">
                  {selectedProject ? 'Modificar Proyecto' : 'Nuevo Flujo de Animación'}
                </h3>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-on-surface-variant">Cliente / Empresa</label>
                <input
                  type="text"
                  required
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="Ej. Galaxy Studios"
                  className="bg-surface-container-low border border-outline-variant h-11 rounded-lg px-3 text-body-md text-on-surface outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-on-surface-variant">Servicio Ilustración</label>
                <input
                  type="text"
                  required
                  value={serviceName}
                  onChange={(e) => setServiceName(e.target.value)}
                  placeholder="Ej. Concept Art o 2D Rigging"
                  className="bg-surface-container-low border border-outline-variant h-11 rounded-lg px-3 text-body-md text-on-surface outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-on-surface-variant">Estado de Entrega</label>
                <select
                  value={projectStatus}
                  onChange={(e: any) => setProjectStatus(e.target.value)}
                  className="bg-surface-container-low border border-outline-variant h-11 rounded-lg px-3 text-xs text-on-surface outline-none focus:ring-1 focus:ring-primary"
                >
                  <option value="Production">🔨 Production (Proceso)</option>
                  <option value="Pending Review">👀 Pending Review (Evaluación)</option>
                  <option value="Completed">🎉 Completed (Terminado)</option>
                  <option value="On Hold">⏸️ On Hold (Pausa)</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-primary-container text-on-primary-container h-11 rounded-xl font-bold text-xs mt-2 shadow-md cursor-pointer select-none"
              >
                {selectedProject ? 'Guardar Cambios' : 'Ingresar Pipeline'}
              </button>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
