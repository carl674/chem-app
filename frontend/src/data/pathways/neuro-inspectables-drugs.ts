import type { InspectableRegistry } from '../../types/pathway';

/**
 * Inspectables for neuro-active drugs (educational reference).
 * Mechanism + clinical use + key side effects only.
 * NO dosing or "how-to-take" information.
 */
export const NEURO_INSPECTABLES_DRUGS: InspectableRegistry = {
  // ========================== Stimulants ==========================
  'cocaine': {
    id: 'cocaine',
    category: 'drug',
    name: { en: 'Cocaine', de: 'Kokain' },
    shortDesc: {
      en: 'Monoamine reuptake inhibitor; blocks DAT, SERT and NET.',
      de: 'Monoamin-Wiederaufnahmehemmer; blockiert DAT, SERT und NET.',
    },
    longDesc: {
      en: 'Tropane alkaloid from Erythroxylum coca that binds DAT, SERT and NET, raising synaptic dopamine, serotonin and noradrenaline. Once used as a topical local anaesthetic (Nav blockade); today highly restricted because of strong addictive potential. Acute toxicity: hypertension, arrhythmia, stroke, seizures.',
      de: 'Tropan-Alkaloid aus Erythroxylum coca, das DAT, SERT und NET bindet und Dopamin, Serotonin und Noradrenalin im Synapsenspalt anhebt. Frueher als topisches Lokalanaesthetikum genutzt (Nav-Blockade); heute stark reglementiert wegen hohem Suchtpotenzial. Akuttoxizitaet: Hypertonie, Arrhythmien, Schlaganfall, Krampfanfaelle.',
    },
    function: {
      en: 'Monoamine reuptake inhibitor; Nav blocker',
      de: 'Monoamin-Wiederaufnahmehemmer; Nav-Blocker',
    },
    facts: [
      { en: 'Schedule II in the US (medical Nav anaesthetic)', de: 'In der EU/CH BtM-pflichtig' },
      { en: 'Half-life ~1 h (parent compound)', de: 'Halbwertszeit ~1 h (Muttersubstanz)' },
      { en: 'Strongly euphorigenic; high addiction risk', de: 'Stark euphorisierend; hohes Suchtrisiko' },
    ],
    pubchemCid: '446220',
  },

  'amphetamine': {
    id: 'amphetamine',
    category: 'drug',
    name: { en: 'Amphetamine', de: 'Amphetamin' },
    shortDesc: {
      en: 'Releaser of dopamine and noradrenaline via VMAT2/DAT reversal.',
      de: 'Dopamin- und Noradrenalin-Freisetzer ueber VMAT2-/DAT-Umkehr.',
    },
    longDesc: {
      en: 'Enters monoaminergic terminals via DAT/NET, displaces vesicular dopamine into cytosol via VMAT2, and reverses DAT to flood the synapse with monoamines. Clinically used for ADHD and narcolepsy. Side effects: insomnia, anorexia, hypertension, tachycardia, dependence on chronic high dosing.',
      de: 'Gelangt ueber DAT/NET in monoaminerge Endigungen, setzt vesikulaeres Dopamin ueber VMAT2 ins Zytosol frei und kehrt den DAT um, sodass Monoamine in den Spalt flutet. Klinisch bei ADHS und Narkolepsie eingesetzt. Nebenwirkungen: Schlaflosigkeit, Appetitverlust, Hypertonie, Tachykardie, bei Hochdosis Abhaengigkeit.',
    },
    function: {
      en: 'Monoamine releaser (DA, NE)',
      de: 'Monoamin-Freisetzer (DA, NE)',
    },
    facts: [
      { en: 'Active enantiomer: d-amphetamine', de: 'Aktives Enantiomer: d-Amphetamin' },
      { en: 'Half-life ~10 h', de: 'Halbwertszeit ~10 h' },
      { en: 'Approved for ADHD (Adderall = mixed salts)', de: 'Zugelassen fuer ADHS (Adderall = Mischsalze)' },
    ],
    pubchemCid: '5826',
  },

  'methamphetamine': {
    id: 'methamphetamine',
    category: 'drug',
    name: { en: 'Methamphetamine', de: 'Methamphetamin' },
    shortDesc: {
      en: 'Methylated amphetamine; potent VMAT2/DAT reverser, highly addictive.',
      de: 'Methyliertes Amphetamin; potenter VMAT2/DAT-Umkehrer, stark suchtinduzierend.',
    },
    longDesc: {
      en: 'N-methylation increases lipophilicity and brain penetration relative to amphetamine, producing a stronger and longer dopamine surge. Tightly restricted (Schedule II) but still prescribed in some countries for severe ADHD. Chronic abuse causes neurotoxicity to dopaminergic terminals, psychosis and severe dental decay ("meth mouth").',
      de: 'Die N-Methylierung erhoeht Lipophilie und ZNS-Penetration gegenueber Amphetamin und erzeugt einen staerkeren, laenger anhaltenden Dopaminanstieg. Streng reglementiert, in manchen Laendern noch bei schwerer ADHS zugelassen. Chronischer Missbrauch fuehrt zu Schaden dopaminerger Endigungen, Psychosen und schwerem Zahnzerfall ("Meth-Mouth").',
    },
    function: {
      en: 'Potent monoamine releaser',
      de: 'Potenter Monoamin-Freisetzer',
    },
    facts: [
      { en: 'Half-life ~10–12 h', de: 'Halbwertszeit ~10–12 h' },
      { en: 'Crosses BBB faster than amphetamine', de: 'Passiert die BHS schneller als Amphetamin' },
      { en: 'Listed as carcinogen-adjacent neurotoxin', de: 'Gilt als Neurotoxin der dopaminergen Endigungen' },
    ],
    pubchemCid: '10836',
  },

  'mdma': {
    id: 'mdma',
    category: 'drug',
    name: { en: 'MDMA ("Ecstasy")', de: 'MDMA ("Ecstasy")' },
    shortDesc: {
      en: 'Entactogen; releaser of serotonin, dopamine and noradrenaline.',
      de: 'Entaktogen; Freisetzer von Serotonin, Dopamin und Noradrenalin.',
    },
    longDesc: {
      en: 'Substituted amphetamine that strongly drives serotonin release (with smaller DA/NE components) by reversing SERT and depleting vesicular stores. Investigated under FDA Breakthrough Therapy designation for PTSD-assisted psychotherapy. Risks: hyperthermia, hyponatraemia, serotonin syndrome with MAOIs, post-use dysphoria.',
      de: 'Substituiertes Amphetamin, das vor allem Serotonin freisetzt (mit geringerem DA/NE-Anteil), indem es SERT umkehrt und vesikulaere Speicher leert. Wird unter FDA-Breakthrough-Therapy-Status fuer PTBS-assistierte Psychotherapie untersucht. Risiken: Hyperthermie, Hyponatriaemie, Serotoninsyndrom mit MAOIs, Stimmungstief nach Konsum.',
    },
    function: {
      en: 'Serotonin/DA/NE releaser (entactogen)',
      de: 'Serotonin/DA/NE-Freisetzer (Entaktogen)',
    },
    facts: [
      { en: 'Half-life ~7–8 h', de: 'Halbwertszeit ~7–8 h' },
      { en: 'Increases empathy and prosocial feeling', de: 'Erhoeht Empathie und prosoziales Empfinden' },
      { en: 'PTSD trial readouts since ~2021', de: 'PTBS-Studien seit ~2021' },
    ],
    pubchemCid: '1615',
  },

  'methylphenidate': {
    id: 'methylphenidate',
    category: 'drug',
    name: { en: 'Methylphenidate (Ritalin)', de: 'Methylphenidat (Ritalin)' },
    shortDesc: {
      en: 'DAT and NET inhibitor; first-line ADHD medication.',
      de: 'DAT- und NET-Hemmer; ADHS-Medikament der ersten Wahl.',
    },
    longDesc: {
      en: 'Blocks the dopamine and noradrenaline transporters, prolonging monoamine action in prefrontal and striatal synapses. Unlike amphetamines it does not strongly trigger vesicular release, giving a milder profile. Widely prescribed for ADHD and narcolepsy. Side effects: insomnia, appetite loss, mild blood pressure rise.',
      de: 'Blockiert die Dopamin- und Noradrenalin-Transporter und verlaengert die Monoaminwirkung im praefrontalen und striatalen Synapsenspalt. Anders als Amphetamine setzt es kaum vesikulaere Speicher frei und hat dadurch ein milderes Profil. Breit eingesetzt bei ADHS und Narkolepsie. Nebenwirkungen: Schlafstoerungen, Appetitminderung, leichte Blutdruckerhoehung.',
    },
    function: {
      en: 'DAT/NET reuptake inhibitor',
      de: 'DAT/NET-Wiederaufnahmehemmer',
    },
    facts: [
      { en: 'Half-life ~2–3 h (IR)', de: 'Halbwertszeit ~2–3 h (IR)' },
      { en: 'Active isomer: d-threo', de: 'Wirksames Isomer: d-threo' },
      { en: 'WHO Essential Medicine', de: 'WHO-Essential-Medicine' },
    ],
    pubchemCid: '4158',
  },

  'modafinil': {
    id: 'modafinil',
    category: 'drug',
    name: { en: 'Modafinil', de: 'Modafinil' },
    shortDesc: {
      en: 'Wakefulness-promoting DAT inhibitor with histaminergic effects.',
      de: 'Wachheitsfoerderer; DAT-Hemmer mit histaminerger Komponente.',
    },
    longDesc: {
      en: 'Atypical stimulant whose primary documented mechanism is weak DAT inhibition combined with activation of orexinergic and histaminergic wakefulness systems. Used for narcolepsy, shift-work sleep disorder and obstructive sleep apnoea-related sleepiness. Generally well tolerated; rare but serious risk of Stevens-Johnson syndrome.',
      de: 'Atypisches Stimulans; primaere dokumentierte Wirkung ist schwache DAT-Hemmung kombiniert mit Aktivierung orexinerger und histaminerger Wachsysteme. Eingesetzt bei Narkolepsie, Schichtarbeit-Schlafstoerung und Tagesschlaefrigkeit bei OSA. Meist gut vertraeglich; seltenes, aber ernstes Risiko fuer Stevens-Johnson-Syndrom.',
    },
    function: {
      en: 'Wakefulness promoter (DAT + histaminergic)',
      de: 'Wachheitsfoerderer (DAT + histaminerg)',
    },
    facts: [
      { en: 'Half-life ~12–15 h', de: 'Halbwertszeit ~12–15 h' },
      { en: 'Lower euphoria/abuse than amphetamine', de: 'Geringeres Euphorie-/Suchtpotenzial als Amphetamin' },
      { en: 'Used off-label as cognitive enhancer', de: 'Off-Label als Cognitive-Enhancer genutzt' },
    ],
    pubchemCid: '4236',
  },

  'caffeine': {
    id: 'caffeine',
    category: 'drug',
    name: { en: 'Caffeine', de: 'Koffein' },
    shortDesc: {
      en: 'Adenosine A1/A2A receptor antagonist; mild psychostimulant.',
      de: 'Adenosin-A1/A2A-Rezeptorantagonist; mildes Psychostimulans.',
    },
    longDesc: {
      en: 'Methylxanthine that blocks adenosine A1 and A2A receptors, removing adenosines tonic inhibition of arousal circuits and indirectly increasing dopaminergic and noradrenergic tone. By far the most consumed psychoactive substance worldwide. Side effects: tachycardia, anxiety at high doses, withdrawal headaches.',
      de: 'Methylxanthin, das Adenosin-A1- und A2A-Rezeptoren blockiert, die tonische Hemmung der Wachzentren aufhebt und dadurch dopaminerge und noradrenerge Aktivitaet indirekt erhoeht. Mit Abstand die weltweit am meisten konsumierte psychoaktive Substanz. Nebenwirkungen: Tachykardie, Angst bei hohen Dosen, Entzugskopfschmerzen.',
    },
    function: {
      en: 'Adenosine receptor antagonist',
      de: 'Adenosin-Rezeptorantagonist',
    },
    facts: [
      { en: 'Half-life ~5 h (varies 2–10 h)', de: 'Halbwertszeit ~5 h (variabel 2–10 h)' },
      { en: 'Metabolised by CYP1A2', de: 'Abbau ueber CYP1A2' },
      { en: 'Lethal dose ~10 g (oral)', de: 'Letale Dosis ~10 g (oral)' },
    ],
    pubchemCid: '2519',
  },

  // ========================== Antidepressants ==========================
  'fluoxetine': {
    id: 'fluoxetine',
    category: 'drug',
    name: { en: 'Fluoxetine (Prozac)', de: 'Fluoxetin (Prozac)' },
    shortDesc: {
      en: 'Selective serotonin reuptake inhibitor (SSRI); binds SERT.',
      de: 'Selektiver Serotonin-Wiederaufnahmehemmer (SSRI); bindet SERT.',
    },
    longDesc: {
      en: 'First widely prescribed SSRI, FDA-approved 1987. Selectively blocks the serotonin transporter, gradually upregulating 5-HT signalling over weeks. Used for major depression, OCD, bulimia, panic disorder. Side effects: sexual dysfunction, GI upset, initial anxiety; black-box warning regarding suicidality in young adults.',
      de: 'Erster breit verschriebener SSRI, FDA-Zulassung 1987. Blockiert selektiv den Serotonin-Transporter und reguliert die 5-HT-Signalwirkung ueber Wochen hoch. Eingesetzt bei Major Depression, Zwangsstoerungen, Bulimie, Panikstoerung. Nebenwirkungen: sexuelle Dysfunktion, GI-Beschwerden, initiale Unruhe; Black-Box-Warnung zu Suizidalitaet bei Jugendlichen.',
    },
    function: {
      en: 'SSRI antidepressant',
      de: 'SSRI-Antidepressivum',
    },
    facts: [
      { en: 'Half-life ~1–3 days (active metabolite ~7–15 d)', de: 'Halbwertszeit ~1–3 Tage (aktiver Metabolit ~7–15 d)' },
      { en: 'FDA-approved 1987', de: 'FDA-Zulassung 1987' },
      { en: 'Black-box warning: suicidality in young adults', de: 'Black-Box-Warnung: Suizidalitaet bei jungen Erwachsenen' },
    ],
    pubchemCid: '3386',
  },

  'sertraline': {
    id: 'sertraline',
    category: 'drug',
    name: { en: 'Sertraline (Zoloft)', de: 'Sertralin (Zoloft)' },
    shortDesc: {
      en: 'SSRI antidepressant with mild dopamine reuptake inhibition.',
      de: 'SSRI-Antidepressivum mit leichter Dopamin-Wiederaufnahmehemmung.',
    },
    longDesc: {
      en: 'Naphthalenamine SSRI, one of the most prescribed antidepressants worldwide. Highly selective for SERT but also weakly inhibits DAT, which may contribute to drive. First-line for depression, panic disorder, social anxiety, PTSD and OCD. Side effects: nausea, diarrhoea, sexual dysfunction, sleep disturbance.',
      de: 'Naphthalenamin-SSRI, weltweit eines der am haeufigsten verschriebenen Antidepressiva. Hochselektiv fuer SERT, hemmt aber auch leicht DAT, was den Antrieb staerken kann. Erste Wahl bei Depression, Panikstoerung, sozialer Angst, PTBS und Zwangsstoerungen. Nebenwirkungen: Uebelkeit, Diarrhoe, sexuelle Dysfunktion, Schlafstoerung.',
    },
    function: {
      en: 'SSRI antidepressant',
      de: 'SSRI-Antidepressivum',
    },
    facts: [
      { en: 'Half-life ~26 h', de: 'Halbwertszeit ~26 h' },
      { en: 'WHO Essential Medicine', de: 'WHO-Essential-Medicine' },
      { en: 'Approved in pregnancy when needed', de: 'In Schwangerschaft bei Bedarf einsetzbar' },
    ],
    pubchemCid: '68617',
  },

  'paroxetine': {
    id: 'paroxetine',
    category: 'drug',
    name: { en: 'Paroxetine', de: 'Paroxetin' },
    shortDesc: {
      en: 'Potent SSRI with significant anticholinergic activity.',
      de: 'Potenter SSRI mit deutlicher anticholinerger Aktivitaet.',
    },
    longDesc: {
      en: 'One of the most potent SERT inhibitors. Distinctive among SSRIs for clinically relevant muscarinic blockade, which contributes to sedation, dry mouth and constipation. Approved for depression, GAD, social anxiety, PTSD and OCD. Notably difficult discontinuation syndrome owing to short half-life and anticholinergic rebound.',
      de: 'Einer der potentesten SERT-Hemmer. Hat als einziger SSRI klinisch relevante Muskarinblockade, was Sedierung, Mundtrockenheit und Obstipation beguenstigt. Zugelassen bei Depression, GAS, sozialer Angst, PTBS und Zwangsstoerungen. Bekannt fuer ausgepraegtes Absetzsyndrom wegen kurzer Halbwertszeit und anticholinergem Rebound.',
    },
    function: {
      en: 'SSRI antidepressant',
      de: 'SSRI-Antidepressivum',
    },
    facts: [
      { en: 'Half-life ~21 h', de: 'Halbwertszeit ~21 h' },
      { en: 'Strong CYP2D6 inhibitor', de: 'Starker CYP2D6-Hemmer' },
      { en: 'Avoid in pregnancy (cardiac defects risk)', de: 'In Schwangerschaft meiden (Herzfehler-Risiko)' },
    ],
    pubchemCid: '43815',
  },

  'citalopram': {
    id: 'citalopram',
    category: 'drug',
    name: { en: 'Citalopram', de: 'Citalopram' },
    shortDesc: {
      en: 'Highly selective SSRI; racemate of escitalopram + R-enantiomer.',
      de: 'Hochselektiver SSRI; Racemat aus Escitalopram und R-Enantiomer.',
    },
    longDesc: {
      en: 'One of the most selective SSRIs for SERT versus other transporters and receptors. Used for major depressive disorder. The S-enantiomer (escitalopram) carries the antidepressant effect. Notable risk of dose-dependent QT prolongation, leading to a maximum-dose advisory.',
      de: 'Einer der selektivsten SSRIs fuer SERT gegenueber anderen Transportern/Rezeptoren. Eingesetzt bei Major Depression. Das S-Enantiomer (Escitalopram) traegt die antidepressive Wirkung. Auffallende, dosisabhaengige QT-Verlaengerung fuehrte zu einer Hoechstdosis-Warnung.',
    },
    function: {
      en: 'SSRI antidepressant',
      de: 'SSRI-Antidepressivum',
    },
    facts: [
      { en: 'Half-life ~35 h', de: 'Halbwertszeit ~35 h' },
      { en: 'FDA dose limit 40 mg/d (20 mg in elderly)', de: 'FDA-Hoechstdosis 40 mg/d (20 mg bei Aelteren)' },
      { en: 'QT prolongation at high doses', de: 'QT-Verlaengerung bei Hochdosis' },
    ],
    pubchemCid: '2771',
  },

  'venlafaxine': {
    id: 'venlafaxine',
    category: 'drug',
    name: { en: 'Venlafaxine', de: 'Venlafaxin' },
    shortDesc: {
      en: 'Serotonin and noradrenaline reuptake inhibitor (SNRI).',
      de: 'Serotonin- und Noradrenalin-Wiederaufnahmehemmer (SNRI).',
    },
    longDesc: {
      en: 'Inhibits SERT at lower doses and increasingly NET at higher doses, so its profile shifts from SSRI-like to dual-action with rising dose. Approved for major depression, GAD, social anxiety and panic disorder. Side effects: hypertension at high doses, sweating, sexual dysfunction, severe discontinuation syndrome.',
      de: 'Hemmt SERT in niedriger Dosis und zunehmend NET bei hoeherer Dosis; das Profil wandelt sich mit steigender Dosis von SSRI-aehnlich zu dualer Wirkung. Zugelassen bei Major Depression, GAS, sozialer Angst und Panikstoerung. Nebenwirkungen: Hypertonie bei Hochdosis, Schwitzen, sexuelle Dysfunktion, ausgepraegtes Absetzsyndrom.',
    },
    function: {
      en: 'SNRI antidepressant',
      de: 'SNRI-Antidepressivum',
    },
    facts: [
      { en: 'Half-life ~5 h (parent), ~11 h (ODV)', de: 'Halbwertszeit ~5 h (Parent), ~11 h (ODV)' },
      { en: 'Active metabolite: desvenlafaxine', de: 'Aktiver Metabolit: Desvenlafaxin' },
      { en: 'Notable discontinuation syndrome', de: 'Ausgepraegtes Absetzsyndrom' },
    ],
    pubchemCid: '5656',
  },

  'bupropion': {
    id: 'bupropion',
    category: 'drug',
    name: { en: 'Bupropion (Wellbutrin)', de: 'Bupropion (Wellbutrin)' },
    shortDesc: {
      en: 'Noradrenaline and dopamine reuptake inhibitor (NDRI).',
      de: 'Noradrenalin- und Dopamin-Wiederaufnahmehemmer (NDRI).',
    },
    longDesc: {
      en: 'Atypical antidepressant that inhibits NET and DAT and antagonises nicotinic receptors. Used for depression and as a smoking-cessation aid (under the brand Zyban). Unlike SSRIs it does not cause weight gain or sexual dysfunction. Lowers seizure threshold; contraindicated in eating disorders.',
      de: 'Atypisches Antidepressivum, das NET und DAT hemmt und nikotinische Rezeptoren antagonisiert. Eingesetzt bei Depression und als Raucherentwoehnung (Marke Zyban). Im Gegensatz zu SSRIs verursacht es keine Gewichtszunahme und keine sexuelle Dysfunktion. Senkt die Krampfschwelle; kontraindiziert bei Essstoerungen.',
    },
    function: {
      en: 'NDRI antidepressant; smoking cessation',
      de: 'NDRI-Antidepressivum; Raucherentwoehnung',
    },
    facts: [
      { en: 'Half-life ~20 h', de: 'Halbwertszeit ~20 h' },
      { en: 'Lowers seizure threshold (dose-dependent)', de: 'Senkt Krampfschwelle (dosisabhaengig)' },
      { en: 'No sexual dysfunction or weight gain', de: 'Keine sexuelle Dysfunktion, keine Gewichtszunahme' },
    ],
    pubchemCid: '444',
  },

  'selegiline': {
    id: 'selegiline',
    category: 'drug',
    name: { en: 'Selegiline (L-Deprenyl)', de: 'Selegilin (L-Deprenyl)' },
    shortDesc: {
      en: 'Selective irreversible MAO-B inhibitor.',
      de: 'Selektiver irreversibler MAO-B-Hemmer.',
    },
    longDesc: {
      en: 'Selectively inhibits MAO-B at low doses, sparing MAO-A and avoiding the classic tyramine "cheese reaction". Used as an adjunct in Parkinsons disease to reduce dopamine breakdown and at higher transdermal doses for depression. Selectivity is lost at high oral doses; metabolites include amphetamine and methamphetamine.',
      de: 'Hemmt selektiv MAO-B in niedriger Dosis, schont MAO-A und vermeidet die klassische Tyramin-„Kaese-Reaktion". Eingesetzt als Add-on bei Morbus Parkinson zur Verringerung des Dopaminabbaus und in hoeherer transdermaler Dosis bei Depression. Bei hoher oraler Dosis geht die Selektivitaet verloren; Metabolite sind u.a. Amphetamin und Methamphetamin.',
    },
    function: {
      en: 'MAO-B inhibitor (Parkinson adjunct, antidepressant)',
      de: 'MAO-B-Hemmer (Parkinson-Add-on, Antidepressivum)',
    },
    facts: [
      { en: 'Selective MAO-B at <10 mg/d', de: 'MAO-B-selektiv bis ca. 10 mg/d' },
      { en: 'Metabolites: amphetamine + methamphetamine', de: 'Metabolite: Amphetamin + Methamphetamin' },
      { en: 'Available as transdermal patch (EMSAM)', de: 'Auch als transdermales Pflaster (EMSAM) erhaeltlich' },
    ],
    pubchemCid: '26757',
  },

  'phenelzine': {
    id: 'phenelzine',
    category: 'drug',
    name: { en: 'Phenelzine', de: 'Phenelzin' },
    shortDesc: {
      en: 'Non-selective irreversible monoamine oxidase inhibitor (MAOI).',
      de: 'Nicht-selektiver irreversibler Monoaminoxidase-Hemmer (MAOI).',
    },
    longDesc: {
      en: 'Hydrazine MAOI that irreversibly inhibits both MAO-A and MAO-B, raising serotonin, noradrenaline and dopamine. Used for treatment-resistant and atypical depression. Requires a low-tyramine diet to avoid hypertensive crisis ("cheese reaction") and many drug interactions, especially with serotonergics (serotonin syndrome).',
      de: 'Hydrazin-MAOI, hemmt MAO-A und MAO-B irreversibel und erhoeht Serotonin, Noradrenalin und Dopamin. Eingesetzt bei therapieresistenter und atypischer Depression. Erfordert tyraminarme Diaet zur Vermeidung der hypertensiven Krise („Kaese-Reaktion") und hat viele Interaktionen, v.a. mit Serotonergika (Serotoninsyndrom).',
    },
    function: {
      en: 'Non-selective MAOI antidepressant',
      de: 'Unselektiver MAOI-Antidepressivum',
    },
    facts: [
      { en: 'Inhibition lasts ~2 weeks (turnover)', de: 'Hemmung haelt ~2 Wochen (Enzym-Turnover)' },
      { en: 'Tyramine diet mandatory', de: 'Tyramin-Diaet zwingend' },
      { en: 'Reserved for refractory cases', de: 'Reservepraeparat bei Therapieresistenz' },
    ],
    pubchemCid: '3675',
  },

  'amitriptyline': {
    id: 'amitriptyline',
    category: 'drug',
    name: { en: 'Amitriptyline', de: 'Amitriptylin' },
    shortDesc: {
      en: 'Tricyclic antidepressant; SERT/NET inhibitor with broad receptor blockade.',
      de: 'Trizyklisches Antidepressivum; SERT/NET-Hemmer mit breiter Rezeptorblockade.',
    },
    longDesc: {
      en: 'Classic tricyclic antidepressant (TCA) inhibiting SERT and NET. Also blocks H1, M1 and α1 receptors, accounting for sedation, dry mouth, urinary retention and orthostatic hypotension. Today used more for chronic neuropathic pain, migraine prophylaxis and insomnia than as first-line antidepressant. Cardiotoxic in overdose.',
      de: 'Klassisches Trizyklikum (TCA), hemmt SERT und NET. Blockiert zusaetzlich H1, M1 und α1, was Sedierung, Mundtrockenheit, Harnverhalt und orthostatische Hypotonie erklaert. Heute eher bei chronischem neuropathischem Schmerz, Migraeneprophylaxe und Schlafstoerung als in erster Linie als Antidepressivum eingesetzt. In Ueberdosis kardiotoxisch.',
    },
    function: {
      en: 'TCA antidepressant; analgesic',
      de: 'TCA-Antidepressivum; Schmerzmittel',
    },
    facts: [
      { en: 'Half-life ~10–28 h', de: 'Halbwertszeit ~10–28 h' },
      { en: 'Cardiotoxic in overdose (Na-channel block)', de: 'In Ueberdosis kardiotoxisch (Na-Kanal-Blockade)' },
      { en: 'Active metabolite: nortriptyline', de: 'Aktiver Metabolit: Nortriptylin' },
    ],
    pubchemCid: '2160',
  },

  'ketamine-as-antidepressant': {
    id: 'ketamine-as-antidepressant',
    category: 'drug',
    name: { en: 'Ketamine (antidepressant use)', de: 'Ketamin (antidepressive Anwendung)' },
    shortDesc: {
      en: 'Sub-anaesthetic NMDA antagonist with rapid antidepressant action.',
      de: 'Subanaesthetischer NMDA-Antagonist mit rascher antidepressiver Wirkung.',
    },
    longDesc: {
      en: 'Sub-anaesthetic doses of ketamine (and the S-enantiomer esketamine, intranasal Spravato) produce antidepressant effects within hours via NMDA receptor blockade and downstream BDNF/AMPA-driven synaptogenesis. Approved for treatment-resistant depression. Side effects: dissociation, transient blood-pressure rise, abuse liability. See also the dissociative-anaesthetic ketamine entry.',
      de: 'Subanaesthetische Dosen Ketamin (und das S-Enantiomer Esketamin, intranasal Spravato) wirken innerhalb von Stunden antidepressiv ueber NMDA-Blockade und nachgeschaltete BDNF/AMPA-getriebene Synaptogenese. Zugelassen bei therapieresistenter Depression. Nebenwirkungen: Dissoziation, transienter Blutdruckanstieg, Suchtpotenzial. Siehe auch Eintrag „Ketamin" (Dissoziativum).',
    },
    function: {
      en: 'Rapid-acting NMDA antagonist antidepressant',
      de: 'Schnell wirksames NMDA-Antagonist-Antidepressivum',
    },
    facts: [
      { en: 'Onset of effect within hours', de: 'Wirkungseintritt innerhalb von Stunden' },
      { en: 'Esketamine FDA-approved 2019 (Spravato)', de: 'Esketamin FDA-Zulassung 2019 (Spravato)' },
      { en: 'Effect via BDNF / AMPA / synaptogenesis', de: 'Wirkung ueber BDNF / AMPA / Synaptogenese' },
    ],
    pubchemCid: '3821',
  },

  // ========================== Antipsychotics ==========================
  'haloperidol': {
    id: 'haloperidol',
    category: 'drug',
    name: { en: 'Haloperidol', de: 'Haloperidol' },
    shortDesc: {
      en: 'Typical (first-generation) antipsychotic; high-potency D2 antagonist.',
      de: 'Typisches (erstgenerationen) Antipsychotikum; hochpotenter D2-Antagonist.',
    },
    longDesc: {
      en: 'Butyrophenone with strong, selective D2 receptor blockade in the mesolimbic pathway, which underlies its antipsychotic action. Used for schizophrenia, acute psychosis, agitation, Tourette syndrome and delirium. High rate of extrapyramidal symptoms (parkinsonism, dystonia, akathisia, tardive dyskinesia) and increased prolactin.',
      de: 'Butyrophenon mit starker, selektiver D2-Blockade im mesolimbischen System, was die antipsychotische Wirkung erklaert. Eingesetzt bei Schizophrenie, akuter Psychose, Agitation, Tourette und Delir. Hoher Anteil extrapyramidaler Symptome (Parkinsonoid, Dystonie, Akathisie, Spaetdyskinesie) sowie Prolaktinerhoehung.',
    },
    function: {
      en: 'D2 receptor antagonist (typical antipsychotic)',
      de: 'D2-Antagonist (typisches Neuroleptikum)',
    },
    facts: [
      { en: 'Half-life ~18 h', de: 'Halbwertszeit ~18 h' },
      { en: 'High EPS risk', de: 'Hohes Risiko fuer EPS' },
      { en: 'WHO Essential Medicine', de: 'WHO-Essential-Medicine' },
    ],
    pubchemCid: '3559',
  },

  'clozapine': {
    id: 'clozapine',
    category: 'drug',
    name: { en: 'Clozapine', de: 'Clozapin' },
    shortDesc: {
      en: 'Atypical antipsychotic; weak D2, strong 5-HT2A antagonist.',
      de: 'Atypisches Antipsychotikum; schwacher D2-, starker 5-HT2A-Antagonist.',
    },
    longDesc: {
      en: 'Prototype atypical neuroleptic. Combines weak D2 blockade with potent 5-HT2A, M1 and H1 antagonism, giving a low extrapyramidal profile and unique efficacy in treatment-resistant schizophrenia. Carries a risk of agranulocytosis (~1%) requiring scheduled blood counts; also myocarditis, seizures and metabolic syndrome.',
      de: 'Prototyp des atypischen Neuroleptikums. Verbindet schwache D2-Blockade mit starker 5-HT2A-, M1- und H1-Antagonisierung; daher kaum EPS und einzigartige Wirksamkeit bei therapieresistenter Schizophrenie. Risiko der Agranulozytose (~1%) erfordert regelmaessige Blutbildkontrollen; zusaetzlich Myokarditis, Krampfanfaelle und metabolisches Syndrom.',
    },
    function: {
      en: 'Atypical antipsychotic (D2/5-HT2A)',
      de: 'Atypisches Neuroleptikum (D2/5-HT2A)',
    },
    facts: [
      { en: 'Agranulocytosis ~1% (mandatory CBC)', de: 'Agranulozytose ~1% (Blutbildkontrolle Pflicht)' },
      { en: 'Gold standard for refractory schizophrenia', de: 'Goldstandard bei therapieresistenter Schizophrenie' },
      { en: 'Reduces suicidality risk', de: 'Senkt Suizidrisiko' },
    ],
    pubchemCid: '135398737',
  },

  'olanzapine': {
    id: 'olanzapine',
    category: 'drug',
    name: { en: 'Olanzapine', de: 'Olanzapin' },
    shortDesc: {
      en: 'Atypical antipsychotic with broad receptor profile.',
      de: 'Atypisches Antipsychotikum mit breitem Rezeptorprofil.',
    },
    longDesc: {
      en: 'Thienobenzodiazepine related to clozapine; antagonises D2, 5-HT2A, H1, M1 and α1 receptors. Used for schizophrenia and bipolar disorder, including the depressive phase in combination with fluoxetine. Major dose-limiting side effects are weight gain, dyslipidaemia and type-2 diabetes risk.',
      de: 'Thienobenzodiazepin, strukturell verwandt mit Clozapin; antagonisiert D2, 5-HT2A, H1, M1 und α1. Eingesetzt bei Schizophrenie und bipolarer Stoerung, in Kombination mit Fluoxetin auch bei bipolarer Depression. Wichtigste dosislimitierende Nebenwirkungen sind Gewichtszunahme, Dyslipidaemie und Diabetesrisiko.',
    },
    function: {
      en: 'Atypical antipsychotic',
      de: 'Atypisches Neuroleptikum',
    },
    facts: [
      { en: 'Half-life ~30 h', de: 'Halbwertszeit ~30 h' },
      { en: 'Strong weight-gain liability', de: 'Hohes Gewichtszunahme-Risiko' },
      { en: 'Available as long-acting injectable', de: 'Auch als Depot verfuegbar' },
    ],
    pubchemCid: '4585',
  },

  'risperidone': {
    id: 'risperidone',
    category: 'drug',
    name: { en: 'Risperidone', de: 'Risperidon' },
    shortDesc: {
      en: 'Atypical antipsychotic; D2 + strong 5-HT2A antagonist.',
      de: 'Atypisches Antipsychotikum; D2 + starker 5-HT2A-Antagonist.',
    },
    longDesc: {
      en: 'Benzisoxazole derivative with potent 5-HT2A and D2 blockade. Used for schizophrenia, bipolar mania and irritability in autism spectrum disorder. Compared to clozapine and olanzapine it has more EPS at higher doses and prominent prolactin elevation; lower metabolic burden.',
      de: 'Benzisoxazol mit starker 5-HT2A- und D2-Blockade. Eingesetzt bei Schizophrenie, bipolarer Manie und Reizbarkeit bei Autismus-Spektrum-Stoerung. Im Vergleich zu Clozapin/Olanzapin mehr EPS bei hoeherer Dosis und ausgepraegte Prolaktinerhoehung; geringere metabolische Last.',
    },
    function: {
      en: 'Atypical antipsychotic',
      de: 'Atypisches Neuroleptikum',
    },
    facts: [
      { en: 'Half-life ~20 h (active metabolite)', de: 'Halbwertszeit ~20 h (aktiver Metabolit)' },
      { en: 'High prolactin elevation', de: 'Starke Prolaktinerhoehung' },
      { en: 'Active metabolite: paliperidone', de: 'Aktiver Metabolit: Paliperidon' },
    ],
    pubchemCid: '5073',
  },

  'aripiprazole': {
    id: 'aripiprazole',
    category: 'drug',
    name: { en: 'Aripiprazole', de: 'Aripiprazol' },
    shortDesc: {
      en: 'D2 partial agonist; "dopamine system stabiliser".',
      de: 'D2-Partialagonist; "Dopamin-System-Stabilisator".',
    },
    longDesc: {
      en: 'Unlike conventional antagonists, aripiprazole is a partial agonist at D2 and 5-HT1A and an antagonist at 5-HT2A. It buffers dopamine signalling: lowering it where overactive (mesolimbic) and supporting it where underactive (prefrontal). Used for schizophrenia, bipolar disorder, depression adjunct. Lower metabolic risk; akathisia is common.',
      de: 'Anders als klassische Antagonisten ist Aripiprazol partieller Agonist an D2 und 5-HT1A sowie Antagonist an 5-HT2A. Es puffert die Dopaminsignalwirkung: senkt sie dort, wo sie ueberaktiv ist (mesolimbisch), und stuetzt sie dort, wo sie zu schwach ist (praefrontal). Eingesetzt bei Schizophrenie, bipolarer Stoerung, als Add-on bei Depression. Geringeres metabolisches Risiko; Akathisie haeufig.',
    },
    function: {
      en: 'D2 partial agonist (atypical antipsychotic)',
      de: 'D2-Partialagonist (atypisches Neuroleptikum)',
    },
    facts: [
      { en: 'Half-life ~75 h', de: 'Halbwertszeit ~75 h' },
      { en: 'Akathisia is the most common side effect', de: 'Akathisie haeufigste Nebenwirkung' },
      { en: 'Long-acting injectables available', de: 'Depot-Formulierungen verfuegbar' },
    ],
    pubchemCid: '60795',
  },

  // ========================== Anxiolytics / sedatives / GABAergics ==========================
  'diazepam': {
    id: 'diazepam',
    category: 'drug',
    name: { en: 'Diazepam (Valium)', de: 'Diazepam (Valium)' },
    shortDesc: {
      en: 'Benzodiazepine; positive allosteric modulator at GABA-A.',
      de: 'Benzodiazepin; positiver allosterischer Modulator am GABA-A-Rezeptor.',
    },
    longDesc: {
      en: 'Long-acting BZD that potentiates GABA-A receptors with α1, α2, α3 and α5 subunits, producing anxiolytic, sedative, anticonvulsant and muscle-relaxant effects. Used for anxiety, status epilepticus, alcohol withdrawal and acute spasticity. Risks: tolerance, dependence, respiratory depression with opioids/alcohol.',
      de: 'Lang wirksames Benzodiazepin, das GABA-A-Rezeptoren mit α1-, α2-, α3- und α5-Untereinheiten potenziert; anxiolytisch, sedierend, antikonvulsiv und muskelrelaxierend. Eingesetzt bei Angst, Status epilepticus, Alkoholentzug und akuter Spastik. Risiken: Toleranz, Abhaengigkeit, Atemdepression mit Opioiden/Alkohol.',
    },
    function: {
      en: 'GABA-A PAM (anxiolytic, anticonvulsant)',
      de: 'GABA-A-PAM (Anxiolytikum, Antiepileptikum)',
    },
    facts: [
      { en: 'Half-life ~20–80 h with active metabolites', de: 'Halbwertszeit ~20–80 h mit aktiven Metaboliten' },
      { en: 'Antagonist: flumazenil', de: 'Antagonist: Flumazenil' },
      { en: 'WHO Essential Medicine', de: 'WHO-Essential-Medicine' },
    ],
    pubchemCid: '3016',
  },

  'alprazolam': {
    id: 'alprazolam',
    category: 'drug',
    name: { en: 'Alprazolam (Xanax)', de: 'Alprazolam (Xanax)' },
    shortDesc: {
      en: 'Short-acting triazolo-benzodiazepine; potent GABA-A PAM.',
      de: 'Kurz wirksames Triazolo-Benzodiazepin; potenter GABA-A-PAM.',
    },
    longDesc: {
      en: 'Highly potent BZD with quick onset, used for panic disorder and generalised anxiety. Its short half-life and rapid receptor turnover are linked to particularly steep tolerance, severe withdrawal and high abuse potential — the most diverted prescription anxiolytic in many countries.',
      de: 'Hochpotentes BZD mit schnellem Wirkungseintritt, eingesetzt bei Panikstoerung und generalisierter Angststoerung. Kurze Halbwertszeit und schneller Rezeptor-Turnover beguenstigen ausgepraegte Toleranz, schweren Entzug und hohes Missbrauchspotenzial — in vielen Laendern das am meisten missbrauchte verschreibungspflichtige Anxiolytikum.',
    },
    function: {
      en: 'Short-acting BZD anxiolytic',
      de: 'Kurz wirksames BZD-Anxiolytikum',
    },
    facts: [
      { en: 'Half-life ~11 h', de: 'Halbwertszeit ~11 h' },
      { en: 'High abuse potential', de: 'Hohes Missbrauchspotenzial' },
      { en: 'Steep withdrawal profile', de: 'Ausgepraegtes Entzugsprofil' },
    ],
    pubchemCid: '2118',
  },

  'lorazepam': {
    id: 'lorazepam',
    category: 'drug',
    name: { en: 'Lorazepam', de: 'Lorazepam' },
    shortDesc: {
      en: 'Intermediate-acting benzodiazepine; GABA-A PAM.',
      de: 'Mittellang wirksames Benzodiazepin; GABA-A-PAM.',
    },
    longDesc: {
      en: 'Intermediate-acting BZD with mainly hepatic glucuronidation (no active metabolites), making it relatively safe in liver disease and the elderly. Used for status epilepticus, severe anxiety, alcohol withdrawal and pre-medication. Side effects: sedation, anterograde amnesia, dependence.',
      de: 'Mittellang wirksames BZD; wird vor allem hepatisch glucuronidiert (keine aktiven Metabolite) und ist daher bei Leberinsuffizienz und Aelteren relativ sicher. Eingesetzt bei Status epilepticus, schwerer Angst, Alkoholentzug und Praemedikation. Nebenwirkungen: Sedierung, anterograde Amnesie, Abhaengigkeit.',
    },
    function: {
      en: 'BZD anxiolytic / anticonvulsant',
      de: 'BZD-Anxiolytikum / Antiepileptikum',
    },
    facts: [
      { en: 'Half-life ~12 h', de: 'Halbwertszeit ~12 h' },
      { en: 'No active metabolites', de: 'Keine aktiven Metabolite' },
      { en: 'First-line for status epilepticus (IV)', de: 'Mittel der Wahl beim Status epilepticus (i.v.)' },
    ],
    pubchemCid: '3958',
  },

  'phenobarbital': {
    id: 'phenobarbital',
    category: 'drug',
    name: { en: 'Phenobarbital', de: 'Phenobarbital' },
    shortDesc: {
      en: 'Long-acting barbiturate; GABA-A allosteric activator.',
      de: 'Lang wirksames Barbiturat; allosterischer GABA-A-Aktivator.',
    },
    longDesc: {
      en: 'One of the oldest antiepileptics. Increases the duration of GABA-A channel opening and at high doses directly activates the receptor — giving a narrower therapeutic window than benzodiazepines. Still widely used for neonatal seizures, status epilepticus and refractory epilepsy in low-resource settings. Side effects: sedation, cognitive slowing, strong CYP induction.',
      de: 'Eines der aeltesten Antiepileptika. Verlaengert die Oeffnungsdauer des GABA-A-Kanals und aktiviert ihn in hoher Dosis direkt — daher engere therapeutische Breite als BZD. Noch breit eingesetzt bei Neugeborenenkraempfen, Status epilepticus und refraktaerer Epilepsie in ressourcenarmen Regionen. Nebenwirkungen: Sedierung, kognitive Verlangsamung, starke CYP-Induktion.',
    },
    function: {
      en: 'Barbiturate antiepileptic',
      de: 'Barbiturat-Antiepileptikum',
    },
    facts: [
      { en: 'Half-life ~80 h', de: 'Halbwertszeit ~80 h' },
      { en: 'Strong CYP enzyme inducer', de: 'Starker CYP-Enzyminduktor' },
      { en: 'WHO Essential Medicine', de: 'WHO-Essential-Medicine' },
    ],
    pubchemCid: '4763',
  },

  'ethanol': {
    id: 'ethanol',
    category: 'drug',
    name: { en: 'Ethanol (Alcohol)', de: 'Ethanol (Alkohol)' },
    shortDesc: {
      en: 'Multi-target CNS depressant; potentiates GABA-A and inhibits NMDA.',
      de: 'CNS-Depressivum mit mehreren Zielen; potenziert GABA-A, hemmt NMDA.',
    },
    longDesc: {
      en: 'Small amphiphilic molecule with no single receptor: it potentiates GABA-A and glycine receptors, inhibits NMDA receptors, modulates voltage-gated channels and increases mesolimbic dopamine. Acute effects range from disinhibition to coma; chronic use causes dependence, hepatotoxicity, Wernicke-Korsakoff syndrome and increased cancer risk.',
      de: 'Kleines amphiphiles Molekuel ohne klaren Einzelrezeptor: potenziert GABA-A und Glycinrezeptoren, hemmt NMDA-Rezeptoren, moduliert spannungsabhaengige Kanaele und erhoeht mesolimbisches Dopamin. Akut von Enthemmung bis Koma; chronisch Abhaengigkeit, Hepatotoxizitaet, Wernicke-Korsakow-Syndrom und Krebsrisiko.',
    },
    function: {
      en: 'CNS depressant (multiple targets)',
      de: 'CNS-Depressivum (mehrere Targets)',
    },
    facts: [
      { en: 'Zero-order kinetics above ~0.1 g/L', de: 'Kinetik 0. Ordnung ueber ~0.1 g/L' },
      { en: 'Metabolism: ADH → acetaldehyde → ALDH', de: 'Abbau: ADH → Acetaldehyd → ALDH' },
      { en: 'WHO Group 1 carcinogen', de: 'WHO-Gruppe-1-Karzinogen' },
    ],
    pubchemCid: '702',
  },

  'propofol': {
    id: 'propofol',
    category: 'drug',
    name: { en: 'Propofol', de: 'Propofol' },
    shortDesc: {
      en: 'IV general anaesthetic; potent GABA-A potentiator.',
      de: 'I.v.-Allgemeinanaesthetikum; potenter GABA-A-Potentiator.',
    },
    longDesc: {
      en: 'Highly lipophilic phenol formulated as an emulsion. Potentiates GABA-A receptors and at higher concentrations directly activates them. Workhorse of induction and TIVA anaesthesia and ICU sedation, prized for fast onset and rapid recovery. Side effects: dose-dependent hypotension, apnoea, injection pain; rare propofol-infusion syndrome.',
      de: 'Hochlipophiles Phenol, formuliert als Emulsion. Potenziert GABA-A-Rezeptoren und aktiviert sie bei hoeheren Konzentrationen direkt. Standard zur Narkoseeinleitung, TIVA und ITS-Sedierung; geschaetzt fuer raschen Wirkungseintritt und schnelles Erwachen. Nebenwirkungen: dosisabhaengige Hypotonie, Apnoe, Injektionsschmerz; selten Propofol-Infusionssyndrom.',
    },
    function: {
      en: 'IV general anaesthetic (GABA-A)',
      de: 'I.v.-Allgemeinanaesthetikum (GABA-A)',
    },
    facts: [
      { en: 'Onset within ~30 s', de: 'Wirkungseintritt in ~30 s' },
      { en: 'Lipid emulsion (egg + soy)', de: 'Lipidemulsion (Ei + Soja)' },
      { en: 'Propofol-infusion syndrome (rare)', de: 'Propofol-Infusionssyndrom (selten)' },
    ],
    pubchemCid: '4943',
  },

  'baclofen': {
    id: 'baclofen',
    category: 'drug',
    name: { en: 'Baclofen', de: 'Baclofen' },
    shortDesc: {
      en: 'GABA-B receptor agonist; antispastic.',
      de: 'GABA-B-Rezeptoragonist; Antispastikum.',
    },
    longDesc: {
      en: 'Lipophilic GABA analogue that activates metabotropic GABA-B receptors, reducing excitatory neurotransmitter release at spinal interneurons. Used for spasticity in multiple sclerosis, spinal cord injury and cerebral palsy, often delivered intrathecally for severe cases. Off-label trials in alcohol use disorder. Abrupt withdrawal can cause seizures and hyperthermia.',
      de: 'Lipophiles GABA-Analogon, das metabotrope GABA-B-Rezeptoren aktiviert und die Freisetzung erregender Neurotransmitter an spinalen Interneuronen reduziert. Eingesetzt bei Spastik bei Multipler Sklerose, Querschnittlaesion und Zerebralparese, in schweren Faellen intrathekal. Off-Label-Studien bei Alkoholabhaengigkeit. Abruptes Absetzen kann Krampfanfaelle und Hyperthermie ausloesen.',
    },
    function: {
      en: 'GABA-B agonist (antispastic)',
      de: 'GABA-B-Agonist (Antispastikum)',
    },
    facts: [
      { en: 'Half-life ~3–4 h', de: 'Halbwertszeit ~3–4 h' },
      { en: 'Available intrathecally for severe spasticity', de: 'Intrathekal bei schwerer Spastik verfuegbar' },
      { en: 'Withdrawal seizures if stopped abruptly', de: 'Entzugskraempfe bei abruptem Absetzen' },
    ],
    pubchemCid: '2284',
  },

  'gabapentin': {
    id: 'gabapentin',
    category: 'drug',
    name: { en: 'Gabapentin', de: 'Gabapentin' },
    shortDesc: {
      en: 'Binds the α2δ subunit of voltage-gated Ca²⁺ channels.',
      de: 'Bindet die α2δ-Untereinheit spannungsabhaengiger Ca²⁺-Kanaele.',
    },
    longDesc: {
      en: 'Despite its name, gabapentin does not bind GABA receptors. It binds the α2δ subunit of presynaptic Cav2 channels and reduces excitatory transmitter release. Approved for partial seizures and post-herpetic neuralgia, widely used off-label for neuropathic pain, anxiety and restless legs. Side effects: sedation, dizziness, weight gain.',
      de: 'Trotz des Namens bindet Gabapentin keine GABA-Rezeptoren. Es bindet die α2δ-Untereinheit praesynaptischer Cav2-Kanaele und reduziert die Freisetzung exzitatorischer Transmitter. Zugelassen bei fokalen Anfaellen und postherpetischer Neuralgie, breit off-label bei neuropathischem Schmerz, Angst und Restless-Legs eingesetzt. Nebenwirkungen: Sedierung, Schwindel, Gewichtszunahme.',
    },
    function: {
      en: 'α2δ Cav modulator (antiepileptic, analgesic)',
      de: 'α2δ-Cav-Modulator (Antiepileptikum, Analgetikum)',
    },
    facts: [
      { en: 'Half-life ~5–7 h', de: 'Halbwertszeit ~5–7 h' },
      { en: 'Renally excreted unchanged', de: 'Renal unveraendert ausgeschieden' },
      { en: 'Saturable absorption (LAT1)', de: 'Saturierbare Resorption (LAT1)' },
    ],
    pubchemCid: '3446',
  },

  // ========================== NMDA-active / dissociatives / anaesthetics ==========================
  'ketamine': {
    id: 'ketamine',
    category: 'drug',
    name: { en: 'Ketamine (dissociative anaesthetic)', de: 'Ketamin (dissoziatives Anaesthetikum)' },
    shortDesc: {
      en: 'Non-competitive NMDA channel blocker; dissociative anaesthetic.',
      de: 'Nicht-kompetitiver NMDA-Kanalblocker; dissoziatives Anaesthetikum.',
    },
    longDesc: {
      en: 'Use-dependent open-channel blocker of NMDA receptors that produces dissociation, analgesia and anaesthesia while preserving airway reflexes and cardiovascular tone. Used in trauma, paediatric and field anaesthesia and as an analgesic adjunct. See "ketamine-as-antidepressant" for low-dose psychiatric use. Side effects: emergence reactions, hypertension, cystitis with chronic abuse.',
      de: 'Gebrauchsabhaengiger Offen-Kanal-Blocker des NMDA-Rezeptors; erzeugt Dissoziation, Analgesie und Anaesthesie, schont aber Atemwegsreflexe und Kreislauftonus. Eingesetzt in Trauma-, Kinder- und praeklinischer Anaesthesie sowie als Analgetikum-Add-on. Siehe „ketamine-as-antidepressant" fuer psychiatrische Niedrigdosis-Anwendung. Nebenwirkungen: Aufwachreaktionen, Hypertonie, Zystitis bei chronischem Missbrauch.',
    },
    function: {
      en: 'NMDA channel blocker (dissociative anaesthetic)',
      de: 'NMDA-Kanalblocker (dissoziatives Anaesthetikum)',
    },
    facts: [
      { en: 'Active S-enantiomer = esketamine', de: 'Aktives S-Enantiomer = Esketamin' },
      { en: 'Preserves airway reflexes', de: 'Schont Atemwegsreflexe' },
      { en: 'WHO Essential Medicine', de: 'WHO-Essential-Medicine' },
    ],
    pubchemCid: '3821',
  },

  'pcp': {
    id: 'pcp',
    category: 'drug',
    name: { en: 'Phencyclidine (PCP)', de: 'Phencyclidin (PCP)' },
    shortDesc: {
      en: 'Non-competitive NMDA channel blocker; dissociative.',
      de: 'Nicht-kompetitiver NMDA-Kanalblocker; Dissoziativum.',
    },
    longDesc: {
      en: 'Originally developed as an anaesthetic ("Sernyl") but withdrawn because of severe emergence delirium. Blocks NMDA receptor channels and also interacts with sigma and dopamine systems, producing dissociation, hallucination and behavioural disinhibition. Recreational use is associated with violent psychosis, hyperthermia and rhabdomyolysis.',
      de: 'Urspruenglich als Anaesthetikum („Sernyl") entwickelt, wegen schweren Aufwachdelirs zurueckgezogen. Blockiert NMDA-Rezeptorkanaele und interagiert mit Sigma- und Dopamin-Systemen; Folge sind Dissoziation, Halluzinationen und Verhaltensenthemmung. Konsum ist mit aggressiven Psychosen, Hyperthermie und Rhabdomyolyse assoziiert.',
    },
    function: {
      en: 'NMDA channel blocker (dissociative)',
      de: 'NMDA-Kanalblocker (Dissoziativum)',
    },
    facts: [
      { en: 'Half-life ~7–46 h', de: 'Halbwertszeit ~7–46 h' },
      { en: 'Withdrawn from human use', de: 'Aus humanmedizinischer Anwendung zurueckgezogen' },
      { en: 'Model substance for schizophrenia research', de: 'Modellsubstanz der Schizophrenie-Forschung' },
    ],
    pubchemCid: '6468',
  },

  'dxm': {
    id: 'dxm',
    category: 'drug',
    name: { en: 'Dextromethorphan (DXM)', de: 'Dextromethorphan (DXM)' },
    shortDesc: {
      en: 'Cough suppressant; NMDA antagonist at high doses.',
      de: 'Hustenstiller; NMDA-Antagonist in hohen Dosen.',
    },
    longDesc: {
      en: 'Synthetic morphinan used at antitussive doses for its central cough-suppressing action via sigma-1 and NMDA modulation. At supratherapeutic doses it produces dissociative, ketamine-like effects and is misused recreationally. Combined with bupropion (Auvelity) for major depression. Risks at high dose: serotonin syndrome with SSRIs/MAOIs, tachycardia, psychosis.',
      de: 'Synthetisches Morphinan, in antitussiver Dosis hustenstillend wirksam ueber Sigma-1- und NMDA-Modulation. In ueberhoeheter Dosis dissoziative, ketaminartige Effekte und Missbrauchspotenzial. Mit Bupropion kombiniert (Auvelity) zur Behandlung der Major Depression. Risiken bei Hochdosis: Serotoninsyndrom mit SSRIs/MAOIs, Tachykardie, Psychose.',
    },
    function: {
      en: 'NMDA antagonist + cough suppressant',
      de: 'NMDA-Antagonist + Hustenstiller',
    },
    facts: [
      { en: 'Metabolised by CYP2D6 to dextrorphan', de: 'Abbau ueber CYP2D6 zu Dextrorphan' },
      { en: 'Auvelity (DXM + bupropion) FDA-approved 2022', de: 'Auvelity (DXM + Bupropion) FDA-zugelassen 2022' },
      { en: 'No mu-opioid activity at therapeutic doses', de: 'Keine mu-Opioid-Wirkung in therapeutischer Dosis' },
    ],
    pubchemCid: '5360696',
  },

  'memantine': {
    id: 'memantine',
    category: 'drug',
    name: { en: 'Memantine', de: 'Memantin' },
    shortDesc: {
      en: 'Low-affinity, voltage-dependent NMDA channel blocker.',
      de: 'Niedrigaffiner, spannungsabhaengiger NMDA-Kanalblocker.',
    },
    longDesc: {
      en: 'Adamantane derivative that blocks NMDA receptors with fast off-kinetics, sparing physiological synaptic activity while damping pathological tonic Ca²⁺ influx. Approved for moderate-to-severe Alzheimers disease, often combined with donepezil. Generally well tolerated; main side effects are dizziness, headache and confusion.',
      de: 'Adamantan-Derivat, das NMDA-Rezeptoren mit schneller Ablaufkinetik blockiert; physiologische synaptische Aktivitaet bleibt erhalten, pathologischer tonischer Ca²⁺-Einstrom wird gedaempft. Zugelassen bei mittelschwerer bis schwerer Alzheimer-Demenz, haeufig in Kombination mit Donepezil. Meist gut vertraeglich; Hauptnebenwirkungen Schwindel, Kopfschmerz, Verwirrung.',
    },
    function: {
      en: 'NMDA channel blocker (Alzheimer adjunct)',
      de: 'NMDA-Kanalblocker (Alzheimer-Add-on)',
    },
    facts: [
      { en: 'Half-life ~60–80 h', de: 'Halbwertszeit ~60–80 h' },
      { en: 'Approved for moderate-severe AD', de: 'Zugelassen bei mittelschwerer bis schwerer AD' },
      { en: 'Renally excreted largely unchanged', de: 'Ueberwiegend unveraendert renal ausgeschieden' },
    ],
    pubchemCid: '4054',
  },

  'lidocaine': {
    id: 'lidocaine',
    category: 'drug',
    name: { en: 'Lidocaine', de: 'Lidocain' },
    shortDesc: {
      en: 'Local anaesthetic; voltage-gated Na⁺ channel blocker.',
      de: 'Lokalanaesthetikum; spannungsabhaengiger Na⁺-Kanal-Blocker.',
    },
    longDesc: {
      en: 'Amino-amide local anaesthetic that binds the inner pore of voltage-gated Nav channels in their inactivated state, preventing action-potential propagation. Used for infiltration, regional and topical anaesthesia and as an antiarrhythmic for ventricular arrhythmias. Toxicity: CNS excitation then depression, seizures, cardiac arrest at high plasma levels.',
      de: 'Aminoamid-Lokalanaesthetikum, das die Innenpore spannungsabhaengiger Nav-Kanaele im inaktivierten Zustand bindet und die Aktionspotenzialfortleitung verhindert. Eingesetzt zur Infiltrations-, Regional- und Oberflaechenanaesthesie sowie als Antiarrhythmikum bei ventrikulaeren Rhythmusstoerungen. Toxizitaet: ZNS-Erregung mit nachfolgender Depression, Krampfanfaelle, Herzstillstand bei hohen Plasmaspiegeln.',
    },
    function: {
      en: 'Nav blocker (local anaesthetic)',
      de: 'Nav-Blocker (Lokalanaesthetikum)',
    },
    facts: [
      { en: 'Half-life ~1.5–2 h', de: 'Halbwertszeit ~1.5–2 h' },
      { en: 'Class IB antiarrhythmic', de: 'Klasse-IB-Antiarrhythmikum' },
      { en: 'WHO Essential Medicine', de: 'WHO-Essential-Medicine' },
    ],
    pubchemCid: '3676',
  },

  'tetrodotoxin': {
    id: 'tetrodotoxin',
    category: 'drug',
    name: { en: 'Tetrodotoxin (TTX)', de: 'Tetrodotoxin (TTX)' },
    shortDesc: {
      en: 'Highly selective external Nav channel blocker.',
      de: 'Hochselektiver externer Nav-Kanal-Blocker.',
    },
    longDesc: {
      en: 'Guanidinium toxin from puffer fish ("fugu") and other organisms harbouring symbiotic bacteria. Binds the extracellular vestibule of voltage-gated Na⁺ channels with sub-nanomolar potency, abolishing action potentials. A standard tool in electrophysiology and a paradigmatic Nav probe. Human poisoning causes paralysis and respiratory failure; no antidote.',
      de: 'Guanidinium-Toxin aus Kugelfischen („Fugu") und anderen Organismen mit symbiotischen Bakterien. Bindet mit subnanomolarer Potenz das extrazellulaere Vestibul spannungsabhaengiger Na⁺-Kanaele und unterdrueckt Aktionspotenziale. Standardwerkzeug in der Elektrophysiologie und Modellsubstanz fuer Nav. Vergiftung beim Menschen verursacht Laehmung und Atemversagen; kein Antidot.',
    },
    function: {
      en: 'Selective Nav blocker (research/toxin)',
      de: 'Selektiver Nav-Blocker (Forschung/Toxin)',
    },
    facts: [
      { en: 'IC50 ~1 nM at sensitive Nav', de: 'IC50 ~1 nM an sensitiven Nav' },
      { en: 'Source: pufferfish + symbiotic bacteria', de: 'Quelle: Kugelfisch + symbiotische Bakterien' },
      { en: 'No antidote; supportive care', de: 'Kein Antidot; supportive Therapie' },
    ],
    pubchemCid: '11174599',
  },

  'riluzole': {
    id: 'riluzole',
    category: 'drug',
    name: { en: 'Riluzole', de: 'Riluzol' },
    shortDesc: {
      en: 'Nav inhibitor and glutamate-release suppressor; ALS therapy.',
      de: 'Nav-Hemmer und Glutamat-Freisetzungsblocker; ALS-Therapie.',
    },
    longDesc: {
      en: 'Benzothiazole that inhibits persistent Na⁺ currents, reduces presynaptic glutamate release and potentiates glutamate uptake. Approved for amyotrophic lateral sclerosis (ALS), where it modestly extends survival by reducing excitotoxic motor-neuron damage. Main side effects are nausea, asthenia and elevated liver enzymes (monitoring required).',
      de: 'Benzothiazol, das persistierende Na⁺-Stroeme hemmt, die praesynaptische Glutamat-Freisetzung reduziert und die Glutamat-Aufnahme verstaerkt. Zugelassen bei amyotropher Lateralsklerose (ALS), bei der es das Ueberleben durch Reduktion exzitotoxischer Motoneuron-Schaedigung leicht verlaengert. Hauptnebenwirkungen: Uebelkeit, Asthenie und Leberenzymerhoehung (Kontrollen erforderlich).',
    },
    function: {
      en: 'Nav inhibitor + glutamate suppressor (ALS)',
      de: 'Nav-Hemmer + Glutamat-Suppressor (ALS)',
    },
    facts: [
      { en: 'Half-life ~12 h', de: 'Halbwertszeit ~12 h' },
      { en: 'Adds ~3 months median survival in ALS', de: 'Verlaengert mediane ALS-Ueberlebenszeit um ~3 Monate' },
      { en: 'Hepatotoxicity monitoring required', de: 'Lebertoxizitaets-Kontrollen erforderlich' },
    ],
    pubchemCid: '5070',
  },

  // ========================== Cholinergic ==========================
  'nicotine': {
    id: 'nicotine',
    category: 'drug',
    name: { en: 'Nicotine', de: 'Nikotin' },
    shortDesc: {
      en: 'Selective nicotinic acetylcholine receptor (nAChR) agonist.',
      de: 'Selektiver Agonist nikotinischer Acetylcholinrezeptoren (nAChR).',
    },
    longDesc: {
      en: 'Pyridine alkaloid from Nicotiana tabacum that activates nAChRs, particularly the α4β2 subtype in CNS reward circuits, releasing dopamine in the nucleus accumbens. Highly addictive when delivered rapidly via inhalation. Therapeutic use is limited to smoking cessation (patches, gum, lozenges) where tobacco-related harms are reduced.',
      de: 'Pyridin-Alkaloid aus Nicotiana tabacum, aktiviert nAChRs, besonders den α4β2-Subtyp in zerebralen Belohnungsschaltkreisen, und setzt Dopamin im Nucleus accumbens frei. Bei schneller Inhalation hochsuchtinduzierend. Therapeutisch nur zur Raucherentwoehnung (Pflaster, Kaugummi, Lutschtabletten) eingesetzt, wo Tabakschaeden reduziert werden.',
    },
    function: {
      en: 'nAChR agonist',
      de: 'nAChR-Agonist',
    },
    facts: [
      { en: 'Half-life ~2 h', de: 'Halbwertszeit ~2 h' },
      { en: 'LD50 likely ~0.5–1 g (oral, adult)', de: 'LD50 vermutlich ~0.5–1 g (oral, erwachsen)' },
      { en: 'Strongly addictive when inhaled', de: 'Stark suchterzeugend bei Inhalation' },
    ],
    pubchemCid: '89594',
  },

  'donepezil': {
    id: 'donepezil',
    category: 'drug',
    name: { en: 'Donepezil', de: 'Donepezil' },
    shortDesc: {
      en: 'Reversible acetylcholinesterase inhibitor; Alzheimers disease.',
      de: 'Reversibler Acetylcholinesterase-Hemmer; Morbus Alzheimer.',
    },
    longDesc: {
      en: 'Piperidine derivative that reversibly inhibits AChE in the synaptic cleft, raising acetylcholine in cortical and hippocampal circuits depleted in Alzheimers disease. Provides modest, symptomatic improvement of cognition and daily function. Side effects: nausea, diarrhoea, vivid dreams, bradycardia, syncope.',
      de: 'Piperidin-Derivat, hemmt reversibel die AChE im synaptischen Spalt und erhoeht Acetylcholin in den bei Alzheimer geschaedigten kortikalen und hippokampalen Schaltkreisen. Bewirkt moderate, symptomatische Besserung von Kognition und Alltagsfunktion. Nebenwirkungen: Uebelkeit, Diarrhoe, lebhafte Traeume, Bradykardie, Synkopen.',
    },
    function: {
      en: 'AChE inhibitor (Alzheimers)',
      de: 'AChE-Hemmer (Alzheimer)',
    },
    facts: [
      { en: 'Half-life ~70 h', de: 'Halbwertszeit ~70 h' },
      { en: 'Highly selective for AChE over BChE', de: 'Hochselektiv fuer AChE gegenueber BChE' },
      { en: 'FDA-approved 1996', de: 'FDA-Zulassung 1996' },
    ],
    pubchemCid: '3152',
  },

  'rivastigmine': {
    id: 'rivastigmine',
    category: 'drug',
    name: { en: 'Rivastigmine', de: 'Rivastigmin' },
    shortDesc: {
      en: 'Pseudo-irreversible inhibitor of AChE and BChE.',
      de: 'Pseudo-irreversibler Hemmer von AChE und BChE.',
    },
    longDesc: {
      en: 'Carbamate that carbamoylates the active-site serine of AChE and BChE, giving extended action ("pseudo-irreversible"). Approved for Alzheimers disease and Parkinsons disease dementia, available orally and as a transdermal patch. Side effects: nausea, vomiting, weight loss; transdermal route reduces GI side effects.',
      de: 'Carbamat, das das aktive Zentrum (Serin) von AChE und BChE carbamoyliert und so verlaengert wirkt („pseudo-irreversibel"). Zugelassen bei Alzheimer und Parkinson-Demenz, oral und als transdermales Pflaster. Nebenwirkungen: Uebelkeit, Erbrechen, Gewichtsverlust; transdermal weniger GI-Nebenwirkungen.',
    },
    function: {
      en: 'AChE + BChE inhibitor',
      de: 'AChE- und BChE-Hemmer',
    },
    facts: [
      { en: 'Half-life ~1.5 h (effect lasts ~10 h)', de: 'Halbwertszeit ~1.5 h (Wirkung ~10 h)' },
      { en: 'Available as transdermal patch', de: 'Auch als transdermales Pflaster' },
      { en: 'Approved for Parkinson dementia', de: 'Zugelassen bei Parkinson-Demenz' },
    ],
    pubchemCid: '77991',
  },

  'galantamine': {
    id: 'galantamine',
    category: 'drug',
    name: { en: 'Galantamine', de: 'Galantamin' },
    shortDesc: {
      en: 'AChE inhibitor + nicotinic receptor PAM.',
      de: 'AChE-Hemmer + nikotinischer Rezeptor-PAM.',
    },
    longDesc: {
      en: 'Alkaloid originally isolated from snowdrop (Galanthus) bulbs. Combines reversible AChE inhibition with positive allosteric modulation of nAChRs, theoretically enhancing remaining cholinergic transmission. Approved for mild-to-moderate Alzheimers disease. Side effects: nausea, vomiting, dizziness, vivid dreams.',
      de: 'Alkaloid, urspruenglich aus Schneegloeckchen (Galanthus) gewonnen. Verbindet reversible AChE-Hemmung mit positiver allosterischer Modulation von nAChRs, was die verbliebene cholinerge Uebertragung theoretisch verstaerkt. Zugelassen bei leichter bis mittelschwerer Alzheimer-Demenz. Nebenwirkungen: Uebelkeit, Erbrechen, Schwindel, lebhafte Traeume.',
    },
    function: {
      en: 'AChE inhibitor + nAChR PAM',
      de: 'AChE-Hemmer + nAChR-PAM',
    },
    facts: [
      { en: 'Half-life ~7 h', de: 'Halbwertszeit ~7 h' },
      { en: 'Originally from snowdrop bulbs', de: 'Urspruenglich aus Schneegloeckchen-Zwiebeln' },
      { en: 'PAM at α7 and α4β2 nAChR', de: 'PAM an α7- und α4β2-nAChR' },
    ],
    pubchemCid: '9651',
  },

  'atropine': {
    id: 'atropine',
    category: 'drug',
    name: { en: 'Atropine', de: 'Atropin' },
    shortDesc: {
      en: 'Non-selective muscarinic acetylcholine receptor antagonist.',
      de: 'Nicht-selektiver Antagonist muskarinischer Acetylcholinrezeptoren.',
    },
    longDesc: {
      en: 'Tropane alkaloid from Atropa belladonna and other Solanaceae. Competitively blocks muscarinic M1–M5 receptors, causing tachycardia, mydriasis, dry mouth, decreased GI motility and CNS excitation at high doses. Used for symptomatic bradycardia, organophosphate poisoning, pre-anaesthetic secretion control and ophthalmic dilation.',
      de: 'Tropan-Alkaloid aus Atropa belladonna und anderen Solanaceen. Blockiert kompetitiv M1–M5; Folge sind Tachykardie, Mydriasis, Mundtrockenheit, verringerte GI-Motilitaet und in hoher Dosis ZNS-Erregung. Eingesetzt bei symptomatischer Bradykardie, Organophosphat-Vergiftung, Sekretreduktion vor Narkose und ophthalmologischer Mydriasis.',
    },
    function: {
      en: 'Muscarinic antagonist',
      de: 'Muskarin-Antagonist',
    },
    facts: [
      { en: 'Half-life ~2 h', de: 'Halbwertszeit ~2 h' },
      { en: 'Antidote in OP/nerve-agent poisoning', de: 'Antidot bei OP-/Nervengift-Vergiftung' },
      { en: 'WHO Essential Medicine', de: 'WHO-Essential-Medicine' },
    ],
    pubchemCid: '174174',
  },

  'scopolamine': {
    id: 'scopolamine',
    category: 'drug',
    name: { en: 'Scopolamine', de: 'Scopolamin' },
    shortDesc: {
      en: 'Muscarinic antagonist; antiemetic for motion sickness.',
      de: 'Muskarin-Antagonist; Antiemetikum bei Reisekrankheit.',
    },
    longDesc: {
      en: 'Tropane alkaloid related to atropine but with greater CNS penetration; produces marked sedation, amnesia and antiemetic effects. Most often used as a transdermal patch behind the ear for motion sickness and post-operative nausea. Side effects: dry mouth, blurred vision, confusion (especially in the elderly), urinary retention.',
      de: 'Tropan-Alkaloid, verwandt mit Atropin, mit staerkerer ZNS-Penetration; ausgepraegte Sedierung, Amnesie und antiemetische Wirkung. Haeufig als transdermales Pflaster hinter dem Ohr bei Reisekrankheit und postoperativer Uebelkeit. Nebenwirkungen: Mundtrockenheit, verschwommenes Sehen, Verwirrtheit (v.a. bei Aelteren), Harnverhalt.',
    },
    function: {
      en: 'Muscarinic antagonist (antiemetic)',
      de: 'Muskarin-Antagonist (Antiemetikum)',
    },
    facts: [
      { en: 'Strong CNS penetration', de: 'Starke ZNS-Penetration' },
      { en: 'Transdermal patch ~3 days', de: 'Transdermales Pflaster ~3 Tage Wirkdauer' },
      { en: 'Investigated as rapid-acting antidepressant', de: 'Untersucht als schnell wirksames Antidepressivum' },
    ],
    pubchemCid: '5184',
  },

  'botulinum-toxin-a': {
    id: 'botulinum-toxin-a',
    category: 'drug',
    name: { en: 'Botulinum toxin A', de: 'Botulinumtoxin A' },
    shortDesc: {
      en: 'Cleaves SNAP-25; blocks acetylcholine release at the NMJ.',
      de: 'Spaltet SNAP-25; blockiert Acetylcholin-Freisetzung an der NMJ.',
    },
    longDesc: {
      en: 'Bacterial protease from Clostridium botulinum. The light chain is a zinc metalloprotease that cleaves SNAP-25, disabling SNARE-mediated synaptic vesicle fusion at cholinergic nerve terminals. Therapeutically used for dystonia, spasticity, chronic migraine, hyperhidrosis and cosmetic muscle relaxation. Overdose causes flaccid paralysis (botulism).',
      de: 'Bakterielle Protease aus Clostridium botulinum. Die leichte Kette ist eine Zink-Metalloprotease, die SNAP-25 spaltet und so die SNARE-vermittelte Vesikelfusion an cholinergen Nervenendigungen unterbindet. Therapeutisch bei Dystonie, Spastik, chronischer Migraene, Hyperhidrose und kosmetischer Muskelrelaxierung. Ueberdosierung erzeugt schlaffe Laehmung (Botulismus).',
    },
    function: {
      en: 'SNAP-25 protease (blocks ACh release)',
      de: 'SNAP-25-Protease (blockiert ACh-Freisetzung)',
    },
    facts: [
      { en: 'One of the most acutely toxic substances known', de: 'Eines der akut toxischsten bekannten Stoffe' },
      { en: 'Effect lasts ~3 months', de: 'Wirkungsdauer ~3 Monate' },
      { en: 'Brand name Botox', de: 'Markenname Botox' },
    ],
  },

  'organophosphate-sarin': {
    id: 'organophosphate-sarin',
    category: 'drug',
    name: { en: 'Sarin (organophosphate)', de: 'Sarin (Organophosphat)' },
    shortDesc: {
      en: 'Irreversible AChE inhibitor; nerve agent.',
      de: 'Irreversibler AChE-Hemmer; Nervengift.',
    },
    longDesc: {
      en: 'Volatile organophosphate that phosphorylates the active-site serine of acetylcholinesterase, causing toxic ACh accumulation at muscarinic and nicotinic synapses. Symptoms (SLUDGE / DUMBELS): salivation, lacrimation, urination, defaecation, GI cramps, miosis, bronchospasm, fasciculation, seizures, respiratory failure. Treatment: atropine + pralidoxime; classified as a chemical weapon.',
      de: 'Fluechtiges Organophosphat, das das aktive Zentrum (Serin) der Acetylcholinesterase phosphoryliert und an muskarinischen und nikotinischen Synapsen toxische ACh-Anreicherung erzeugt. Symptome (SLUDGE / DUMBELS): Speichelfluss, Traenen, Miktion, Defaekation, GI-Kraempfe, Miosis, Bronchospasmus, Faszikulationen, Krampfanfaelle, Atemversagen. Therapie: Atropin + Pralidoxim; als chemische Waffe eingestuft.',
    },
    function: {
      en: 'Irreversible AChE inhibitor (nerve agent)',
      de: 'Irreversibler AChE-Hemmer (Nervengift)',
    },
    facts: [
      { en: 'Schedule 1 chemical weapon (CWC)', de: 'Schedule-1-Chemiewaffe (CWC)' },
      { en: 'Antidote: atropine + pralidoxime', de: 'Antidot: Atropin + Pralidoxim' },
      { en: 'Aging makes inhibition irreversible', de: 'Aging macht die Hemmung irreversibel' },
    ],
  },

  // ========================== Opioids ==========================
  'morphine': {
    id: 'morphine',
    category: 'drug',
    name: { en: 'Morphine', de: 'Morphin' },
    shortDesc: {
      en: 'Prototypical full mu-opioid receptor agonist.',
      de: 'Prototypischer voller mu-Opioid-Rezeptor-Agonist.',
    },
    longDesc: {
      en: 'Phenanthrene alkaloid from Papaver somniferum, the reference opioid analgesic. Activates Gi-coupled mu-opioid receptors, decreasing neuronal excitability in pain-modulating circuits. Used for severe acute and chronic pain (e.g. cancer). Side effects: respiratory depression, constipation, nausea, miosis, tolerance and dependence.',
      de: 'Phenanthren-Alkaloid aus Papaver somniferum, das Referenz-Opioid-Analgetikum. Aktiviert Gi-gekoppelte mu-Opioid-Rezeptoren und senkt die Erregbarkeit in schmerzmodulierenden Schaltkreisen. Eingesetzt bei starken akuten und chronischen Schmerzen (z.B. Tumorschmerz). Nebenwirkungen: Atemdepression, Obstipation, Uebelkeit, Miosis, Toleranz und Abhaengigkeit.',
    },
    function: {
      en: 'mu-opioid agonist (analgesic)',
      de: 'mu-Opioid-Agonist (Analgetikum)',
    },
    facts: [
      { en: 'Half-life ~2–3 h', de: 'Halbwertszeit ~2–3 h' },
      { en: 'Active metabolite: M6G', de: 'Aktiver Metabolit: M6G' },
      { en: 'WHO Essential Medicine', de: 'WHO-Essential-Medicine' },
    ],
    pubchemCid: '5288826',
  },

  'fentanyl': {
    id: 'fentanyl',
    category: 'drug',
    name: { en: 'Fentanyl', de: 'Fentanyl' },
    shortDesc: {
      en: 'High-potency synthetic mu-opioid agonist.',
      de: 'Hochpotenter synthetischer mu-Opioid-Agonist.',
    },
    longDesc: {
      en: 'Synthetic phenylpiperidine ~50–100x more potent than morphine, with rapid onset due to high lipophilicity. Used in anaesthesia, severe acute pain and as transdermal patches for chronic cancer pain. Illicit fentanyl is the dominant driver of fatal overdoses in the US opioid crisis because milligram quantities can be lethal.',
      de: 'Synthetisches Phenylpiperidin, ~50–100x potenter als Morphin, mit raschem Wirkungseintritt durch hohe Lipophilie. Eingesetzt in Anaesthesie, bei starken akuten Schmerzen und als transdermales Pflaster bei chronischem Tumorschmerz. Illegales Fentanyl ist Haupttreiber toedlicher Ueberdosierungen in der US-Opioidkrise, da bereits Milligrammmengen letal sind.',
    },
    function: {
      en: 'High-potency mu-opioid agonist',
      de: 'Hochpotenter mu-Opioid-Agonist',
    },
    facts: [
      { en: '~50–100x potency of morphine', de: '~50–100x Potenz von Morphin' },
      { en: 'Half-life ~3–7 h', de: 'Halbwertszeit ~3–7 h' },
      { en: 'Driver of US overdose epidemic', de: 'Treiber der US-Ueberdosis-Epidemie' },
    ],
    pubchemCid: '3345',
  },

  'naloxone': {
    id: 'naloxone',
    category: 'drug',
    name: { en: 'Naloxone (Narcan)', de: 'Naloxon (Narcan)' },
    shortDesc: {
      en: 'Competitive mu-opioid receptor antagonist; overdose reversal.',
      de: 'Kompetitiver mu-Opioid-Antagonist; Ueberdosis-Antagonist.',
    },
    longDesc: {
      en: 'High-affinity competitive antagonist at mu-opioid receptors (with weaker action at kappa and delta). Reverses life-threatening opioid-induced respiratory depression within minutes when given IV, IM or intranasally. Short half-life can cause re-narcotisation if a long-acting opioid is responsible — repeat dosing may be required. Few intrinsic effects beyond opioid withdrawal.',
      de: 'Hochaffiner kompetitiver Antagonist am mu-Opioid-Rezeptor (mit schwaecherer Wirkung an kappa und delta). Hebt lebensbedrohliche opioidinduzierte Atemdepression binnen Minuten auf (i.v., i.m., intranasal). Kurze Halbwertszeit kann Re-Narkotisierung bei langwirksamen Opioiden bedingen — ggf. Nachdosierung. Eigene Wirkungen abgesehen vom Opioidentzug minimal.',
    },
    function: {
      en: 'mu-opioid antagonist (overdose reversal)',
      de: 'mu-Opioid-Antagonist (Ueberdosis-Antagonist)',
    },
    facts: [
      { en: 'Half-life ~1–1.5 h', de: 'Halbwertszeit ~1–1.5 h' },
      { en: 'Intranasal Narcan available OTC (US)', de: 'Intranasales Narcan in den USA OTC erhaeltlich' },
      { en: 'No abuse potential', de: 'Kein Suchtpotenzial' },
    ],
    pubchemCid: '5284596',
  },

  'methadone': {
    id: 'methadone',
    category: 'drug',
    name: { en: 'Methadone', de: 'Methadon' },
    shortDesc: {
      en: 'Long-acting mu-opioid agonist with NMDA antagonism.',
      de: 'Lang wirksamer mu-Opioid-Agonist mit NMDA-Antagonismus.',
    },
    longDesc: {
      en: 'Synthetic opioid with full mu-receptor agonism plus weak NMDA antagonism, the latter possibly contributing to its efficacy in neuropathic pain and tolerance reversal. Cornerstone of opioid agonist therapy ("substitution") for opioid use disorder thanks to its long half-life. Risks: QT prolongation, accumulation, respiratory depression at induction.',
      de: 'Synthetisches Opioid mit voller mu-Rezeptor-Aktivitaet plus schwacher NMDA-Antagonisierung; Letzteres traegt vermutlich zur Wirksamkeit bei neuropathischen Schmerzen und zur Toleranzumkehr bei. Saeule der Substitutionstherapie bei Opioidabhaengigkeit dank langer Halbwertszeit. Risiken: QT-Verlaengerung, Kumulation, Atemdepression in der Einstellungsphase.',
    },
    function: {
      en: 'Long-acting mu-opioid agonist',
      de: 'Lang wirksamer mu-Opioid-Agonist',
    },
    facts: [
      { en: 'Half-life ~24–36 h', de: 'Halbwertszeit ~24–36 h' },
      { en: 'QT prolongation risk', de: 'QT-Verlaengerungs-Risiko' },
      { en: 'WHO Essential Medicine', de: 'WHO-Essential-Medicine' },
    ],
    pubchemCid: '4095',
  },

  // ========================== Cannabinoids ==========================
  'thc': {
    id: 'thc',
    category: 'drug',
    name: { en: 'THC (Δ⁹-tetrahydrocannabinol)', de: 'THC (Δ⁹-Tetrahydrocannabinol)' },
    shortDesc: {
      en: 'Partial agonist at CB1 and CB2 cannabinoid receptors.',
      de: 'Partialagonist an CB1- und CB2-Cannabinoidrezeptoren.',
    },
    longDesc: {
      en: 'Main psychoactive component of cannabis. Partial agonism at CB1 in CNS underlies euphoria, altered perception, appetite stimulation and short-term memory impairment; CB2 effects are mainly immunomodulatory. Approved as nabilone/dronabinol for chemotherapy-induced nausea and AIDS-related anorexia. Risks: anxiety, psychosis vulnerability, dependence with chronic use.',
      de: 'Hauptwirkstoff von Cannabis. CB1-Partialagonismus im ZNS erzeugt Euphorie, veraenderte Wahrnehmung, Appetitsteigerung und Beeintraechtigung des Kurzzeitgedaechtnisses; CB2-Effekte sind vor allem immunmodulatorisch. Als Nabilon/Dronabinol bei Chemotherapie-induzierter Uebelkeit und AIDS-Kachexie zugelassen. Risiken: Angst, Psychoseanfaelligkeit, Abhaengigkeit bei chronischem Konsum.',
    },
    function: {
      en: 'CB1/CB2 partial agonist',
      de: 'CB1/CB2-Partialagonist',
    },
    facts: [
      { en: 'Half-life ~1–10 d (lipid storage)', de: 'Halbwertszeit ~1–10 d (Fettspeicherung)' },
      { en: 'Active metabolite: 11-OH-THC', de: 'Aktiver Metabolit: 11-OH-THC' },
      { en: 'Psychotic risk in vulnerable individuals', de: 'Psychoserisiko bei vulnerablen Personen' },
    ],
    pubchemCid: '16078',
  },

  'cbd': {
    id: 'cbd',
    category: 'drug',
    name: { en: 'CBD (Cannabidiol)', de: 'CBD (Cannabidiol)' },
    shortDesc: {
      en: 'Multi-target cannabinoid; weak CB1/CB2 binding, non-intoxicating.',
      de: 'Multi-Target-Cannabinoid; schwache CB1/CB2-Bindung, nicht psychotrop.',
    },
    longDesc: {
      en: 'Non-intoxicating cannabinoid that interacts with multiple targets including 5-HT1A, TRPV1, GPR55 and FAAH. Approved (Epidiolex) for Lennox-Gastaut, Dravet and tuberous sclerosis-related seizures. Investigated for anxiety, schizophrenia and chronic pain. Side effects: somnolence, diarrhoea, transaminase elevation; CYP interactions notable.',
      de: 'Nicht psychotropes Cannabinoid, interagiert mit mehreren Zielen, u.a. 5-HT1A, TRPV1, GPR55 und FAAH. Zugelassen (Epidiolex) bei Lennox-Gastaut-, Dravet- und Tuberoeser-Sklerose-assoziierten Anfaellen. Untersucht bei Angst, Schizophrenie und chronischem Schmerz. Nebenwirkungen: Somnolenz, Diarrhoe, Transaminasenerhoehung; CYP-Interaktionen relevant.',
    },
    function: {
      en: 'Multi-target cannabinoid (anticonvulsant)',
      de: 'Multi-Target-Cannabinoid (Antiepileptikum)',
    },
    facts: [
      { en: 'Approved as Epidiolex (2018)', de: 'Zugelassen als Epidiolex (2018)' },
      { en: 'Strong CYP3A4/2C19 inhibitor', de: 'Starker CYP3A4/2C19-Hemmer' },
      { en: 'Non-intoxicating', de: 'Nicht psychotrop' },
    ],
    pubchemCid: '644019',
  },

  'am251': {
    id: 'am251',
    category: 'drug',
    name: { en: 'AM251', de: 'AM251' },
    shortDesc: {
      en: 'Selective CB1 inverse agonist (research tool).',
      de: 'Selektiver CB1-Inversagonist (Forschungssubstanz).',
    },
    longDesc: {
      en: 'Pyrazole derivative used in research as a selective CB1 inverse agonist; structurally related to the withdrawn anti-obesity drug rimonabant. Reverses CB1-mediated effects on feeding, reward and motor function in animal models. Not approved for human use, but instructive for the human experience with rimonabant — efficacy on weight came with depression and suicidality, leading to withdrawal.',
      de: 'Pyrazol-Derivat, in der Forschung als selektiver CB1-Inversagonist eingesetzt; strukturverwandt mit dem zurueckgezogenen Anti-Adipositas-Medikament Rimonabant. Hebt CB1-vermittelte Effekte auf Nahrungsaufnahme, Belohnung und Motorik in Tiermodellen auf. Nicht fuer Menschen zugelassen, aber lehrreich aus Rimonabant-Erfahrung — Gewichtswirkung kam mit Depression und Suizidalitaet, daher Marktruecknahme.',
    },
    function: {
      en: 'CB1 inverse agonist (research)',
      de: 'CB1-Inversagonist (Forschung)',
    },
    facts: [
      { en: 'Related to withdrawn rimonabant', de: 'Verwandt mit zurueckgezogenem Rimonabant' },
      { en: 'Highly selective for CB1 over CB2', de: 'Hochselektiv fuer CB1 gegenueber CB2' },
      { en: 'Research-only compound', de: 'Reine Forschungssubstanz' },
    ],
    pubchemCid: '2125',
  },

  // ========================== Hallucinogens ==========================
  'lsd': {
    id: 'lsd',
    category: 'drug',
    name: { en: 'LSD (Lysergic acid diethylamide)', de: 'LSD (Lysergsaeurediethylamid)' },
    shortDesc: {
      en: 'Classical psychedelic; potent 5-HT2A receptor agonist.',
      de: 'Klassisches Psychedelikum; potenter 5-HT2A-Rezeptoragonist.',
    },
    longDesc: {
      en: 'Synthetic ergoline first synthesised by Albert Hofmann in 1938. Active in microgram quantities through partial agonism of 5-HT2A receptors on cortical pyramidal neurons, generating perceptual distortions, ego dissolution and altered cognition. Currently in renewed clinical trials for depression and anxiety. Risks: HPPD, traumatic ("bad") trips, persistent psychosis in vulnerable individuals.',
      de: 'Synthetisches Ergolin, 1938 erstmals von Albert Hofmann hergestellt. Wirksam in Mikrogramm-Mengen ueber partiellen Agonismus an 5-HT2A-Rezeptoren kortikaler Pyramidenzellen; erzeugt Wahrnehmungsstoerungen, Ich-Aufloesung und veraenderte Kognition. Wird derzeit erneut bei Depression und Angst untersucht. Risiken: HPPD, schwere („Bad") Trips, persistierende Psychose bei vulnerablen Personen.',
    },
    function: {
      en: '5-HT2A agonist (psychedelic)',
      de: '5-HT2A-Agonist (Psychedelikum)',
    },
    facts: [
      { en: 'Active dose ~50–200 µg', de: 'Wirksame Dosis ~50–200 µg' },
      { en: 'Effect duration ~8–12 h', de: 'Wirkdauer ~8–12 h' },
      { en: 'Schedule I in most countries', de: 'In den meisten Laendern Schedule-I-Substanz' },
    ],
    pubchemCid: '5761',
  },

  'psilocybin': {
    id: 'psilocybin',
    category: 'drug',
    name: { en: 'Psilocybin', de: 'Psilocybin' },
    shortDesc: {
      en: 'Pro-drug for psilocin; 5-HT2A agonist (psychedelic).',
      de: 'Prodrug von Psilocin; 5-HT2A-Agonist (Psychedelikum).',
    },
    longDesc: {
      en: 'Tryptamine pro-drug from Psilocybe mushrooms. Rapidly dephosphorylated to the active 5-HT2A agonist psilocin, producing 4–6 hours of altered perception, mood and cognition. FDA Breakthrough Therapy designation for treatment-resistant depression. Generally physically safe, but carries risk of psychological distress and contraindication in psychotic-spectrum disorders.',
      de: 'Tryptamin-Prodrug aus Psilocybe-Pilzen. Wird rasch zu Psilocin (aktiver 5-HT2A-Agonist) dephosphoryliert; Wirkung 4–6 h auf Wahrnehmung, Stimmung und Kognition. FDA-Breakthrough-Therapy-Status bei therapieresistenter Depression. Koerperlich ueberwiegend sicher, jedoch Risiko psychischer Belastung und Kontraindikation bei psychotischen Stoerungen.',
    },
    function: {
      en: '5-HT2A agonist (psychedelic)',
      de: '5-HT2A-Agonist (Psychedelikum)',
    },
    facts: [
      { en: 'Active form: psilocin', de: 'Aktive Form: Psilocin' },
      { en: 'Effect duration ~4–6 h', de: 'Wirkdauer ~4–6 h' },
      { en: 'Decriminalised in some US jurisdictions', de: 'In manchen US-Bezirken entkriminalisiert' },
    ],
    pubchemCid: '10624',
  },

  'dmt': {
    id: 'dmt',
    category: 'drug',
    name: { en: 'DMT (N,N-Dimethyltryptamine)', de: 'DMT (N,N-Dimethyltryptamin)' },
    shortDesc: {
      en: 'Short-acting tryptamine psychedelic; 5-HT2A agonist.',
      de: 'Kurz wirksames Tryptamin-Psychedelikum; 5-HT2A-Agonist.',
    },
    longDesc: {
      en: 'Endogenous tryptamine present in trace amounts in mammals and in many plants. Smoked or vaporised it produces an intense, immersive psychedelic experience lasting only ~10–20 minutes via 5-HT2A agonism. Orally inactive due to MAO-A breakdown unless combined with a MAO-A inhibitor (ayahuasca brew). Generally physically safe; risk of acute psychiatric crises.',
      de: 'Endogenes Tryptamin, in Spuren bei Saeugetieren und in vielen Pflanzen. Geraucht oder vaporisiert erzeugt es einen intensiven, ~10–20-minuetigen Trip ueber 5-HT2A-Agonismus. Oral inaktiv durch MAO-A-Abbau, ausser in Kombination mit MAO-A-Hemmer (Ayahuasca). Koerperlich meist sicher; Risiko akuter psychiatrischer Krisen.',
    },
    function: {
      en: '5-HT2A agonist (short-acting psychedelic)',
      de: '5-HT2A-Agonist (kurz wirksames Psychedelikum)',
    },
    facts: [
      { en: 'Effect ~10–20 min when smoked', de: 'Wirkung ~10–20 min beim Rauchen' },
      { en: 'Endogenous in mammals (trace)', de: 'Endogen in Saeugern (Spuren)' },
      { en: 'Active orally only with MAOI (ayahuasca)', de: 'Oral nur mit MAOI wirksam (Ayahuasca)' },
    ],
    pubchemCid: '6089',
  },

  'mescaline': {
    id: 'mescaline',
    category: 'drug',
    name: { en: 'Mescaline', de: 'Meskalin' },
    shortDesc: {
      en: 'Phenethylamine psychedelic; 5-HT2A agonist.',
      de: 'Phenethylamin-Psychedelikum; 5-HT2A-Agonist.',
    },
    longDesc: {
      en: 'Phenethylamine alkaloid from peyote (Lophophora williamsii) and San Pedro cacti. Less potent than LSD or psilocybin (active dose ~200–400 mg) but produces a similarly long psychedelic state via 5-HT2A agonism. Used ritually for centuries by Indigenous Mesoamerican peoples. Studied for alcohol use disorder. Risks similar to other classical psychedelics.',
      de: 'Phenethylamin-Alkaloid aus Peyote (Lophophora williamsii) und San-Pedro-Kakteen. Weniger potent als LSD oder Psilocybin (Wirkdosis ~200–400 mg), erzeugt aber einen aehnlich langen psychedelischen Zustand ueber 5-HT2A-Agonismus. Seit Jahrhunderten rituell von indigenen mesoamerikanischen Voelkern verwendet. Untersucht bei Alkoholabhaengigkeit. Risiken aehnlich anderer klassischer Psychedelika.',
    },
    function: {
      en: '5-HT2A agonist (psychedelic)',
      de: '5-HT2A-Agonist (Psychedelikum)',
    },
    facts: [
      { en: 'Active dose ~200–400 mg', de: 'Wirkdosis ~200–400 mg' },
      { en: 'Effect duration ~10–12 h', de: 'Wirkdauer ~10–12 h' },
      { en: 'Source: peyote / San Pedro cacti', de: 'Quelle: Peyote / San-Pedro-Kaktus' },
    ],
    pubchemCid: '4076',
  },

  // ========================== Anti-Parkinson ==========================
  'l-dopa': {
    id: 'l-dopa',
    category: 'drug',
    name: { en: 'L-DOPA (Levodopa)', de: 'L-DOPA (Levodopa)' },
    shortDesc: {
      en: 'Dopamine precursor; crosses the BBB to restore striatal DA.',
      de: 'Dopamin-Vorstufe; passiert die BHS zur Wiederauffuellung des striatalen DA.',
    },
    longDesc: {
      en: 'Aromatic amino acid precursor of dopamine. Unlike dopamine itself it crosses the blood-brain barrier via LAT1 and is decarboxylated by AADC to dopamine, replenishing the striatum in Parkinsons disease. Almost always co-administered with a peripheral AADC inhibitor (carbidopa/benserazide). Long-term complications: motor fluctuations, dyskinesias.',
      de: 'Aromatische Aminosaeure und Dopamin-Vorstufe. Anders als Dopamin passiert sie die BHS ueber LAT1 und wird von AADC zu Dopamin decarboxyliert, was das Striatum bei Morbus Parkinson auffuellt. Fast immer mit peripherem AADC-Hemmer kombiniert (Carbidopa/Benserazid). Langzeitkomplikationen: Wirkungsfluktuationen, Dyskinesien.',
    },
    function: {
      en: 'Dopamine precursor (Parkinson)',
      de: 'Dopamin-Vorstufe (Parkinson)',
    },
    facts: [
      { en: 'Always combined with AADC inhibitor', de: 'Immer mit AADC-Hemmer kombiniert' },
      { en: 'Half-life ~1.5 h', de: 'Halbwertszeit ~1.5 h' },
      { en: 'WHO Essential Medicine', de: 'WHO-Essential-Medicine' },
    ],
    pubchemCid: '6047',
  },

  'mptp': {
    id: 'mptp',
    category: 'drug',
    name: { en: 'MPTP', de: 'MPTP' },
    shortDesc: {
      en: 'Dopaminergic neurotoxin; classical Parkinson research tool.',
      de: 'Dopaminerges Neurotoxin; klassisches Parkinson-Forschungswerkzeug.',
    },
    longDesc: {
      en: 'Lipophilic prodrug oxidised in glia by MAO-B to MPP⁺, which is taken up via DAT into substantia nigra dopamine neurons and inhibits Complex I of the respiratory chain. Causes selective SNc cell loss and rapid parkinsonism — discovered after a 1982 cluster of "frozen addicts". Now a workhorse animal model for Parkinsons disease.',
      de: 'Lipophiles Prodrug, das in Glia durch MAO-B zu MPP⁺ oxidiert wird; ueber DAT in Substantia-nigra-Dopaminneuronen aufgenommen, hemmt es Komplex I der Atmungskette. Verursacht selektiven SNc-Zellverlust und rasches Parkinson-Syndrom — entdeckt 1982 nach einem Cluster „eingefrorener Suechtiger". Heute Standard-Tiermodell fuer Morbus Parkinson.',
    },
    function: {
      en: 'Selective dopaminergic neurotoxin (Parkinson model)',
      de: 'Selektives dopaminerges Neurotoxin (Parkinson-Modell)',
    },
    facts: [
      { en: 'Bioactivated by MAO-B to MPP⁺', de: 'Bioaktivierung durch MAO-B zu MPP⁺' },
      { en: 'Inhibits respiratory complex I', de: 'Hemmt Atmungsketten-Komplex I' },
      { en: 'Discovered via "frozen addicts" 1982', de: 'Entdeckt durch „Frozen Addicts" 1982' },
    ],
    pubchemCid: '1388',
  },

  'carbidopa': {
    id: 'carbidopa',
    category: 'drug',
    name: { en: 'Carbidopa', de: 'Carbidopa' },
    shortDesc: {
      en: 'Peripheral aromatic amino acid decarboxylase (AADC) inhibitor.',
      de: 'Peripherer Hemmer der aromatischen L-Aminosaeure-Decarboxylase (AADC).',
    },
    longDesc: {
      en: 'Hydrazine derivative that does not cross the blood-brain barrier; inhibits peripheral AADC, preventing premature conversion of L-DOPA to dopamine outside the CNS. Co-administration with L-DOPA (Sinemet) lowers the L-DOPA dose, reduces nausea, and increases central availability. Common side effects: nausea (residual), orthostatic hypotension, dyskinesias.',
      de: 'Hydrazin-Derivat, das die BHS nicht passiert; hemmt periphere AADC und verhindert vorzeitige Umwandlung von L-DOPA zu Dopamin ausserhalb des ZNS. Kombination mit L-DOPA (Sinemet) senkt die L-DOPA-Dosis, mindert Uebelkeit und erhoeht die zentrale Verfuegbarkeit. Haeufige Nebenwirkungen: Restuebelkeit, orthostatische Hypotonie, Dyskinesien.',
    },
    function: {
      en: 'Peripheral AADC inhibitor (Parkinson adjunct)',
      de: 'Peripherer AADC-Hemmer (Parkinson-Add-on)',
    },
    facts: [
      { en: 'Does not cross the BBB', de: 'Passiert die BHS nicht' },
      { en: 'Sinemet = L-DOPA + carbidopa', de: 'Sinemet = L-DOPA + Carbidopa' },
      { en: 'Reduces L-DOPA dose by ~75%', de: 'Senkt L-DOPA-Bedarf um ~75%' },
    ],
    pubchemCid: '38101',
  },

  // ========================== Anticonvulsants ==========================
  'phenytoin': {
    id: 'phenytoin',
    category: 'drug',
    name: { en: 'Phenytoin', de: 'Phenytoin' },
    shortDesc: {
      en: 'Use-dependent voltage-gated Na⁺ channel blocker.',
      de: 'Gebrauchsabhaengiger spannungsabhaengiger Na⁺-Kanal-Blocker.',
    },
    longDesc: {
      en: 'Hydantoin antiepileptic that prolongs the inactivated state of Nav channels, suppressing sustained high-frequency firing without affecting normal action potentials much. Used for focal and tonic-clonic seizures and status epilepticus (IV fosphenytoin). Notable non-linear pharmacokinetics, gingival hyperplasia, hirsutism and many drug interactions.',
      de: 'Hydantoin-Antiepileptikum, verlaengert den inaktivierten Zustand von Nav-Kanaelen und unterdrueckt anhaltend hochfrequente Erregung, ohne normale Aktionspotenziale wesentlich zu beeintraechtigen. Eingesetzt bei fokalen und tonisch-klonischen Anfaellen sowie bei Status epilepticus (i.v. Fosphenytoin). Bekannt fuer nicht-lineare Pharmakokinetik, Gingivahyperplasie, Hirsutismus und viele Interaktionen.',
    },
    function: {
      en: 'Nav blocker (antiepileptic)',
      de: 'Nav-Blocker (Antiepileptikum)',
    },
    facts: [
      { en: 'Non-linear (saturable) kinetics', de: 'Nicht-lineare (saturierbare) Kinetik' },
      { en: 'Gingival hyperplasia common', de: 'Gingivahyperplasie haeufig' },
      { en: 'Strong CYP enzyme inducer', de: 'Starker CYP-Enzyminduktor' },
    ],
    pubchemCid: '1775',
  },

  'carbamazepine': {
    id: 'carbamazepine',
    category: 'drug',
    name: { en: 'Carbamazepine', de: 'Carbamazepin' },
    shortDesc: {
      en: 'Use-dependent Nav blocker; antiepileptic and mood stabiliser.',
      de: 'Gebrauchsabhaengiger Nav-Blocker; Antiepileptikum und Mood-Stabilizer.',
    },
    longDesc: {
      en: 'Iminostilbene that stabilises Nav channels in their inactivated state. First-line for focal epilepsy, trigeminal neuralgia and as a mood stabiliser in bipolar disorder. Side effects include hyponatraemia (SIADH), aplastic anaemia, severe cutaneous reactions (Stevens-Johnson syndrome) — strongly associated with HLA-B*15:02 in Asian populations.',
      de: 'Iminostilben, das Nav-Kanaele im inaktivierten Zustand stabilisiert. Erste Wahl bei fokaler Epilepsie, Trigeminusneuralgie und als Mood-Stabilizer bei bipolarer Stoerung. Nebenwirkungen: Hyponatriaemie (SIADH), aplastische Anaemie, schwere Hautreaktionen (Stevens-Johnson-Syndrom) — stark assoziiert mit HLA-B*15:02 in asiatischen Populationen.',
    },
    function: {
      en: 'Nav blocker (antiepileptic / mood stabiliser)',
      de: 'Nav-Blocker (Antiepileptikum / Mood-Stabilizer)',
    },
    facts: [
      { en: 'Strong CYP3A4 auto-induction', de: 'Starke CYP3A4-Autoinduktion' },
      { en: 'HLA-B*15:02 → SJS risk (Asian)', de: 'HLA-B*15:02 → SJS-Risiko (asiatisch)' },
      { en: 'WHO Essential Medicine', de: 'WHO-Essential-Medicine' },
    ],
    pubchemCid: '2554',
  },

  'valproate': {
    id: 'valproate',
    category: 'drug',
    name: { en: 'Valproate (Valproic acid)', de: 'Valproat (Valproinsaeure)' },
    shortDesc: {
      en: 'Broad-spectrum antiepileptic; multiple molecular targets.',
      de: 'Breitspektrum-Antiepileptikum; mehrere molekulare Ziele.',
    },
    longDesc: {
      en: 'Branched short-chain fatty acid with broad activity: blocks voltage-gated Na⁺ channels, modulates T-type Ca²⁺ channels, increases GABAergic transmission and inhibits histone deacetylases. Effective in generalised, focal and absence seizures, bipolar disorder and migraine prophylaxis. Hepatotoxic, teratogenic (neural tube defects, IQ reduction); contraindicated in pregnancy.',
      de: 'Verzweigte kurzkettige Fettsaeure mit breiter Wirkung: blockiert spannungsabhaengige Na⁺-Kanaele, moduliert T-Typ-Ca²⁺-Kanaele, verstaerkt GABAerge Uebertragung und hemmt Histon-Deacetylasen. Wirksam bei generalisierten, fokalen und Absencen-Anfaellen, bipolarer Stoerung und Migraeneprophylaxe. Hepatotoxisch, teratogen (Neuralrohrdefekte, IQ-Minderung); in der Schwangerschaft kontraindiziert.',
    },
    function: {
      en: 'Multi-target antiepileptic',
      de: 'Multi-Target-Antiepileptikum',
    },
    facts: [
      { en: 'Half-life ~9–16 h', de: 'Halbwertszeit ~9–16 h' },
      { en: 'Teratogenic (NTDs, IQ reduction)', de: 'Teratogen (NTD, IQ-Minderung)' },
      { en: 'Inhibits histone deacetylases', de: 'Hemmt Histon-Deacetylasen' },
    ],
    pubchemCid: '3121',
  },

  'levetiracetam': {
    id: 'levetiracetam',
    category: 'drug',
    name: { en: 'Levetiracetam', de: 'Levetiracetam' },
    shortDesc: {
      en: 'Synaptic vesicle protein 2A (SV2A) binder; antiepileptic.',
      de: 'Synaptisches-Vesikel-Protein-2A-(SV2A)-Binder; Antiepileptikum.',
    },
    longDesc: {
      en: 'Pyrrolidone antiepileptic with a unique mechanism: binds SV2A in synaptic vesicles, modulating neurotransmitter release in hyperactive networks. Broad-spectrum efficacy in focal and generalised seizures, with favourable kinetics (renal elimination, no significant CYP interactions). Side effects: somnolence, irritability, behavioural changes ("levetiracetam rage").',
      de: 'Pyrrolidon-Antiepileptikum mit einzigartigem Mechanismus: bindet SV2A in synaptischen Vesikeln und moduliert die Transmitterfreisetzung in hyperaktiven Netzwerken. Breitspektrum-Wirksamkeit bei fokalen und generalisierten Anfaellen, mit guenstiger Pharmakokinetik (renale Ausscheidung, keine relevanten CYP-Interaktionen). Nebenwirkungen: Somnolenz, Reizbarkeit, Verhaltensaenderungen („Keppra-Rage").',
    },
    function: {
      en: 'SV2A modulator (antiepileptic)',
      de: 'SV2A-Modulator (Antiepileptikum)',
    },
    facts: [
      { en: 'Half-life ~6–8 h', de: 'Halbwertszeit ~6–8 h' },
      { en: 'Renally eliminated', de: 'Renal eliminiert' },
      { en: 'Behavioural side effects ("Keppra rage")', de: 'Verhaltensnebenwirkungen („Keppra-Rage")' },
    ],
    pubchemCid: '5284583',
  },

  // ========================== Other ==========================
  'strychnine': {
    id: 'strychnine',
    category: 'drug',
    name: { en: 'Strychnine', de: 'Strychnin' },
    shortDesc: {
      en: 'Competitive glycine receptor antagonist; convulsant.',
      de: 'Kompetitiver Glycin-Rezeptor-Antagonist; Konvulsivum.',
    },
    longDesc: {
      en: 'Indole alkaloid from Strychnos nux-vomica seeds. Selectively blocks inhibitory glycine receptors in the spinal cord and brainstem, removing tonic inhibition and producing painful, opisthotonic convulsions to even mild stimuli. Historically used as a "tonic" and rodenticide; today mainly a research tool and a classic toxicology case. No therapeutic clinical use.',
      de: 'Indol-Alkaloid aus den Samen von Strychnos nux-vomica. Blockiert selektiv inhibitorische Glycin-Rezeptoren im Rueckenmark und Hirnstamm, entfernt die tonische Hemmung und loest schon bei geringen Reizen schmerzhafte, opisthotone Krampfanfaelle aus. Historisch als „Tonikum" und Rodentizid verwendet; heute vor allem Forschungswerkzeug und klassisches Toxikologie-Beispiel. Kein therapeutischer klinischer Einsatz.',
    },
    function: {
      en: 'Glycine receptor antagonist (toxin)',
      de: 'Glycin-Rezeptor-Antagonist (Toxin)',
    },
    facts: [
      { en: 'Source: Strychnos nux-vomica seeds', de: 'Quelle: Samen von Strychnos nux-vomica' },
      { en: 'Lethal dose ~30–100 mg (oral)', de: 'Letale Dosis ~30–100 mg (oral)' },
      { en: 'Standard tool for glycine pharmacology', de: 'Standardwerkzeug der Glycin-Pharmakologie' },
    ],
    pubchemCid: '441071',
  },
};
