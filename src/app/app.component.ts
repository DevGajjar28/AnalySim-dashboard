import { Component, OnInit, AfterViewInit, ElementRef, ViewChild } from '@angular/core';
import * as Plotly from 'plotly.js-dist-min';
import { of } from 'rxjs';

interface Project {
  id: number;
  name: string;
  owner: string;
  ownerAvatar: string;
  description: string;
  domain: string;
  datasetType: string;
  datasetCount: number;
  stars: number;
  forks: number;
  notebooks: number;
  visibility: 'Public' | 'Private';
}

interface Activity {
  id: number;
  user: string;
  action: string;
  target: string;
  time: string;
  icon: string;
  color: string;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit, AfterViewInit {
  @ViewChild('domainChart') domainChartEl!: ElementRef;
  @ViewChild('datasetChart') datasetChartEl!: ElementRef;
  @ViewChild('activityChart') activityChartEl!: ElementRef;

  // View Mode State
  viewMode: 'org' | 'personal' = 'personal';
  isMenuCollapsed = true;

  // Summary Metrics
  totalProjects = 142;
  publicDatasets = 389;
  activeResearchers = 74;
  totalNotebooks = 216;

  // Personal Dashboard Data
  currentUser$ = of({ userName: 'Dr. Anca' });
  storageUsage = {
    total: '20 GB',
    modules: [
      { name: 'Genomics Datasets', size: '10 GB', percent: 71, icon: 'fa-dna', color: '#0ea5e9' },
      { name: 'Simulation Artifacts', size: '4 GB', percent: 23, icon: 'fa-cube', color: '#8b5cf6' },
      { name: 'Analysis Notebooks', size: '6 GB', percent: 2, icon: 'fa-book', color: '#f59e0b' }
    ]
  };
  followingProjects = [
    { id: 'p1', name: 'climate-sync/ice-modeling', icon: 'fa-snowflake' },
    { id: 'p2', name: 'astro-physics/dark-matter-v4', icon: 'fa-atom' },
    { id: 'p3', name: 'genomics-core/rna-mapping', icon: 'fa-dna' }
  ];
  followingUsers = [
    { id: 'u1', name: 'Dr. Sarah Chen', role: 'Genomics lead', status: 'online' },
    { id: 'u2', name: 'Mark Rifkind', role: 'HPC Architect', status: 'away' },
    { id: 'u3', name: 'Prof. James Wilson', role: 'Astrophysicist', status: 'online' }
  ];
  followingTab = 'project';

  researchNotes: any[] = [
    { id: 1, description: 'Batch 4 of RNA-Seq mapping completed for Dr. Chen. Results are pending validation.', category: 'Activity', status: 'Completed', date: '2026-03-24', lastUpdated: '2026-03-24 18:45' },
    { id: 2, description: 'Ongoing dark-matter simulation is using significant HPC resources. Monitoring drift.', category: 'Activity', status: 'In Progress', date: '2026-03-24', lastUpdated: '2026-03-24 19:30' },
    { id: 3, description: 'Plan: Prepare the comparative study abstract for ICML Science Workshop.', category: 'Plan', status: 'Pending', date: '2026-03-24', lastUpdated: '2026-03-24 20:10' }
  ];
  newNoteDesc = '';
  editingNoteId: number | null = null;
  editingDescription = '';

  adminStorageMetrics = {
    totalSpace: '4.2 TB',
    usedSpace: '2.8 TB',
    percentUsed: 66,
    userBreakdown: [
      { name: 'Dr. Sarah Chen', usage: '850 GB', percent: 30, color: '#3b82f6', projects: 12 },
      { name: 'Prof. James Wilson', usage: '620 GB', percent: 22, color: '#10b981', projects: 8 },
      { name: 'Dr. Elena Rodriguez', usage: '440 GB', percent: 16, color: '#f59e0b', projects: 15 },
      { name: 'Alex Rivera', usage: '310 GB', percent: 11, color: '#8b5cf6', projects: 4 },
      { name: 'Other Researchers', usage: '580 GB', percent: 21, color: '#94a3b8', projects: 25 }
    ]
  };

  recentProjects = [
    { title: 'Genomics Sequencing Analysis', lastModified: '2 hours ago', icon: 'fa-dna' },
    { title: 'Dark Matter Visualization V4', lastModified: '1 day ago', icon: 'fa-atom' },
    { title: 'Arctic Climate Core Modeling', lastModified: '3 days ago', icon: 'fa-snowflake' },
    { title: 'Molecular Dynamics Simulation', lastModified: '1 week ago', icon: 'fa-flask' }
  ];

  recentUploads = [
    { name: 'genomics_sample_b4.fastq', size: '1.2 GB', project: 'Genomics Analysis' },
    { name: 'arctic_melting_trends_2025.csv', size: '450 MB', project: 'Climate Modeling' },
    { name: 'star_survey_map_raw.fits', size: '8.4 GB', project: 'Dark Matter V4' }
  ];

  recentNotebooks = [
    { name: 'Statistical Validation.ipynb', project: 'Genomics Analysis', time: '14 mins ago' },
    { name: 'Simulation Plotting.ipynb', project: 'Molecular Dynamics', time: '2 hours ago' },
    { name: 'Arctic Ice Projection.ipynb', project: 'Climate Modeling', time: 'Yesterday' }
  ];

  // Filters state
  searchQuery = '';
  selectedDomain: any;
  selectedVisibility: any;
  selectedDatasetType: any;
  selectedSort: any;

  // Dropdown Options
  domains = [
    { label: 'All Domains', value: null },
    { label: 'Cellular Neuroscience', value: 'Cellular Neuroscience' },
    { label: 'Systems Neuroscience', value: 'Systems Neuroscience' },
    { label: 'Cognitive Science', value: 'Cognitive Science' },
    { label: 'Computational Psychiatry', value: 'Computational Psychiatry' }
  ];

  visibilities = [
    { label: 'All Visibilities', value: null },
    { label: 'Public', value: 'Public' },
    { label: 'Private', value: 'Private' }
  ];

  datasetTypes = [
    { label: 'All Types', value: null },
    { label: 'Parameter Sweep', value: 'Parameter Sweep' },
    { label: 'Time Series', value: 'Time Series' },
    { label: 'Morphology', value: 'Morphology' },
    { label: 'Imaging', value: 'Imaging' }
  ];

  sortOptions = [
    { label: 'Most Stars', value: 'stars' },
    { label: 'Most Forks', value: 'forks' },
    { label: 'Newest', value: 'newest' }
  ];

  // Mock Data
  allProjects: Project[] = [
    {
      id: 1,
      name: 'Cortical Microcircuit Parameter Sweep',
      owner: 'Dr. Sarah Chen',
      ownerAvatar: 'S',
      description: 'Massive high-dimensional parameter sweep varying synaptic conductances across 10,000 multi-compartment neuron models to find stable regimes.',
      domain: 'Cellular Neuroscience',
      datasetType: 'Parameter Sweep',
      datasetCount: 450,
      stars: 342,
      forks: 89,
      notebooks: 12,
      visibility: 'Public'
    },
    {
      id: 2,
      name: 'Hippocampal Memory Consolidation',
      owner: 'Alex Rivera',
      ownerAvatar: 'A',
      description: 'Network models simulating replay events during sleep. Includes connectivity matrices and spike rasters.',
      domain: 'Systems Neuroscience',
      datasetType: 'Time Series',
      datasetCount: 85,
      stars: 124,
      forks: 45,
      notebooks: 4,
      visibility: 'Public'
    },
    {
      id: 3,
      name: 'Dopaminergic Reward Prediction Errors',
      owner: 'NeuroLab Berlin',
      ownerAvatar: 'N',
      description: 'Reinforcement learning models matched against empirical striking fMRI data. Parameter sweeps on learning rates.',
      domain: 'Cognitive Science',
      datasetType: 'Parameter Sweep',
      datasetCount: 120,
      stars: 45,
      forks: 12,
      notebooks: 3,
      visibility: 'Private'
    },
    {
      id: 4,
      name: 'Schizophrenia Excitation/Inhibition Balance',
      owner: 'Dr. James Holden',
      ownerAvatar: 'J',
      description: 'Investigating E/I ratio alterations in detailed microcircuit models. Parameter sweep over NMDA/AMPA ratios.',
      domain: 'Computational Psychiatry',
      datasetType: 'Parameter Sweep',
      datasetCount: 890,
      stars: 567,
      forks: 134,
      notebooks: 25,
      visibility: 'Public'
    },
    {
      id: 5,
      name: 'Thalamocortical Spindle Dynamics',
      owner: 'Elena Rostova',
      ownerAvatar: 'E',
      description: 'Extracellular recordings and corresponding NEURON simulations of spindle oscillations.',
      domain: 'Cellular Neuroscience',
      datasetType: 'Time Series',
      datasetCount: 42,
      stars: 88,
      forks: 21,
      notebooks: 2,
      visibility: 'Public'
    },
    {
      id: 6,
      name: 'Basal Ganglia Pathway Meta-analysis',
      owner: 'Dr. Kenji Sato',
      ownerAvatar: 'K',
      description: 'Aggregating morphology datasets from multiple sources to build a canonical network.',
      domain: 'Systems Neuroscience',
      datasetType: 'Morphology',
      datasetCount: 34,
      stars: 210,
      forks: 67,
      notebooks: 8,
      visibility: 'Public'
    }
  ];

  filteredProjects: Project[] = [];

  activities: Activity[] = [
    { id: 1, user: 'Dr. Sarah Chen', action: 'published new notebook in', target: 'Cortical Microcircuit Parameter Sweep', time: '10 mins ago', icon: 'pi-book', color: 'var(--brand-primary)' },
    { id: 2, user: 'Alex Rivera', action: 'forked dataset from', target: 'Schizophrenia E/I Balance', time: '2 hours ago', icon: 'pi-share-alt', color: 'var(--accent-teal)' },
    { id: 3, user: 'NeuroLab Berlin', action: 'uploaded 500 new trials to', target: 'Dopaminergic Reward', time: '5 hours ago', icon: 'pi-cloud-upload', color: 'var(--brand-secondary)' },
    { id: 4, user: 'Dr. James Holden', action: 'starred project', target: 'Basal Ganglia Meta-analysis', time: '1 day ago', icon: 'pi-star-fill', color: 'var(--accent-success)' }
  ];

  ngOnInit() {
    this.applyFilters();
  }

  setMode(mode: 'org' | 'personal') {
    this.viewMode = mode;
    setTimeout(() => this.renderCharts(), 100);
  }

  ngAfterViewInit() {
    this.renderCharts();
  }

  applyFilters() {
    let result = this.allProjects;

    if (this.searchQuery) {
      const q = this.searchQuery.toLowerCase();
      result = result.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.owner.toLowerCase().includes(q));
    }

    if (this.selectedDomain) {
      result = result.filter(p => p.domain === this.selectedDomain);
    }

    if (this.selectedVisibility) {
      result = result.filter(p => p.visibility === this.selectedVisibility);
    }

    if (this.selectedDatasetType) {
      result = result.filter(p => p.datasetType === this.selectedDatasetType);
    }

    if (this.selectedSort === 'stars') {
      result = result.sort((a, b) => b.stars - a.stars);
    } else if (this.selectedSort === 'forks') {
      result = result.sort((a, b) => b.forks - a.forks);
    } else {
      // Default newest (just using ID for mock)
      result = result.sort((a, b) => b.id - a.id);
    }

    this.filteredProjects = [...result];
  }

  onFilterChange() {
    // View Transition API for smooth layout updates
    if ((document as any).startViewTransition) {
      (document as any).startViewTransition(() => {
        this.applyFilters();
      });
    } else {
      this.applyFilters();
    }
  }

  renderCharts() {
    const layoutConfig: Partial<Plotly.Layout> = {
      paper_bgcolor: 'transparent',
      plot_bgcolor: 'transparent',
      font: { color: '#808080', family: "'Inter', sans-serif", size: 12 },
      margin: { t: 10, r: 10, l: 10, b: 10 },
      showlegend: false
    };

    if (this.viewMode === 'org' && this.datasetChartEl) {
      // 2. Dataset Type Donut Chart
      const typeValues = [50, 25, 15, 10];
      const typeLabels = ['Parameter sweep (50%)', 'Time series (25%)', 'Tabular CSV (15%)', 'Other (10%)'];
      const typeColors = ['#003066', '#256D85', '#69b3a2', '#ced4da'];

      const typeData: Plotly.Data[] = [{
        type: 'pie',
        values: typeValues,
        labels: typeLabels,
        hole: 0.7,
        marker: {
          colors: typeColors,
          line: { color: '#ffffff', width: 2 }
        },
        textinfo: 'none',
        hoverinfo: 'label'
      }];

      Plotly.newPlot(this.datasetChartEl.nativeElement, typeData, {
        ...layoutConfig,
        showlegend: true,
        legend: {
          orientation: 'v',
          y: 0.5,
          x: 1.1,
          yanchor: 'middle',
          font: { color: '#111111', size: 12 }
        },
        margin: { t: 0, r: 0, l: 0, b: 0 }
      }, { displayModeBar: false, responsive: true });

    } else if (this.viewMode === 'personal' && this.activityChartEl) {

      const trace: Plotly.Data = {
        x: ['2023-01', '2023-04', '2023-07', '2023-10', '2024-01', '2024-04', '2024-07', '2024-10', '2025-01', '2025-04', '2025-07', '2025-10', '2026-01', '2026-03'],
        y: [2, 5, 3, 12, 8, 15, 22, 18, 30, 45, 38, 55, 60, 85],
        type: 'scatter',
        mode: 'lines+markers',
        line: { color: '#256D85', width: 3, shape: 'spline' },
        marker: { size: 6, color: '#003066' },
        fill: 'tozeroy',
        fillcolor: 'rgba(37, 109, 133, 0.1)'
      };

      const layout: Partial<Plotly.Layout> = {
        ...layoutConfig,
        margin: { t: 20, r: 20, l: 30, b: 30 },
        xaxis: { showgrid: false, zeroline: false, tickfont: { size: 10 } },
        yaxis: { showgrid: true, gridcolor: '#f0f2f5', zeroline: false, tickfont: { size: 10 } },
        hovermode: 'closest'
      };

      Plotly.newPlot(this.activityChartEl.nativeElement, [trace], layout, { displayModeBar: false, responsive: true });
    }
  }

  addNote() {
    if (this.newNoteDesc.trim()) {
      const now = new Date();
      const timeStr = now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0');
      this.researchNotes.unshift({
        id: Date.now(),
        description: this.newNoteDesc,
        category: 'Plan',
        status: 'Pending',
        date: now.toISOString().split('T')[0],
        lastUpdated: `${now.toISOString().split('T')[0]} ${timeStr}`
      });
      this.newNoteDesc = '';
    }
  }

  deleteNote(id: number) {
    this.researchNotes = this.researchNotes.filter(n => n.id !== id);
  }

  toggleNoteStatus(note: any) {
    const statuses = ['Pending', 'In Progress', 'Completed'];
    const currentIndex = statuses.indexOf(note.status);
    note.status = statuses[(currentIndex + 1) % statuses.length];
    this.updateTimestamp(note);
  }

  private updateTimestamp(note: any) {
    const now = new Date();
    const timeStr = now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0');
    note.lastUpdated = `${now.toISOString().split('T')[0]} ${timeStr}`;
  }

  startEdit(note: any) {
    this.editingNoteId = note.id;
    this.editingDescription = note.description;
  }

  saveEdit(note: any) {
    if (this.editingDescription.trim()) {
      note.description = this.editingDescription;
      this.updateTimestamp(note);
      this.editingNoteId = null;
    }
  }

  cancelEdit() {
    this.editingNoteId = null;
  }
}
