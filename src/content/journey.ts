import type { Text } from './markers';
import { site } from './site';

export interface Milestone {
  date: Text;
  title: Text;
  detail?: Text;
  place?: Text;
}

const employer = site.employer.value;

/** Chapter 04 — Takeoff. Dates and titles follow the CV extract in the brief. */
export const journey: Milestone[] = [
  {
    date: '08/2021 – 06/2025',
    title: 'Fulbright University Vietnam',
    detail: 'Bachelor of Arts with honors, Vietnam Studies, minor in Economics',
  },
  {
    date: '12/2022 – 06/2025',
    title: 'Co-founder and President, Fulbright Digital Humanities Lab',
  },
  {
    date: '2022',
    title: 'Co-founder and Project Coordinator, Braille Music Library',
  },
  {
    date: '2024',
    title: 'International Summer School, National Chengchi University, Taiwan',
    detail: 'Fully funded by the Global Engagement Summer Study Grants',
  },
  {
    date: '2025',
    title: 'Vietnam Delegate, Regen Asia Summit and Asian Undergraduate Symposium',
    detail: 'Regen Asia Summit, NUS, Singapore; Asian Undergraduate Symposium, Singapore',
  },
  {
    date: '06/2025 – 02/2026',
    title: `Accountant, ${employer}`,
    place: 'Hanoi',
    detail: 'Core finance team during the startup phase; Project Coordinator for SAP S/4HANA Phase 1',
  },
  {
    date: '02/2026 – 06/2026',
    title: `Market Development Executive, ${employer}`,
    place: 'Hanoi',
    detail:
      'Managed and developed relationships with 150+ travel agencies and strategic partners across Northern Vietnam; evaluated and worked with General Sales Agents across Taiwan, Korea, Singapore and China',
  },
  {
    date: '06/2026 – 12/2026',
    title: `Sales Policy & Market Management Specialist, Headquarters (HDQ), ${employer}`,
    place: 'Hanoi',
    detail: 'Sales processes, channel policies and playbooks; Revenue, Pax and Yield analysis; KPI dashboards for management',
  },
  {
    date: '12/2026 – Present',
    title: `Sales Manager, Malaysia & India Markets, ${employer}`,
    place: 'Hanoi',
    detail:
      'Revenue plans for the Malaysia and India markets; expanding sales channels through GSAs, agents and partners; relationships with airlines, travel companies and OTAs; market and competitor analysis to propose fares and sales programmes; trade promotion (roadshows, FAM trips, trade fairs)',
  },
];
