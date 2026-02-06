export function exportToCSV(data: any) {
  const { regions, scores, violations, filters } = data;

  // Build CSV content
  let csv = 'Blue Lens Water Quality Report\n';
  csv += `Generated: ${new Date().toLocaleString()}\n`;
  csv += `Filters: Region=${filters.region}, Time Range=${filters.timeRange} days\n\n`;

  // Regions section
  csv += 'REGIONS\n';
  csv += 'ID,Name,Latitude,Longitude,Population\n';
  regions.forEach((r: any) => {
    csv += `${r.id},"${r.name}",${r.coordinates.lat},${r.coordinates.long},${r.population}\n`;
  });

  csv += '\nWATER QUALITY SCORES\n';
  csv += 'Region ID,Score,Last Measured\n';
  scores.forEach((s: any) => {
    const date = new Date(Number(s.lastMeasured) / 1000000).toLocaleDateString();
    csv += `${s.regionId},${s.score},${date}\n`;
  });

  csv += '\nVIOLATIONS\n';
  csv += 'ID,Region ID,Type,Status,Reported,Resolved\n';
  violations.forEach((v: any) => {
    const type = v.vtype.BoilWaterNotice ? 'Boil Water Notice'
      : v.vtype.EColiContamination ? 'E. Coli'
      : v.vtype.LeadContamination ? 'Lead'
      : 'Unknown';
    const status = v.status.Active ? 'Active'
      : v.status.PendingInvestigation ? 'Pending'
      : 'Resolved';
    const reported = new Date(Number(v.reported) / 1000000).toLocaleDateString();
    const resolved = v.resolved ? new Date(Number(v.resolved) / 1000000).toLocaleDateString() : '';
    csv += `${v.id},${v.regionId},"${type}",${status},${reported},${resolved}\n`;
  });

  // Download
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `blue-lens-report-${Date.now()}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
