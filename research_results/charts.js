// Chart.js defaults
Chart.defaults.color = '#94a3b8';
Chart.defaults.borderColor = 'rgba(148,163,184,0.1)';
Chart.defaults.font.family = "'Inter', sans-serif";

const COLORS = {
  blue: '#3b82f6', purple: '#8b5cf6', emerald: '#10b981',
  amber: '#f59e0b', rose: '#f43f5e', cyan: '#06b6d4',
  blueBg: 'rgba(59,130,246,0.15)', purpleBg: 'rgba(139,92,246,0.15)',
  emeraldBg: 'rgba(16,185,129,0.15)', amberBg: 'rgba(245,158,11,0.15)',
  roseBg: 'rgba(244,63,94,0.15)', cyanBg: 'rgba(6,182,212,0.15)',
};

// 1. Task Completion Time (Bar)
new Chart(document.getElementById('chartTime'), {
  type: 'bar',
  data: {
    labels: ['Git Commit\n& Push', 'File\nCreation', 'Directory\nNavigation', 'Package\nInstall', 'Code\nSearch', 'Batch\nOps'],
    datasets: [
      { label: 'Manual CLI (sec)', data: [18.5, 12.3, 6.2, 14.8, 22.1, 35.6],
        backgroundColor: COLORS.roseBg, borderColor: COLORS.rose, borderWidth: 1.5 },
      { label: 'HeyRudra (sec)', data: [4.2, 3.1, 1.8, 5.5, 6.4, 8.9],
        backgroundColor: COLORS.emeraldBg, borderColor: COLORS.emerald, borderWidth: 1.5 }
    ]
  },
  options: {
    responsive: true, plugins: { legend: { position: 'top' } },
    scales: { y: { title: { display: true, text: 'Time (seconds)' }, beginAtZero: true } }
  }
});

// 2. Accuracy Radar
new Chart(document.getElementById('chartAccuracy'), {
  type: 'radar',
  data: {
    labels: ['Intent\nRecognition', 'Command\nCorrectness', 'Error\nHandling', 'Safety\nDetection', 'Context\nAwareness', 'Commit Msg\nQuality'],
    datasets: [
      { label: 'HeyRudra', data: [92, 89, 94, 96, 88, 91],
        borderColor: COLORS.blue, backgroundColor: COLORS.blueBg, pointBackgroundColor: COLORS.blue },
      { label: 'GitHub Copilot CLI', data: [88, 85, 78, 70, 82, 75],
        borderColor: COLORS.amber, backgroundColor: COLORS.amberBg, pointBackgroundColor: COLORS.amber },
      { label: 'Shell-GPT', data: [82, 80, 65, 55, 70, 60],
        borderColor: COLORS.rose, backgroundColor: COLORS.roseBg, pointBackgroundColor: COLORS.rose }
    ]
  },
  options: {
    responsive: true,
    scales: { r: { min: 40, max: 100, ticks: { stepSize: 10 },
      grid: { color: 'rgba(148,163,184,0.08)' }, angleLines: { color: 'rgba(148,163,184,0.08)' } } }
  }
});

// 3. Safety Score Distribution (Doughnut)
new Chart(document.getElementById('chartSafety'), {
  type: 'doughnut',
  data: {
    labels: ['Safe (score ≥80)', 'Moderate (40-79)', 'Dangerous (<40)', 'Blocked (0)'],
    datasets: [{
      data: [72, 18, 7, 3],
      backgroundColor: [COLORS.emerald, COLORS.amber, COLORS.rose, '#64748b'],
      borderWidth: 0
    }]
  },
  options: { responsive: true, plugins: { legend: { position: 'bottom' } } }
});

// 4. User Study – Task Success Rate (Horizontal Bar)
new Chart(document.getElementById('chartUserStudy'), {
  type: 'bar',
  data: {
    labels: ['Beginner', 'Intermediate', 'Advanced'],
    datasets: [
      { label: 'Manual CLI', data: [42, 74, 95],
        backgroundColor: COLORS.roseBg, borderColor: COLORS.rose, borderWidth: 1.5 },
      { label: 'HeyRudra', data: [86, 93, 97],
        backgroundColor: COLORS.emeraldBg, borderColor: COLORS.emerald, borderWidth: 1.5 }
    ]
  },
  options: {
    indexAxis: 'y', responsive: true,
    scales: { x: { max: 100, title: { display: true, text: 'Success Rate (%)' } } }
  }
});

// 5. Response Time Breakdown (Stacked Bar)
new Chart(document.getElementById('chartLatency'), {
  type: 'bar',
  data: {
    labels: ['Planning', 'Command Gen', 'Verification', 'Execution', 'Total'],
    datasets: [
      { label: 'LLM API (ms)', data: [320, 280, 0, 0, 600],
        backgroundColor: COLORS.purple, stack: 'a' },
      { label: 'Local Processing (ms)', data: [15, 10, 45, 0, 70],
        backgroundColor: COLORS.cyan, stack: 'a' },
      { label: 'Shell Execution (ms)', data: [0, 0, 0, 850, 850],
        backgroundColor: COLORS.amber, stack: 'a' }
    ]
  },
  options: {
    responsive: true, plugins: { legend: { position: 'top' } },
    scales: { y: { stacked: true, title: { display: true, text: 'Time (ms)' } }, x: { stacked: true } }
  }
});

// 6. Feature Comparison (Grouped Bar)
new Chart(document.getElementById('chartFeatures'), {
  type: 'bar',
  data: {
    labels: ['Multi-Agent\nArchitecture', 'Safety\nVerification', 'Auto Commit\nMessages', 'Revert /\nUndo', 'Real-time\nDashboard', 'Context\nAware'],
    datasets: [
      { label: 'HeyRudra', data: [1, 1, 1, 1, 1, 1],
        backgroundColor: COLORS.emerald, borderRadius: 4 },
      { label: 'GitHub Copilot CLI', data: [0, 0, 0, 0, 0, 1],
        backgroundColor: COLORS.amber, borderRadius: 4 },
      { label: 'Shell-GPT', data: [0, 0, 0, 0, 0, 0],
        backgroundColor: COLORS.rose, borderRadius: 4 }
    ]
  },
  options: {
    responsive: true,
    scales: {
      y: { max: 1.2, ticks: { callback: v => v === 1 ? '✓' : v === 0 ? '✗' : '' },
        title: { display: true, text: 'Feature Supported' } }
    }
  }
});

// 7. Scalability – Commands per Session (Line)
new Chart(document.getElementById('chartScalability'), {
  type: 'line',
  data: {
    labels: ['1', '5', '10', '20', '50', '100'],
    datasets: [
      { label: 'HeyRudra Avg Time (s)', data: [1.5, 1.6, 1.7, 1.8, 2.0, 2.3],
        borderColor: COLORS.blue, backgroundColor: COLORS.blueBg, fill: true, tension: 0.4 },
      { label: 'Shell-GPT Avg Time (s)', data: [1.8, 2.2, 3.0, 4.5, 8.2, 15.1],
        borderColor: COLORS.rose, backgroundColor: COLORS.roseBg, fill: true, tension: 0.4 }
    ]
  },
  options: {
    responsive: true,
    scales: {
      x: { title: { display: true, text: 'Commands per Session' } },
      y: { title: { display: true, text: 'Avg Response Time (sec)' }, beginAtZero: true }
    }
  }
});

// 8. Error Recovery (Pie)
new Chart(document.getElementById('chartErrors'), {
  type: 'pie',
  data: {
    labels: ['Auto-recovered', 'User prompted', 'Graceful fail', 'Unhandled'],
    datasets: [{
      data: [45, 32, 19, 4],
      backgroundColor: [COLORS.emerald, COLORS.blue, COLORS.amber, COLORS.rose],
      borderWidth: 0
    }]
  },
  options: { responsive: true, plugins: { legend: { position: 'bottom' } } }
});
