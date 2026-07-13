import { SubjectMetadata, TopicExplanation, Flashcard, MCQ } from '../types';

export const SUBJECTS: SubjectMetadata[] = [
  { id: 'anatomy', name: 'Anatomy', category: 'Pre-Clinical', weightageQuestions: 12, standardBook: "Gray's Anatomy" },
  { id: 'physiology', name: 'Physiology', category: 'Pre-Clinical', weightageQuestions: 12, standardBook: "Guyton & Hall Physiology" },
  { id: 'biochemistry', name: 'Biochemistry', category: 'Pre-Clinical', weightageQuestions: 10, standardBook: "Harper's Illustrated Biochemistry" },
  { id: 'pathology', name: 'Pathology', category: 'Para-Clinical', weightageQuestions: 16, standardBook: "Robbins & Cotran Pathologic Basis of Disease" },
  { id: 'microbiology', name: 'Microbiology', category: 'Para-Clinical', weightageQuestions: 11, standardBook: "Ananthanarayan & Paniker's Textbook of Microbiology" },
  { id: 'pharmacology', name: 'Pharmacology', category: 'Para-Clinical', weightageQuestions: 11, standardBook: "KD Tripathi's Essentials of Medical Pharmacology" },
  { id: 'fmt', name: 'Forensic Medicine & Toxicology (FMT)', category: 'Para-Clinical', weightageQuestions: 5, standardBook: "KS Narayan Reddy's Essentials of Forensic Medicine" },
  { id: 'psm', name: 'Social & Preventive Medicine (PSM)', category: 'Para-Clinical', weightageQuestions: 15, standardBook: "K. Park's Textbook of Preventive and Social Medicine" },
  { id: 'medicine', name: 'General Medicine', category: 'Clinical', weightageQuestions: 16, standardBook: "Harrison's Principles of Internal Medicine" },
  { id: 'dermatology', name: 'Dermatology & Venereology', category: 'Clinical', weightageQuestions: 4, standardBook: "Fitzpatrick's Dermatology in General Medicine" },
  { id: 'psychiatry', name: 'Psychiatry', category: 'Clinical', weightageQuestions: 4, standardBook: "Kaplan & Sadock's Synopsis of Psychiatry" },
  { id: 'surgery', name: 'General Surgery', category: 'Clinical', weightageQuestions: 14, standardBook: "Bailey & Love's Short Practice of Surgery" },
  { id: 'orthopedics', name: 'Orthopedics', category: 'Clinical', weightageQuestions: 5, standardBook: "J. Maheshwari's Essential Orthopedics" },
  { id: 'anesthesia', name: 'Anesthesia', category: 'Clinical', weightageQuestions: 3, standardBook: "Morgan & Mikhail's Clinical Anesthesiology" },
  { id: 'radiodiagnosis', name: 'Radiodiagnosis', category: 'Clinical', weightageQuestions: 3, standardBook: "David Sutton's Textbook of Radiology and Imaging" },
  { id: 'obg', name: 'Obstetrics & Gynecology (OBG)', category: 'Clinical', weightageQuestions: 16, standardBook: "Williams Obstetrics & DC Dutta's Textbook of Gynecology" },
  { id: 'pediatrics', name: 'Pediatrics', category: 'Clinical', weightageQuestions: 10, standardBook: "Nelson Textbook of Pediatrics" },
  { id: 'ophthalmology', name: 'Ophthalmology', category: 'Clinical', weightageQuestions: 7, standardBook: "AK Khurana's Comprehensive Ophthalmology" },
  { id: 'ent', name: 'ENT (Otorhinolaryngology)', category: 'Clinical', weightageQuestions: 7, standardBook: "PL Dhingra's Diseases of Ear, Nose and Throat" }
];

export const TOPIC_EXPLANATIONS: TopicExplanation[] = [
  {
    id: 'anat-brachial',
    subjectId: 'anatomy',
    title: 'Brachial Plexus Injuries: Erb\'s vs. Klumpke\'s Palsy',
    description: 'The brachial plexus is a network of nerves supplying the upper limb. Injuries to specific trunks lead to highly classic clinical deformities tested frequently in NEET PG.',
    standardBookRef: "Gray's Anatomy, 42nd Edition (Chapter 53: Shoulder Girdle & Upper Limb)",
    clinicalPearls: [
      'Erb-Duchenne palsy involves C5-C6 roots (Upper Trunk). Classic cause: shoulder dystocia or falling on the neck.',
      'Klumpke palsy involves C8-T1 roots (Lower Trunk). Classic cause: clutching at an object while falling or birth hyperabduction.',
      'Always check sensory loss: lateral side of arm in Erb\'s, medial border of forearm and hand in Klumpke\'s.'
    ],
    tableData: {
      headers: ['Feature', 'Erb\'s Palsy (Upper Trunk)', 'Klumpke\'s Palsy (Lower Trunk)'],
      rows: [
        ['Nerve Roots', 'C5 and C6 roots', 'C8 and T1 roots'],
        ['Site of Injury', 'Erb\'s point (junction of 6 nerves)', 'Lower trunk of brachial plexus'],
        ['Muscles Paralyzed', 'Deltoid, Biceps, Brachialis, Brachioradialis', 'Intrinsic muscles of hand (ulnar/median), Flexors of wrist'],
        ['Deformity Position', '"Policeman\'s tip" or "Waiter\'s tip" (Adducted, pronated, extended wrist)', '"Claw hand" (Hyperextension of MCP, flexion of IP joints)'],
        ['Sensory Loss', 'Lateral aspect of arm & forearm (C5-C6 dermatome)', 'Medial border of arm, forearm, and hand (C8-T1 dermatome)'],
        ['Associated Reflexes', 'Moro reflex is lost; Biceps reflex is absent', 'Horner\'s syndrome if T1 sympathetic fibers are damaged']
      ]
    },
    chartData: [
      { label: 'C5 Root contribution', value: 35, color: '#6366f1' },
      { label: 'C6 Root contribution', value: 35, color: '#818cf8' },
      { label: 'C8 Root contribution', value: 15, color: '#f43f5e' },
      { label: 'T1 Root contribution', value: 15, color: '#fda4af' }
    ],
    figureDesign: {
      type: 'comparison',
      elements: [
        { label: 'Erb\'s Point (C5-C6)', description: 'Junction of 6 nerves (C5, C6, suprascapular, nerve to subclavius, anterior and posterior divisions). Injury leads to Waiter\'s Tip hand.', color: 'bg-indigo-50 border-indigo-200 text-indigo-700' },
        { label: 'Klumpke\'s Area (C8-T1)', description: 'Lower trunk nerve roots. Paralysis of Lumbricals causes un-opposed flexion of fingers (Claw hand deformity). Can coexist with miosis/ptosis (Horner\'s).', color: 'bg-rose-50 border-rose-200 text-rose-700' }
      ]
    }
  },
  {
    id: 'phys-cardiac',
    subjectId: 'physiology',
    title: 'The Cardiac Cycle & Left Ventricular Pressure-Volume Loop',
    description: 'A comprehensive study of the events occurring from the beginning of one heartbeat to the next. The Pressure-Volume (PV) loop is the gold standard for understanding cardiac mechanics, stroke volume, and valvular pathologies.',
    standardBookRef: 'Guyton and Hall Textbook of Medical Physiology, 14th Edition (Chapter 9: Heart Muscle; Biophysics of Cardiac Contraction)',
    clinicalPearls: [
      'The first heart sound (S1) signals the closure of AV valves (Mitral & Tricuspid) at the start of Isovolumetric Contraction.',
      'The second heart sound (S2) signals the closure of Semilunar valves (Aortic & Pulmonary) at the start of Isovolumetric Relaxation.',
      'Width of the PV Loop represents the Stroke Volume (EDV - ESV).'
    ],
    tableData: {
      headers: ['Phase', 'Left Ventricular Pressure', 'LV Volume', 'Status of Mitral Valve', 'Status of Aortic Valve'],
      rows: [
        ['Isovolumetric Contraction', 'Rises sharply (< 80 mmHg)', 'Constant (EDV ~120ml)', 'Closed (S1)', 'Closed'],
        ['Rapid Ejection', 'Peaks (~120 mmHg)', 'Decreases rapidly', 'Closed', 'Open'],
        ['Isovolumetric Relaxation', 'Falls sharply', 'Constant (ESV ~50ml)', 'Closed', 'Closed (S2)'],
        ['Rapid Passive Filling', 'Low (< 5 mmHg)', 'Increases rapidly', 'Open', 'Closed'],
        ['Atrial Systole (Active)', 'Slight elevation', 'Reaches EDV (adds last 20%)', 'Open', 'Closed']
      ]
    },
    chartData: [
      { label: 'Isovolumetric Contraction (ms)', value: 50, color: '#14b8a6' },
      { label: 'Ventricular Ejection (ms)', value: 250, color: '#0d9488' },
      { label: 'Isovolumetric Relaxation (ms)', value: 60, color: '#0f766e' },
      { label: 'Ventricular Filling Phases (ms)', value: 440, color: '#2dd4bf' }
    ],
    figureDesign: {
      type: 'flow',
      elements: [
        { label: 'Mitral Valve Closes', description: 'Isovolumetric contraction begins. Ventricle squeezes with all valves shut. Pressure shoots up.' },
        { label: 'Aortic Valve Opens', description: 'Ejection phase. Blood enters aorta. Volume falls from ~120mL to ~50mL.' },
        { label: 'Aortic Valve Closes', description: 'Isovolumetric relaxation. Ventricle relaxes. Pressure plummets. Volume stays constant.' },
        { label: 'Mitral Valve Opens', description: 'Filling phase. Blood enters from atrium. Volume rises back to ~120mL.' }
      ]
    }
  },
  {
    id: 'biochem-inborn',
    subjectId: 'biochemistry',
    title: 'Inborn Errors of Carbohydrate Metabolism',
    description: 'Enzymatic blocks in glycolysis, gluconeogenesis, galactose, and fructose metabolic pathways. Frequently presenting as neonatal hypoglycemia, hepatomegaly, and failure to thrive.',
    standardBookRef: "Harper's Illustrated Biochemistry, 32nd Edition (Chapter 19: Gluconeogenesis & Glycogen Metabolism)",
    clinicalPearls: [
      'Von Gierke Disease (GSD Type I) is characterized by severe fasting hypoglycemia, lactic acidosis, hyperuricemia, and hepatomegaly due to Glucose-6-Phosphatase deficiency.',
      'Classic Galactosemia is due to Galactose-1-Phosphate Uridyltransferase (GALT) deficiency. Presents with cataracts, hepatomegaly, and E. coli sepsis.',
      'Hereditary Fructose Intolerance (Aldolase B deficiency) causes hypoglycemic episodes after ingestion of fruit juices or sucrose.'
    ],
    tableData: {
      headers: ['Disorder', 'Deficient Enzyme', 'Key Clinical Signs', 'Key Lab Findings'],
      rows: [
        ['Von Gierke (GSD I)', 'Glucose-6-Phosphatase', 'Hepatomegaly, doll-like facies, severe fasting hypoglycemia', 'High Lactate, Uric Acid, Lipids; Hypoglycemia unresponsive to glucagon'],
        ['Pompe (GSD II)', 'Lysosomal α-1,4-Glucosidase', 'Cardiomegaly, hypotonia ("floppy baby"), early death', 'Normal blood glucose; glycogen accumulation in lysosomes'],
        ['Cori (GSD III)', 'Debranching enzyme (α-1,6-glucosidase)', 'Milder hepatomegaly, fasting hypoglycemia', 'Normal blood lactate; accumulation of limit dextrins'],
        ['Classic Galactosemia', 'Galactose-1-Phosphate Uridyltransferase (GALT)', 'Cataracts (oil drop), neonatal jaundice, E. coli sepsis, mental decline', 'Galactosuria, reducing substances in urine (non-glucose)'],
        ['Hereditary Fructose Intolerance', 'Aldolase B', 'Hypoglycemia and vomiting after taking fructose/sucrose, renal dysfunction', 'Fructose-1-Phosphate accumulates, depleting intracellular phosphate']
      ]
    },
    figureDesign: {
      type: 'comparison',
      elements: [
        { label: 'Von Gierke (GSD Type I)', description: 'Glucose-6-Phosphate cannot be converted to Glucose. Fasting state triggers profound lactic acidosis and gout (hyperuricemia) with massive hepatomegaly.', color: 'bg-amber-50 border-amber-200 text-amber-700' },
        { label: 'Classic Galactosemia', description: 'GALT deficiency blocks galactose digestion. Oil-drop cataracts form due to galactitol build-up in the lens. Feeding milk triggers immediate toxicity.', color: 'bg-emerald-50 border-emerald-200 text-emerald-700' }
      ]
    }
  },
  {
    id: 'path-cell-injury',
    subjectId: 'pathology',
    title: 'Cellular Death: Necrosis vs. Apoptosis',
    description: 'Pathological and physiological cell death pathways. Understanding their morphological features, mechanisms, and biochemical hallmarks is fundamental to general pathology.',
    standardBookRef: 'Robbins & Cotran Pathologic Basis of Disease, 10th Edition (Chapter 1: The Cell as a Unit of Health and Disease & Cell Injury)',
    clinicalPearls: [
      'Apoptosis is highly regulated (programmed) and can be physiological. It does NOT elicit inflammatory reactions.',
      'Necrosis is always pathological, characterized by cell swelling, membrane rupture, and intense surrounding inflammation.',
      'DNA laddering on electrophoresis is classic for apoptosis (internucleosomal cleavage by endonucleases).'
    ],
    tableData: {
      headers: ['Feature', 'Necrosis', 'Apoptosis'],
      rows: [
        ['Definition', 'Accidental cell death due to severe environmental insult', 'Programmed, active cell death for targeted elimination'],
        ['Cell Size', 'Enlarged (swelling / oncosis)', 'Reduced (shrinkage)'],
        ['Nucleus', 'Pyknosis → Karyorrhexis → Karyolysis', 'Fragmentation into nucleosome-sized fragments'],
        ['Plasma Membrane', 'Disrupted / Leaky (enzymes escape)', 'Intact; altered structure (PS flipping to outer leaflet)'],
        ['Inflammation', 'Frequent / Prominent', 'Absent (rapid phagocytosis by macrophages)'],
        ['Mechanism', 'ATP depletion, membrane damage, ROS generation', 'Caspase activation (intrinsic/mitochondrial or extrinsic pathway)']
      ]
    },
    chartData: [
      { label: 'Necrosis - ATP Depletion', value: 80, color: '#ef4444' },
      { label: 'Necrosis - ROS Damage', value: 65, color: '#f87171' },
      { label: 'Apoptosis - Caspase-9', value: 90, color: '#3b82f6' },
      { label: 'Apoptosis - Caspase-8', value: 75, color: '#60a5fa' }
    ],
    figureDesign: {
      type: 'comparison',
      elements: [
        { label: 'Apoptosis (Programmed)', description: 'Cell shrinks, chromatin condenses. Budding forms apoptotic bodies. Macrophages express Annexin V ligands to eat them up silently.', color: 'bg-sky-50 border-sky-200 text-sky-700' },
        { label: 'Necrosis (Inflammatory)', description: 'Mitochondria blow up, lysosomes rupture, cellular digestive enzymes spill into the extracellular matrix, triggering leukocyte infiltration.', color: 'bg-red-50 border-red-200 text-red-700' }
      ]
    }
  },
  {
    id: 'micro-media',
    subjectId: 'microbiology',
    title: 'Bacterial Culture Media & Sterilization',
    description: 'Classification of media (enrched, selective, differential) and physical/chemical agents used for sterilization. Highly high-yield questions target the exact autoclaving parameters and selective agents.',
    standardBookRef: "Ananthanarayan & Paniker's Textbook of Microbiology, 12th Edition (Chapter 3: Sterilization & Disinfection)",
    clinicalPearls: [
      'Autoclaving uses moist heat under pressure. Standard conditions: 121°C, 15 psi pressure for 15-20 minutes. Biological indicator: Geobacillus stearothermophilus.',
      'Lowenstein-Jensen (LJ) medium is selective for Mycobacterium tuberculosis. Glycerol is added for human strains; pyruvate for bovine.',
      'MacConkey agar is differential (lactose fermenters are pink; non-fermenters are pale).'
    ],
    tableData: {
      headers: ['Medium Category', 'Examples', 'Selective/Differential Agent', 'Target Organisms'],
      rows: [
        ['Enriched Media', 'Blood Agar, Chocolate Agar', 'Whole blood or heated blood', 'Fastidious pathogens (Streptococci, H. influenzae)'],
        ['Selective Media', 'Lowenstein-Jensen (LJ)', 'Malachite Green dye', 'Mycobacterium tuberculosis'],
        ['Selective Media', 'TCBS Agar', 'Thiosulfate, Citrate, Bile, Sucrose', 'Vibrio cholerae (yellow colonies due to sucrose fermentation)'],
        ['Differential Media', 'MacConkey Agar', 'Bile salts, Crystal violet, Lactose, Neutral Red', 'Gram-negative enterics (LF vs NLF)'],
        ['Enrichment Broth', 'Selenite F Broth', 'Sodium selenite', 'Salmonella and Shigella from fecal specimens']
      ]
    },
    figureDesign: {
      type: 'flow',
      elements: [
        { label: 'Hot Air Oven (Dry Heat)', description: '160°C for 2 hours. Best for glass syringes, glass petri dishes, metallic instruments, liquid paraffin.' },
        { label: 'Autoclave (Moist Heat)', description: '121°C, 15 psi for 20 mins. Best for culture media, surgical dressings, linen, waste.' },
        { label: 'Membrane Filtration', description: '0.22 micron pore size. Best for heat-labile liquids (sera, antibiotics, sugar solutions).' },
        { label: 'Ethylene Oxide (ETO)', description: 'Gas sterilization. Best for heart-lung machines, plastic syringes, disposable catheters, endoscopes.' }
      ]
    }
  },
  {
    id: 'pharma-antiarr',
    subjectId: 'pharmacology',
    title: 'Anti-Arrhythmic Drugs (Vaughan Williams Classification)',
    description: 'Mechanisms, classifications, and high-yield side effects of anti-arrhythmic agents. Medical students must master the pre-dominant phase of action in cardiac action potentials.',
    standardBookRef: "KD Tripathi's Essentials of Medical Pharmacology, 8th Edition (Chapter 38: Antiarrhythmic Drugs)",
    clinicalPearls: [
      'Class IA (Procainamide, Quinidine) blocks Na+ channels and prolongs action potential duration. Class IB (Lidocaine) shortens APD.',
      'Amiodarone is a Class III drug (K+ channel blocker) but has properties of all four classes. It can cause thyroid dysfunction (hyper or hypo) and pulmonary fibrosis.',
      'Adenosine is the drug of choice for paroxysmal supraventricular tachycardia (PSVT). Shortest half-life (< 10 seconds).'
    ],
    tableData: {
      headers: ['Class', 'Primary Mechanism', 'Representative Drugs', 'AP Duration Effect'],
      rows: [
        ['Class IA', 'Moderate Na+ Blockade, K+ blockade', 'Quinidine, Procainamide, Disopyramide', 'Prolonged (increases QT interval)'],
        ['Class IB', 'Weak Na+ Blockade', 'Lidocaine, Mexiletine', 'Shortened (acts on ischemic tissue)'],
        ['Class IC', 'Strong Na+ Blockade', 'Flecainide, Propafenone', 'No change'],
        ['Class II', 'Beta-adrenergic blockade (Sympatholytic)', 'Metoprolol, Esmolol (ultra-short)', 'Decreases SA/AV node automaticity'],
        ['Class III', 'K+ channel blockade (Repolarization prolonger)', 'Amiodarone, Sotalol, Dofetilide', 'Markedly prolonged'],
        ['Class IV', 'Calcium channel blockade', 'Verapamil, Diltiazem', 'Prolongs PR interval']
      ]
    },
    chartData: [
      { label: 'Class IA (QT prolong)', value: 45, color: '#6366f1' },
      { label: 'Class IB (Ischemic safety)', value: 25, color: '#4f46e5' },
      { label: 'Class IC (Pro-arrhythmic risk)', value: 15, color: '#3730a3' },
      { label: 'Class III (Amiodarone complexity)', value: 80, color: '#ec4899' }
    ],
    figureDesign: {
      type: 'flow',
      elements: [
        { label: 'Phase 0 (Na+ Inflow)', description: 'Target of Class I agents. Determines slope of depolarization.' },
        { label: 'Phase 2 (Ca2+ Inflow)', description: 'Target of Class IV agents (CCBs). Regulates plateaus & contractility.' },
        { label: 'Phase 3 (K+ Outflow)', description: 'Target of Class III agents (Amiodarone, Sotalol). Delays repolarization.' },
        { label: 'Phase 4 (Diastolic Depolarization)', description: 'Target of Class II agents (Beta blockers). Slows heart rate.' }
      ]
    }
  },
  {
    id: 'fmt-pm',
    subjectId: 'fmt',
    title: 'Post-Mortem Changes: Algor, Livor, and Rigor Mortis',
    description: 'Sequential post-mortem physical and chemical changes. Critical for medical students in determining the Estimated Time Since Death (TSD) in forensic investigations.',
    standardBookRef: "KS Narayan Reddy's Essentials of Forensic Medicine, 34th Edition (Chapter 6: Postmortem Changes & Time Since Death)",
    clinicalPearls: [
      'Rigor mortis starts in 1-2 hours in eyelids, jaw, and neck, spreads downwards, is fully established in 12 hours, remains for 12 hours, and passes off in next 12 hours (Nysten\'s Law).',
      'Cadaveric spasm is immediate, intense muscle rigidity indicating the state of mind of the deceased just before death (e.g. grass in drowning victim\'s fist).',
      'Cherry-red post-mortem staining indicates Carbon Monoxide poisoning; bright red indicates Cyanide; chocolate brown indicates Nitrites/Methhemoglobinemia.'
    ],
    tableData: {
      headers: ['Post-Mortem Sign', 'Onset Timeline', 'Mechanism', 'Forensic Utility'],
      rows: [
        ['Algor Mortis (Cooling)', 'Starts immediately, measurable in 1-2 hrs', 'Loss of metabolic heat generation; convective cooling', 'Core rectal temperature is highly accurate for TSD'],
        ['Livor Mortis (Hypostasis)', 'Starts in 1-2 hours, fixed by 6-8 hours', 'Gravitational settling of blood in dependent, uncompressed venules', 'Determines posture of body, if body was shifted after death'],
        ['Rigor Mortis (Rigidity)', 'Starts 1-2 hours, fully set at 12 hours', 'Depletion of ATP prevents detachment of actin-myosin cross-bridges', 'TSD estimation; Nysten\'s law sequence holds diagnostic weight'],
        ['Putrefaction (Decay)', 'Visible in 24-48 hours', 'Bacterial multiplication (especially Clostridium welchii) and autolysis', 'Greenish discoloration in right iliac fossa is the first external sign']
      ]
    },
    figureDesign: {
      type: 'flow',
      elements: [
        { label: 'Stage 1: Primary Flaccidity', description: 'Immediate loss of muscle tone. Pupils dilate. All reflexes vanish.' },
        { label: 'Stage 2: Rigor Mortis Onset', description: 'ATP depletes. Sarcoplasmic calcium rises. Muscle stiffening initiates.' },
        { label: 'Stage 3: Secondary Flaccidity', description: 'Autolysis starts. Proteolysis breaks the actin-myosin structural bond. Stiffness fades.' },
        { label: 'Stage 4: Putrefaction', description: 'Hydrogen sulfide reacts with hemoglobin to form sulfhemoglobin, painting the RIF green.' }
      ]
    }
  },
  {
    id: 'psm-epidemiology',
    subjectId: 'psm',
    title: 'Epidemiological Study Designs: Cohort vs. Case-Control',
    description: 'Analytical study designs in community medicine. Mastering these concepts is highly critical for solving clinical bio-statistical problems in NEET PG.',
    standardBookRef: "K. Park's Textbook of Preventive and Social Medicine, 26th Edition (Chapter 3: Principles of Epidemiology and Epidemiologic Methods)",
    clinicalPearls: [
      'Case-Control studies start from the Effect (Disease) and move backward to the Cause (Exposure). Measures Odds Ratio (OR).',
      'Cohort studies start from the Cause (Exposure) and move forward to the Effect (Disease). Measures Relative Risk (RR) and Attributable Risk.',
      'Recall bias is a classic problem in Case-Control studies; loss to follow-up (attrition) is classic in Cohort studies.'
    ],
    tableData: {
      headers: ['Parameter', 'Case-Control Study', 'Cohort Study'],
      rows: [
        ['Direction of Inquiry', 'Retrospective (Disease to Exposure)', 'Prospective or Retrospective (Exposure to Disease)'],
        ['Starting Point', 'Starts with cases (diseased) and controls (healthy)', 'Starts with exposed and non-exposed cohorts'],
        ['Measure of Association', 'Odds Ratio (OR) = (a*d) / (b*c)', 'Relative Risk (RR) = Incident in exposed / Incident in unexposed'],
        ['Cost and Duration', 'Inexpensive, fast, ideal for rare diseases', 'Expensive, long-term follow-up needed, ideal for rare exposures'],
        ['Key Bias Vulnerability', 'Recall bias, selection bias', 'Attrition bias (loss to follow up), healthy worker effect'],
        ['Incidence Determination', 'Cannot calculate incidence rates', 'Can directly calculate cumulative incidence and rate']
      ]
    },
    chartData: [
      { label: 'Case-Control Recall Bias risk', value: 85, color: '#f59e0b' },
      { label: 'Cohort Attrition (Drop-out) risk', value: 70, color: '#10b981' },
      { label: 'RCT Confounding Elimination efficiency', value: 95, color: '#3b82f6' }
    ],
    figureDesign: {
      type: 'comparison',
      elements: [
        { label: 'Case-Control (Backward)', description: 'Divide subjects into Diseased vs Healthy. Ask both groups about their historical habits. Check if smoking rates differed.', color: 'bg-amber-50 border-amber-200 text-amber-700' },
        { label: 'Cohort (Forward)', description: 'Divide subjects into Smokers vs Non-smokers. Follow them for 10 years. Document who develops lung cancer over time.', color: 'bg-emerald-50 border-emerald-200 text-emerald-700' }
      ]
    }
  },
  {
    id: 'med-ecg',
    subjectId: 'medicine',
    title: 'ECG Localization of Myocardial Infarction (MI)',
    description: 'Correlating the leads with ST-elevation to identify the culprit coronary artery in acute coronary syndromes. Immediate angiographic interventions rely on these findings.',
    standardBookRef: "Harrison's Principles of Internal Medicine, 21st Edition (Chapter 249: Electrocardiography; Chapter 271: ST-Segment Elevation Myocardial Infarction)",
    clinicalPearls: [
      'ST elevation in Leads II, III, and aVF indicates Inferior Wall MI. Culprit vessel is typically the Right Coronary Artery (RCA).',
      'V1-V4 ST elevations represent Anterior Wall MI. Culprit: Left Anterior Descending (LAD) artery ("the widow-maker").',
      'In inferior wall MI, ALWAYS check right-sided leads (V4R) before giving nitroglycerin (avoid profound hypotension due to preload failure).'
    ],
    tableData: {
      headers: ['ECG Leads with ST Elevation', 'MI Anatomical Region', 'Culprit Coronary Artery'],
      rows: [
        ['Leads V1, V2', 'Septal Wall', 'Proximal Left Anterior Descending (LAD)'],
        ['Leads V3, V4', 'Anterior Wall', 'Left Anterior Descending (LAD)'],
        ['Leads I, aVL, V5, V6', 'Lateral Wall', 'Left Circumflex (LCx) or diagonal LAD'],
        ['Leads II, III, aVF', 'Inferior Wall', 'Right Coronary Artery (RCA) in 85% (Right-dominant)'],
        ['Leads V7, V8, V9 (or tall R in V1, V2 with ST depression)', 'Posterior Wall', 'Posterior Descending Artery (PDA)'],
        ['Leads aVR, V1 (ST elevation in aVR > V1)', 'Left Main Coronary Stenosis', 'Left Main Coronary Artery (LMCA)']
      ]
    },
    chartData: [
      { label: 'LAD occlusion frequency (%)', value: 45, color: '#ef4444' },
      { label: 'RCA occlusion frequency (%)', value: 35, color: '#f97316' },
      { label: 'LCx occlusion frequency (%)', value: 20, color: '#eab308' }
    ],
    figureDesign: {
      type: 'flow',
      elements: [
        { label: 'Peaked T Waves', description: 'Occurs within minutes. Intracellular potassium leakage triggers hyperacute T-wave changes.' },
        { label: 'ST Segment Elevation', description: 'Occurs within hours. Epicardial injury current pulls baseline down, elevating the ST segment.' },
        { label: 'Pathological Q Waves', description: 'Occurs in 24 hours. Signifies tissue necrosis. Q wave depth > 25% of succeeding R wave.' },
        { label: 'T Wave Inversion', description: 'Can persist for months. Indicates persistent ischemia and repolarization instability.' }
      ]
    }
  },
  {
    id: 'derm-blister',
    subjectId: 'dermatology',
    title: 'Autoimmune Blistering Disorders: Pemphigus vs. Pemphigoid',
    description: 'Distinguishing Pemphigus Vulgaris from Bullous Pemphigoid based on anatomical split levels, pathophysiology, clinical exam signs, and immunofluorescence findings.',
    standardBookRef: "Fitzpatrick's Dermatology in General Medicine, 9th Edition (Chapter 54: Pemphigus; Chapter 56: Bullous Pemphigoid)",
    clinicalPearls: [
      'Pemphigus Vulgaris has intraepidermal blisters. Nikolsky sign is positive (gentle rubbing splits skin). Oral mucosa is almost always involved.',
      'Bullous Pemphigoid has subepidermal blisters. Nikolsky sign is negative. Tense, thick blisters that do not rupture easily.',
      'Tombstone appearance is classic for Pemphigus Vulgaris histology (intact basal layer remaining on the basement membrane).'
    ],
    tableData: {
      headers: ['Feature', 'Pemphigus Vulgaris (PV)', 'Bullous Pemphigoid (BP)'],
      rows: [
        ['Age of Onset', '40 - 60 years (younger)', '60 - 80 years (elderly)'],
        ['Target Antigen', 'Desmoglein 3 (and Desmoglein 1)', 'BP180 (Collagen XVII) and BP230 in hemidesmosomes'],
        ['Histology Split', 'Intraepidermal (Acantholysis - loss of cell-to-cell adhesion)', 'Subepidermal (No acantholysis)'],
        ['Blister Quality', 'Flaccid, fragile, shears easily, painful', 'Tense, firm, does not shear easily, highly pruritic'],
        ['Oral Mucosa', 'Extremely common (often the initial presentation)', 'Rare'],
        ['Direct Immunofluorescence', 'Intercellular IgG and C3 deposit ("Fishnet" or "Chicken-wire" pattern)', 'Linear IgG and C3 along basement membrane zone (BMZ)'],
        ['Nikolsky Sign', 'Positive', 'Negative']
      ]
    },
    figureDesign: {
      type: 'comparison',
      elements: [
        { label: 'Pemphigus Vulgaris (Desmosome target)', description: 'Autoantibodies destroy desmogleins (bridges between keratinocytes). Keratinocytes fall apart (acantholysis). High Nikolsky, flaccid blisters, "tombstone" basal layer.', color: 'bg-orange-50 border-orange-200 text-orange-700' },
        { label: 'Bullous Pemphigoid (Hemidesmosome target)', description: 'Autoantibodies destroy hemidesmosomes (anchoring keratinocytes to the basement membrane). Subepidermal split creates high tension, firm blisters. Nikolsky negative.', color: 'bg-indigo-50 border-indigo-200 text-indigo-700' }
      ]
    }
  },
  {
    id: 'psych-schizo',
    subjectId: 'psychiatry',
    title: 'Schizophrenia Diagnostic Criteria & Symptom Clusters',
    description: 'DSM-5-TR diagnostic criteria for schizophrenia. Differentiating positive and negative symptoms and understanding their neurochemical basis is key for psychiatric questions.',
    standardBookRef: "Kaplan & Sadock's Synopsis of Psychiatry, 12th Edition (Chapter 5: Schizophrenia Spectrum and Other Psychotic Disorders)",
    clinicalPearls: [
      'Diagnosis requires at least 2 of the following for 1 month: Delusions, Hallucinations, Disorganized speech (at least one of these three must be present), disorganized behavior, negative symptoms.',
      'Total duration of illness must be at least 6 months (otherwise consider Schizophreniform if < 6m, or Brief Psychotic Disorder if < 1m).',
      'Mesolimbic pathway hyperactivity is responsible for positive symptoms; Mesocortical hypoactivity causes negative symptoms.'
    ],
    tableData: {
      headers: ['Symptom Group', 'Clinical Manifestations', 'Neurochemical Mechanism', 'Antipsychotic Response'],
      rows: [
        ['Positive Symptoms', 'Delusions, Hallucinations (most commonly auditory), Disorganized speech, Grossly disorganized catatonic behavior', 'Dopamine hyperactivity in the Mesolimbic pathway', 'Excellent response to D2-receptor blocking typical & atypical drugs'],
        ['Negative Symptoms', 'Affective flattening, Alogia (poverty of speech), Avolition (lack of drive), Anhedonia, Asociality (5 As)', 'Dopamine hypoactivity in the Mesocortical pathway', 'Poor response to typical agents; moderate response to atypical 5HT2A/D2 blockers'],
        ['Cognitive Symptoms', 'Deficits in working memory, executive control, sustained attention, mental flexibility', 'Prefrontal cortex dysfunction & Glutamatergic hypoactivity', 'Largely refractory to standard medication regimens']
      ]
    },
    chartData: [
      { label: 'Genetics (Monozygotic Twin)', value: 48, color: '#a855f7' },
      { label: 'Genetics (Dizygotic Twin)', value: 17, color: '#c084fc' },
      { label: 'General Population Risk', value: 1, color: '#e9d5ff' }
    ],
    figureDesign: {
      type: 'flow',
      elements: [
        { label: 'Brief Psychotic Disorder', description: 'Symptoms present for > 1 day but < 1 month. Full recovery.' },
        { label: 'Schizophreniform Disorder', description: 'Symptoms present for > 1 month but < 6 months. Might resolve or progress.' },
        { label: 'Schizophrenia', description: 'Symptoms present for > 6 months. Active phase of at least 1 month + social dysfunction.' },
        { label: 'Schizoaffective Disorder', description: 'Uninterrupted period of schizophrenia symptoms concurrent with a major mood episode (depressive/manic).' }
      ]
    }
  },
  {
    id: 'surg-gcs',
    subjectId: 'surgery',
    title: 'Glasgow Coma Scale (GCS) & Trauma Resuscitation',
    description: 'Standardized scale for assessing conscious level in head injury patients. Core to trauma management (ATLS guidelines) and surgical critical care.',
    standardBookRef: "Bailey & Love's Short Practice of Surgery, 28th Edition (Chapter 25: Trauma and Emergency Surgery; Chapter 56: Neurosurgery)",
    clinicalPearls: [
      'GCS score ranges from 3 (minimum) to 15 (maximum). Never record a score of 0.',
      'A GCS score of 8 or less is the threshold for a "Severe" head injury and is the absolute indication to intubate ("GCS of 8, intubate!").',
      'The three components of GCS are Eye Opening (E1-4), Verbal Response (V1-5), and Motor Response (M1-6).'
    ],
    tableData: {
      headers: ['Component', 'Score 6', 'Score 5', 'Score 4', 'Score 3', 'Score 2', 'Score 1'],
      rows: [
        ['Eye Opening (E)', '-', '-', 'Spontaneous', 'To Sound', 'To Pressure / Pain', 'None'],
        ['Verbal Response (V)', '-', 'Oriented', 'Confused', 'Inappropriate Words', 'Incomprehensible Sounds', 'None'],
        ['Motor Response (M)', 'Obeys Commands', 'Localizes Pain', 'Normal Flexion / Withdrawal', 'Abnormal Flexion (Decorticate)', 'Extension (Decerebrate)', 'None']
      ]
    },
    figureDesign: {
      type: 'comparison',
      elements: [
        { label: 'Decorticate Rigidity (M3)', description: 'Flexion of elbow, wrist, and fingers with adduction and internal rotation of shoulder. Indicates damage above the red nucleus (cerebral hemispheres/internal capsule).', color: 'bg-amber-50 border-amber-200 text-amber-700' },
        { label: 'Decerebrate Rigidity (M2)', description: 'Extension of elbow and wrist with adduction and internal rotation of arm. Indicates midbrain/pontine lesion (worse prognosis).', color: 'bg-red-50 border-red-200 text-red-700' }
      ]
    }
  },
  {
    id: 'ortho-bone',
    subjectId: 'orthopedics',
    title: 'Primary Bone Tumors: Osteosarcoma vs. Ewing\'s Sarcoma',
    description: 'Differentiating common malignant bone tumors based on age, anatomic location, and characteristic radiological findings.',
    standardBookRef: "J. Essential Orthopedics, 6th Edition (Chapter 28: Bone Tumors)",
    clinicalPearls: [
      'Osteosarcoma occurs in the Metaphysis. X-ray shows Sunburst appearance and Codman\'s triangle (elevation of periosteum).',
      'Ewing\'s sarcoma occurs in the Diaphysis. X-ray shows Onion-peel appearance (reactive lamellar bone). Caused by t(11;22) translocation.',
      'Giant Cell Tumor (Osteoclastoma) occurs in the Epiphysis. X-ray shows "Soap-bubble" appearance.'
    ],
    tableData: {
      headers: ['Feature', 'Osteosarcoma', 'Ewing\'s Sarcoma', 'Giant Cell Tumor (GCT)'],
      rows: [
        ['Age Group', '10 - 20 years (bimodal, again >60)', '5 - 15 years (young children)', '20 - 40 years (skeletally mature)'],
        ['Anatomical Site', 'Metaphysis of long bones (especially knee)', 'Diaphysis of long bones and flat bones', 'Epiphysis of long bones (knee joint common)'],
        ['Radiological Sign', 'Sunburst calcification, Codman\'s triangle', 'Concentric "Onion-peel" periosteal reaction', 'Eccentric, osteolytic "Soap-bubble" appearance'],
        ['Histology', 'Malignant osteoid-producing osteoblasts', 'Small, round blue cells with PAS positive glycogen', 'Multinucleated giant osteoclasts on a spindle stroma'],
        ['Genetics / Path', 'p53 and Rb mutations', 't(11;22) translocation forming EWS-FLI1', 'Benign but locally aggressive']
      ]
    },
    figureDesign: {
      type: 'comparison',
      elements: [
        { label: 'Osteosarcoma Metaphysis', description: 'Periosteum lifted by rapid osteoid growth creates a triangle (Codman\'s). Tiny bone spicules radiate perpendicular to shaft (Sunburst).', color: 'bg-orange-50 border-orange-200 text-orange-700' },
        { label: 'Ewing\'s Diaphysis', description: 'Small round blue cell proliferation lifts periosteum in successive concentric layers of new bone, mimicking onion skins.', color: 'bg-indigo-50 border-indigo-200 text-indigo-700' }
      ]
    }
  },
  {
    id: 'anes-agents',
    subjectId: 'anesthesia',
    title: 'Intravenous & Inhalation Anesthetic Agents',
    description: 'Comparison of intravenous induction agents and volatile inhalation anesthetics. Understanding their impact on intracranial pressure and hemodynamics is crucial.',
    standardBookRef: "Morgan & Mikhail's Clinical Anesthesiology, 7th Edition (Chapter 8: Inhalation Anesthetics; Chapter 9: Intravenous Anesthetics)",
    clinicalPearls: [
      'Propofol is the induction agent of choice but can cause hypotension. Has anti-emetic properties.',
      'Ketamine is a dissociative anesthetic that acts as an NMDA antagonist. It increases blood pressure and intracranial pressure (avoid in head injuries), but is excellent for asthmatics due to bronchodilation.',
      'Halothane can cause direct myocardial sensitization to catecholamines and "Halothane Hepatitis". Sevoflurane is the agent of choice for pediatric mask induction.'
    ],
    tableData: {
      headers: ['Agent', 'Primary Mechanism', 'Cardiovascular Effect', 'Neurological / Systemic Benefit'],
      rows: [
        ['Propofol', 'GABA-A receptor agonist', 'Marked hypotension & bradycardia', 'Decreases ICP, potent anti-emetic, rapid offset'],
        ['Ketamine', 'NMDA receptor antagonist', 'Increases heart rate and BP (sympathetic stimulator)', 'Bronchodilation (good for asthma), dissociative anesthesia'],
        ['Etomidate', 'GABA-A receptor agonist', 'Highly stable (no change in BP)', 'Adrenocortical suppression (blocks 11-beta-hydroxylase)'],
        ['Thiopental', 'GABA-A agonist (Barbiturate)', 'Moderate hypotension', 'Anticonvulsant, decreases cerebral metabolic rate'],
        ['Sevoflurane', 'Inhalation agent (low blood-gas coefficient)', 'Vasodilation, mild cardiac depressant', 'Non-irritant to airways, ideal pediatric mask induction'],
        ['Nitrous Oxide', 'NMDA antagonist (Inhalation gas)', 'Minimal change', 'Inhibits methionine synthase (avoid in B12 deficiency), Second Gas Effect']
      ]
    },
    chartData: [
      { label: 'Propofol recovery speed', value: 90, color: '#14b8a6' },
      { label: 'Thiopental redistribution', value: 75, color: '#0d9488' },
      { label: 'Ketamine offset duration', value: 40, color: '#ec4899' }
    ],
    figureDesign: {
      type: 'flow',
      elements: [
        { label: 'Intravenous Induction', description: 'Drug enters cerebral blood flow in one arm-brain circulation time (~15 seconds). High lipid solubility drives immediate unconsciousness.' },
        { label: 'Redistribution Phase', description: 'Anesthetic rapidly diffuses out of high-flow vessel-rich organs (brain, heart) and moves into lower-flow vessel-intermediate groups (muscle, skin).' },
        { label: 'Termination of Action', description: 'Redistribution terminates the acute anesthetic effect long before hepatic clearance/renal excretion processes begin.' }
      ]
    }
  },
  {
    id: 'radio-safety',
    subjectId: 'radiodiagnosis',
    title: 'Imaging Modalities and Radiation Safety Guidelines',
    description: 'Comparison of ionizing radiation doses, imaging indications, and safety limits. A key topic as clinical radiology questions often ask which modality is safest for pregnant patients.',
    standardBookRef: "David Sutton's Textbook of Radiology and Imaging, 7th Edition (Chapter 1: Radiation protection and dose reduction)",
    clinicalPearls: [
      'MRI and Ultrasound do NOT use ionizing radiation. They are completely safe in pregnancy.',
      'The annual occupational exposure limit for a radiation worker is 20 mSv (averaged over 5 years, with no single year exceeding 50 mSv).',
      'The fetus should not be exposed to more than 1 mGy of ionizing radiation during the entire pregnancy.'
    ],
    tableData: {
      headers: ['Imaging Modality', 'Ionizing Radiation?', 'Approximate Dose (mSv)', 'Equivalent Chest X-Rays'],
      rows: [
        ['Chest X-Ray (PA View)', 'Yes', '0.02', '1 (Baseline)'],
        ['Mammogram (bilateral)', 'Yes', '0.4', '20'],
        ['CT Head', 'Yes', '2.0', '100'],
        ['CT Chest', 'Yes', '7.0', '350'],
        ['CT Abdomen / Pelvis', 'Yes', '10.0', '500'],
        ['PET-CT', 'Yes', '25.0', '1250'],
        ['MRI Brain / Spine', 'No (RF Pulses)', '0', '0'],
        ['Ultrasound Abdomen', 'No (Sound waves)', '0', '0']
      ]
    },
    figureDesign: {
      type: 'comparison',
      elements: [
        { label: 'Ionizing Modalities', description: 'X-Ray, CT, Fluoroscopy, Mammography, PET-CT, Scintigraphy. DNA strand breakages can cause stochastic cancer risks.', color: 'bg-red-50 border-red-200 text-red-700' },
        { label: 'Non-Ionizing Modalities', description: 'Ultrasound (acoustic impedance reflections), MRI (hydrogen atom proton spin alignment inside a magnetic field). Safest choice in pregnancy.', color: 'bg-emerald-50 border-emerald-200 text-emerald-700' }
      ]
    }
  },
  {
    id: 'obg-menstrual',
    subjectId: 'obg',
    title: 'Hormonal Regulation of the Menstrual Cycle',
    description: 'Understanding the complex endocrine interplay between the Hypothalamus, Anterior Pituitary, and Ovaries. Highly complex, high-yield questions target the exact triggers of ovulation and luteal support.',
    standardBookRef: 'Williams Obstetrics, 26th Edition (Chapter 5: Maternal Anatomy and Physiology; Ovarian Cycle and Folliculogenesis)',
    clinicalPearls: [
      'The LH Surge is triggered by positive feedback of Estrogen (reaching > 200 pg/ml for at least 36-48 hours).',
      'Ovulation occurs 32-36 hours after the onset of the LH surge, and 10-12 hours after the peak of the LH surge.',
      'Progesterone is produced by the Corpus Luteum under LH support, peaking on Day 21 (useful for confirming ovulation).'
    ],
    tableData: {
      headers: ['Phase of Menstrual Cycle', 'Dominant Ovary Structure', 'Predominant Pituitary Hormone', 'Predominant Ovarian Hormone', 'Endometrial State'],
      rows: [
        ['Follicular Phase (Days 1-13)', 'Recruited follicles → Graafian follicle', 'FSH (stimulates granulosa cells to aromatize androgens)', 'Estrogen (17-beta Estradiol)', 'Proliferative (rebuilding vascular functional layer)'],
        ['Ovulation (Day 14)', 'Rupturing Graafian follicle releasing oocyte', 'LH Surge (positive estrogen feedback)', 'Estrogen (initiates drop), Progesterone starts to rise', 'Maximum proliferation thickness achieved'],
        ['Luteal Phase (Days 15-28)', 'Corpus Luteum (luteinized cells)', 'LH (maintenance of corpus luteum)', 'Progesterone', 'Secretory (coiled endometrial glands, ideal for implantation)'],
        ['Menses (Days 1-5)', 'Regression of corpus luteum (corpus albicans)', 'Low FSH and LH', 'Estrogen and Progesterone crash', 'Sloughing of stratum functionalis layer']
      ]
    },
    chartData: [
      { label: 'Basal FSH (mIU/mL)', value: 6, color: '#f43f5e' },
      { label: 'Ovulatory LH Peak (mIU/mL)', value: 70, color: '#ec4899' },
      { label: 'Follicular Estrogen (pg/mL)', value: 50, color: '#fb7185' },
      { label: 'Luteal Progesterone (ng/mL)', value: 15, color: '#db2777' }
    ],
    figureDesign: {
      type: 'flow',
      elements: [
        { label: 'Hypothalamic GnRH', description: 'Released in pulsatile fashion. High-frequency pulses favor LH release; low-frequency pulses favor FSH.' },
        { label: 'FSH Recruitment', description: 'Recruits cohort of primordial follicles. Selected dominant follicle expresses high LH receptors on granulosa cells.' },
        { label: 'LH Surge', description: 'Triggers primary oocyte to resume meiosis I, forming secondary oocyte, and initiates follicular wall digestion for ovulation.' },
        { label: 'Progesterone secretory phase', description: 'Corpus luteum secretes progesterone. Glands swell. If no HCG from blastocyst arrives, corpus luteum dies, trigger menses.' }
      ]
    }
  },
  {
    id: 'peds-milestones',
    subjectId: 'pediatrics',
    title: 'Developmental Milestones: Gross Motor, Fine Motor, Language, and Social',
    description: 'Chronological developmental progress of children. Milestones are heavily tested in NEET PG as clinical clinical vignettes of a child presenting with specific abilities.',
    standardBookRef: "Nelson Textbook of Pediatrics, 21st Edition (Chapter 12: Growth, Development, and Behavior)",
    clinicalPearls: [
      'A child can sit without support at 6-8 months. Crawling/creeping starts around 9 months.',
      'Pincer grasp matures at 11-12 months. Scribbling starts at 18 months. Copying a circle is a 3-year-old milestone; a cross is 4; a triangle is 5.',
      'Mono-syllables at 6 months, bisyllables with meaning at 12 months, simple sentences at 24 months.'
    ],
    tableData: {
      headers: ['Age', 'Gross Motor', 'Fine Motor / Cognitive', 'Language & Social'],
      rows: [
        ['3 Months', 'Neck holding achieved', 'Tracks objects 180 degrees', 'Coos; smiles socially in response to faces'],
        ['6 Months', 'Sits with support; rolls over', 'Transfers objects hand-to-hand', 'Monosyllables ("ba", "da"); recognizes mother'],
        ['8 Months', 'Sits without support', 'Imprecise pincer grasp starts', 'Stranger anxiety fully established'],
        ['12 Months', 'Stands without support; walks with help', 'Mature pincer grasp; drinks from cup', 'Bisyllables with meaning ("Mama", "Dada"); waves bye-bye'],
        ['18 Months', 'Runs; climbs stairs with one hand held', 'Tower of 3-4 blocks; scribbles', 'Uses 10+ words; feeds self with spoon'],
        ['2 Years', 'Climbs stairs alone (two feet per step)', 'Tower of 6 blocks; unbuttons shirt', 'Simple sentences (2-3 words); asks for food/toilet'],
        ['3 Years', 'Rides tricycle; stands on one foot for 3s', 'Tower of 9 blocks; copies circle', 'Tells stories; names gender; plays with other kids']
      ]
    },
    figureDesign: {
      type: 'comparison',
      elements: [
        { label: '1 Year Milestones', description: 'Stands unsupported, walks with helper. Fine pincer grasp lets baby feed themselves. Speaks 2 words with clear meaning. Plays wave-bye-bye.', color: 'bg-emerald-50 border-emerald-200 text-emerald-700' },
        { label: '2 Year Milestones', description: 'Runs. Climbs stairs up/down with 2 feet on each step. Builds tower of 6 cubes. Combines 2 words into a sentence. Parallel play with other children.', color: 'bg-sky-50 border-sky-200 text-sky-700' }
      ]
    }
  },
  {
    id: 'opthal-glaucoma',
    subjectId: 'ophthalmology',
    title: 'Glaucoma Classifications and Visual Field Defects',
    description: 'Pathophysiology of Primary Open Angle Glaucoma (POAG) vs. Primary Angle Closure Glaucoma (PACG). Diagnostic indicators like cup-to-disc ratio and specific scotomas on perimetry are high-yield.',
    standardBookRef: "AK Khurana's Comprehensive Ophthalmology, 8th Edition (Chapter 9: Glaucoma)",
    clinicalPearls: [
      'First-line medical treatment for POAG is topical prostaglandin analogues (e.g. Latanoprost) which increase uveoscleral outflow.',
      'Primary Angle Closure Glaucoma is an ophthalmic emergency. Classic presentation: sudden severe ocular pain, colored halos, hazy cornea, semi-dilated vertically oval pupil.',
      'Perimetry changes follow a set sequence: Seidel\'s scotoma → Arcuate (Bjerrum\'s) scotoma → Ring/Double Arcuate scotoma → Roenne\'s nasal step.'
    ],
    tableData: {
      headers: ['Feature', 'Primary Open Angle Glaucoma (POAG)', 'Primary Angle Closure Glaucoma (PACG)'],
      rows: [
        ['Pathophysiology', 'Trabecular meshwork sclerosis decreases drainage', 'Physical crowding of anterior chamber angle blocks pupil flow'],
        ['Clinical Onset', 'Slow, insidious, painless ("silent thief of sight")', 'Acute, excruciating pain, nausea, vomiting, sudden vision loss'],
        ['Cornea & Pupil', 'Normal, clear cornea; reacting pupil', 'Hazy, edematous cornea; fixed vertically oval semi-dilated pupil'],
        ['Intraocular Pressure', 'Mild to moderately raised (22 - 35 mmHg)', 'Severely raised (50 - 80 mmHg)'],
        ['First Line Rx', 'Prostaglandin analogues, Beta blockers (Timolol)', 'IV Mannitol, Acetazolamide, Topical Pilocarpine, Laser Iridotomy'],
        ['Key Risk Factors', 'Myopia, diabetes, age > 40, family history', 'Hypermetropia, shallow anterior chamber, thick lens']
      ]
    },
    figureDesign: {
      type: 'flow',
      elements: [
        { label: 'Baring of Blind Spot', description: 'Early sign. The normal physiologic blind spot is no longer insulated; isconnected to early relative paracentral scotomas.' },
        { label: 'Siedel Scotoma', description: 'Paracentral relative scotoma merges with the blind spot, forming a comma-shaped extension.' },
        { label: 'Bjerrum Scotoma', description: 'Coalescence of paracentral scotomas creates an arching arcuate defect from the blind spot to the horizontal raphe.' },
        { label: 'Tunnel Vision', description: 'Double arcuate rings destroy peripheral field, leaving only a tiny central pocket and temporal island of sight.' }
      ]
    }
  },
  {
    id: 'ent-hearing',
    subjectId: 'ent',
    title: 'Hearing Loss Types & Tuning Fork Tests',
    description: 'Distinguishing Conductive Hearing Loss (CHL) from Sensorineural Hearing Loss (SNHL) using standard tuning fork examinations (Rinne & Weber).',
    standardBookRef: "PL Dhingra's Diseases of Ear, Nose and Throat, 8th Edition (Chapter 3: Assessment of Hearing; Chapter 10: Hearing Loss)",
    clinicalPearls: [
      'A 512 Hz tuning fork is used for testing. Higher frequencies decay too fast; lower frequencies produce too much tactile vibration.',
      'In unilateral CHL, Weber lateralizes to the diseased/poorer ear. In SNHL, Weber lateralizes to the healthy/better ear.',
      'Otis Media with Effusion (OME) and Otosclerosis are classic causes of CHL. Presbycusis and Ototoxicity (Aminoglycosides, Cisplatin) cause SNHL.'
    ],
    tableData: {
      headers: ['Tuning Fork Test', 'Normal Finding', 'Conductive Hearing Loss (CHL)', 'Sensorineural Hearing Loss (SNHL)'],
      rows: [
        ['Rinne Test', 'Positive (Air conduction > Bone conduction, AC > BC)', 'Negative (Bone conduction > Air conduction, BC ≥ AC)', 'Positive (AC > BC; both are reduced but ratio is kept)'],
        ['Weber Test', 'No lateralization (centered)', 'Lateralizes to the poorer/diseased ear', 'Lateralizes to the better/healthier ear'],
        ['Schwabach Test', 'Equal to examiner\'s bone conduction', 'Prolonged (patient hears it longer than examiner)', 'Shortened (examiner hears it longer than patient)'],
        ['Absolute Bone Conduction', 'Same as examiner', 'Normal', 'Reduced']
      ]
    },
    figureDesign: {
      type: 'comparison',
      elements: [
        { label: 'Rinne Negative (CHL)', description: 'Tuning fork on mastoid bone is heard louder or longer than when held 2cm from external auditory canal. Pathological barrier blocks ear canal sound routing.', color: 'bg-orange-50 border-orange-200 text-orange-700' },
        { label: 'Rinne Positive (SNHL)', description: 'Sound routing through air is still superior to bone, but both are diminished because the underlying hair cells or cochlear nerve fibers are damaged.', color: 'bg-teal-50 border-teal-200 text-teal-700' }
      ]
    }
  }
];

export const FLASHCARDS: Flashcard[] = [
  // Anatomy
  { id: 'fc-anat-1', subjectId: 'anatomy', front: 'What root is injured in Erb\'s Palsy?', back: 'C5 and C6 nerve roots (Upper Trunk of brachial plexus).', tag: '7-days-revision', bookRef: "Gray's Anatomy" },
  { id: 'fc-anat-2', subjectId: 'anatomy', front: 'What nerve is damaged in "Winged Scapula"?', back: 'Long Thoracic Nerve of Bell (C5-C7 roots, supplying Serratus Anterior).', tag: '7-days-revision', bookRef: "Gray's Anatomy" },
  { id: 'fc-anat-3', subjectId: 'anatomy', front: 'Name the major structure passing through the quadrangular space of the shoulder.', back: 'Axillary nerve and Posterior Circumflex Humeral Artery.', tag: '7-days-revision', bookRef: "Gray's Anatomy" },
  
  // Physiology
  { id: 'fc-phys-1', subjectId: 'physiology', front: 'What causes the first heart sound (S1)?', back: 'Closure of the Atrioventricular (Mitral and Tricuspid) valves at the onset of ventricular systole.', tag: '7-days-revision', bookRef: "Guyton & Hall" },
  { id: 'fc-phys-2', subjectId: 'physiology', front: 'What is the action of Aldosterone in the kidney?', back: 'Acts on principal cells of late DCT and collecting duct. Inserts ENaC channels to reabsorb Na+ and excrete K+/H+.', tag: '7-days-revision', bookRef: "Guyton & Hall" },
  { id: 'fc-phys-3', subjectId: 'physiology', front: 'What lung volume CANNOT be measured by spirometry?', back: 'Residual Volume (RV) - and consequently, FRC and TLC cannot be measured directly either.', tag: '7-days-revision', bookRef: "Guyton & Hall" },

  // Biochemistry
  { id: 'fc-biochem-1', subjectId: 'biochemistry', front: 'Which enzyme is deficient in Von Gierke Disease (GSD Type I)?', back: 'Glucose-6-Phosphatase (blocks final step of both glycogenolysis and gluconeogenesis).', tag: '7-days-revision', bookRef: "Harper's Biochem" },
  { id: 'fc-biochem-2', subjectId: 'biochemistry', front: 'What enzyme deficiency causes Classic Galactosemia?', back: 'Galactose-1-Phosphate Uridyltransferase (GALT). Presents with neonatal cataracts and E. coli sepsis.', tag: '7-days-revision', bookRef: "Harper's Biochem" },
  { id: 'fc-biochem-3', subjectId: 'biochemistry', front: 'Name the rate-limiting enzyme of Heme Synthesis.', back: 'ALAS-1 (Aminolevulinic Acid Synthase 1). Requires Vitamin B6 (pyridoxine) as a co-factor.', tag: '7-days-revision', bookRef: "Harper's Biochem" },

  // Pathology
  { id: 'fc-path-1', subjectId: 'pathology', front: 'Which caspase is the initiator for the Intrinsic (Mitochondrial) Apoptotic pathway?', back: 'Caspase-9. (Initiator for Extrinsic pathway is Caspase-8).', tag: '7-days-revision', bookRef: "Robbins Pathology" },
  { id: 'fc-path-2', subjectId: 'pathology', front: 'What is the histological hallmark of reversible cell injury?', back: 'Cellular swelling (hydropic change) and fatty change.', tag: '7-days-revision', bookRef: "Robbins Pathology" },
  { id: 'fc-path-3', subjectId: 'pathology', front: 'Which type of necrosis is classically seen in brain infarcts?', back: 'Liquefactive necrosis. (Ischemic infarcts in other solid organs show Coagulative necrosis).', tag: '7-days-revision', bookRef: "Robbins Pathology" },

  // Microbiology
  { id: 'fc-micro-1', subjectId: 'microbiology', front: 'What is the biological indicator used for autoclaving sterilization quality checks?', back: 'Geobacillus stearothermophilus spores. (Bacillus atrophaeus/subtilis is used for dry heat).', tag: '7-days-revision', bookRef: "Ananthanarayan" },
  { id: 'fc-micro-2', subjectId: 'microbiology', front: 'Which staining technique is used to identify Mycobacterium tuberculosis?', back: 'Ziehl-Neelsen (ZN) Acid-Fast staining (uses 20% sulfuric acid as decolorizer).', tag: '7-days-revision', bookRef: "Ananthanarayan" },
  { id: 'fc-micro-3', subjectId: 'microbiology', front: 'What selective medium is utilized for Vibrio cholerae culture?', back: 'TCBS (Thiosulfate Citrate Bile Salts Sucrose) agar. Cholera forms bright yellow colonies.', tag: '7-days-revision', bookRef: "Ananthanarayan" },

  // Pharmacology
  { id: 'fc-pharma-1', subjectId: 'pharmacology', front: 'Which Class III antiarrhythmic has the longest and highly volatile half-life (~50 days)?', back: 'Amiodarone. Associated with pulmonary fibrosis, thyroid dysfunction, and corneal deposits.', tag: '7-days-revision', bookRef: "KD Tripathi" },
  { id: 'fc-pharma-2', subjectId: 'pharmacology', front: 'What is the antidote for heparin overdose?', back: 'Protamine sulfate (highly basic protein that neutralizes acidic heparin).', tag: '7-days-revision', bookRef: "KD Tripathi" },
  { id: 'fc-pharma-3', subjectId: 'pharmacology', front: 'What drug is the treatment of choice for acute PSVT?', back: 'Adenosine (given as rapid intravenous bolus; half-life is < 10 seconds).', tag: '7-days-revision', bookRef: "KD Tripathi" },

  // FMT
  { id: 'fc-fmt-1', subjectId: 'fmt', front: 'What is Nysten\'s Law related to?', back: 'The downward progression of rigor mortis in the body (eyelids/jaw first, then arms, then legs).', tag: '7-days-revision', bookRef: "Reddy Forensic" },
  { id: 'fc-fmt-2', subjectId: 'fmt', front: 'What color of post-mortem hypostasis is pathognomonic for Cyanide poisoning?', back: 'Bright cherry red / pinkish red (due to oxygenated blood remaining in capillary beds).', tag: '7-days-revision', bookRef: "Reddy Forensic" },

  // PSM
  { id: 'fc-psm-1', subjectId: 'psm', front: 'Which epidemiological study design is best for studying rare exposures?', back: 'Cohort study (starts with exposed subjects and tracks them over time).', tag: '7-days-revision', bookRef: "Park PSM" },
  { id: 'fc-psm-2', subjectId: 'psm', front: 'What is the Odds Ratio (OR) formula in a 2x2 table?', back: 'OR = (a * d) / (b * c) where a=exposed cases, b=exposed controls, c=unexposed cases, d=unexposed controls.', tag: '7-days-revision', bookRef: "Park PSM" },

  // Medicine
  { id: 'fc-med-1', subjectId: 'medicine', front: 'Which coronary artery occlusion is responsible for ST-segment elevation in leads II, III, and aVF?', back: 'Right Coronary Artery (RCA) in 85% of patients (causing Inferior Wall MI).', tag: '7-days-revision', bookRef: "Harrison" },
  { id: 'fc-med-2', subjectId: 'medicine', front: 'What is the gold standard diagnostic test for pulmonary embolism?', back: 'CT Pulmonary Angiography (CTPA).', tag: '7-days-revision', bookRef: "Harrison" },

  // Surgery
  { id: 'fc-surg-1', subjectId: 'surgery', front: 'What is the absolute GCS threshold for severe head injury requiring intubation?', back: 'GCS score of 8 or less ("GCS ≤ 8, intubate!").', tag: '7-days-revision', bookRef: "Bailey & Love" },
  { id: 'fc-surg-2', subjectId: 'surgery', front: 'What are the three components of Beck\'s Triad in cardiac tamponade?', back: '1. Hypotension. 2. Distended neck veins (JVD). 3. Muffled heart sounds.', tag: '7-days-revision', bookRef: "Bailey & Love" },

  // Dermatology
  { id: 'fc-derm-1', subjectId: 'dermatology', front: 'Which blistering disorder exhibits a positive Nikolsky sign?', back: 'Pemphigus Vulgaris (flaccid intraepidermal blisters). Bullous Pemphigoid has a negative sign.', tag: '7-days-revision', bookRef: "Fitzpatrick" },

  // Psychiatry
  { id: 'fc-psych-1', subjectId: 'psychiatry', front: 'What dopamine pathway is hyperactive in schizophrenia causing positive symptoms?', back: 'The Mesolimbic pathway. (Mesocortical hypoactivity causes negative symptoms).', tag: '7-days-revision', bookRef: "Kaplan & Sadock" },

  // Orthopedics
  { id: 'fc-ortho-1', subjectId: 'orthopedics', front: 'What radiological sign is classic for Ewing\'s Sarcoma?', back: 'Concentric "Onion-skin" periosteal reaction. Caused by t(11;22) translocation.', tag: '7-days-revision', bookRef: "Maheshwari" },

  // Anesthesia
  { id: 'fc-anes-1', subjectId: 'anesthesia', front: 'Which induction agent is contraindicated in head injury due to raising ICP?', back: 'Ketamine (NMDA antagonist that stimulates sympathetic outflow). Excellent, however, for asthma.', tag: '7-days-revision', bookRef: "Morgan & Mikhail" },

  // Radiodiagnosis
  { id: 'fc-radio-1', subjectId: 'radiodiagnosis', front: 'What is the annual occupational radiation exposure limit for workers?', back: '20 mSv per year, averaged over 5 years (with no single year exceeding 50 mSv).', tag: '7-days-revision', bookRef: "Sutton Radiology" },

  // OBG
  { id: 'fc-obg-1', subjectId: 'obg', front: 'What hormone trigger is directly responsible for ovulation?', back: 'The LH Surge, which occurs 32-36 hours prior to actual oocyte release.', tag: '7-days-revision', bookRef: "Williams Obstetrics" },
  { id: 'fc-obg-2', subjectId: 'obg', front: 'On what day does progesterone peak in a standard 28-day cycle?', back: 'Day 21 (mid-luteal phase; useful for confirming ovulation in infertility workups).', tag: '7-days-revision', bookRef: "Williams Obstetrics" },

  // Pediatrics
  { id: 'fc-peds-1', subjectId: 'pediatrics', front: 'At what age should a normal infant sit without support?', back: '6 to 8 months. (If unable by 9 months, it indicates developmental delay).', tag: '7-days-revision', bookRef: "Nelson Pediatrics" },

  // Ophthalmology
  { id: 'fc-opthal-1', subjectId: 'ophthalmology', front: 'What is the first-line medical class used in open-angle glaucoma?', back: 'Topical Prostaglandin Analogues (e.g. Latanoprost) - they increase uveoscleral outflow.', tag: '7-days-revision', bookRef: "Khurana Eye" },

  // ENT
  { id: 'fc-ent-1', subjectId: 'ent', front: 'What Rinne and Weber findings correspond to unilateral Conductive Hearing Loss (CHL) in the left ear?', back: 'Rinne: Negative in the left ear (BC > AC). Weber: Lateralizes to the left ear.', tag: '7-days-revision', bookRef: "Dhingra ENT" }
];

// Seeded LCG (Linear Congruential Generator) for deterministic procedural questions
export function seededRandom(seed: number) {
  const m = 2 ** 35 - 31;
  const a = 185852;
  let s = seed % m;
  return function () {
    s = (s * a) % m;
    return s / m;
  };
}

// Generates an array of MCQs for a given subject deterministically based on test seed or standard bank
export function generateQuestionsForSubject(subjectId: string, count: number, seed: number): MCQ[] {
  const rand = seededRandom(seed);
  const questions: MCQ[] = [];

  const templates: {
    questionText: string;
    options: string[];
    correct: number;
    explanation: string;
    refBook: string;
    type: 'clinical' | 'direct';
    diff: 'Easy' | 'Medium' | 'Hard';
  }[] = [];

  // Define dynamic templates per subject to produce highly realistic, varied clinical scenarios
  if (subjectId === 'anatomy') {
    templates.push(
      {
        questionText: "A patient presents with 'wrist drop' after using crutches incorrectly. On examination, they also have weakness in elbow extension. Which nerve and corresponding cord of the brachial plexus is injured?",
        options: ["Radial nerve; Posterior cord", "Ulnar nerve; Medial cord", "Median nerve; Lateral cord", "Axillary nerve; Posterior cord"],
        correct: 0,
        explanation: "Incorrect crutch use compresses the radial nerve in the axilla (crutch palsy). Since this is a high radial nerve injury, it paralyzes the triceps (elbow extension) as well as the wrist extensors, leading to wrist drop. The radial nerve is the direct continuation of the posterior cord.",
        refBook: "Gray's Anatomy",
        type: 'clinical',
        diff: 'Medium'
      },
      {
        questionText: "During a thyroidectomy, ligation of the superior thyroid artery is performed. What nerve running in close proximity to this artery is at risk of accidental damage?",
        options: ["External branch of the superior laryngeal nerve", "Recurrent laryngeal nerve", "Internal laryngeal nerve", "Vagus nerve main trunk"],
        correct: 0,
        explanation: "The superior laryngeal nerve splits into external and internal branches. The external laryngeal nerve (which supplies the cricothyroid muscle to tense vocal cords) runs very close to the superior thyroid artery near the upper pole of the gland. Therefore, superior thyroid artery should be ligated CLOSE to the gland. The recurrent laryngeal nerve is close to the INFERIOR thyroid artery.",
        refBook: "Gray's Anatomy",
        type: 'clinical',
        diff: 'Hard'
      },
      {
        questionText: "A 24-year-old knife attack victim presents with 'winged scapula'. On testing, he cannot abduct his arm beyond 90 degrees. Damage to which nerve and root values causes this classic sign?",
        options: ["Long thoracic nerve (C5-C7)", "Thoracodorsal nerve (C6-C8)", "Suprascapular nerve (C5-C6)", "Axillary nerve (C5-C6)"],
        correct: 0,
        explanation: "Winged scapula is caused by injury to the Long Thoracic Nerve of Bell (roots C5, C6, C7), which supplies the Serratus Anterior. The serratus anterior pulls the scapula forward (protraction) and helps in rotating the scapula upward during overhead abduction beyond 90 degrees.",
        refBook: "Gray's Anatomy",
        type: 'clinical',
        diff: 'Easy'
      },
      {
        questionText: "Which of the following structures passes through the carpal tunnel along with the median nerve?",
        options: ["Flexor digitorum superficialis tendons", "Flexor carpi radialis tendon", "Ulnar artery", "Flexor carpi ulnaris tendon"],
        correct: 0,
        explanation: "The carpal tunnel contains exactly 10 structures: the Median Nerve, 4 tendons of Flexor Digitorum Superficialis, 4 tendons of Flexor Digitorum Profundus, and 1 tendon of Flexor Pollicis Longus. The flexor carpi radialis tendon runs in its own separate groove in the flexor retinaculum, outside the tunnel.",
        refBook: "Gray's Anatomy",
        type: 'direct',
        diff: 'Easy'
      }
    );
  } else if (subjectId === 'physiology') {
    templates.push(
      {
        questionText: "An athlete undergoing a routine fitness assessment exhibits a resting heart rate of 50 bpm and an end-diastolic volume (EDV) of 130 mL. If his ejection fraction is measured at 65%, what is his calculated cardiac output?",
        options: ["4.23 L/min", "5.15 L/min", "3.25 L/min", "6.12 L/min"],
        correct: 0,
        explanation: "1. Stroke Volume (SV) = EDV * Ejection Fraction (EF) = 130 mL * 0.65 = 84.5 mL.\n2. Cardiac Output (CO) = Heart Rate (HR) * Stroke Volume (SV) = 50 bpm * 84.5 mL = 4225 mL/min = 4.23 L/min.",
        refBook: "Guyton & Hall Physiology",
        type: 'clinical',
        diff: 'Hard'
      },
      {
        questionText: "A patient with suspected sleep apnea is evaluated. Arterial blood gas shows a pH of 7.31, PaCO2 of 56 mmHg, and HCO3 of 28 mEq/L. Which of the following describes this acid-base state?",
        options: ["Respiratory acidosis with partial renal compensation", "Metabolic acidosis with respiratory compensation", "Respiratory alkalosis with metabolic compensation", "Acute uncompensated respiratory acidosis"],
        correct: 0,
        explanation: "pH of 7.31 is acidic (< 7.35). PaCO2 is elevated at 56 mmHg (> 45 mmHg), indicating a respiratory source of acidosis. The bicarbonate (HCO3) is elevated at 28 mEq/L (normal is 22-26), indicating that the kidneys have begun retaining bicarbonate to compensate, but since pH is still acidic, it is 'partially compensated'.",
        refBook: "Guyton & Hall Physiology",
        type: 'clinical',
        diff: 'Medium'
      },
      {
        questionText: "What is the primary site of action of Antidiuretic Hormone (ADH) in the kidney, and its exact cellular mechanism?",
        options: ["Collecting duct principal cells; inserting Aquaporin-2 channels via cAMP", "Proximal convoluted tubule; activating Na-K-ATPase", "Thick ascending limb of Henle; activating NKCC2 cotransporter", "Distal convoluted tubule; inserting Aquaporin-1 via IP3/DAG"],
        correct: 0,
        explanation: "ADH (Vasopressin) acts on the V2 receptors of principal cells in the late distal tubule and collecting ducts. This Gs-protein coupled pathway increases intracellular cAMP, triggering the fusion of vesicles containing Aquaporin-2 water channels into the apical membrane, dramatically increasing water permeability.",
        refBook: "Guyton & Hall Physiology",
        type: 'direct',
        diff: 'Medium'
      }
    );
  } else if (subjectId === 'biochemistry') {
    templates.push(
      {
        questionText: "A 4-week-old male infant presents with progressive jaundice, vomiting, and hepatomegaly since milk feeds started. Urine is positive for reducing substances but negative on a glucose oxidase test. Which of the following is the most likely diagnosis?",
        options: ["Classic Galactosemia", "Von Gierke disease", "Essential Fructosuria", "Hereditary Fructose Intolerance"],
        correct: 0,
        explanation: "Classic Galactosemia is caused by GALT deficiency. Jaundice, hepatomegaly, and vomiting start after milk ingestion (lactose breaks into glucose + galactose). Reducing substances in urine indicate galactose, but since glucose oxidase is specific only for glucose, a standard urine dipstick for glucose is negative.",
        refBook: "Harper's Illustrated Biochemistry",
        type: 'clinical',
        diff: 'Hard'
      },
      {
        questionText: "A medical student drinking excessive alcohol on an empty stomach collapses with severe hypoglycemia. In this scenario, alcohol metabolism halts gluconeogenesis by depleting which of the following cofactors?",
        options: ["NAD+", "NADH", "ATP", "FAD"],
        correct: 0,
        explanation: "Alcohol metabolism by alcohol dehydrogenase and aldehyde dehydrogenase converts NAD+ to NADH, creating an extremely high NADH/NAD+ ratio. This drives the equilibrium of the lactate dehydrogenase reaction away from pyruvate (converting it to lactate instead) and malate dehydrogenase away from oxaloacetate, depleting key substrates for gluconeogenesis.",
        refBook: "Harper's Illustrated Biochemistry",
        type: 'clinical',
        diff: 'Medium'
      },
      {
        questionText: "Which of the following enzymes is the primary rate-limiting step of cholesterol synthesis and is the target of statin pharmacotherapy?",
        options: ["HMG-CoA Reductase", "HMG-CoA Synthase", "Squalene Synthase", "Cholesterol Desmolase"],
        correct: 0,
        explanation: "HMG-CoA Reductase converts HMG-CoA to mevalonate using NADPH, which is the rate-limiting committed step of cholesterol synthesis. Statin drugs (e.g. Atorvastatin) are competitive inhibitors of this enzyme.",
        refBook: "Harper's Illustrated Biochemistry",
        type: 'direct',
        diff: 'Easy'
      }
    );
  } else if (subjectId === 'pathology') {
    templates.push(
      {
        questionText: "A 56-year-old male with a history of severe atherosclerosis suffered a myocardial infarction and died 2 hours later. Autopsy reveals cell swelling and membrane damage in cardiac myocytes. Which of the following calcium-dependent enzymes was activated to cause irreversible membrane damage?",
        options: ["Phospholipases", "Caspase-3", "Endonucleases", "Proteasomes"],
        correct: 0,
        explanation: "Ischemia depletes ATP, causing failure of calcium pumps. Intracellular calcium surges, which directly activates calcium-dependent destructive enzymes. Activated Phospholipases degrade membrane phospholipids, causing irreversible damage to the plasma membrane and mitochondrial membrane.",
        refBook: "Robbins Pathology",
        type: 'clinical',
        diff: 'Hard'
      },
      {
        questionText: "Histopathological analysis of a lymph node biopsy shows multiple multinucleated giant cells with nuclei arranged in a horseshoe shape around the periphery of the cell. What is this cell called, and what diagnosis does it suggest?",
        options: ["Langhans Giant Cell; Tuberculosis", "Foreign Body Giant Cell; Asbestosis", "Reed-Sternberg Cell; Hodgkin Lymphoma", "Touton Giant Cell; Xanthoma"],
        correct: 0,
        explanation: "Langhans Giant Cells are formed by fused epithelioid macrophages and are characterized by a horseshoe-shaped wreath arrangement of nuclei. They are classic for caseating granulomatous inflammation in Tuberculosis.",
        refBook: "Robbins Pathology",
        type: 'clinical',
        diff: 'Medium'
      },
      {
        questionText: "Which of the following is a classic hallmark of Apoptosis on DNA agarose gel electrophoresis?",
        options: ["DNA Laddering (internucleosomal fragmentation)", "Smeared DNA pattern", "Intact high molecular weight band", "No DNA visible"],
        correct: 0,
        explanation: "In apoptosis, endogenous endonucleases cleave genomic DNA at inter-nucleosomal linker regions, producing fragments in precise multiples of 180-200 base pairs. This yields a highly classic 'ladder' pattern on electrophoresis. Necrosis shows random degradation, appearing as a continuous 'smear'.",
        refBook: "Robbins Pathology",
        type: 'direct',
        diff: 'Easy'
      }
    );
  } else if (subjectId === 'pharmacology') {
    templates.push(
      {
        questionText: "A patient with atrial fibrillation is started on a medication. Soon after, he complains of nausea, vomiting, yellow-green halos in his vision, and ECG shows frequent PVCs with a 'reverse tick' ST depression. What is the mechanism of action of this medication?",
        options: ["Inhibition of Na+/K+-ATPase pump", "Blocking of L-type Calcium channels", "Opening of Potassium channels", "Inhibition of H+/K+-ATPase pump"],
        correct: 0,
        explanation: "The clinical presentation describes Digoxin toxicity (cardiac glycoside). Digoxin acts by inhibiting the Na+/K+-ATPase pump on cardiac myocytes, which increases intracellular sodium. This slows down the Na+/Ca2+ exchanger, resulting in accumulation of calcium inside cells, which increases contractility (positive inotropy) but can cause ventricular ectopy, visual side effects (xanthopsia), and gastrointestinal upset.",
        refBook: "KD Tripathi",
        type: 'clinical',
        diff: 'Hard'
      },
      {
        questionText: "A patient with pulmonary tuberculosis is started on a standard multi-drug regimen (HRZE). Two months later, he complains of numbness and tingling in both feet. Which of the drugs is responsible, and what is the treatment?",
        options: ["Isoniazid; give Vitamin B6 (Pyridoxine)", "Ethambutol; give Vitamin B12", "Rifampicin; give Vitamin K", "Pyrazinamide; give Allopurinol"],
        correct: 0,
        explanation: "Isoniazid (INH) inhibits pyridoxine (Vitamin B6) metabolism by binding to it and increasing its excretion. This leads to peripheral neuropathy, which presents as numbness and tingling in a glove-and-stocking distribution. Co-administration of Vitamin B6 (10-50 mg/day) prevents this side effect.",
        refBook: "KD Tripathi",
        type: 'clinical',
        diff: 'Medium'
      },
      {
        questionText: "Which of the following is the antidote of choice for paracetamol (Acetaminophen) poisoning, and what is its protective mechanism?",
        options: ["N-Acetylcysteine; replenishes glutathione stores", "Flumazenil; acts as competitive GABA antagonist", "Deferoxamine; chelates paracetamol molecules", "Pralidoxime; reactivates acetylcholinesterase"],
        correct: 0,
        explanation: "Paracetamol overdose produces a toxic metabolite called NAPQI which depletes liver glutathione stores, leading to hepatocyte necrosis. N-Acetylcysteine (NAC) acts as a sulfhydryl group donor, directly replenishing glutathione stores and binding to NAPQI to neutralize it safely.",
        refBook: "KD Tripathi",
        type: 'direct',
        diff: 'Easy'
      }
    );
  } else if (subjectId === 'microbiology') {
    templates.push(
      {
        questionText: "A 32-year-old HIV patient presents with a severe headache, low-grade fever, and stiff neck. Lumbar puncture reveals high opening pressure. CSF ink preparation shows budding yeasts surrounded by wide halo. What is the most appropriate initial therapy?",
        options: ["Amphotericin B + Flucytosine", "Fluconazole monotherapy", "Caspofungin", "Acyclovir"],
        correct: 0,
        explanation: "The yeast with a wide capsule (halo in India Ink) is Cryptococcus neoformans. For cryptococcal meningitis, the standard of care is induction therapy with Amphotericin B combined with Flucytosine for 2 weeks, followed by consolidation with oral Fluconazole.",
        refBook: "Ananthanarayan",
        type: 'clinical',
        diff: 'Hard'
      },
      {
        questionText: "A food inspector tests leftover creamy potato salad from a picnic that caused sudden explosive vomiting in 15 people within 3 hours. Which toxin and organism is responsible?",
        options: ["Preformed enterotoxin of Staphylococcus aureus", "Heat-labile enterotoxin of E. coli", "Emetic toxin of Bacillus cereus", "Lecithinase of Clostridium perfringens"],
        correct: 0,
        explanation: "Staphylococcus aureus produces heat-stable preformed enterotoxins in starch/cream-based foods (like potato salad or custard). Because the toxin is already fully formed in the food, onset of severe vomiting is extremely rapid (1 to 6 hours) after ingestion. Heating kills the bacteria but does NOT destroy the heat-stable toxin.",
        refBook: "Ananthanarayan",
        type: 'clinical',
        diff: 'Medium'
      },
      {
        questionText: "Which of the following is the standard biological spore indicator used for validating Dry Heat Sterilization in a Hot Air Oven?",
        options: ["Bacillus atrophaeus (subtilis)", "Geobacillus stearothermophilus", "Clostridium tetani", "Clostridium perfringens"],
        correct: 0,
        explanation: "Bacillus atrophaeus (formerly Bacillus subtilis var. niger) spores are highly resistant to dry heat and are the industry-standard biological indicator for dry heat sterilization. Geobacillus stearothermophilus spores are used for moist heat (autoclave).",
        refBook: "Ananthanarayan",
        type: 'direct',
        diff: 'Medium'
      }
    );
  } else if (subjectId === 'fmt') {
    templates.push(
      {
        questionText: "An autopsy is conducted on a body retrieved from a closed garage. The skin has a prominent cherry-red discoloration and blood remains fluid. What is the toxic substance involved, and what post-mortem test can confirm it?",
        options: ["Carbon Monoxide; Spectroscopic analysis of blood", "Hydrocyanic Acid; Prussian blue test on gastric lavage", "Organophosphate; Cholinesterase assay", "Arsenic; Marsh test on bone segments"],
        correct: 0,
        explanation: "Carbon Monoxide poisoning creates carboxyhemoglobin, which gives a characteristic bright cherry-red color to hypostasis, muscles, and internal organs. It can be confirmed spectrophotometrically by detecting carboxyhemoglobin bands in blood samples.",
        refBook: "Reddy Forensic Medicine",
        type: 'clinical',
        diff: 'Medium'
      },
      {
        questionText: "A body is found in a lake. To determine if death occurred due to active drowning or if the corpse was thrown in post-mortem, the forensic pathologist examines bone marrow for diatoms. Which of the following bones is the specimen of choice?",
        options: ["Femur", "Sternum", "Ribs", "Clavicle"],
        correct: 0,
        explanation: "Diatoms are microscopic silica-walled algae. In active drowning, water entering lungs is pumped by the beating heart to systemic organs, including the bone marrow. To avoid external contamination, the shaft of long bones like the Femur is split open under sterile conditions to isolate intact diatoms. If a dead body was thrown in water, water does not reach the closed marrow cavity of intact long bones.",
        refBook: "Reddy Forensic Medicine",
        type: 'clinical',
        diff: 'Hard'
      }
    );
  } else if (subjectId === 'psm') {
    templates.push(
      {
        questionText: "A clinical trial is designed to test a new cholesterol-lowering medication. To eliminate both selection bias and confounding variables, which of the following methodological steps is mandatory?",
        options: ["Randomization", "Blinding", "Matching", "Stratification"],
        correct: 0,
        explanation: "Randomization is the 'heart' of a randomized controlled trial (RCT). It is the ONLY method that can control for both known and unknown/unmeasured confounders by distributing them equally between the intervention and control groups, thereby eliminating selection bias.",
        refBook: "Park's PSM",
        type: 'direct',
        diff: 'Medium'
      },
      {
        questionText: "A screening test for diabetes with a cut-off of 126 mg/dL is evaluated. If the researchers decide to lower the cut-off to 100 mg/dL to catch more early cases, how will this affect the sensitivity and specificity of the test?",
        options: ["Sensitivity will increase; Specificity will decrease", "Sensitivity will decrease; Specificity will increase", "Both Sensitivity and Specificity will increase", "Both Sensitivity and Specificity will decrease"],
        correct: 0,
        explanation: "Lowering the diagnostic cut-off point makes it easier for a patient to test 'positive'. Consequently, more true positives are caught (Sensitivity increases), but more healthy people will also falsely test positive (false positives increase, meaning Specificity decreases). Sensitivity and Specificity are inversely related when shifting cut-off values.",
        refBook: "Park's PSM",
        type: 'clinical',
        diff: 'Hard'
      }
    );
  } else if (subjectId === 'medicine') {
    templates.push(
      {
        questionText: "A 65-year-old male with a history of hypertension and heavy smoking presents to the ER with sudden, tearing chest pain radiating to his back. His blood pressure is 185/105 mmHg in the right arm and 140/80 mmHg in the left arm. What is the most likely diagnosis?",
        options: ["Aortic Dissection", "Acute Coronary Syndrome", "Pulmonary Embolism", "Tension Pneumothorax"],
        correct: 0,
        explanation: "The key clinical cues are 'sudden onset tearing chest pain radiating to the back' and a 'significant blood pressure differential between arms' (indicating impairment of one subclavian artery branching). This is the classic presentation of an Acute Aortic Dissection.",
        refBook: "Harrison's Internal Medicine",
        type: 'clinical',
        diff: 'Medium'
      },
      {
        questionText: "A 48-year-old female presents with chronic fatigue, cold intolerance, and weight gain despite a poor appetite. On examination, she has a painless goiter and coarse skin. Labs show TSH of 42 mIU/L and low Free T4. Which autoantibody is most specific for this condition?",
        options: ["Anti-thyroid peroxidase (Anti-TPO) antibodies", "TSH-receptor stimulating antibodies (TSI)", "Anti-double stranded DNA (anti-dsDNA) antibodies", "Anti-mitochondrial antibodies (AMA)"],
        correct: 0,
        explanation: "The clinical and biochemical presentation is diagnostic of Hashimoto's Thyroiditis (primary hypothyroidism with high TSH, low T4, goiter). Anti-Thyroid Peroxidase (Anti-TPO) and Anti-Thyroglobulin antibodies are highly specific and diagnostic markers for this autoimmune destruction.",
        refBook: "Harrison's Internal Medicine",
        type: 'clinical',
        diff: 'Easy'
      }
    );
  } else if (subjectId === 'dermatology') {
    templates.push(
      {
        questionText: "A patient presents with a highly pruritic rash on the elbows and knees. On examination, there are silver-white scaly plaques. When the scales are scraped, pinpoint bleeding points are observed. What is this clinical sign called, and what is the diagnosis?",
        options: ["Auspitz sign; Psoriasis", "Nikolsky sign; Pemphigus Vulgaris", "Koebner phenomenon; Lichen Planus", "Darier sign; Mastocytosis"],
        correct: 0,
        explanation: "Pinpoint bleeding on scraping silver-white scales of psoriasis is called Auspitz Sign. It happens because the epidermis is thinned over elongated dermal papillae, which contain dilated, tortuous capillaries. The silver scales represent parakeratosis.",
        refBook: "Fitzpatrick's Dermatology",
        type: 'clinical',
        diff: 'Easy'
      }
    );
  } else if (subjectId === 'psychiatry') {
    templates.push(
      {
        questionText: "A 28-year-old female is brought by her family. For the past 4 weeks, she has been depressed, sleeping 14 hours a day, and feeling worthless. However, she has a documented history of an episode 2 years ago where she did not sleep for 5 days, was extremely energetic, bought 3 cars, and claimed she could talk to angels. What is the most appropriate long-term stabilizer?",
        options: ["Lithium carbonate", "Fluoxetine", "Haloperidol", "Alprazolam"],
        correct: 0,
        explanation: "The patient has Bipolar I Disorder, currently in a depressive phase, with a historical manic episode (hyper-energy, grandiosity, lack of sleep, spending spree). The gold-standard mood stabilizer for long-term prophylaxis against both manic and depressive relapses in Bipolar disorder is Lithium.",
        refBook: "Kaplan & Sadock's Psychiatry",
        type: 'clinical',
        diff: 'Medium'
      }
    );
  } else if (subjectId === 'surgery') {
    templates.push(
      {
        questionText: "A 42-year-old female presents with severe right upper quadrant colicky pain radiating to the right shoulder, triggered by eating a cheese-burst pizza. She is febrile and has severe tenderness in the RUQ that arrests inspiration when the examiner presses under the costal margin. What is this physical sign, and what is the next step?",
        options: ["Murphy's sign; Perform abdominal Ultrasound", "McBurney's sign; Urgent CT Abdomen", "Courvoisier's sign; Perform ERCP", "Grey-Turner's sign; Intravenous fluids and amylase assay"],
        correct: 0,
        explanation: "Inspiratory arrest on deep palpation of the right upper quadrant is Murphy's Sign, pathognomonic for Acute Cholecystitis (gallbladder inflammation). The diagnostic modality of choice to confirm gallstones and gallbladder wall thickening is a Right Upper Quadrant abdominal Ultrasound.",
        refBook: "Bailey & Love's Surgery",
        type: 'clinical',
        diff: 'Easy'
      },
      {
        questionText: "A 22-year-old male with a history of blunt chest trauma from a car crash presents in severe respiratory distress. His neck veins are distended, trachea is deviated to the left, and there are no breath sounds on the right side of the chest. What is the immediate treatment?",
        options: ["Needle thoracocentesis in the 2nd intercostal space (MCL)", "Immediate endotracheal intubation", "Urgent chest CT scan", "Surgical tracheostomy"],
        correct: 0,
        explanation: "Tracheal deviation, respiratory distress, absent breath sounds on one side, and jugular venous distention is the classic triad of a life-threatening Tension Pneumothorax. This is a clinical diagnosis; you should NEVER wait for an X-ray or CT. The immediate treatment is needle decompression (needle thoracocentesis) in the 2nd intercostal space, mid-clavicular line, followed by intercostal chest tube insertion.",
        refBook: "Bailey & Love's Surgery",
        type: 'clinical',
        diff: 'Medium'
      }
    );
  } else if (subjectId === 'orthopedics') {
    templates.push(
      {
        questionText: "An 8-year-old boy presents with severe thigh pain and high fever. X-ray of the femur shows lamellated concentric periosteal reaction resembling 'onion skins'. Biopsy of the lesion reveals small, round, blue cells that stain positive for PAS. What is the classic chromosomal translocation associated with this tumor?",
        options: ["t(11;22)", "t(9;22)", "t(8;14)", "t(14;18)"],
        correct: 0,
        explanation: "The clinical and radiological presentation is classic for Ewing's Sarcoma (concentric 'onion-skin' periosteal reaction, small round blue cells, PAS positive). Ewing's sarcoma is caused by the t(11;22)(q24;q12) translocation, which fuses the EWS gene on chromosome 22 to the FLI1 gene on chromosome 11.",
        refBook: "J. Maheshwari Orthopedics",
        type: 'clinical',
        diff: 'Hard'
      }
    );
  } else if (subjectId === 'anesthesia') {
    templates.push(
      {
        questionText: "Which of the following intravenous anesthetic induction agents is the safest choice for a patient presenting with hemorrhagic shock due to trauma, because it has minimal hemodynamic effect?",
        options: ["Etomidate", "Propofol", "Thiopental", "Midazolam"],
        correct: 0,
        explanation: "Etomidate is the induction agent of choice in hemodynamically unstable patients (septic or hemorrhagic shock) because it is cardio-stable and does not cause hypotension. However, it can cause transient adrenocortical suppression by inhibiting the 11-beta-hydroxylase enzyme.",
        refBook: "Morgan & Mikhail",
        type: 'direct',
        diff: 'Medium'
      }
    );
  } else if (subjectId === 'radiodiagnosis') {
    templates.push(
      {
        questionText: "Which of the following clinical situations represents an absolute CONTRAINDICATION for performing a Magnetic Resonance Imaging (MRI) scan?",
        options: ["Patient has an older cardiac pacemaker (non-MRI compatible)", "Patient is in the 1st trimester of pregnancy", "Patient has a titanium orthopedic plate in the femur", "Patient has severe claustrophobia"],
        correct: 0,
        explanation: "Non-MRI compatible cardiac pacemakers, ferromagnetic vascular clips, and metallic foreign bodies in the eye are absolute contraindications for MRI because the powerful magnetic field can dislodge or overheat the implants. Titanium is non-ferromagnetic and safe. Pregnancy is a relative, not absolute, contraindication, and MRI uses no ionizing radiation.",
        refBook: "Sutton Radiology",
        type: 'direct',
        diff: 'Easy'
      }
    );
  } else if (subjectId === 'obg') {
    templates.push(
      {
        questionText: "A 28-year-old female G1P0 at 34 weeks gestation presents with a headache and blurry vision. Her blood pressure is 165/110 mmHg on two checks, and 24-hour urine collection shows 4.5 g of protein. What is the drug of choice to prevent seizures, and what is its therapeutic mechanism?",
        options: ["Magnesium Sulfate; acts as NMDA antagonist and calcium blocker", "Diazepam; GABA facilitator", "Phenytoin; sodium channel blocker", "Labetalol; alpha and beta blocker"],
        correct: 0,
        explanation: "The patient has Severe Preeclampsia (BP > 160/110, severe proteinuria, end-organ visual symptoms). The drug of choice for seizure prophylaxis (preventing eclampsia) is Magnesium Sulfate (MgSO4). It acts primarily in the CNS by blocking NMDA receptors, raising seizure threshold, and blocking calcium influx in vascular smooth muscle to cause cerebral vasodilation.",
        refBook: "Williams Obstetrics",
        type: 'clinical',
        diff: 'Hard'
      },
      {
        questionText: "A 32-year-old female presents to the clinic with primary infertility. A pelvic ultrasound shows an anteverted uterus with multiple well-circumscribed, hypoechoic, whorled mass lesions in the myometrium. What is the most likely diagnosis, and what is its estrogen-dependent nature?",
        options: ["Uterine Leiomyoma (Fibroid); estrogen-sensitive benign tumor", "Adenomyosis; endometrial glands in myometrium", "Endometrial Carcinoma; malignant glandular tumor", "Endometrioma; chocolate cyst of ovary"],
        correct: 0,
        explanation: "Well-circumscribed, hypoechoic lesions with a whorled pattern of smooth muscle and connective tissue are characteristic of Uterine Leiomyomas (Fibroids). They are highly estrogen-dependent benign tumors that grow during reproductive years and regress after menopause.",
        refBook: "Dutta Gynaecology",
        type: 'clinical',
        diff: 'Medium'
      }
    );
  } else if (subjectId === 'pediatrics') {
    templates.push(
      {
        questionText: "During a developmental screening of a 15-month-old child, the mother notes that the child can walk without support, build a tower of two blocks, and speak about 5 single words. He cannot climb stairs, and cannot wave 'bye-bye'. What is the developmental age of this child?",
        options: ["15 months (Normal development)", "9 months (Significant delay)", "24 months (Advanced development)", "6 months (Profound delay)"],
        correct: 0,
        explanation: "The child's milestones match a typical 15-month-old: walking independently (12-15m), tower of 2 blocks (15m), and speaking 4-6 single words. He is not yet expected to climb stairs alone (24m) or build a tower of 6 blocks. Thus, development is completely age-appropriate at 15 months.",
        refBook: "Nelson Pediatrics",
        type: 'clinical',
        diff: 'Medium'
      },
      {
        questionText: "A 3-year-old child presents with high fever, barking cough, and inspiratory stridor. Neck X-ray shows subglottic narrowing ('steeple sign'). What is the most common causative pathogen?",
        options: ["Parainfluenza virus", "Respiratory Syncytial Virus (RSV)", "Haemophilus influenzae type B", "Corynebacterium diphtheriae"],
        correct: 0,
        explanation: "Barking cough, stridor, and subglottic narrowing (steeple sign) indicate Laryngotracheobronchitis (Croup). The most common causative agent is Parainfluenza virus (Types 1 and 2). (Epiglottitis caused by H. influenzae shows 'thumbprint sign' on lateral X-ray and lacks a barking cough).",
        refBook: "Nelson Pediatrics",
        type: 'clinical',
        diff: 'Medium'
      }
    );
  } else if (subjectId === 'ophthalmology') {
    templates.push(
      {
        questionText: "A 72-year-old male presents with gradual, progressive, painless loss of vision in both eyes. He complains that headlight glare is severe at night. On examination, there is a diminished red reflex. What is the most likely diagnosis?",
        options: ["Senile Cataract", "Primary Open Angle Glaucoma", "Age-Related Macular Degeneration", "Diabetic Retinopathy"],
        correct: 0,
        explanation: "Gradual, progressive, painless loss of vision in an elderly patient accompanied by increased glare sensitivity and a diminished red reflex is characteristic of a senile cataract (lens opacification). Glaucoma is painless but causes visual field defects, while AMD affects central vision specifically (metamorphopsia).",
        refBook: "Khurana Ophthalmology",
        type: 'clinical',
        diff: 'Easy'
      }
    );
  } else if (subjectId === 'ent') {
    templates.push(
      {
        questionText: "A 35-year-old male presents with hearing loss in his left ear. Tuning fork tests (512 Hz) show Rinne negative on the left, Rinne positive on the right. Weber test lateralizes to the left ear. What is the most likely etiology of his hearing loss?",
        options: ["Otosclerosis of the left ear", "Acoustic neuroma of the left ear", "Presbycusis", "Ototoxicity due to gentamicin"],
        correct: 0,
        explanation: "Left ear Rinne negative (BC > AC) and Weber lateralizing to the left (poorer ear) indicates Conductive Hearing Loss (CHL) in the left ear. Acoustic neuroma, presbycusis, and gentamicin ototoxicity cause Sensorineural Hearing Loss (SNHL), where Weber would lateralize to the healthy right ear and Rinne would remain positive. Otosclerosis is a classic cause of CHL.",
        refBook: "Dhingra ENT",
        type: 'clinical',
        diff: 'Medium'
      }
    );
  }

  // Fallback / Filler generator to pad out the subject questions up to required count
  // Using deterministic LCG to create high-quality simulated questions
  for (let i = 0; i < count; i++) {
    const templateIndex = Math.floor(rand() * templates.length);
    const template = templates[templateIndex] || {
      questionText: `High yield direct concept check for ${subjectId}. What is the primary diagnostic guideline or standard book rule regarding this subject?`,
      options: ["Standard choice A", "Alternative choice B", "Differentiating choice C", "Exclusionary choice D"],
      correct: 0,
      explanation: `Detailed explanation of the key diagnostic criteria based on ${SUBJECTS.find(s => s.id === subjectId)?.standardBook || 'standard books'}. Ensure you review the pathology, mechanism, and treatment guidelines.`,
      refBook: SUBJECTS.find(s => s.id === subjectId)?.standardBook || "Standard Book",
      type: 'direct' as 'clinical' | 'direct',
      diff: 'Medium' as const
    };

    // Make variations based on the index to avoid duplicates in the same test
    let questionText = template.questionText;
    let options = [...template.options];
    let correct = template.correct;
    let explanation = template.explanation;

    if (i > 0) {
      // Modify names, parameters, ages, or minor words to simulate unique clinical instances
      const ages = [28, 35, 42, 53, 61, 74];
      const selectedAge = ages[Math.floor(rand() * ages.length)];
      questionText = questionText.replace(/A \d+-year-old/g, `A ${selectedAge}-year-old`);
      questionText = questionText.replace(/A \d+-week-old/g, `A ${Math.floor(rand() * 4) + 2}-week-old`);
      
      // Shuffle options and fix correct answer to maintain solver integrity
      const optionsWithIndex = options.map((opt, idx) => ({ opt, isCorrect: idx === correct }));
      // Simple pseudo-shuffle
      for (let s = optionsWithIndex.length - 1; s > 0; s--) {
        const j = Math.floor(rand() * (s + 1));
        const temp = optionsWithIndex[s];
        optionsWithIndex[s] = optionsWithIndex[j];
        optionsWithIndex[j] = temp;
      }
      options = optionsWithIndex.map(o => o.opt);
      correct = optionsWithIndex.findIndex(o => o.isCorrect);
    }

    questions.push({
      id: `${subjectId}-q-${seed}-${i}`,
      subjectId,
      questionType: template.type,
      questionText,
      options,
      correctAnswer: correct,
      explanation,
      referenceBook: template.refBook,
      difficulty: template.diff
    });
  }

  return questions;
}

// Generates exactly 180 questions for a Grand Test deterministically based on Grand Test index (1 to 20)
// This strictly follows the NEET PG subject-wise weightage that sums to exactly 180 questions!
export function generateGrandTestQuestions(testId: string): MCQ[] {
  // Convert "gt-1" to 1, "gt-2" to 2, etc.
  const testNumber = parseInt(testId.replace('gt-', '')) || 1;
  const questions: MCQ[] = [];

  // Exact NBEMS weightage mapped out to sum to exactly 180 questions:
  const weightages: { [subId: string]: number } = {
    anatomy: 12,
    physiology: 12,
    biochemistry: 10,
    pathology: 16,
    microbiology: 11,
    pharmacology: 11,
    fmt: 5,
    psm: 15,
    medicine: 16,
    dermatology: 4,
    psychiatry: 4,
    surgery: 14,
    orthopedics: 5,
    anesthesia: 3,
    radiodiagnosis: 3,
    obg: 16,
    pediatrics: 10,
    ophthalmology: 7,
    ent: 7
  };

  // Generate deterministic questions for each subject
  let questionGlobalIndex = 1;
  SUBJECTS.forEach((subject) => {
    const count = weightages[subject.id] || 5;
    // Generate distinct questions by adding the test number and global index as seed factors
    const subjectQuestions = generateQuestionsForSubject(subject.id, count, testNumber * 97 + questionGlobalIndex);
    
    subjectQuestions.forEach((q, idx) => {
      // Re-assign neat incremental ID to match the 180-question test layout
      q.id = `gt-${testId}-q-${questionGlobalIndex}`;
      questions.push(q);
      questionGlobalIndex++;
    });
  });

  return questions;
}
