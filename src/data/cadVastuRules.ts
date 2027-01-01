export interface VastuCategoryManifest {
  id: string;
  shortCode: string;
  file: string;
  name: string;
  consensus_tier: string;
  rules_count: number;
  checks_count: number;
}

export interface VastuEngineManifest {
  manifest_version: string;
  updated_at: string;
  treatises_count: number;
  vastu_checks: number;
  nbc_checks: number;
  total_categories: number;
  total_rules: number;
  total_checks: number;
  consensus_model: {
    tier_1_non_negotiables: string;
    tier_2_major_standards: string;
    tier_3_premium_unique: string;
  };
  bis_info: {
    category: string;
    category_id: string;
    version: string;
    total_rules: number;
    statutory_tier: string;
  };
  bis_top_count: number;
  categories: VastuCategoryManifest[];
}

export interface CanonicalVastuRule {
  id: string;
  shortLabel: string;
  categoryId: string;
  category: string;
  source_file: string;
  name: string;
  zone: string;
  severity: 'FATAL_DEFECT' | 'CRITICAL_DEFECT' | 'DEFICIENT' | 'STANDARD' | 'AUSPICIOUS_A';
  consensus_tier: 1 | 2 | 3;
  consensus_count: number;
  treatise: string;
  chapter_verse: string;
  sanskrit_text: string;
  translation: string;
  cad_validation: Record<string, string | number | string[] | number[] | Record<string, number>>;
  physical_remedies: string[];
  virtual_remedies: string[];
  bioclimatic_rationale: string;
}

export interface NupurScorecardRow {
  categoryRef: string;
  auditDomain: string;
  checksRun: number;
  baselineScore: number;
  remediatedScore: number;
  netGain: number;
  finalStatus: string;
}

export interface NupurWalkthroughStep {
  id: string;
  stepNumber: string;
  title: string;
  subtitle: string;
  image: string;
  aspectClass: string;
  caption: string;
  keyFindings: string[];
}

export interface ForensicBenchmarkCase {
  id: string;
  title: string;
  location: string;
  domain: string;
  image: string;
  aspectClass: string;
  beforeLabel: string;
  beforeScore: string;
  afterLabel: string;
  afterScore: string;
  verdict: string;
  highlights: string[];
}

export const VASTU_ENGINE_MANIFEST: VastuEngineManifest = {
  manifest_version: '4.0.0-ENTERPRISE',
  updated_at: 'October 2026',
  treatises_count: 17,
  vastu_checks: 1265,
  nbc_checks: 64,
  total_categories: 17,
  total_rules: 263,
  total_checks: 1329,
  consensus_model: {
    tier_1_non_negotiables:
      'Universal consensus across 4+ classical treatises. Zero tolerance. Violation rejects plan.',
    tier_2_major_standards:
      'Consensus across 2-3 classical treatises. Compliance scored 0-100%. Deductions for defects.',
    tier_3_premium_unique:
      'Specialized regional masteries (Kerala, Bhoja, Maru-Gurjara, Agamas). 100% Negotiable. Awards bonus points.',
  },
  bis_info: {
    category: 'Bureau of Indian Standards & National Building Code of India 2026 Statutory Standards',
    category_id: 'CAT_17_BIS_NBC_2026',
    version: '1.0.0-ENTERPRISE-2026',
    total_rules: 14,
    statutory_tier: 'Priority 1 (Absolute Statutory Mandate - Non-Negotiable Law)',
  },
  bis_top_count: 24,
  categories: [
    {
      id: 'CAT_01_ROOMS',
      shortCode: 'CAT-01',
      file: '01_Room_Placement_Rules.json',
      name: 'Architectural Room Zoning',
      consensus_tier: 'Tier 1 & Tier 2 Hybrid',
      rules_count: 24,
      checks_count: 383,
    },
    {
      id: 'CAT_02_DOORS',
      shortCode: 'CAT-02',
      file: '02_32_Door_Entrance_Rules.json',
      name: '32 Outer Perimeter Door Entrances',
      consensus_tier: 'Tier 1 (Golden Doors) & Tier 2 (Other Padas)',
      rules_count: 32,
      checks_count: 128,
    },
    {
      id: 'CAT_03_BRAHMASTHAN_MARMA',
      shortCode: 'CAT-03',
      file: '03_Brahmasthan_and_Marma_Rules.json',
      name: 'Brahmasthan & Mahamarmas Energy Nexus',
      consensus_tier: 'Tier 1 (Universal Non-Negotiables)',
      rules_count: 14,
      checks_count: 42,
    },
    {
      id: 'CAT_04_AYADI',
      shortCode: 'CAT-04',
      file: '04_Ayadi_Shadvarga_Formulas.json',
      name: 'Ayadi Shadvarga & Ashtavarga Mathematical Canons',
      consensus_tier: 'Tier 1 (Aaya > Vyaya) & Tier 2 (Other 7 Formulas)',
      rules_count: 8,
      checks_count: 24,
    },
    {
      id: 'CAT_05_HYDRO_SOIL',
      shortCode: 'CAT-05',
      file: '05_Subterranean_Water_and_Soil_Rules.json',
      name: 'Subterranean Hydrogeology, Slope & Soil',
      consensus_tier: 'Tier 1 (NE Water) & Tier 2 (Soil & Slope Tests)',
      rules_count: 10,
      checks_count: 30,
    },
    {
      id: 'CAT_06_VEDHAS',
      shortCode: 'CAT-06',
      file: '06_Vedha_and_Obstruction_Rules.json',
      name: 'Architectural Vedhas & External Obstructions',
      consensus_tier: 'Tier 1 (Vithi-Shula) & Tier 2 (Other Vedhas)',
      rules_count: 20,
      checks_count: 60,
    },
    {
      id: 'CAT_07_BIOCLIMATIC',
      shortCode: 'CAT-07',
      file: '07_Bioclimatic_and_Solar_Rules.json',
      name: 'Bioclimatic, Microclimate & Solar Science',
      consensus_tier: 'Tier 2 Major Standards',
      rules_count: 8,
      checks_count: 24,
    },
    {
      id: 'CAT_08_PROPORTIONS',
      shortCode: 'CAT-08',
      file: '08_Structural_Heights_and_Proportions.json',
      name: 'Structural Proportions, Aspect Ratios & Plinths',
      consensus_tier: 'Tier 1 (Aspect Ratio <= 2.0) & Tier 2 (Plinths)',
      rules_count: 8,
      checks_count: 54,
    },
    {
      id: 'CAT_09_MANDALA',
      shortCode: 'CAT-09',
      file: '09_Paramasayika_81_Pada_Devatas.json',
      name: 'Paramasayika 81-Pada Devatas & Energy Nodes',
      consensus_tier: 'Tier 1 Universal Geometry',
      rules_count: 45,
      checks_count: 135,
    },
    {
      id: 'CAT_10_UNIQUE_MASTERY',
      shortCode: 'CAT-10',
      file: '10_Unique_Regional_Mastery_Rules.json',
      name: 'Specialized Classical & Regional Treatise Mastery',
      consensus_tier: 'Tier 3 Premium Unique (Negotiable / Bonus)',
      rules_count: 12,
      checks_count: 36,
    },
    {
      id: 'CAT_11_STAIRCASE',
      shortCode: 'CAT-11',
      file: '11_Staircase_and_Circulation_Rules.json',
      name: 'Vertical Circulation, Staircases & Ramp Canons',
      consensus_tier: 'Tier 1 (SW/S/W Quadrant, Odd Steps) & Tier 2',
      rules_count: 14,
      checks_count: 76,
    },
    {
      id: 'CAT_12_ARBORICULTURE',
      shortCode: 'CAT-12',
      file: '12_Arboriculture_and_Landscape_Trees_Rules.json',
      name: 'Arboriculture, Landscape Trees & Biophilic Canons',
      consensus_tier: 'Tier 1 (4 Sacred Fig Inversions) & Tier 2 (Species)',
      rules_count: 12,
      checks_count: 53,
    },
    {
      id: 'CAT_13_INTERIORS',
      shortCode: 'CAT-13',
      file: '13_Interior_Ergonomics_and_Furniture_Rules.json',
      name: 'Interior Ergonomics, Furniture & Bio-Magnetic Canons',
      consensus_tier: 'Tier 1 (Head to South/East, Safe to North) & Tier 2',
      rules_count: 12,
      checks_count: 66,
    },
    {
      id: 'CAT_14_WATER_SEPTIC',
      shortCode: 'CAT-14',
      file: '14_Water_Plumbing_and_Septic_Hierarchy.json',
      name: 'Hydraulic Engineering, OHT & Septic Disposal Hierarchy',
      consensus_tier: 'Tier 1 (OHT in SW, Septic in SSW/WNW, Sump in NE)',
      rules_count: 10,
      checks_count: 56,
    },
    {
      id: 'CAT_15_ROOF_STRUCTURE',
      shortCode: 'CAT-15',
      file: '15_Roof_Pitch_Truss_and_Structural_Joinery.json',
      name: 'Roof Geometry, Trusses, Overhead Beams & Joinery Canons',
      consensus_tier: 'Tier 1 (SW-to-NE Drainage, Tula-Vedha Relief)',
      rules_count: 10,
      checks_count: 50,
    },
    {
      id: 'CAT_16_GATE_DOOR_ALIGNMENT',
      shortCode: 'CAT-16',
      file: '16_Compound_Gate_vs_Main_Door_Alignment_Rules.json',
      name: 'Outer Site Gate vs Main House Door Alignment Canons',
      consensus_tier: 'Tier 1 (Inward Swing, Axial Baffle, Corner Prohibition)',
      rules_count: 10,
      checks_count: 48,
    },
    {
      id: 'CAT_17_BIS_NBC_2026',
      shortCode: 'CAT-17',
      file: '17_BIS_NBC_2026_Statutory_Building_Standards.json',
      name: 'Bureau of Indian Standards & National Building Code of India 2026 Statutory Building Standards',
      consensus_tier: 'Priority 1 (Absolute Statutory Mandates - SP 7, IS 456, IS 1893, IS 13920, IS 2470)',
      rules_count: 14,
      checks_count: 64,
    },
  ],
};

export const CANONICAL_VASTU_RULES: CanonicalVastuRule[] = [
  {
    id: 'ROOM_01_KITCHEN',
    shortLabel: 'Kitchen Agneya',
    categoryId: 'CAT_01_ROOMS',
    category: 'Architectural Room Zoning (CAT-01)',
    source_file: '01_Room_Placement_Rules.json',
    name: 'Kitchen (Cooking Area / Stove / Pachana-Agara)',
    zone: 'Architectural Room Zoning (CAT-01)',
    severity: 'STANDARD',
    consensus_tier: 1,
    consensus_count: 6,
    treatise: 'Vishwakarma Prakash',
    chapter_verse: 'Ch. 2, Shloka 82',
    sanskrit_text:
      'आग्नेय्यां पचनागारं धनधान्यविवर्धनम् । ऐशान्यां पाचकं कुर्यात् कुलनाशस्ततो भवेत् ॥',
    translation:
      'The cooking kitchen in Agneya (SE) increases wealth and grains. If cooking is done in Ishana (NE), family ruin occurs.',
    cad_validation: {
      ideal_zones: ['SE'],
      acceptable_zones: ['SSE', 'NW'],
      forbidden_zones: ['NE', 'NNE', 'ENE', 'SW', 'SSW', 'Brahmasthan'],
      angular_bearing_degrees: [123.75, 146.25],
      boundary_distance: 'Clear of external boundary wall by minimum 0.5m',
      clearance_conditions:
        'Cooking stove must face East; sink must be separated from stove by minimum 0.9m (3 ft).',
    },
    physical_remedies: [
      'If placed in NW, cook facing East with warm amber task lighting.',
      'If placed in E, install green marble under cooking hob to moderate wood-to-fire transition.',
    ],
    virtual_remedies: [
      'Install copper energy strip (12mm width, 0.5mm thickness) perimeter floor border around cooking stove platform if in non-SE zone.',
      'Install Agni Yantra with four natural carnelian pyramids in South-East corner to anchor displaced fire element.',
    ],
    bioclimatic_rationale:
      'South-East orientation utilizes the prevailing morning-to-midday solar heat while ensuring smoke and kitchen vapors are vented downwind without traversing the living or sleeping areas. Prevailing trade winds carry airborne grease and odors outdoors.',
  },
  {
    id: 'ROOM_02_MASTER_BEDROOM',
    shortLabel: 'Master SW',
    categoryId: 'CAT_01_ROOMS',
    category: 'Architectural Room Zoning (CAT-01)',
    source_file: '01_Room_Placement_Rules.json',
    name: 'Master Bedroom (Head of Household Suite / Shayana-Mandira)',
    zone: 'Architectural Room Zoning (CAT-01)',
    severity: 'STANDARD',
    consensus_tier: 1,
    consensus_count: 6,
    treatise: 'Vishwakarma Prakash',
    chapter_verse: 'Ch. 4, Shloka 12',
    sanskrit_text:
      'नैर्ऋत्यां स्वामिनो गेहं सर्वसौख्यफलप्रदम् । उत्तरे च भवेद् भार्या पूर्वस्यां स्वामिनोऽसुखम् ॥',
    translation:
      'In Nairritya (SW), the master of the house must reside for all happiness and longevity. In North stays the wife; East brings restlessness to the master.',
    cad_validation: {
      ideal_zones: ['SW'],
      acceptable_zones: ['S', 'SSW', 'WSW', 'W'],
      forbidden_zones: ['NE', 'NNE', 'ENE', 'SE', 'NW', 'Brahmasthan'],
      angular_bearing_degrees: [213.75, 236.25],
      boundary_distance: 'Thickest outer envelope walls (min 300-450mm brick/masonry)',
      clearance_conditions:
        'Bed headboard placed against South or West wall; no overhead structural beam traversing bed.',
    },
    physical_remedies: [
      'Ensure bed headboard touches solid South or West wall with minimum 100mm wood thickness.',
      'Use heavy earthen decor, solid teak furniture, and earthy taupe/ochre color tones.',
    ],
    virtual_remedies: [
      'Install lead metal helix or four lead pyramid corner anchors in SW to multiply grounding earth density.',
      'Place natural raw smoky quartz or yellow jasper crystals in SW corner.',
    ],
    bioclimatic_rationale:
      'South-West quadrant absorbs peak thermal radiation during hot afternoon hours. Heavy structural mass acts as thermal ballast, buffering nocturnal temperatures and shielding the household head from turbulent environmental perturbations, promoting delta-wave restorative sleep.',
  },
  {
    id: 'ROOM_03_CHILDREN_BEDROOM',
    shortLabel: 'Children W/NW',
    categoryId: 'CAT_01_ROOMS',
    category: 'Architectural Room Zoning (CAT-01)',
    source_file: '01_Room_Placement_Rules.json',
    name: "Children's Bedroom (Kumarashala)",
    zone: 'Architectural Room Zoning (CAT-01)',
    severity: 'STANDARD',
    consensus_tier: 2,
    consensus_count: 4,
    treatise: 'Vishwakarma Prakash',
    chapter_verse: 'Ch. 4, Shloka 26',
    sanskrit_text:
      'पश्चिमे वाथ वायव्ये बालानां सदनं शुभम् । विद्याबुद्धियुता नित्यं भवन्ति सुखभागिनः ॥',
    translation:
      'In the West or North-West, a chamber for children is highly auspicious. Endowed with learning and intellect, they enjoy lasting happiness.',
    cad_validation: {
      ideal_zones: ['W', 'WSW', 'NW'],
      acceptable_zones: ['E', 'ENE', 'N'],
      forbidden_zones: ['SW', 'SSW', 'SE', 'Brahmasthan'],
      angular_bearing_degrees: [236.25, 281.25],
      boundary_distance: 'Clear of boundary wall by min 0.3m',
      clearance_conditions:
        'Study desk within room must face East or North; bed headboard towards South or East.',
    },
    physical_remedies: [
      'Use pastel green, ivory, or pale yellow wall finishes.',
      'Position study table facing North or East with adequate natural light.',
    ],
    virtual_remedies: [
      'Install a brass Saraswati Yantra or crystal education tower on study desk.',
      'Place four green aventurine tumble stones in study zone.',
    ],
    bioclimatic_rationale:
      'Western orientation ensures balanced temperature throughout the day with soothing evening light, ideal for study hours and regular bedtime habits without excessive solar glare.',
  },
  {
    id: 'ROOM_04_STUDY_ROOM',
    shortLabel: 'Study WSW/NE',
    categoryId: 'CAT_01_ROOMS',
    category: 'Architectural Room Zoning (CAT-01)',
    source_file: '01_Room_Placement_Rules.json',
    name: 'Study Room / Academic Office (Vidya-Bhavana)',
    zone: 'Architectural Room Zoning (CAT-01)',
    severity: 'STANDARD',
    consensus_tier: 2,
    consensus_count: 5,
    treatise: 'Vishwakarma Prakash',
    chapter_verse: 'Ch. 4, Shloka 32',
    sanskrit_text:
      'विद्याभ्यासो भवेच्छ्रेष्ठो वारुणे वाथ पश्चिमे । ऐशान्यां सर्वविद्यानां लाभः स्यात् सततं नृणाम् ॥',
    translation:
      'The practice of study is superior in Varuna (West/WSW). In Ishana (NE), humans attain perpetual mastery in all knowledge sciences.',
    cad_validation: {
      ideal_zones: ['WSW', 'W', 'NE', 'ENE'],
      acceptable_zones: ['N', 'E'],
      forbidden_zones: ['SSW', 'SE', 'ESE', 'WNW', 'Brahmasthan'],
      angular_bearing_degrees: [236.25, 258.75],
      boundary_distance: 'Internal or external wall buffer 0.3m',
      clearance_conditions:
        'Student desk facing East or North; books arranged on South or West wall.',
    },
    physical_remedies: [
      'Keep study desk clear of clutter, facing East or North.',
      'Install bookshelves against South or West wall of the study room.',
    ],
    virtual_remedies: [
      'Place a 7-chakra pyramid or brass Saraswati plate on the study desk.',
      'Use yellow fluorite crystal point pointing upward on the reading table.',
    ],
    bioclimatic_rationale:
      'WSW and North-East zones offer optimal diffuse daylight without glare, minimizing ophthalmic fatigue and supporting prolonged intellectual focus without cognitive burnout.',
  },
  {
    id: 'DOOR_E3',
    shortLabel: 'E3 Jayanta Door',
    categoryId: 'CAT_02_DOORS',
    category: '32 Outer Perimeter Entrances (CAT-02)',
    source_file: '02_32_Door_Entrance_Rules.json',
    name: "E3 - Jayanta (Indra's Victorious Son)",
    zone: 'East',
    severity: 'AUSPICIOUS_A',
    consensus_tier: 1,
    consensus_count: 6,
    treatise: 'Brihat Samhita & Vishwakarma Prakash',
    chapter_verse: 'Brihat Samhita Ch. 53 / VP Ch. 7',
    sanskrit_text:
      'जयन्ते धनमागमो (Brihat Samhita 53.73) / जयन्ते धनसम्पत्तिर्विजयश्च पदे पदे (VP 7.17)',
    translation:
      'Classical canonical designation: Pada E3 (Jayanta) yields: Supreme victory in endeavors, great wealth influx, societal prestige, continuous enthusiasm.',
    cad_validation: {
      perimeter_wall_side: 'East',
      fractional_wall_segment: [0.25, 0.375],
      bearing_degrees: [90.0, 101.25],
      clearance_from_corners:
        'Minimum 0.45m (1.5 ft) clearance from nearest building corner vertex',
      door_width_envelope: 'Maximum width must not exceed 1 pada length (perimeter / 32)',
    },
    physical_remedies: [
      'Prime entrance location; keep wide, well-lit, adorned with solid teak and brass hardware.',
    ],
    virtual_remedies: [
      'Install a copper Swastika or Sri Yantra plate above entrance lintel; keep threshold pristine.',
    ],
    bioclimatic_rationale:
      'Receives non-glaring early morning solar rays (7-8 AM) rich in beneficial UV-A, stimulating human circadian serotonin without excessive heat.',
  },
  {
    id: 'DOOR_E4',
    shortLabel: 'E4 Indra Door',
    categoryId: 'CAT_02_DOORS',
    category: '32 Outer Perimeter Entrances (CAT-02)',
    source_file: '02_32_Door_Entrance_Rules.json',
    name: 'E4 - Indra (King of Celestials / Sovereign Power)',
    zone: 'East',
    severity: 'AUSPICIOUS_A',
    consensus_tier: 1,
    consensus_count: 6,
    treatise: 'Brihat Samhita & Vishwakarma Prakash',
    chapter_verse: 'Brihat Samhita Ch. 53 / VP Ch. 7',
    sanskrit_text:
      'इन्द्रे नरेन्द्रपूज्यत्वं (Brihat Samhita 53.73) / नृपतेः प्रियतामिन्द्रे (VP 7.18)',
    translation:
      'Classical canonical designation: Pada E4 (Indra) yields: Royal and governmental patronage, immense wealth, high authority, executive honor.',
    cad_validation: {
      perimeter_wall_side: 'East',
      fractional_wall_segment: [0.375, 0.5],
      bearing_degrees: [101.25, 112.5],
      clearance_from_corners:
        'Minimum 0.45m (1.5 ft) clearance from nearest building corner vertex',
      door_width_envelope: 'Maximum width must not exceed 1 pada length (perimeter / 32)',
    },
    physical_remedies: [
      'Prime entrance location; double-leaf door opening inward clockwise; brass handles.',
    ],
    virtual_remedies: [
      'Consecrated Surya Yantra in copper on frame; two brass lions or elephant motifs at entrance.',
    ],
    bioclimatic_rationale:
      'Ideal morning illumination creates inviting foyer; warm breezes enter unobstructed, ventilating social living areas.',
  },
  {
    id: 'DOOR_E1',
    shortLabel: 'E1 Shikhin Door',
    categoryId: 'CAT_02_DOORS',
    category: '32 Outer Perimeter Entrances (CAT-02)',
    source_file: '02_32_Door_Entrance_Rules.json',
    name: 'E1 - Shikhin (Agni / Ishana Apex)',
    zone: 'East',
    severity: 'CRITICAL_DEFECT',
    consensus_tier: 1,
    consensus_count: 5,
    treatise: 'Brihat Samhita & Vishwakarma Prakash',
    chapter_verse: 'Brihat Samhita Ch. 53 / VP Ch. 7',
    sanskrit_text:
      'शिखिनि वह्निभयं स्यात् (Brihat Samhita 53.72) / शिखिनि वह्निदाहः (VP 7.15)',
    translation:
      'Classical canonical designation: Pada E1 (Shikhin) yields: Accidental fire hazards, eye troubles, financial draining, erratic temper.',
    cad_validation: {
      perimeter_wall_side: 'East',
      fractional_wall_segment: [0.0, 0.125],
      bearing_degrees: [67.5, 78.75],
      clearance_from_corners:
        'Minimum 0.45m (1.5 ft) clearance from nearest building corner vertex',
      door_width_envelope: 'Maximum width must not exceed 1 pada length (perimeter / 32)',
    },
    physical_remedies: [
      'Shift main entry to E3/E4; if fixed, install a 100mm raised teakwood threshold with copper inlay.',
    ],
    virtual_remedies: [
      'Embed a 12mm pure copper wire under threshold; install a copper Swastika plate on the door frame.',
    ],
    bioclimatic_rationale:
      'In NE apex of East facade, entrance faces extreme morning infrared concentration without tree shading, increasing thermal discomfort and glare.',
  },
  {
    id: 'DOOR_E2',
    shortLabel: 'E2 Parjanya Door',
    categoryId: 'CAT_02_DOORS',
    category: '32 Outer Perimeter Entrances (CAT-02)',
    source_file: '02_32_Door_Entrance_Rules.json',
    name: 'E2 - Parjanya (Rain God / Rain Clouds)',
    zone: 'East',
    severity: 'DEFICIENT',
    consensus_tier: 2,
    consensus_count: 4,
    treatise: 'Brihat Samhita & Vishwakarma Prakash',
    chapter_verse: 'Brihat Samhita Ch. 53 / VP Ch. 7',
    sanskrit_text:
      'पर्जन्ये कन्यकाजन्म (Brihat Samhita 53.72) / पर्जन्ये तु भवेत् कन्या (VP 7.16)',
    translation:
      'Classical canonical designation: Pada E2 (Parjanya) yields: Excessive female birth ratio, higher expenditure on luxuries, water leakages.',
    cad_validation: {
      perimeter_wall_side: 'East',
      fractional_wall_segment: [0.125, 0.25],
      bearing_degrees: [78.75, 90.0],
      clearance_from_corners:
        'Minimum 0.45m (1.5 ft) clearance from nearest building corner vertex',
      door_width_envelope: 'Maximum width must not exceed 1 pada length (perimeter / 32)',
    },
    physical_remedies: [
      'Provide sturdy stone sill; install warm amber porch lighting; paint door warm ivory.',
    ],
    virtual_remedies: [
      'Embed copper energy strip in threshold; hang an energized brass Gayatri plate above door.',
    ],
    bioclimatic_rationale:
      'High moisture concentration from morning dew and direct solar incidence can cause fungal dampness on thresholds.',
  },
  {
    id: 'R_BRAHMA_01',
    shortLabel: 'Brahmasthan Core',
    categoryId: 'CAT_03_BRAHMASTHAN_MARMA',
    category: 'Brahmasthan & Mahamarmas (CAT-03)',
    source_file: '03_Brahmasthan_and_Marma_Rules.json',
    name: 'Central 1/9th Spatial Core Clearance (Navanabhi / Akasha Mandala)',
    zone: 'Brahmasthan',
    severity: 'FATAL_DEFECT',
    consensus_tier: 1,
    consensus_count: 7,
    treatise: 'Matsya Purana',
    chapter_verse: 'Ch. 117, Shloka 14',
    sanskrit_text:
      'मध्यं तु ब्रह्मणः स्थानं नवभागं तु मध्यमे । तत्र दोषे समुत्पन्ने कुलमेव विनश्यति ॥',
    translation:
      'The center is the seat of Brahma occupying the central nine parts. If any defect arises there, the entire family is destroyed.',
    cad_validation: {
      spatial_target: 'CENTRAL_NINTH_POLYGON',
      normalized_bounding_box: {
        x_min: 0.3333,
        y_min: 0.3333,
        x_max: 0.6667,
        y_max: 0.6667,
      },
      allowed_structures: [
        'OPEN_COURTYARD',
        'ATRIUM',
        'FLAT_FLOOR_VOID',
        'LIGHT_CORRIDOR',
      ],
      strictly_prohibited: [
        'LOAD_BEARING_WALL',
        'PILLAR',
        'TOILET',
        'KITCHEN',
        'STAIRCASE',
        'BOREWELL',
        'SUMP',
        'SEPTIC_TANK',
      ],
      max_allowable_encroachment_percent: 0.0,
    },
    physical_remedies: [
      'Remove partition walls; finish flooring in continuous light makrana white marble or crystal-flecked terrazzo.',
      'Ensure maximum vertical skylight daylighting overhead; keep furniture lightweight and movable.',
    ],
    virtual_remedies: [
      'Install a consecrated brass/copper Brahma Yantra or Meru Chakra embedded flush at the geometric centroid.',
      'Place 4 clear quartz crystal spheres (sphatik) at the four corners of the central 1/9th boundary.',
    ],
    bioclimatic_rationale:
      'An open central core acts as a natural solar stack-effect thermal chimney, drawing warm stale indoor air upward and venting it while pulling cool fresh air from peripheral fenestrations, equalizing interior atmospheric pressure.',
  },
  {
    id: 'R_BRAHMA_02',
    shortLabel: 'Stambha-Rahita Core',
    categoryId: 'CAT_03_BRAHMASTHAN_MARMA',
    category: 'Brahmasthan & Mahamarmas (CAT-03)',
    source_file: '03_Brahmasthan_and_Marma_Rules.json',
    name: 'Zero Structural Column Encroachment (Stambha-Rahita)',
    zone: 'Brahmasthan Core',
    severity: 'CRITICAL_DEFECT',
    consensus_tier: 1,
    consensus_count: 6,
    treatise: 'Brihat Samhita',
    chapter_verse: 'Ch. 53, Shloka 61',
    sanskrit_text: 'स्तम्भेनोपहतं मध्ये गृहं स्वामिनमन्तकृत् ।',
    translation: 'A house whose center is afflicted by a pillar destroys its master.',
    cad_validation: {
      spatial_target: 'CENTRAL_NINTH_POLYGON',
      column_collision_check: 'ZERO_INTERSECTION',
      minimum_column_clearance_distance: '1.0m from Brahmasthan perimeter boundary',
      rule_violation_action: 'REJECT_STRUCTURAL_GRID',
    },
    physical_remedies: [
      'Redesign structural framing using post-tensioned slabs, transfer girders, or perimeter portal frames to clear center.',
      'If column exists in existing building, conceal four sides with white mirrors reflecting outward to create optical void.',
    ],
    virtual_remedies: [
      'Wrap the pillar base in solid brass foil strip (50mm width) and install 4 copper pyramids on all four faces.',
      'Embed crystal energy diffusers around the column perimeter at floor level.',
    ],
    bioclimatic_rationale:
      'Columns in the central core obstruct internal pedestrian circulation vectors and impede isotropic acoustic wave propagation, creating turbulent micro-drafts and acoustic echo nodes.',
  },
  {
    id: 'R_BRAHMA_03',
    shortLabel: 'Core Toilet Ban',
    categoryId: 'CAT_03_BRAHMASTHAN_MARMA',
    category: 'Brahmasthan & Mahamarmas (CAT-03)',
    source_file: '03_Brahmasthan_and_Marma_Rules.json',
    name: 'Strict Prohibition of Toilets & Waste Drains (Utsarga-Varjita)',
    zone: 'Brahmasthan Core',
    severity: 'FATAL_DEFECT',
    consensus_tier: 1,
    consensus_count: 7,
    treatise: 'Vishwakarma Prakash',
    chapter_verse: 'Ch. 2, Shloka 85',
    sanskrit_text:
      'पुरीषोत्सर्गगेहं तु मध्यमे यदि कारयेत् । तस्य वंशविनाशः स्यात् धनधान्यक्षयो भवेत् ॥',
    translation:
      'If a toilet is constructed in the central core, extinction of the family lineage occurs along with total loss of wealth and food.',
    cad_validation: {
      spatial_target: 'CENTRAL_NINTH_POLYGON',
      plumbing_waste_fixture_check: 'STRICT_ZERO_COUNT',
      underfloor_drain_pipe_clearance: 'Minimum 1.5m buffer from central core polygon',
      rule_violation_action: 'FATAL_REJECTION',
    },
    physical_remedies: [
      'Immediate architectural relocation of toilet to SSW or WNW.',
      'If legacy building cannot demolish immediately, decommission commode, cut sewer pipe outside boundary, fill with dry river sand.',
    ],
    virtual_remedies: [
      'Seal floor perimeter with thick brass strip (12mm) and install 9 copper/brass pyramid boundary anchors.',
      'Place 1kg raw sea salt in porcelain bowl refreshed weekly.',
    ],
    bioclimatic_rationale:
      'Locating pathogen-bearing sewer traps and anaerobic gases in the central convective airflow nexus distributes aerosolized enteric bacteria throughout the entire house envelope via indoor air circulation.',
  },
  {
    id: 'F_AAYA',
    shortLabel: 'Ayadi Aaya>Vyaya',
    categoryId: 'CAT_04_AYADI',
    category: 'Ayadi Shadvarga Formulas (CAT-04)',
    source_file: '04_Ayadi_Shadvarga_Formulas.json',
    name: 'Aaya (Income & Gain Modulo Coefficient)',
    zone: 'Ayadi Shadvarga Formulas (CAT-04)',
    severity: 'STANDARD',
    consensus_tier: 1,
    consensus_count: 7,
    treatise: 'Matsya Purana',
    chapter_verse: 'Ch. 119, Shloka 15',
    sanskrit_text:
      'वसुभिर्गुणितं कृत्वा व्योमभागेन भाजयेत् । यच्छेषं स भवेदायो धनधान्यविवर्धनः ॥',
    translation:
      'Multiplying the perimeter by eight (Vasu = 8) and dividing by twelve (Vyoma-bhaga = 12), the remainder is Aaya, which multiplies wealth and grains.',
    cad_validation: {
      parameter_source: 'PLINTH_PERIMETER_POLYGON',
      formula_expression: 'MOD(ROUND(Perimeter_Meters / 0.72, 2) * 8, 12)',
      pass_condition: 'Aaya_Value > Vyaya_Value',
      plinth_adjustment_tolerance_meters: 0.15,
      rule_violation_action: 'RECALCULATE_PLINTH_DIMENSIONS',
    },
    physical_remedies: [
      'Adjust plinth boundary by adding a 50mm to 120mm stone skirting band (Upapitha) around perimeter to hit an optimal Hasta dimension.',
      'Extend front veranda or rear overhang plinth offset.',
    ],
    virtual_remedies: [
      'Embed a closed-loop copper perimeter wire at the calibrated perimeter length within the foundation beam.',
      'Install a consecrated Lakshmi-Kubera Yantra at the North quadrant of the plinth.',
    ],
    bioclimatic_rationale:
      'Harmonic dimensional modulation ensures that structural envelope perimeter wavelengths resonate in consonant proportional ratios, avoiding acoustic modal resonance peaks and uneven diurnal thermal expansion stresses.',
  },
  {
    id: 'F_VYAYA',
    shortLabel: 'Ayadi Vyaya Modulo',
    categoryId: 'CAT_04_AYADI',
    category: 'Ayadi Shadvarga Formulas (CAT-04)',
    source_file: '04_Ayadi_Shadvarga_Formulas.json',
    name: 'Vyaya (Expenditure & Outflow Modulo Coefficient)',
    zone: 'Ayadi Shadvarga Formulas (CAT-04)',
    severity: 'STANDARD',
    consensus_tier: 1,
    consensus_count: 7,
    treatise: 'Matsya Purana',
    chapter_verse: 'Ch. 119, Shloka 16',
    sanskrit_text:
      'नवाहतं तु परिधौ दशांशेन विभाजिते । यच्छेषं स व्ययो ज्ञेयो वित्तहानिकरो भवेत् ॥',
    translation:
      'Perimeter multiplied by nine and divided by ten: the remainder is known as Vyaya (Expenditure), causing loss of wealth if excessive.',
    cad_validation: {
      parameter_source: 'PLINTH_PERIMETER_POLYGON',
      formula_expression: 'MOD(ROUND(Perimeter_Meters / 0.72, 2) * 9, 10)',
      pass_condition: 'Vyaya_Value < Aaya_Value',
      rule_violation_action: 'RECALCULATE_PLINTH_DIMENSIONS',
    },
    physical_remedies: [
      'Adjust plinth perimeter by trimming or extending outer plinth edge by 30-80mm to bring Vyaya down below Aaya.',
      'Alter patio projection dimensions.',
    ],
    virtual_remedies: [
      'Embed a brass grounding rod in South-West corner of the foundation to arrest financial drainage.',
      'Place 8 yellow citrine tumble stones in the plinth foundation trench.',
    ],
    bioclimatic_rationale:
      'Prevents over-extended perimeter-to-floor-area ratios, which excessively increase building envelope thermal transmittance (skin heat loss/gain), inflating lifecycle operational energy expenditure.',
  },
  {
    id: 'V_03_KONA',
    shortLabel: 'Kona Vedha / Vithi',
    categoryId: 'CAT_06_VEDHAS',
    category: 'Vedha & Vithi-Shula (CAT-06)',
    source_file: '06_Vedha_and_Obstruction_Rules.json',
    name: 'Kona Vedha (Corner Thrust / Acute Wall Pierce)',
    zone: 'Vedha & Vithi-Shula (CAT-06)',
    severity: 'STANDARD',
    consensus_tier: 1,
    consensus_count: 6,
    treatise: 'Vishwakarma Prakash',
    chapter_verse: 'Ch. 13, Shloka 4',
    sanskrit_text:
      'कोणवेधे भवेद् व्याधिः शस्त्राघातो भवेद् ध्रुवम् । तस्मात् कोणं परित्यज्य द्वारं कुर्यात् प्रयत्नतः ॥',
    translation:
      'Corner thrust causes chronic disease and unfailingly brings weapon wounds/accidents. Therefore, diligently avoid corner alignments when making a doorway.',
    cad_validation: {
      geometric_check: 'NEIGHBOR_POLYGON_VERTEX_RAY_INTERSECTION',
      incident_angle_tolerance_degrees: 30.0,
      buffer_zone_meters: 10.0,
      rule_violation_action: 'PLANT_BUFFER_OR_INSTALL_DEFLECTOR',
    },
    physical_remedies: [
      'Plant a dense evergreen hedge (e.g., bamboo, ficus, or cypress) along boundary wall directly screening the sharp corner.',
      'Construct a raised parapet boundary wall with decorative terracotta relief.',
    ],
    virtual_remedies: [
      'Mount a convex mirror (Bagua/Pakwa style) on exterior wall directly deflecting the incoming corner ray.',
      'Install 3 copper pyramids mounted vertically on the targeted wall surface.',
    ],
    bioclimatic_rationale:
      'Sharp building corners split oncoming winds, generating turbulent microclimatic vortices and localized high-velocity air drafts that strip thermal comfort from facing windows and create acoustic wind whistles.',
  },
  {
    id: 'V_01_VRIKSHA',
    shortLabel: 'Vriksha Vedha',
    categoryId: 'CAT_06_VEDHAS',
    category: 'Vedha & Vithi-Shula (CAT-06)',
    source_file: '06_Vedha_and_Obstruction_Rules.json',
    name: 'Vriksha Vedha (Tree Piercing Obstruction)',
    zone: 'Vedha & Vithi-Shula (CAT-06)',
    severity: 'STANDARD',
    consensus_tier: 2,
    consensus_count: 5,
    treatise: 'Brihat Samhita',
    chapter_verse: 'Ch. 53, Shloka 74',
    sanskrit_text:
      'वृक्षेण विद्धे त्वथ बालदोषः शोषश्च शाखोपगते च तस्मिन् ।',
    translation:
      'When a doorway is pierced by a tree, afflictions fall upon young children, and consumption/wasting occurs when struck by its heavy branch.',
    cad_validation: {
      obstruction_entity: 'TREE_TRUNK_POINT',
      critical_sightline_angle_degrees: 15.0,
      distance_immunity_threshold: 'Distance >= 2 * Building_Height (Dviguna-Vyasa)',
      safe_clearance_distance_meters: 5.0,
      rule_violation_action: 'APPLY_OPTICAL_DEFLECTOR',
    },
    physical_remedies: [
      'Prune lower branches to open a clean 45-degree visual cone from doorway.',
      'Pave a curvilinear front walkway guiding footsteps gently around the tree rather than straight towards it.',
    ],
    virtual_remedies: [
      'Install a convex brass mirror or Pakwa energy deflector on exterior door lintel facing tree.',
      'Wrap tree base with a red silk band and place a consecrated copper Swastika plate facing the tree.',
    ],
    bioclimatic_rationale:
      'Large tree trunks immediately abutting a doorway block essential solar daylighting, trap cold ground-level humidity, and risk root penetration cracking underground stormwater drains and foundations.',
  },
  {
    id: 'V_02_STAMBHA',
    shortLabel: 'Stambha Vedha',
    categoryId: 'CAT_06_VEDHAS',
    category: 'Vedha & Vithi-Shula (CAT-06)',
    source_file: '06_Vedha_and_Obstruction_Rules.json',
    name: 'Stambha Vedha (Pole / Pillar Axis Blemish)',
    zone: 'Vedha & Vithi-Shula (CAT-06)',
    severity: 'STANDARD',
    consensus_tier: 1,
    consensus_count: 6,
    treatise: 'Brihat Samhita',
    chapter_verse: 'Ch. 53, Shloka 74',
    sanskrit_text:
      'स्तम्भेन विद्धे च भवेद् विबन्धः स्त्रीणां विनाशः कुलनाशनं च ।',
    translation:
      'When pierced by a pillar or pole, obstruction and bondage occur, destruction of women, and ruin of the family lineage.',
    cad_validation: {
      obstruction_entity: 'UTILITY_POLE_POINT',
      door_centerline_ray_intersection: 'RAY_CAST_DOOR_AXIS_TOLERANCE_0.5M',
      safe_offset_distance_meters: 2.5,
      distance_immunity: 'Distance >= 2 * Building_Height',
      rule_violation_action: 'INSTALL_DEFLECTOR_OR_SHIFT_GATE',
    },
    physical_remedies: [
      'Shift the main entrance door or compound gate 0.6m to 1.0m to the left or right to clear axial alignment.',
      'Erect an elegant masonry planter box or privacy screen between gate and pole.',
    ],
    virtual_remedies: [
      'Install a convex brass mirror reflecting the pole away.',
      'Install a pair of energized brass pyramid studs on the door jambs.',
    ],
    bioclimatic_rationale:
      'High-voltage electrical utility poles directly in front of entryways create high local low-frequency electromagnetic fields (EMF) and hazard risks during high-wind storms.',
  },
];

export const NUPUR_CASE_STUDY_SUMMARY = {
  caseRef: 'AGNAA-AUS-NUPUR-110',
  title: 'Nupur Case Study Prototype — Unit 110',
  location: 'Queensland, Australia (-27.59544°, 152.95534°)',
  geodeticAzimuth: '348.75°',
  ccwTilt: '-11.25° CCW from True North',
  planRotation: '+11.25° CW',
  baselineComposite: '63.2%',
  remediatedComposite: '94.8%',
  netCompositeGain: '+31.6%',
  checksEvaluated: 1265,
  demolitionPercent: '0.0%',
  finalCertification: 'EXECUTIVE CERTIFIED',
  keyJumps: [
    { code: 'CAT-06', label: 'Vedha & Obstruction', baseline: '42.0%', remediated: '94.0%', gain: '+52.0%' },
    { code: 'CAT-14', label: 'Wastewater & Plumbing', baseline: '38.0%', remediated: '92.0%', gain: '+54.0%' },
    { code: 'CAT-02', label: '32 Door Padas', baseline: '58.0%', remediated: '92.0%', gain: '+34.0%' },
    { code: 'CAT-01', label: 'Room Zoning', baseline: '72.0%', remediated: '96.0%', gain: '+24.0%' },
  ],
};

export const NUPUR_SCORECARD_ROWS: NupurScorecardRow[] = [
  { categoryRef: 'CAT-01', auditDomain: 'Room Placement & Geodetics', checksRun: 128, baselineScore: 72.0, remediatedScore: 96.0, netGain: 24.0, finalStatus: 'Exalted' },
  { categoryRef: 'CAT-02', auditDomain: '32 Door & Entrance Padas', checksRun: 64, baselineScore: 58.0, remediatedScore: 92.0, netGain: 34.0, finalStatus: 'Remediated' },
  { categoryRef: 'CAT-03', auditDomain: 'Brahmasthan & Marma Nodes', checksRun: 48, baselineScore: 92.0, remediatedScore: 98.0, netGain: 6.0, finalStatus: 'Pristine Core' },
  { categoryRef: 'CAT-04', auditDomain: 'Ayadi Shadvarga Formulas', checksRun: 32, baselineScore: 84.0, remediatedScore: 88.0, netGain: 4.0, finalStatus: 'Harmonious' },
  { categoryRef: 'CAT-05', auditDomain: 'Subterranean Soil & Water', checksRun: 52, baselineScore: 76.0, remediatedScore: 94.0, netGain: 18.0, finalStatus: 'Stabilized' },
  { categoryRef: 'CAT-06', auditDomain: 'Vedha & Obstruction Shula', checksRun: 96, baselineScore: 42.0, remediatedScore: 94.0, netGain: 52.0, finalStatus: 'Fully Neutralized' },
  { categoryRef: 'CAT-07', auditDomain: 'Bioclimatic & Solar Arc', checksRun: 64, baselineScore: 82.0, remediatedScore: 96.0, netGain: 14.0, finalStatus: 'Optimized' },
  { categoryRef: 'CAT-08', auditDomain: 'Structural Heights & Loads', checksRun: 40, baselineScore: 86.0, remediatedScore: 94.0, netGain: 8.0, finalStatus: 'Exalted Mass' },
  { categoryRef: 'CAT-09', auditDomain: 'Paramasayika Devatas (81)', checksRun: 162, baselineScore: 68.0, remediatedScore: 93.0, netGain: 25.0, finalStatus: 'Harmonized' },
  { categoryRef: 'CAT-10', auditDomain: 'Regional & Southern Hemi', checksRun: 36, baselineScore: 80.0, remediatedScore: 95.0, netGain: 15.0, finalStatus: 'Calibrated' },
  { categoryRef: 'CAT-11', auditDomain: 'Staircase & Vertical Spine', checksRun: 44, baselineScore: 90.0, remediatedScore: 96.0, netGain: 6.0, finalStatus: 'Exalted Ascent' },
  { categoryRef: 'CAT-12', auditDomain: 'Landscape & Driveway Chi', checksRun: 48, baselineScore: 54.0, remediatedScore: 92.0, netGain: 38.0, finalStatus: 'Shielded' },
  { categoryRef: 'CAT-13', auditDomain: 'Ergonomics & Bed Axes', checksRun: 72, baselineScore: 65.0, remediatedScore: 96.0, netGain: 31.0, finalStatus: 'Realigned' },
  { categoryRef: 'CAT-14', auditDomain: 'Plumbing & Wastewater', checksRun: 80, baselineScore: 38.0, remediatedScore: 92.0, netGain: 54.0, finalStatus: 'Isolated' },
  { categoryRef: 'CAT-15', auditDomain: 'Roof Geometry & Trusses', checksRun: 40, baselineScore: 82.0, remediatedScore: 90.0, netGain: 8.0, finalStatus: 'Stable Pitch' },
  { categoryRef: 'CAT-16', auditDomain: 'Gate vs Main Door Vector', checksRun: 45, baselineScore: 50.0, remediatedScore: 94.0, netGain: 44.0, finalStatus: 'Threshold Cut' },
];

export const NUPUR_WALKTHROUGH_STEPS: NupurWalkthroughStep[] = [
  {
    id: 'macro-geodetics',
    stepNumber: 'STEP 01',
    title: 'Macro Geodetics & Southern Hemisphere Solar Alignment',
    subtitle: 'Page 02 of 36 • Geodetic Azimuth 348.75° (+11.25° CW Calibration)',
    image: '/projects/cad-vastu/nupur_p02_satellite.png',
    aspectClass: 'aspect-[2573/1818]',
    caption:
      'Satellite geodetic survey at Queensland (-27.59544°, 152.95534°) establishes an exact -11.25° CCW building wall tilt (348.75° azimuth), requiring +11.25° CW rotation of the 16-zone & 32-pada cross.',
    keyFindings: [
      'Building Wall Vertical Axis: 348.75° Geodetic Azimuth -> 0.00° Plan Axis',
      'True North (0° N): Rotated +11.25° Clockwise on CAD drawing grid',
      'Southern Hemisphere Dynamics: Northern sky midday solar insolation calibrates NE Prana channel into living areas',
    ],
  },
  {
    id: 'gf-chakra',
    stepNumber: 'STEP 02',
    title: 'Ground Floor 16-Zone & 32-Pada Master Chakra',
    subtitle: 'CAD Overlay • Brahmasthan Centroid & Ground Floor Program Mapping',
    image: '/projects/cad-vastu/nupur-gf-chakra.jpg',
    aspectClass: 'aspect-square',
    caption:
      'Superimposition of the calibrated +11.25° CW 16-zone and 32-pada Vāstu Purusha Mandala onto the Ground Floor plan, isolating the Brahmasthan Nabhi centroid, SE Kitchen, SW Garage mass, and Living/Pooja alignment.',
    keyFindings: [
      'Brahmasthan Nabhi Centroid mathematically anchored at plan geometric center (1400, 1400)',
      'SE Kitchen aligned in Agneya zone; SW Garage provides heavy Prithvi ballast',
      'Identifies Living/Pooja vertical collision beneath First Floor sanitary zones',
    ],
  },
  {
    id: 'ff-chakra',
    stepNumber: 'STEP 03',
    title: 'First Floor 16-Zone & 32-Pada Master Chakra',
    subtitle: 'Upper Level Overlay • Master Suite, En-suite Toilets & Bedroom Axes',
    image: '/projects/cad-vastu/nupur-ff-chakra.jpg',
    aspectClass: 'aspect-square',
    caption:
      'First Floor angular decomposition exposing vertical bathroom stack positions in ENE/E relative to the Ground Floor Pooja and Bedroom headboard orientations across SW, SE, and NE.',
    keyFindings: [
      'SW Bedroom matches exalted Nairritya grounding anchor for household head',
      'First Floor dual toilets detected vertically over Ground Floor Pooja/dining interface',
      'Enables precise non-demolition zoning & plumbing isolation protocol',
    ],
  },
  {
    id: '3d-clash',
    stepNumber: 'STEP 04',
    title: '3D Inter-Floor Clash Audit (GF vs 1F Superposition)',
    subtitle: 'Empirical Superposition • Vertical Drainage Clash & Relocation Vector',
    image: '/projects/cad-vastu/nupur-3d-clash.jpg',
    aspectClass: 'aspect-[3720/2650]',
    caption:
      'Empirical superposition contrasting Ground Floor vs First Floor 3D models: highlights the Vertical Drainage Clash (2 first-floor toilets directly above ground-floor Pooja Altar) and prescribes zero-demolition Pooja relocation to NE.',
    keyFindings: [
      'Critical Clash: 2 First Floor toilets positioned directly over Ground Floor Pooja Altar',
      'SW Garage + SW Master Bedroom confirmed as exalted Prithvi stability masses',
      '0%-Demolition Cure: Relocate Pooja Altar to North-East (Ishanya) Living quadrant',
    ],
  },
  {
    id: 'defect-verse',
    stepNumber: 'STEP 05',
    title: 'Forensic Defect & Classical Sanskrit Consensus Audit',
    subtitle: 'Page 13 of 36 • Dakshina Vithi Shula (Southern Driveway Road Hit)',
    image: '/projects/cad-vastu/nupur_p13_defect_verse.png',
    aspectClass: 'aspect-[2573/1818]',
    caption:
      'Cross-treatise diagnosis of Defect 01 of 05 (Dakshina Vithi Shula along azimuth 168.75° / 348.75°, piercing Padas S2 Pusha & S3 Vitatha) backed by verbatim shlokas from Mayamata 12.18, Vishvakarma Prakasha 8.24, and Aparajita Priccha 94.12.',
    keyFindings: [
      'Vector Alignment: Straight-line driveway hit along 168.75° / 348.75° piercing S2 & S3',
      'Cross-Treatise Consensus: Brihat Samhita 53.88, Mayamata 12.18, Manasara 15.34, Vishvakarma Prakasha 8.24, Aparajita Priccha 94.12',
      'Photonic & Kinetic Mitigation: Brass threshold cut + convex deflector + planted baffle',
    ],
  },
  {
    id: 'pillar-cure',
    stepNumber: 'STEP 06',
    title: 'Kona Vedha Non-Demolition Structural Column Cure',
    subtitle: 'Schematic Remediation • Concealing Exposed 15"×9" Pillar & SW Cut',
    image: '/projects/cad-vastu/vastu-pillar-cure.png',
    aspectClass: 'aspect-[2/1]',
    caption:
      'Architectural comparison showing how an exposed 15"×9" structural pillar + open shelf recess casts a sharp 90° Kona Vedha ray onto the Master Bed, and how continuous full-height flush wardrobe encasement + 3x lead pyramids restores 100% continuous Prithvi fascia.',
    keyFindings: [
      'Defect: Exposed 15"×9" column + open recess creating Kona Vedha toward Master Bed',
      'Zero-Demolition Joinery: Conceal pillar inside continuous full-height flush wardrobe doors',
      'Elemental Anchor: 3× Lead Pyramids embedded in SW earth-grounding plane',
    ],
  },
  {
    id: 'corner-3d',
    stepNumber: 'STEP 07',
    title: '3D Flush Architectural Joinery Realization',
    subtitle: 'Interior Execution • Curved Bullnose Corner & Continuous Timber Facia',
    image: '/projects/cad-vastu/vastu-corner-3d.jpg',
    aspectClass: 'aspect-[1376/768]',
    caption:
      'Photorealistic 3D interior realization of the remediated Master Suite: radiused bullnose timber corner eliminates sharp Kona Vedha angles while herringbone continuous flush cabinetry encapsulates structural columns without demolition.',
    keyFindings: [
      'Curved wood corner transition eliminates 90° sharp vertex ray projection',
      'Full-height continuous herringbone joinery conceals structural column mass cleanly',
      'Preserves full structural safety with 0.0% masonry or concrete demolition',
    ],
  },
  {
    id: 'final-scorecard',
    stepNumber: 'STEP 08',
    title: 'Final 16-Category Audit Scorecard (63.2% → 94.8%)',
    subtitle: 'Page 31 of 36 • +31.6% Composite Gain Across 1,265 Parametric Checks',
    image: '/projects/cad-vastu/nupur_p31_scorecard.png',
    aspectClass: 'aspect-[2573/1818]',
    caption:
      'Complete quantitative verification across 1,265 checks: CAT-14 Wastewater jumped +54.0% (38% → 92%), CAT-06 Vedha/Shula jumped +52.0% (42% → 94%), lifting overall score from 63.2% to 94.8% (Executive Certified) with 0.0% demolition.',
    keyFindings: [
      'Composite Score: 63.2% Baseline → 94.8% Remediated (+31.6% Net Gain)',
      'Highest Lifts: CAT-14 Plumbing (+54.0%), CAT-06 Vedha (+52.0%), CAT-16 Gate Vector (+44.0%)',
      'Certification: EXECUTIVE CERTIFIED across 1,265 parametric checks',
    ],
  },
];

export const FORENSIC_BENCHMARKS: ForensicBenchmarkCase[] = [
  {
    id: 'sears-roebuck',
    title: 'Sears Roebuck & Co. — Headquarters Audit',
    location: 'Chicago, Illinois, USA',
    domain: 'Retail & Corporate Campus Forensics',
    image: '/projects/cad-vastu/card_01_sears_roebuck.png',
    aspectClass: 'aspect-[1400/740]',
    beforeLabel: 'Homan Avenue Complex (1905–1973 • Peak Dominance)',
    beforeScore: 'VCI: 94.2 (UTTAMA)',
    afterLabel: 'Sears / Willis Tower, 233 S Wacker Dr (1974–2018)',
    afterScore: 'VCI: 16.4 (COLLAPSE DOSHA)',
    verdict:
      'Replaced North N3/N4 Kubera gate with S5 Yama South entrance and W5/W6 Asura West portal; choked central 1/9th Brahmasthan with 104 elevator shafts while Chicago River formed a Western/SW Nairrutya Jala-Dosha boundary.',
    highlights: [
      'Before (41.8687° N, 87.7126° W): N3/N4 Kubera North entrance + heavy elevated rail on South + open sunken Ishanya (NE) garden',
      'After (41.8789° N, 87.6359° W): S5 Yama Portal + W5/W6 Asura Entry + 104 elevator shafts choking Brahmasthan core',
      'Hydrological Blemish: Chicago River on West boundary created acute Nairrutya Jala-Dosha',
    ],
  },
  {
    id: 'vijay-mallya-ub',
    title: 'Kingfisher Towers vs Ancestral Bungalow — Earth Anchorage',
    location: 'Bengaluru, Karnataka, India',
    domain: 'Beverages, Aviation & High-Rise Forensics',
    image: '/projects/cad-vastu/card_02_vijay_mallya_ub.png',
    aspectClass: 'aspect-[1400/740]',
    beforeLabel: 'Ancestral Mallya Bungalow (1983–2010 • Grounded)',
    beforeScore: 'VCI: 91.8 (UTTAMA)',
    afterLabel: 'Kingfisher Towers Sky Mansion (2012–2016)',
    afterScore: 'VCI: 12.2 (COLLAPSE DOSHA)',
    verdict:
      'Demolishing the ground-rooted ancestral SW bungalow (Bhumi-Sparsha) to build a 40,000 sq ft cantilevered villa suspended 400ft in the air created severe Bhumi-Chinno Dosha and Pitru Sthana severance.',
    highlights: [
      'Before (12.9719° N, 77.5963° E): Deep ground anchorage (Bhumi-Sparsha) + SW ancestral foundation stability + unblocked Ishanya solar flow',
      'After (12.9715° N, 77.5958° E): 40,000 sq ft Sky Mansion floating 400ft above grade (Bhumi-Chinno Dosha) with massive SW cantilevered slab',
      'Structural Severance: Ground contact lost completely before occupation',
    ],
  },
];
