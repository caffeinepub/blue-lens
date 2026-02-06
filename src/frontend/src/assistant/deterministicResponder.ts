import type { Region, WaterQualityScore, Violation } from '@/backend';
import { ViolationType, Variant_Active_PendingInvestigation_Resolved } from '@/backend';

export function generateResponse(
  query: string,
  regions: Region[],
  scores: WaterQualityScore[],
  violations: Violation[]
): string {
  const lowerQuery = query.toLowerCase();

  // Check if data is loaded
  if (regions.length === 0 && scores.length === 0 && violations.length === 0) {
    return `I'm currently loading water quality data for your area. Please wait a moment and try again.

Once the data is loaded, I can help you with:
• Water safety information
• Violation alerts and details
• Contamination explanations
• Regional water quality status`;
  }

  // Safety check
  if (lowerQuery.includes('safe') || lowerQuery.includes('tap water')) {
    return generateSafetyResponse(regions, scores, violations);
  }

  // Violations check
  if (lowerQuery.includes('violation') || lowerQuery.includes('alert')) {
    return generateViolationsResponse(violations, regions);
  }

  // Contamination explanation
  if (lowerQuery.includes('contamination') || lowerQuery.includes('mean') || lowerQuery.includes('e. coli') || lowerQuery.includes('lead')) {
    return generateContaminationExplanation(lowerQuery);
  }

  // Region-specific query
  const regionNames = regions.map(r => r.name.toLowerCase());
  const mentionedRegion = regionNames.find(name => lowerQuery.includes(name));
  if (mentionedRegion) {
    const region = regions.find(r => r.name.toLowerCase() === mentionedRegion);
    if (region) {
      return generateRegionResponse(region, scores, violations);
    }
  }

  // Default response with actual region names
  const exampleRegion = regions.length > 0 ? regions[0].name : 'your area';
  return `I can help you understand water quality in your area. Try asking:
  
• "Is my tap water safe today?"
• "Are there any violations in ${exampleRegion}?"
• "What does E. coli contamination mean?"

You can also explore the interactive map and dashboards for detailed information about ${regions.map(r => r.name).join(', ')}.`;
}

function generateSafetyResponse(
  regions: Region[],
  scores: WaterQualityScore[],
  violations: Violation[]
): string {
  const activeViolations = violations.filter(v => v.status === Variant_Active_PendingInvestigation_Resolved.Active);
  
  if (activeViolations.length === 0) {
    const avgScore = scores.length > 0
      ? scores.reduce((sum, s) => sum + Number(s.score), 0) / scores.length
      : 0;
    
    const regionList = regions.slice(0, 3).map(r => r.name).join(', ');
    const moreRegions = regions.length > 3 ? ` and ${regions.length - 3} more` : '';
    
    return `Good news! Based on the latest data:

✓ No active violations across monitored regions
✓ Average water quality score: ${avgScore.toFixed(0)}/100
✓ All systems are currently compliant with safety standards

Your tap water is safe to drink. We continuously monitor ${regions.length} regions (${regionList}${moreRegions}) to keep you informed.`;
  }

  const affectedRegions = new Set(activeViolations.map(v => Number(v.regionId)));
  const affectedRegionNames = regions
    .filter(r => affectedRegions.has(Number(r.id)))
    .map(r => r.name)
    .join(', ');
  
  return `⚠️ Important Safety Information:

There are currently ${activeViolations.length} active violations affecting ${affectedRegions.size} regions: ${affectedRegionNames}.

If you live in an affected area, please:
• Follow any boil water notices
• Check the violations dashboard for your specific region
• Contact your local water authority for guidance

Most regions (${regions.length - affectedRegions.size} of ${regions.length}) are operating normally with safe water.`;
}

function generateViolationsResponse(violations: Violation[], regions: Region[]): string {
  const active = violations.filter(v => v.status === Variant_Active_PendingInvestigation_Resolved.Active);
  const pending = violations.filter(v => v.status === Variant_Active_PendingInvestigation_Resolved.PendingInvestigation);
  
  if (active.length === 0 && pending.length === 0) {
    const regionList = regions.slice(0, 3).map(r => r.name).join(', ');
    const moreRegions = regions.length > 3 ? ` and ${regions.length - 3} more` : '';
    
    return `✓ Great news! There are no active violations in the monitored areas.

All ${regions.length} regions (${regionList}${moreRegions}) are currently compliant with water safety standards. We'll notify you immediately if any issues arise.`;
  }

  let response = `Current Violation Status:\n\n`;
  
  if (active.length > 0) {
    response += `🔴 Active Violations: ${active.length}\n`;
    const types = active.map(v => formatViolationType(v.vtype));
    response += `Types: ${[...new Set(types)].join(', ')}\n`;
    
    // Add affected regions
    const affectedRegionIds = new Set(active.map(v => Number(v.regionId)));
    const affectedRegionNames = regions
      .filter(r => affectedRegionIds.has(Number(r.id)))
      .map(r => r.name)
      .join(', ');
    response += `Affected regions: ${affectedRegionNames}\n\n`;
  }
  
  if (pending.length > 0) {
    response += `🟡 Under Investigation: ${pending.length}\n\n`;
  }

  response += `For detailed information about violations in your area, check the Violations Dashboard.`;
  
  return response;
}

function generateRegionResponse(
  region: Region,
  scores: WaterQualityScore[],
  violations: Violation[]
): string {
  const score = scores.find(s => Number(s.regionId) === Number(region.id));
  const regionViolations = violations.filter(v => Number(v.regionId) === Number(region.id));
  const activeViolations = regionViolations.filter(v => v.status === Variant_Active_PendingInvestigation_Resolved.Active);

  let response = `Water Quality Status for ${region.name}:\n\n`;

  if (score) {
    response += `💧 Quality Score: ${Number(score.score)}/100\n`;
    response += `Last measured: ${new Date(Number(score.lastMeasured) / 1000000).toLocaleDateString()}\n\n`;
  }

  response += `👥 Population served: ${Number(region.population).toLocaleString()}\n\n`;

  if (activeViolations.length > 0) {
    response += `⚠️ Active Violations: ${activeViolations.length}\n`;
    activeViolations.forEach(v => {
      response += `• ${formatViolationType(v.vtype)}\n`;
    });
    response += `\nPlease follow safety guidelines and check the violations dashboard for updates.`;
  } else {
    response += `✓ No active violations\nWater is safe to drink.`;
  }

  return response;
}

function generateContaminationExplanation(query: string): string {
  if (query.includes('e. coli') || query.includes('ecoli')) {
    return `E. Coli Contamination - What You Need to Know:

E. coli bacteria can cause serious illness, especially in children, elderly, and those with weakened immune systems.

What it means:
• Indicates fecal contamination in water
• Can cause stomach cramps, diarrhea, and vomiting
• Usually results from sewage or animal waste

What to do:
✓ Follow boil water notices immediately
✓ Boil water for 1 minute before drinking or cooking
✓ Use bottled water for drinking and food prep
✓ Avoid swallowing water while bathing

The water authority is working to fix the issue. Check the violations dashboard for updates.`;
  }

  if (query.includes('lead')) {
    return `Lead Contamination - What You Need to Know:

Lead in drinking water is especially dangerous for children and pregnant women.

What it means:
• Usually comes from old pipes or plumbing
• Can cause developmental issues in children
• Accumulates in the body over time
• No safe level of lead exposure

What to do:
✓ Use only cold water for drinking and cooking
✓ Run water for 30 seconds before using
✓ Consider a certified lead filter
✓ Get children tested for lead exposure
✓ Use bottled water for infant formula

Contact your water authority about pipe replacement programs.`;
  }

  if (query.includes('boil')) {
    return `Boil Water Notice - What You Need to Know:

A boil water notice means the water may contain harmful bacteria or parasites.

What to do:
✓ Boil water for at least 1 minute before use
✓ Use boiled or bottled water for:
  • Drinking
  • Making ice
  • Brushing teeth
  • Washing dishes
  • Preparing food
  • Pet water

You can use tap water for:
• Showering (avoid swallowing)
• Laundry
• Cleaning

The notice will be lifted once water tests confirm it's safe.`;
  }

  return `Water contamination can come from various sources. Common types include:

• E. Coli: Bacterial contamination from sewage
• Lead: From old pipes and plumbing
• Chemical spills: Industrial or agricultural runoff

Each type requires different precautions. Ask me about a specific contaminant for detailed guidance, or check the violations dashboard for your area.`;
}

function formatViolationType(vtype: ViolationType): string {
  switch (vtype) {
    case ViolationType.BoilWaterNotice:
      return 'Boil Water Notice';
    case ViolationType.EColiContamination:
      return 'E. Coli';
    case ViolationType.LeadContamination:
      return 'Lead';
    default:
      return 'Unknown';
  }
}
