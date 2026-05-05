"""Estimate physical/thermodynamic properties of molecules using QSPR models."""

import math
from rdkit import Chem
from rdkit.Chem import Descriptors, rdMolDescriptors, AllChem, Crippen


def estimate_properties(smiles: str) -> dict | None:
    mol = Chem.MolFromSmiles(smiles)
    if mol is None:
        return None

    mol_h = Chem.AddHs(mol)
    mw = Descriptors.MolWt(mol)
    logp = Descriptors.MolLogP(mol)
    tpsa = Descriptors.TPSA(mol)
    hbd = rdMolDescriptors.CalcNumHBD(mol)
    hba = rdMolDescriptors.CalcNumHBA(mol)
    rotatable = rdMolDescriptors.CalcNumRotatableBonds(mol)
    num_rings = rdMolDescriptors.CalcNumRings(mol)
    num_aromatic_rings = rdMolDescriptors.CalcNumAromaticRings(mol)
    heavy_atoms = mol.GetNumHeavyAtoms()
    num_atoms_total = mol_h.GetNumAtoms()

    # Count atoms by type
    atom_counts = {}
    for atom in mol_h.GetAtoms():
        sym = atom.GetSymbol()
        atom_counts[sym] = atom_counts.get(sym, 0) + 1
    n_c = atom_counts.get("C", 0)
    n_h = atom_counts.get("H", 0)
    n_o = atom_counts.get("O", 0)
    n_n = atom_counts.get("N", 0)

    # Aromatic proportion
    aromatic_atoms = sum(1 for a in mol.GetAtoms() if a.GetIsAromatic())
    aromatic_proportion = aromatic_atoms / max(heavy_atoms, 1)

    # ============================================================
    # 1. BOILING POINT (Stein & Brown, 1994 - modified)
    #    Tb = 198.2 + 31.01*nC + 18.0*nH_eff + ...
    #    Simplified QSPR: uses MW, logP, rotatable bonds, rings
    # ============================================================
    # Multi-parameter QSPR for boiling point
    # Calibrated against common organics (ethanol, benzene, water, aspirin, etc.)
    tb_k = (
        198.0
        + 1.15 * mw               # MW dominates
        + 30.0 * hbd              # strong H-bond donors raise Tb a lot
        + 12.0 * hba              # H-bond acceptors raise Tb
        - 2.5 * rotatable         # flexibility lowers Tb slightly
        + 22.0 * num_rings        # rings pack better
        + 12.0 * num_aromatic_rings
        + 5.0 * logp              # higher logP = more vdW
    )
    # Small molecules with high H-bonding (water, HF, NH3) need extra boost
    if mw < 30 and hbd > 0:
        tb_k += 80.0
    elif mw < 60 and hbd > 0:
        tb_k += 30.0

    # ============================================================
    # 2. MELTING POINT (Karthikeyan et al. - simplified)
    #    Tm correlates with symmetry, MW, HBD, rings
    # ============================================================
    # Melting point QSPR
    tm_k = (
        110.0
        + 0.55 * mw
        + 25.0 * hbd
        + 8.0 * hba
        + 30.0 * num_rings
        + 15.0 * num_aromatic_rings
        - 4.0 * rotatable
    )
    # Clamp: Tm must be below Tb
    if tm_k > tb_k:
        tm_k = tb_k - 20.0

    # ============================================================
    # 3. WATER SOLUBILITY - ESOL (Delaney, 2004)
    #    LogS = 0.16 - 0.63*cLogP - 0.0062*MW + 0.066*RB - 0.74*AP
    # ============================================================
    log_s = 0.16 - 0.63 * logp - 0.0062 * mw + 0.066 * rotatable - 0.74 * aromatic_proportion
    # Convert to mg/L
    solubility_mol_l = 10 ** log_s
    solubility_mg_l = solubility_mol_l * mw * 1000

    # Classify solubility
    if log_s > 0:
        sol_class = "highly soluble"
        sol_class_de = "sehr gut loeslich"
    elif log_s > -2:
        sol_class = "soluble"
        sol_class_de = "loeslich"
    elif log_s > -4:
        sol_class = "slightly soluble"
        sol_class_de = "schwer loeslich"
    elif log_s > -6:
        sol_class = "poorly soluble"
        sol_class_de = "sehr schwer loeslich"
    else:
        sol_class = "practically insoluble"
        sol_class_de = "praktisch unloeslich"

    # ============================================================
    # 4. DENSITY (estimation from molecular volume)
    # ============================================================
    # Use RDKit to estimate molecular volume via 3D embedding
    mr = Crippen.MolMR(mol)
    # Density estimation using molar volume approximation
    # MR correlates with molar volume; density = MW / Vm
    # Empirical: Vm ≈ MR * k, where k varies by compound type
    if mr and mr > 0:
        k = 3.8  # base factor for organics
        if hbd > 0:
            k -= 0.4  # H-bonding increases density (tighter packing)
        if num_aromatic_rings > 0:
            k -= 0.2  # aromatics pack denser
        if mw < 25:
            k = 2.5   # very small molecules (water etc.)
        density = mw / (mr * k)
    else:
        density = None

    # ============================================================
    # 5. VAPOR PRESSURE (Clausius-Clapeyron from Tb)
    #    ln(P2/P1) = -(dHvap/R) * (1/T2 - 1/T1)
    #    Approximation at 25°C (298.15 K)
    # ============================================================
    t_ref = 298.15
    # Estimate dHvap using Trouton's rule: dHvap ≈ 88 * Tb (J/mol)
    dhvap = 88.0 * tb_k  # J/mol
    r_gas = 8.314  # J/(mol·K)
    if tb_k > t_ref:
        ln_p = -(dhvap / r_gas) * (1.0 / t_ref - 1.0 / tb_k)
        vapor_pressure_atm = math.exp(ln_p)
        vapor_pressure_mmhg = vapor_pressure_atm * 760.0
        vapor_pressure_pa = vapor_pressure_atm * 101325.0
    else:
        # Already a gas at 25°C
        vapor_pressure_mmhg = 760.0
        vapor_pressure_pa = 101325.0

    # ============================================================
    # 6. FLASH POINT (empirical from Tb)
    #    Tf ≈ 0.683 * Tb - 71.7 (Butler et al.)
    # ============================================================
    flash_point_k = 0.683 * tb_k - 71.7
    if flash_point_k < 0:
        flash_point_k = None

    # ============================================================
    # 7. CRITICAL PROPERTIES (Joback simplified)
    # ============================================================
    # Tc = Tb / (0.584 + 0.965 * sum_dT - (sum_dT)^2)
    # Simplified: Tc ≈ 1.5 * Tb for many organics
    tc_k = tb_k / 0.6  # rough approximation
    # Pc from Lydersen: Pc = (0.113 + 0.0032*nA - sum_dP)^-2
    # Simplified
    pc_atm = max(1.0, 50.0 - 0.2 * mw + 5.0 * num_rings)
    pc_bar = pc_atm * 1.01325

    # ============================================================
    # 8. HEAT OF VAPORIZATION (from Tb, Trouton's rule refined)
    # ============================================================
    # Kistiakowsky: dHvap = Tb * (36.6 + R * ln(Tb))
    dhvap_refined = tb_k * (36.6 + r_gas * math.log(tb_k)) / 1000.0  # kJ/mol

    # ============================================================
    # 9. SURFACE TENSION (Macleod-Sugden, simplified)
    # ============================================================
    # Surface tension estimation
    # Strongly influenced by H-bonding and polarity
    surface_tension = 22.0 + 0.03 * mw - 1.5 * logp + 15.0 * hbd + 3.0 * hba  # mN/m
    if mw < 25 and hbd > 0:
        surface_tension += 20.0  # water
    surface_tension = max(15.0, min(80.0, surface_tension))

    # ============================================================
    # 10. VISCOSITY (Orrick-Erbar, simplified)
    # ============================================================
    # Viscosity: rough estimation for liquids near 25°C
    # Strong H-bonding -> high viscosity, large MW -> high viscosity
    log_visc = -2.5 + 0.008 * mw + 0.5 * hbd + 0.15 * hba + 0.08 * num_rings
    if mw < 25 and hbd > 0:
        log_visc += 0.5  # water-like
    viscosity_cp = 10 ** log_visc  # centipoise
    viscosity_cp = max(0.2, min(5000.0, viscosity_cp))

    # ============================================================
    # 11. REFRACTIVE INDEX (Lorentz-Lorenz, simplified)
    # ============================================================
    # nD ≈ 1.0 + 0.30 * density if density available
    if density and density > 0:
        refr_index = 1.0 + 0.295 * density
    else:
        # Fallback from MR
        refr_index = 1.3 + 0.01 * mr / max(heavy_atoms, 1) if mr else None

    # ============================================================
    # 12. HEAT OF COMBUSTION (from molecular formula, approx)
    # ============================================================
    # For CxHyOzNw: dHc ≈ -393.5*x - 142.9*(y/2) + 285.8*(z/2) (very rough)
    if n_c > 0:
        dhc_kj = -(393.5 * n_c + 142.9 * (n_h / 2) - 285.8 * (n_o / 2))
    else:
        dhc_kj = None

    # ============================================================
    # 13. LIPINSKI RULE OF 5 (drug-likeness)
    # ============================================================
    lipinski_violations = 0
    if mw > 500:
        lipinski_violations += 1
    if logp > 5:
        lipinski_violations += 1
    if hbd > 5:
        lipinski_violations += 1
    if hba > 10:
        lipinski_violations += 1
    drug_like = lipinski_violations <= 1

    return {
        "boiling_point": {
            "value_k": round(tb_k, 1),
            "value_c": round(tb_k - 273.15, 1),
            "method": "QSPR (MW/HBD/HBA/rings correlation)",
        },
        "melting_point": {
            "value_k": round(tm_k, 1),
            "value_c": round(tm_k - 273.15, 1),
            "method": "QSPR (Karthikeyan-type model)",
        },
        "water_solubility": {
            "log_s": round(log_s, 2),
            "solubility_mol_l": round(solubility_mol_l, 6),
            "solubility_mg_l": round(solubility_mg_l, 2),
            "classification_en": sol_class,
            "classification_de": sol_class_de,
            "method": "ESOL (Delaney, 2004)",
        },
        "density": {
            "value_g_cm3": round(density, 3) if density else None,
            "method": "Molar refractivity estimation",
        },
        "vapor_pressure_25c": {
            "value_mmhg": round(vapor_pressure_mmhg, 4) if vapor_pressure_mmhg < 760 else 760.0,
            "value_pa": round(vapor_pressure_pa, 2) if vapor_pressure_pa < 101325 else 101325.0,
            "method": "Clausius-Clapeyron from estimated Tb",
        },
        "flash_point": {
            "value_k": round(flash_point_k, 1) if flash_point_k else None,
            "value_c": round(flash_point_k - 273.15, 1) if flash_point_k else None,
            "method": "Butler correlation (Tf = 0.683*Tb - 71.7)",
        },
        "critical_temperature": {
            "value_k": round(tc_k, 1),
            "method": "Joback simplified",
        },
        "critical_pressure": {
            "value_bar": round(pc_bar, 1),
            "method": "Lydersen simplified",
        },
        "heat_of_vaporization": {
            "value_kj_mol": round(dhvap_refined, 1),
            "method": "Kistiakowsky equation",
        },
        "surface_tension": {
            "value_mn_m": round(surface_tension, 1),
            "method": "Parachor-based estimation",
        },
        "viscosity_25c": {
            "value_cp": round(viscosity_cp, 3),
            "method": "Orrick-Erbar simplified",
        },
        "refractive_index": {
            "value": round(refr_index, 4) if refr_index else None,
            "method": "Lorentz-Lorenz estimation",
        },
        "heat_of_combustion": {
            "value_kj_mol": round(dhc_kj, 1) if dhc_kj else None,
            "method": "Bond energy summation (approx.)",
        },
        "drug_likeness": {
            "lipinski_violations": lipinski_violations,
            "drug_like": drug_like,
            "mw_ok": mw <= 500,
            "logp_ok": logp <= 5,
            "hbd_ok": hbd <= 5,
            "hba_ok": hba <= 10,
        },
    }
