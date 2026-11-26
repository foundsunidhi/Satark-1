# SATARK — Disaster Awareness Portal

SATARK is a responsive disaster-awareness prototype for weather and flood preparedness. It includes a demo dashboard, a Leaflet risk map, a searchable and filterable alert feed, English/Hindi UI strings, safety guidance, emergency-help information, and a rule-based preparedness assistant.

> **Important:** This project uses simulated alerts and risk zones for demonstration. It is not an official warning service, does not receive live IMD/NDMA data, and must not be used as an emergency authority. In India, call **112** for the national emergency number; consult official government sources for current local guidance.

## Requirements

- Node.js 20 or newer
- pnpm (the repository package manager)

## Install and run locally

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`. To check types, run `pnpm exec tsc --noEmit`. To create a production build, run `pnpm build`.

## Project structure

```text
app/
  globals.css             Responsive portal styles and Leaflet map styling
  layout.tsx              Root layout and page metadata
  page.tsx                Portal route entry point
components/satark/
  app-shell.tsx            Dashboard, navigation, alerts, guides, assistant, and dialogs
  risk-map.tsx             Leaflet map, demo risk overlays, and alert markers
data/
  alerts.ts                Clearly identified simulated alert records
locales/
  en.json                  English interface strings
  hi.json                  Hindi interface strings
public/                    Static app assets
```

## Data and integrations

The alert records in `data/alerts.ts` are local mock data and are not connected to an external warning feed, database, or AI service. The assistant uses simple in-app intent matching and prepared safety guidance; it does not send user text to a model. The Leaflet basemap requires an internet connection to fetch OpenStreetMap tiles. Add an official, validated data source and a backend before using this prototype for operational alerts.

## Safety and accessibility

- Severity, map zones, timestamps, and distances are illustrative mock values.
- Enable browser location only when you want the map to use your device location; the browser controls permission.
- Controls have accessible names, the alerts can be navigated by keyboard, and the map includes accessible labels and tooltips.
- Verify all preparedness instructions and contact information against current official sources before any public or operational deployment.
