/**
 * GHMC / HMDA / Telangana Building Rules:
 *  - G.O. Ms. No. 168 (2012) Table-III (Non-High-Rise ≤ 18 m)
 *  - G.O. Ms. No. 168 Rule 7 Table-IV (High-Rise > 18 m, up to 10+ floors)
 *  - G.O. Ms. No. 7 (stilt exclusive-parking exemption)
 *  - TG-bPASS Act 2020 / BuildNow unified portal approval tiers
 *  - NBC 2026 residential interior & safety standards
 *
 * Indicative planning checks only — exact setbacks, road-widening lines,
 * AAI funnel contours, and statutory NOCs must be verified on site before filing.
 */

export interface PlotPointFt {
  x: number;
  y: number;
}

export interface GhmcPlotInput {
  widthFt: number;
  depthFt: number;
  roadWidthFt: number;
  isCorner: boolean;
  floors: number; // 1..10 habitable floors (1 = G+0 or S+1)
  hasStilt: boolean;
  customAreaSqFt?: number; // exact Shoelace area when drawn polygon is active
}

export interface GhmcCheckResult {
  areaSqFt: number;
  areaSqYds: number;
  areaSqM: number;
  bracketLabel: string;
  roadBandLabel: string;
  isHighRise: boolean;
  tableUsed: 'Table-III (Low / Mid-Rise)' | 'Table-IV (High-Rise)';

  // Minimum statutory setbacks (meters & feet)
  frontM: number;
  rearM: number;
  leftM: number;
  rightM: number;
  frontFt: number;
  rearFt: number;
  leftFt: number;
  rightFt: number;

  // Net buildable ground envelope
  buildableWidthFt: number;
  buildableDepthFt: number;
  buildableFootprintSqFt: number;
  groundCoveragePct: number;
  envelopeWarning: boolean;

  // Height, road width & stilt rules
  habitableHeightM: number; // excl. exclusive parking stilt
  totalPhysicalHeightM: number; // incl. plinth + stilt
  totalPhysicalHeightFt: number;
  maxPermissibleHeightM: number;
  minRequiredRoadM: number;
  roadWidthCompliant: boolean;
  maxRecommendedFloors: number;
  heightCompliant: boolean;
  stiltRecommended: boolean;
  stiltNote: string;

  // Approval route (TG-bPASS Act 2020 / BuildNow)
  approvalTier:
    | 'Instant Registration'
    | 'Instant Approval'
    | 'Single-Window Approval'
    | 'High-Rise Single-Window';
  approvalTimeline: string;
  approvalDetail: string;

  // Mandatory requirements & compliance alerts
  rainwaterHarvestingRequired: boolean;
  mortgage10PctApplies: boolean;
  fireNocRequired: boolean;
  aaiCheckRequired: boolean;
  greenStrip2mRequired: boolean;
  organizedOpenSpace10Pct: boolean;
  parkingRecommendation: string;
  cornerSplayM: number;
  balconyMaxProjectionM: number;
  isCompliant: boolean;
  alerts: string[];
  mandates: Array<{ label: string; value: string; status: 'ok' | 'warn' | 'info' }>;
}

const FT_TO_M = 0.3048;
const M_TO_FT = 3.28084;
const round1 = (n: number) => Math.round(n * 10) / 10;

function getRoadBand(roadWidthFt: number): {
  band: 'le12' | '12to18' | '18to24' | '24to30' | 'gt30';
  label: string;
  roadM: number;
} {
  // Map standard 40 ft (12.19m) colony street to ≤12m residential band to avoid unfair jump
  if (roadWidthFt <= 40) {
    return { band: 'le12', label: '≤ 12 m (≤ 40 ft)', roadM: 12 };
  }
  if (roadWidthFt <= 60) {
    return { band: '12to18', label: '12–18 m (40–60 ft)', roadM: 18 };
  }
  if (roadWidthFt <= 80) {
    return { band: '18to24', label: '18–24 m (60–80 ft)', roadM: 24 };
  }
  if (roadWidthFt <= 100) {
    return { band: '24to30', label: '24–30 m (80–100 ft)', roadM: 30 };
  }
  return { band: 'gt30', label: '> 30 m (100 ft+)', roadM: 36 };
}

function getTable3FrontSetbackM(
  areaSqM: number,
  band: 'le12' | '12to18' | '18to24' | '24to30' | 'gt30'
): number {
  if (areaSqM <= 200) {
    return band === 'le12' || band === '12to18' ? 1.5 : 3.0;
  }
  if (areaSqM <= 300) {
    return { le12: 2.0, '12to18': 3.0, '18to24': 3.0, '24to30': 5.0, gt30: 6.0 }[band];
  }
  return { le12: 3.0, '12to18': 4.0, '18to24': 5.0, '24to30': 6.0, gt30: 7.5 }[band];
}

// G.O. Ms. No. 168 Rule 7 Table-IV (High-Rise Buildings > 18m)
function getTable4HighRise(heightM: number): {
  setbackM: number;
  minRoadM: number;
  bracket: string;
} {
  if (heightM <= 21) return { setbackM: 7.0, minRoadM: 12, bracket: 'High-Rise (18–21 m)' };
  if (heightM <= 24) return { setbackM: 8.0, minRoadM: 12, bracket: 'High-Rise (21–24 m)' };
  if (heightM <= 27) return { setbackM: 9.0, minRoadM: 18, bracket: 'High-Rise (24–27 m)' };
  if (heightM <= 30) return { setbackM: 10.0, minRoadM: 18, bracket: 'High-Rise (27–30 m)' };
  if (heightM <= 35) return { setbackM: 11.0, minRoadM: 24, bracket: 'High-Rise (30–35 m)' };
  return { setbackM: 12.0, minRoadM: 24, bracket: 'High-Rise (35–40 m)' };
}

export function evaluateGhmcRules(input: GhmcPlotInput): GhmcCheckResult {
  const areaSqFt = Math.max(
    100,
    Math.round(input.customAreaSqFt && input.customAreaSqFt > 80 ? input.customAreaSqFt : input.widthFt * input.depthFt)
  );
  const areaSqYds = Math.round(areaSqFt / 9);
  const areaSqM = round1(areaSqFt * 0.092903);

  const floorToFloorM = 3.1; // ~10'2" standard habitable floor-to-floor
  const stiltClearM = input.hasStilt ? 2.75 : 0;
  const plinthM = 0.6;
  const habitableHeightM = round1(input.floors * floorToFloorM);
  const totalPhysicalHeightM = round1(plinthM + stiltClearM + habitableHeightM);
  const totalPhysicalHeightFt = round1(totalPhysicalHeightM * M_TO_FT);

  const { band, label: roadBandLabel, roadM: effectiveRoadM } = getRoadBand(input.roadWidthFt);
  const isHighRise = habitableHeightM > 18.0;

  let bracketLabel = '200–300 sq.m';
  let maxPermissibleHeightM = 10;
  let frontM = 3;
  let rearM = 1.5;
  let leftM = 1.5;
  let rightM = 1.5;
  let minRequiredRoadM = 0;
  let stiltRecommended = false;

  if (isHighRise) {
    // Table-IV applies: uniform all-round setback & mandatory minimum abutting road width!
    const t4 = getTable4HighRise(habitableHeightM);
    bracketLabel = t4.bracket;
    maxPermissibleHeightM = 35; // up to ~10–11 habitable floors
    frontM = t4.setbackM;
    rearM = t4.setbackM;
    leftM = t4.setbackM;
    rightM = t4.setbackM;
    minRequiredRoadM = t4.minRoadM;
    stiltRecommended = true;
  } else {
    // Table-III (Non-High-Rise ≤ 18 m)
    let sideRearM = 1.5;
    if (areaSqM <= 50) {
      bracketLabel = 'Up to 50 sq.m';
      maxPermissibleHeightM = 7;
      sideRearM = 0;
    } else if (areaSqM <= 100) {
      bracketLabel = '50–100 sq.m';
      maxPermissibleHeightM = input.floors <= 2 ? 7 : 10;
      sideRearM = 0.5;
    } else if (areaSqM <= 200) {
      bracketLabel = '100–200 sq.m';
      maxPermissibleHeightM = 10;
      sideRearM = 1.0;
    } else if (areaSqM <= 300) {
      bracketLabel = '200–300 sq.m';
      maxPermissibleHeightM = 10;
      sideRearM = 1.5;
      stiltRecommended = true;
    } else if (areaSqM <= 400) {
      bracketLabel = '300–400 sq.m';
      maxPermissibleHeightM = 12;
      sideRearM = 2.0;
      stiltRecommended = true;
    } else if (areaSqM <= 500) {
      bracketLabel = '400–500 sq.m';
      maxPermissibleHeightM = 12;
      sideRearM = 2.5;
      stiltRecommended = true;
    } else if (areaSqM <= 750) {
      bracketLabel = '500–750 sq.m';
      maxPermissibleHeightM = 15;
      sideRearM = habitableHeightM > 12 ? 3.5 : 3.0;
      stiltRecommended = true;
    } else if (areaSqM <= 1000) {
      bracketLabel = '750–1,000 sq.m';
      maxPermissibleHeightM = 15;
      sideRearM = habitableHeightM > 12 ? 4.0 : 3.5;
      stiltRecommended = true;
    } else {
      bracketLabel = 'Above 1,000 sq.m';
      maxPermissibleHeightM = 18;
      sideRearM = 4.5;
      stiltRecommended = true;
    }

    frontM = getTable3FrontSetbackM(areaSqM, band);
    rearM = sideRearM;
    leftM = sideRearM;
    rightM = input.isCorner ? frontM : sideRearM;
  }

  const frontFt = round1(frontM * M_TO_FT);
  const rearFt = round1(rearM * M_TO_FT);
  const leftFt = round1(leftM * M_TO_FT);
  const rightFt = round1(rightM * M_TO_FT);

  const rawBW = input.widthFt - leftFt - rightFt;
  const rawBD = input.depthFt - frontFt - rearFt;
  const envelopeWarning = rawBW < (isHighRise ? 20 : 12) || rawBD < (isHighRise ? 20 : 15);
  const buildableWidthFt = Math.max(10, round1(rawBW));
  const buildableDepthFt = Math.max(12, round1(rawBD));

  // If custom drawn polygon area is smaller than bounding box, proportion footprint honestly
  const boxArea = Math.max(1, input.widthFt * input.depthFt);
  const polygonFillRatio = Math.min(1, areaSqFt / boxArea);
  const buildableFootprintSqFt = Math.max(
    100,
    Math.round(buildableWidthFt * buildableDepthFt * polygonFillRatio)
  );
  const groundCoveragePct = Math.min(100, Math.round((buildableFootprintSqFt / areaSqFt) * 100));

  const heightCompliant = isHighRise
    ? habitableHeightM <= 35.5
    : habitableHeightM <= maxPermissibleHeightM + 0.1;
  const roadWidthCompliant = minRequiredRoadM === 0 || effectiveRoadM >= minRequiredRoadM;
  const maxRecommendedFloors = Math.max(1, Math.floor(maxPermissibleHeightM / floorToFloorM));

  // TG-bPASS / BuildNow Approval Route
  let approvalTier: GhmcCheckResult['approvalTier'] = 'Instant Approval';
  let approvalTimeline = 'Self-Certification';
  let approvalDetail =
    'Plot ≤ 500 sq.m and habitable height ≤ 10 m qualify for self-certified instant approval.';

  if (isHighRise) {
    approvalTier = 'High-Rise Single-Window';
    approvalTimeline = 'Fire + AAI NOCs';
    approvalDetail = `Above 18 m triggers Table-IV high-rise scrutiny with uniform ${frontM} m all-round setbacks, prior Fire NOC, and AAI height clearance.`;
  } else if (areaSqYds <= 75 && habitableHeightM <= 7) {
    approvalTier = 'Instant Registration';
    approvalTimeline = '₹1 Token Fee · Online';
    approvalDetail =
      'Plots up to 75 sq yds (G+1 max, 7 m) need registration only — no formal building permit or OC.';
  } else if (areaSqM > 500 || habitableHeightM > 10.2) {
    approvalTier = 'Single-Window Approval';
    approvalTimeline = '21-Day Statutory Target';
    approvalDetail =
      areaSqM > 500
        ? 'Plot exceeds 500 sq.m — routed via BuildNow / TG-bPASS Single-Window departmental review.'
        : 'Habitable height exceeds 10 m — requires Single-Window departmental review beyond instant self-certification.';
  }

  const rainwaterHarvestingRequired = areaSqM >= 200 || isHighRise;
  const mortgage10PctApplies =
    isHighRise || approvalTier === 'Single-Window Approval' || (areaSqM > 200 && input.floors >= 3);
  const fireNocRequired = isHighRise || totalPhysicalHeightM > 15;
  const aaiCheckRequired = isHighRise;
  const greenStrip2mRequired = isHighRise && frontM >= 9.0;
  const organizedOpenSpace10Pct = isHighRise || areaSqM > 1000;
  const cornerSplayM = input.isCorner ? (input.roadWidthFt > 60 ? 4.5 : 3.0) : 0;
  const balconyMaxProjectionM = isHighRise
    ? 1.5
    : Math.min(1.2, round1(Math.max(0.6, Math.min(leftM, rearM) * 0.5)));

  const parkingRecommendation = isHighRise
    ? 'Stilt + 1–2 Cellar levels required'
    : areaSqM >= 750
      ? 'Stilt + 1 Cellar advised'
      : stiltRecommended
        ? 'Exclusive open Stilt Floor advised'
        : 'Surface / Optional Stilt';

  const stiltNote = input.hasStilt
    ? 'Open parking only (2.5–3.0 m clear); exempt from building height cap.'
    : isHighRise
      ? 'High-rise requires stilt and/or cellar parking with unobstructed fire-tender drive.'
      : stiltRecommended
        ? 'Stilt strongly advised on plots ≥ 200 sq.m for compliant parking.'
        : 'Optional on smaller plots.';

  const alerts: string[] = [];
  if (!isHighRise && !heightCompliant) {
    alerts.push(
      `Habitable height ~${habitableHeightM} m exceeds Table-III cap (${maxPermissibleHeightM} m) for ${bracketLabel}. Either reduce to ${maxRecommendedFloors} floor${maxRecommendedFloors === 1 ? '' : 's'} or move into High-Rise Table-IV planning (needs wider plot & road).`
    );
  }
  if (isHighRise && !roadWidthCompliant) {
    const reqFt = Math.round(minRequiredRoadM * M_TO_FT);
    alerts.push(
      `High-rise height ~${habitableHeightM} m requires minimum ${minRequiredRoadM} m (~${reqFt} ft) abutting road under Table-IV (currently ${input.roadWidthFt} ft).`
    );
  }
  if (envelopeWarning) {
    alerts.push(
      isHighRise
        ? `Table-IV uniform ${frontM} m (${frontFt}') all-round setbacks leave a narrow core (${buildableWidthFt}' × ${buildableDepthFt}'). High-rise usually requires larger amalgamated plots.`
        : `After Table-III setbacks (F ${frontFt}', L ${leftFt}', Rt ${rightFt}'), buildable span is tight. Verify site dimensions and road-widening line.`
    );
  }
  if (isHighRise && !input.hasStilt) {
    alerts.push('Turn on Stilt / Cellar parking — mandatory for multi-floor high-rise permissions.');
  } else if (!input.hasStilt && areaSqM >= 200 && input.floors >= 2) {
    alerts.push('No stilt floor selected — ensure compliant off-street parking inside setbacks.');
  }

  const mandates: GhmcCheckResult['mandates'] = [
    {
      label: 'Approval Route',
      value: `${approvalTier} · ${approvalTimeline}`,
      status: isHighRise ? 'warn' : approvalTier === 'Single-Window Approval' ? 'info' : 'ok',
    },
    {
      label: isHighRise ? 'Table-IV All-Round Setback' : 'Table-III Setbacks',
      value: isHighRise
        ? `${frontM}m (${frontFt}') on all 4 sides`
        : `F ${frontM}m · R ${rearM}m · L ${leftM}m · Rt ${rightM}m`,
      status: envelopeWarning ? 'warn' : 'ok',
    },
    {
      label: isHighRise ? 'Road Width Requirement' : 'Max Height (excl. stilt)',
      value: isHighRise
        ? `${roadBandLabel} (min ${minRequiredRoadM}m req.)`
        : `~${habitableHeightM}m / ${maxPermissibleHeightM}m limit`,
      status: isHighRise
        ? roadWidthCompliant
          ? 'ok'
          : 'warn'
        : heightCompliant
          ? 'ok'
          : 'warn',
    },
    {
      label: 'Parking Provision',
      value: parkingRecommendation,
      status: !input.hasStilt && stiltRecommended ? 'warn' : 'ok',
    },
    {
      label: 'Fire & Safety NOC',
      value: fireNocRequired ? 'Mandatory DG Fire Services NOC' : 'Standard NBC Egress',
      status: fireNocRequired ? 'warn' : 'ok',
    },
    {
      label: aaiCheckRequired ? 'AAI Airport Clearance' : 'Rainwater Harvesting',
      value: aaiCheckRequired
        ? 'Prior NOC required in funnel zones'
        : rainwaterHarvestingRequired
          ? 'Mandatory Pit (≥ 200 sq.m)'
          : 'Recommended',
      status: aaiCheckRequired ? 'info' : rainwaterHarvestingRequired ? 'info' : 'ok',
    },
  ];

  if (greenStrip2mRequired) {
    mandates.push({
      label: 'Green Periphery Strip',
      value: 'Min 2.0 m soft-landscape band',
      status: 'info',
    });
  }
  if (organizedOpenSpace10Pct) {
    mandates.push({
      label: 'Tot-Lot / Open Space',
      value: '10% ground area open to sky',
      status: 'info',
    });
  }
  if (mortgage10PctApplies) {
    mandates.push({
      label: '10% Govt. Mortgage',
      value: 'Applicable (released after OC)',
      status: 'info',
    });
  }
  if (input.isCorner && !isHighRise) {
    mandates.push({
      label: 'Corner Plot Rule',
      value: `2nd road = ${frontM}m setback + ${cornerSplayM}m splay`,
      status: 'info',
    });
  }

  return {
    areaSqFt,
    areaSqYds,
    areaSqM,
    bracketLabel,
    roadBandLabel,
    isHighRise,
    tableUsed: isHighRise ? 'Table-IV (High-Rise)' : 'Table-III (Low / Mid-Rise)',
    frontM,
    rearM,
    leftM,
    rightM,
    frontFt,
    rearFt,
    leftFt,
    rightFt,
    buildableWidthFt,
    buildableDepthFt,
    buildableFootprintSqFt,
    groundCoveragePct,
    envelopeWarning,
    habitableHeightM,
    totalPhysicalHeightM,
    totalPhysicalHeightFt,
    maxPermissibleHeightM,
    minRequiredRoadM,
    roadWidthCompliant,
    maxRecommendedFloors,
    heightCompliant,
    stiltRecommended,
    stiltNote,
    approvalTier,
    approvalTimeline,
    approvalDetail,
    rainwaterHarvestingRequired,
    mortgage10PctApplies,
    fireNocRequired,
    aaiCheckRequired,
    greenStrip2mRequired,
    organizedOpenSpace10Pct,
    parkingRecommendation,
    cornerSplayM,
    balconyMaxProjectionM,
    isCompliant: (isHighRise ? roadWidthCompliant : heightCompliant) && !envelopeWarning,
    alerts,
    mandates,
  };
}

export const GHMC_FT_TO_M = FT_TO_M;
