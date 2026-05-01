// Water Watch NZ — starter app.js
// This file loads existing reports from the server when the page opens.
// Students: add your form, display, and filter code here (see requirements.md)

async function loadReports() {
  const res = await fetch('/api/reports');
  const reports = await res.json();
  renderReports(reports);
}

function renderReports(reports) {
  const list = document.getElementById('reports-list');
  if (reports.length === 0) {
    list.innerHTML = '<p class="placeholder">No reports yet — be the first to submit one!</p>';
    return;
  }
  // TODO 2: Replace this with your card layout
  list.innerHTML = reports.map(r => `<div class="report-card">${JSON.stringify(r)}</div>`).join('');
}

loadReports();
