// The fiscal-federalism investigation. The argument and wording are Siddharth's;
// the corrections made for this edition are listed in `corrections`.
//
// Sources for the 16th Finance Commission paragraph: All India Radio (submission,
// 17 November 2025) and PRS Legislative Research (tabling, weights and shares).

export type Chart = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  source: string;
};

export type NoteSection = {
  heading: string | null;
  paragraphs: string[];
  chart?: Chart;
  after?: string[];
};

export const researchNote = {
  title: "The States That Pay vs. The States That Receive",
  subtitle: "India’s ₹14 Lakh Crore Question",
  byline: "Siddharth Shah · April 2026",
  description:
    "Uttar Pradesh, with a GSDP roughly equal to Karnataka’s, receives 4.9 times more central money.",
  edition:
    "Updated 30 November 2026. The analysis uses 2025-26 Budget Estimates under the 15th Finance Commission formula.",
  keyFigures: [
    {
      figure: "4.9×",
      text: "Central transfers to Uttar Pradesh compared with Karnataka, 2025-26",
    },
    {
      figure: "22.8% · 2.9%",
      text: "Central transfers as a share of GSDP: Bihar and Karnataka",
    },
    {
      figure: "₹10.17 · ₹5.05",
      text: "Lakh crore to six Northern states and to six Southern and Western states",
    },
  ],
  lede: "Uttar Pradesh, with a GSDP roughly equal to Karnataka’s, receives 4.9 times more central money. Not because it produces more. Not because it innovates more. But because it has more people, and in India’s fiscal architecture, population is the formula that pays.",
  sections: [
    {
      heading: null,
      paragraphs: [
        "The 15th Finance Commission allocates 41% of the divisible tax pool to states. The formula weights population at 15%, demographic performance at 12.5%, area at 15%, and income distance at 45%. On paper, it looks redistributive and fair. In practice, it has created a machine that quietly punishes the states that did exactly what the Centre asked them to do: control their fertility, grow their economies, and build their own tax bases.",
      ],
      chart: {
        src: "/charts/chart1_devolution_intensity.png",
        width: 1979,
        height: 1278,
        alt: "Bar chart of central transfers as a share of state GSDP, with Bihar highest at 22.8% and Karnataka lowest at 2.9%.",
        caption:
          "Central transfers as % of state GSDP. The asymmetry is structural, not marginal.",
        source: "RBI, State Finances 2025-26; MoSPI (GSDP).",
      },
      after: [
        "The data is unequivocal. Bihar receives central transfers worth 22.8% of its entire GSDP, nearly a quarter of its economy is simply handed down from New Delhi. Karnataka? 2.9%. Maharashtra, which generates the largest single-state contribution to India’s direct tax pool? 3.7%. Tamil Nadu, Gujarat, Telangana, all clustered below 4%. These are not rounding errors. This is a structural transfer of wealth from states that generate revenue to states that generate votes.",
      ],
    },
    {
      heading: "The Demographic Trap",
      paragraphs: [
        "The divergence runs deeper than fiscal formulas. Plot the Total Fertility Rate against per-capita income across India’s major states and a pattern emerges so stark it barely needs a regression line.",
      ],
      chart: {
        src: "/charts/chart2_tfr_vs_income.png",
        width: 1969,
        height: 1380,
        alt: "Scatter plot of total fertility rate against per-capita income. Southern and Western states cluster lower right; Bihar, Uttar Pradesh and Jharkhand sit upper left with the highest fertility and low incomes.",
        caption:
          "Northern states sit upper-left: high fertility, low income. Southern/Western states cluster lower-right.",
        source: "NFHS-5 (2019-21); MoSPI.",
      },
      after: [
        "Northern states including Bihar (TFR 3.0), Uttar Pradesh (2.4), Jharkhand (2.3) sit in the upper-left quadrant. Southern and Western states, Karnataka, Telangana, Maharashtra (all 1.7), Tamil Nadu, Kerala (1.8), cluster in the lower-right. The average TFR of the Northern six is 2.25; the Southern/Western six average 1.77. One group is still adding people above replacement rate. The other stopped a generation ago.",
        "This matters because the Finance Commission formula rewards population size. States that invested in education, women’s empowerment, and family planning, the very policies Delhi’s own planners championed, now find themselves fiscally penalised for their success. Every child not born in Tamil Nadu is a fraction of a percentage point lost in the next devolution formula. That is not a policy outcome. That is a perverse incentive built into the devolution formula.",
      ],
    },
    {
      heading: "The Absolute Numbers",
      paragraphs: [
        "Strip away the ratios and look at the raw transfers. In the 2025-26 Budget Estimates, the six Northern states are budgeted to receive ₹10.17 lakh crore in central devolution and grants. The six Southern/Western states will receive ₹5.05 lakh crore. The Northern six get twice as much, despite producing half the economic output.",
      ],
      chart: {
        src: "/charts/chart3_absolute_devolution.png",
        width: 2178,
        height: 1312,
        alt: "Bar chart of central transfers by state in thousand crore rupees: Uttar Pradesh at 366, far ahead of Bihar at 194 and every other state.",
        caption: "Uttar Pradesh alone receives more than Karnataka, Tamil Nadu, and Gujarat combined.",
        source: "RBI, State Finances 2025-26, Statement 17 (2025-26 Budget Estimates).",
      },
      after: [
        "This is not an argument against redistribution. Every federal democracy transfers resources from richer to poorer regions. Germany does it. The United States does it. But in those systems, the transfer comes with convergence: poorer regions gradually catch up. In India, the data suggests something closer to dependence.",
      ],
    },
    {
      heading: "The Growth Question",
      paragraphs: [
        "If the transfers were working, if Bihar and UP were converging toward Maharashtra and Karnataka, the fiscal architecture would justify itself. But the growth trajectories tell a more complicated story.",
      ],
      chart: {
        src: "/charts/chart4_growth_trajectories.png",
        width: 2379,
        height: 1581,
        alt: "Line chart of state GSDP indexed to 2019-20: Karnataka grows most, and the Southern and Western average ends slightly above the Northern average in 2023-24.",
        caption: "Since 2019-20, the Southern/Western states have grown faster in aggregate.",
        source: "MoSPI (GSDP).",
      },
      after: [
        "Karnataka’s GSDP has expanded by over 55% in nominal terms; Bihar and Madhya Pradesh sit closer to 45%. The states receiving less from the Centre are not just richer, they are pulling further ahead. The transfers are not closing the gap. They are financing a parallel economy of welfare schemes, infrastructure deficits, and electoral expenditure that generates political returns without proportional economic convergence.",
      ],
    },
    {
      heading: "The Position",
      paragraphs: [
        "The 16th Finance Commission, chaired by Arvind Panagariya, faced a choice that was ultimately political, not technical: continue a formula that rewards demographic expansion and penalises fiscal discipline, or restructure the compact to incentivise the outcomes India actually needs: stable and distributed fertility, higher own-tax revenue, reduced borrowing, and genuine convergence.",
        "Its report, submitted on 17 November 2025 and tabled in Parliament on 1 February 2026, covers 2026-31. It kept the states’ share of the divisible pool at 41% and added contribution to GDP as a criterion, weighted at 10%. Population (2011 Census) rose from 15% to 17.5%, demographic performance fell from 12.5% to 10%, area from 15% to 10% and income distance from 45% to 42.5%, and the 2.5% for tax effort was dropped. Karnataka’s share rose from 3.65% to 4.13%; Uttar Pradesh’s moved from 17.94% to 17.62%.",
        "The architecture analysed here does not merely redistribute wealth. It redistributes incentives, in the wrong direction. States that built their own prosperity are asked to subsidise states that didn’t, while receiving no mechanism to recoup, no timeline for convergence, and no accountability for outcomes. If this asymmetry is not addressed before the next Census reshapes parliamentary constituencies, the question will stop being fiscal and start being existential.",
        "India’s federal compact was designed for a young, growing, industrialising nation. The nation that exists today, demographically split, economically divergent, and politically polarised along precisely these fault lines, needs a new one.",
      ],
    },
  ] satisfies NoteSection[],
  method: [
    "Transfers are gross devolution and transfers from the Centre in 2025-26 Budget Estimates (RBI, State Finances 2025-26, Statement 17).",
    "4.9×: Uttar Pradesh ₹3,66,217 crore divided by Karnataka ₹74,877 crore.",
    "Shares of GSDP divide the 2025-26 Budget Estimates by 2023-24 state GSDP.",
    "Six Northern states (Uttar Pradesh, Bihar, Madhya Pradesh, Rajasthan, Jharkhand, Chhattisgarh): ₹10.17 lakh crore. Six Southern and Western states (Maharashtra, Karnataka, Tamil Nadu, Kerala, Telangana, Gujarat): ₹5.05 lakh crore.",
    "State GSDP from MoSPI; fertility rates from NFHS-5 (2019-21). Charts made with Python (pandas, Matplotlib).",
    "16th Finance Commission figures from its report as summarised by PRS Legislative Research.",
  ],
  sourceLinks: [
    {
      label: "PRS Legislative Research: report of the 16th Finance Commission",
      href: "https://prsindia.org/policy/report-summaries/report-of-the-16th-finance-commission-for-2026-31",
    },
    {
      label: "All India Radio: the Commission submits its report",
      href: "https://www.newsonair.gov.in/16th-finance-commission-submits-2026-31-report-to-president-murmu",
    },
  ],
};
