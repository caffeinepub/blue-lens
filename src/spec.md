# Specification

## Summary
**Goal:** Ensure the app ships with a complete seeded demo dataset and backend APIs so all major UI pages render meaningful, non-empty content immediately after deployment.

**Planned changes:**
- Seed backend on initialization with multiple Regions (realistic coordinates/populations), WaterQualityScores (0–100 with `lastMeasured`) for each Region, and Violations across all required statuses and types referencing valid `regionId`s.
- Add/complete a backend method to create WaterQualityScore entries (used by seeding and available for future use), including validation to reject scores for non-existent Regions.
- Verify/adjust frontend data usage so Map, Violations dashboard, Analytics dashboard, and Assistant experience display content derived from the seeded backend data (keeping the compliance trend chart simulated as-is).

**User-visible outcome:** After deployment, the Map, Violations, Analytics, and Assistant screens show populated region markers/details, KPIs/tables, and analytics derived from seeded Regions, WaterQualityScores, and Violations—without requiring any manual data entry.
