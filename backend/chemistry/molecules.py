from rdkit import Chem
from rdkit.Chem import (
    AllChem, Descriptors, Draw, rdMolDescriptors,
    Fragments, rdchem, inchi
)
from rdkit.Chem.Draw import rdMolDraw2D


FUNCTIONAL_GROUP_SMARTS = {
    "hydroxyl": "[OX2H]",
    "carboxyl": "[CX3](=O)[OX2H1]",
    "amine": "[NX3;H2,H1;!$(NC=O)]",
    "amide": "[NX3][CX3](=[OX1])",
    "ester": "[CX3](=O)[OX2][#6]",
    "ether": "[OD2]([#6])[#6]",
    "aldehyde": "[CX3H1](=O)[#6]",
    "ketone": "[#6][CX3](=O)[#6]",
    "nitro": "[$([NX3](=O)=O),$([NX3+](=O)[O-])]",
    "sulfhydryl": "[#16X2H]",
    "phosphate": "[PX4](=O)([OX2])[OX2]",
    "alkene": "[CX3]=[CX3]",
    "alkyne": "[CX2]#[CX2]",
    "aromatic_ring": "c1ccccc1",
    "nitrile": "[CX2]#[NX1]",
    "halide": "[#6][F,Cl,Br,I]",
}


def analyze_molecule(smiles: str):
    mol = Chem.MolFromSmiles(smiles)
    if mol is None:
        return None

    mol_h = Chem.AddHs(mol)
    AllChem.Compute2DCoords(mol)

    # Chirality
    Chem.AssignStereochemistry(mol, cleanIt=True, force=True)
    chiral_centers = Chem.FindMolChiralCenters(mol, includeUnassigned=True)

    # Bond types with atom indices
    bond_counts = {"single": 0, "double": 0, "triple": 0, "aromatic": 0}
    bond_atoms = {"single": set(), "double": set(), "triple": set(), "aromatic": set()}
    for bond in mol.GetBonds():
        bt = bond.GetBondType()
        a1 = bond.GetBeginAtomIdx()
        a2 = bond.GetEndAtomIdx()
        if bt == rdchem.BondType.SINGLE:
            bond_counts["single"] += 1
            bond_atoms["single"].update([a1, a2])
        elif bt == rdchem.BondType.DOUBLE:
            bond_counts["double"] += 1
            bond_atoms["double"].update([a1, a2])
        elif bt == rdchem.BondType.TRIPLE:
            bond_counts["triple"] += 1
            bond_atoms["triple"].update([a1, a2])
        elif bt == rdchem.BondType.AROMATIC:
            bond_counts["aromatic"] += 1
            bond_atoms["aromatic"].update([a1, a2])

    bond_type_atoms = {k: sorted(v) for k, v in bond_atoms.items()}

    # Functional groups with atom indices
    functional_groups = []
    for name, smarts in FUNCTIONAL_GROUP_SMARTS.items():
        pattern = Chem.MolFromSmarts(smarts)
        if pattern and mol.HasSubstructMatch(pattern):
            matches = mol.GetSubstructMatches(pattern)
            all_atoms = set()
            for match in matches:
                all_atoms.update(match)
            functional_groups.append({
                "name": name,
                "count": len(matches),
                "atom_indices": sorted(all_atoms),
            })

    # H-bond donors: N-H, O-H patterns
    hbd_count = rdMolDescriptors.CalcNumHBD(mol)
    hba_count = rdMolDescriptors.CalcNumHBA(mol)

    donor_pattern = Chem.MolFromSmarts("[#7H,#8H,#16H]")
    donor_atoms = set()
    if donor_pattern:
        for match in mol.GetSubstructMatches(donor_pattern):
            donor_atoms.update(match)

    acceptor_pattern = Chem.MolFromSmarts("[#7,#8,#16;!$([#7H2]~[#6]=[#8])]")
    acceptor_atoms = set()
    if acceptor_pattern:
        for match in mol.GetSubstructMatches(acceptor_pattern):
            acceptor_atoms.update(match)

    # Rotatable bonds with atom indices
    rot_bond_count = rdMolDescriptors.CalcNumRotatableBonds(mol)
    rot_pattern = Chem.MolFromSmarts("[!$([NH]!@C(=O))&!D1]-&!@[!$([NH]!@C(=O))&!D1]")
    rotatable_atoms = set()
    if rot_pattern:
        for match in mol.GetSubstructMatches(rot_pattern):
            rotatable_atoms.update(match)

    # Aromatic atoms
    aromatic_atom_indices = [a.GetIdx() for a in mol.GetAtoms() if a.GetIsAromatic()]

    # InChI
    inchi_str = inchi.MolToInchi(mol) or ""
    inchi_key = inchi.InchiToInchiKey(inchi_str) if inchi_str else ""

    return {
        "molecular_formula": rdMolDescriptors.CalcMolFormula(mol),
        "molecular_weight": round(Descriptors.MolWt(mol), 4),
        "num_atoms": mol.GetNumAtoms(),
        "num_heavy_atoms": mol.GetNumHeavyAtoms(),
        "num_bonds": mol.GetNumBonds(),
        "num_rings": rdMolDescriptors.CalcNumRings(mol),
        "is_aromatic": any(atom.GetIsAromatic() for atom in mol.GetAtoms()),
        "aromatic_atom_indices": aromatic_atom_indices,
        "chirality_centers": [
            {"atom_index": idx, "configuration": cfg}
            for idx, cfg in chiral_centers
        ],
        "bond_types": bond_counts,
        "bond_type_atoms": bond_type_atoms,
        "functional_groups": functional_groups,
        "hydrogen_bond_donors": hbd_count,
        "hydrogen_bond_donor_atoms": sorted(donor_atoms),
        "hydrogen_bond_acceptors": hba_count,
        "hydrogen_bond_acceptor_atoms": sorted(acceptor_atoms),
        "logP": round(Descriptors.MolLogP(mol), 4),
        "tpsa": round(Descriptors.TPSA(mol), 4),
        "rotatable_bonds": rot_bond_count,
        "rotatable_bond_atoms": sorted(rotatable_atoms),
        "formal_charge": Chem.GetFormalCharge(mol),
        "smiles": Chem.MolToSmiles(mol),
        "inchi": inchi_str,
        "inchi_key": inchi_key,
    }


def get_bond_analysis(smiles: str):
    mol = Chem.MolFromSmiles(smiles)
    if mol is None:
        return None

    mol = Chem.AddHs(mol)
    AllChem.EmbedMolecule(mol, randomSeed=42)
    try:
        AllChem.MMFFOptimizeMolecule(mol)
    except Exception:
        pass

    conf = mol.GetConformer() if mol.GetNumConformers() > 0 else None

    bonds = []
    for bond in mol.GetBonds():
        a1 = bond.GetBeginAtom()
        a2 = bond.GetEndAtom()
        bt = bond.GetBondType()
        bond_type_str = {
            rdchem.BondType.SINGLE: "single",
            rdchem.BondType.DOUBLE: "double",
            rdchem.BondType.TRIPLE: "triple",
            rdchem.BondType.AROMATIC: "aromatic",
        }.get(bt, str(bt))

        bond_length = None
        if conf:
            pos1 = conf.GetAtomPosition(a1.GetIdx())
            pos2 = conf.GetAtomPosition(a2.GetIdx())
            bond_length = round(pos1.Distance(pos2), 3)

        bonds.append({
            "atom1": {"index": a1.GetIdx(), "symbol": a1.GetSymbol()},
            "atom2": {"index": a2.GetIdx(), "symbol": a2.GetSymbol()},
            "bond_type": bond_type_str,
            "bond_length": bond_length,
            "is_conjugated": bond.GetIsConjugated(),
            "is_in_ring": bond.IsInRing(),
        })

    # Intermolecular forces analysis
    mol_no_h = Chem.RemoveHs(mol)
    hbd = rdMolDescriptors.CalcNumHBD(mol_no_h)
    hba = rdMolDescriptors.CalcNumHBA(mol_no_h)
    charge = Chem.GetFormalCharge(mol_no_h)
    mw = Descriptors.MolWt(mol_no_h)

    forces_detailed = []

    # Check for polarity
    has_polar_bonds = False
    polar_atoms_found = []
    polar_atoms_set = {"N", "O", "F", "Cl", "S", "P"}
    for atom in mol_no_h.GetAtoms():
        if atom.GetSymbol() in polar_atoms_set:
            has_polar_bonds = True
            polar_atoms_found.append(atom.GetSymbol())

    # London dispersion - always present
    forces_detailed.append({
        "name": "London dispersion forces",
        "present": True,
        "reason_en": f"Present in all molecules. Caused by temporary fluctuations in electron density creating instantaneous dipoles. Strength increases with molecular weight ({round(mw, 1)} g/mol) and surface area.",
        "reason_de": f"In allen Molekuelen vorhanden. Verursacht durch temporaere Schwankungen der Elektronendichte, die kurzzeitige Dipole erzeugen. Staerke steigt mit Molmasse ({round(mw, 1)} g/mol) und Oberflaeche.",
        "responsible_groups": ["all atoms (electron clouds)"],
    })

    if has_polar_bonds:
        unique_polar = sorted(set(polar_atoms_found))
        forces_detailed.append({
            "name": "dipole-dipole interactions",
            "present": True,
            "reason_en": f"This molecule has polar bonds due to atoms with different electronegativities: {', '.join(unique_polar)}. The resulting permanent dipole causes attraction between molecules.",
            "reason_de": f"Dieses Molekuel hat polare Bindungen durch Atome mit unterschiedlichen Elektronegativitaeten: {', '.join(unique_polar)}. Der resultierende permanente Dipol verursacht Anziehung zwischen Molekuelen.",
            "responsible_groups": [f"{a} atoms" for a in unique_polar],
        })

    if hbd > 0 and hba > 0:
        # Find which atoms are donors/acceptors
        donor_pattern = Chem.MolFromSmarts("[#7,#8,#16][H]")
        acceptor_pattern = Chem.MolFromSmarts("[#7,#8,#16]")
        donor_atoms = []
        acceptor_atoms = []
        if donor_pattern:
            for match in mol_no_h.GetSubstructMatches(donor_pattern):
                a = mol_no_h.GetAtomWithIdx(match[0])
                donor_atoms.append(f"{a.GetSymbol()}(#{match[0]})")
        if acceptor_pattern:
            for match in mol_no_h.GetSubstructMatches(acceptor_pattern):
                a = mol_no_h.GetAtomWithIdx(match[0])
                acceptor_atoms.append(f"{a.GetSymbol()}(#{match[0]})")
        forces_detailed.append({
            "name": "hydrogen bonding",
            "present": True,
            "reason_en": f"This molecule has {hbd} H-bond donor(s) and {hba} acceptor(s). Hydrogen bonding occurs when H attached to N, O, or F interacts with a lone pair on another electronegative atom. Donors: {', '.join(donor_atoms[:5])}. Acceptors: {', '.join(acceptor_atoms[:5])}.",
            "reason_de": f"Dieses Molekuel hat {hbd} H-Brueckendonor(en) und {hba} Akzeptor(en). Wasserstoffbruecken entstehen, wenn H an N, O oder F mit einem freien Elektronenpaar eines anderen elektronegativen Atoms wechselwirkt. Donoren: {', '.join(donor_atoms[:5])}. Akzeptoren: {', '.join(acceptor_atoms[:5])}.",
            "responsible_groups": list(set(donor_atoms[:5] + acceptor_atoms[:5])),
        })
    elif hbd > 0 or hba > 0:
        forces_detailed.append({
            "name": "hydrogen bonding",
            "present": True,
            "reason_en": f"This molecule can form hydrogen bonds with other molecules ({hbd} donor(s), {hba} acceptor(s)).",
            "reason_de": f"Dieses Molekuel kann Wasserstoffbruecken mit anderen Molekuelen bilden ({hbd} Donor(en), {hba} Akzeptor(en)).",
            "responsible_groups": [f"{hbd} donors", f"{hba} acceptors"],
        })

    if charge != 0:
        forces_detailed.append({
            "name": "ion-dipole interactions",
            "present": True,
            "reason_en": f"This molecule has a formal charge of {charge:+d}, enabling strong ion-dipole interactions with polar solvents like water.",
            "reason_de": f"Dieses Molekuel hat eine Formalladung von {charge:+d}, was starke Ion-Dipol-Wechselwirkungen mit polaren Loesungsmitteln wie Wasser ermoeglicht.",
            "responsible_groups": ["charged atoms"],
        })
        forces_detailed.append({
            "name": "ionic interactions",
            "present": True,
            "reason_en": f"The formal charge ({charge:+d}) allows electrostatic attraction with oppositely charged species.",
            "reason_de": f"Die Formalladung ({charge:+d}) ermoeglicht elektrostatische Anziehung mit entgegengesetzt geladenen Teilchen.",
            "responsible_groups": ["charged atoms"],
        })

    if any(atom.GetIsAromatic() for atom in mol_no_h.GetAtoms()):
        aromatic_atoms = [f"{a.GetSymbol()}(#{a.GetIdx()})" for a in mol_no_h.GetAtoms() if a.GetIsAromatic()]
        forces_detailed.append({
            "name": "pi-pi stacking",
            "present": True,
            "reason_en": f"This molecule contains aromatic ring(s) with delocalized pi electrons ({len(aromatic_atoms)} aromatic atoms). These planar rings can stack parallel, creating attractive interactions.",
            "reason_de": f"Dieses Molekuel enthaelt aromatische Ring(e) mit delokalisierten Pi-Elektronen ({len(aromatic_atoms)} aromatische Atome). Diese planaren Ringe koennen sich parallel stapeln und anziehende Wechselwirkungen erzeugen.",
            "responsible_groups": aromatic_atoms[:8],
        })

    return {
        "bonds": bonds,
        "total_bonds": len(bonds),
        "intermolecular_forces": [f["name"] for f in forces_detailed],
        "forces_detailed": forces_detailed,
        "polarity_indicators": {
            "has_polar_bonds": has_polar_bonds,
            "hydrogen_bond_donors": hbd,
            "hydrogen_bond_acceptors": hba,
            "formal_charge": charge,
            "molecular_weight": round(mw, 2),
        }
    }


def get_2d_svg(
    smiles: str,
    width: int = 400,
    height: int = 300,
    number_carbons: bool = False,
    highlight_atoms: list = None,
):
    mol = Chem.MolFromSmiles(smiles)
    if mol is None:
        return None

    AllChem.Compute2DCoords(mol)
    drawer = rdMolDraw2D.MolDraw2DSVG(width, height)
    drawer.drawOptions().addStereoAnnotation = True
    drawer.drawOptions().addAtomIndices = False

    if number_carbons:
        c_count = 0
        for atom in mol.GetAtoms():
            if atom.GetSymbol() == "C":
                c_count += 1
                atom.SetProp("atomNote", str(c_count))

    return _draw_with_highlights(mol, drawer, highlight_atoms)


def detect_chirality(smiles: str):
    mol = Chem.MolFromSmiles(smiles)
    if mol is None:
        return None

    Chem.AssignStereochemistry(mol, cleanIt=True, force=True)
    chiral_centers = Chem.FindMolChiralCenters(mol, includeUnassigned=True)

    # Build a per-element counter so we can label e.g. "C2", "C5"
    element_counter = {}
    atom_labels = {}
    for a in mol.GetAtoms():
        sym = a.GetSymbol()
        element_counter.setdefault(sym, 0)
        element_counter[sym] += 1
        atom_labels[a.GetIdx()] = f"{sym}{element_counter[sym]}"

    centers = []
    for atom_idx, config in chiral_centers:
        atom = mol.GetAtomWithIdx(atom_idx)
        neighbors = [
            {"index": n.GetIdx(), "symbol": n.GetSymbol(), "label": atom_labels.get(n.GetIdx(), n.GetSymbol())}
            for n in atom.GetNeighbors()
        ]
        centers.append({
            "atom_index": atom_idx,
            "atom_symbol": atom.GetSymbol(),
            "atom_label": atom_labels.get(atom_idx, atom.GetSymbol()),
            "configuration": config if config != "?" else "not specified",
            "neighbors": neighbors,
        })

    # Simple meso check: has chiral centers but molecule has internal symmetry
    is_meso = False
    if len(centers) >= 2:
        canon = Chem.MolToSmiles(mol)
        # If the molecule has chiral centers but no optical rotation,
        # it might be meso. A simple heuristic: check if removing stereochemistry
        # and re-adding gives the same canonical SMILES
        mol_no_stereo = Chem.MolFromSmiles(Chem.MolToSmiles(mol, isomericSmiles=False))
        if mol_no_stereo:
            Chem.AssignStereochemistry(mol_no_stereo, cleanIt=True, force=True)
            new_centers = Chem.FindMolChiralCenters(mol_no_stereo, includeUnassigned=True)
            if len(new_centers) == 0 and len(centers) > 0:
                is_meso = True

    has_optical_activity = len(centers) > 0 and not is_meso

    return {
        "num_chiral_centers": len(centers),
        "centers": centers,
        "is_meso": is_meso,
        "has_optical_activity": has_optical_activity,
    }


def get_3d_molblock(smiles: str) -> str | None:
    """Generate 3D coordinates and return as MOL block (SDF format)."""
    mol = Chem.MolFromSmiles(smiles)
    if mol is None:
        return None
    mol = Chem.AddHs(mol)
    result = AllChem.EmbedMolecule(mol, randomSeed=42)
    if result == -1:
        # Fallback: try without distance geometry
        AllChem.EmbedMolecule(mol, AllChem.ETKDGv3())
    try:
        AllChem.MMFFOptimizeMolecule(mol, maxIters=500)
    except Exception:
        pass
    return Chem.MolToMolBlock(mol)


def _draw_with_highlights(mol, drawer, highlight_atoms=None):
    """Shared helper to draw molecule with optional atom/bond highlighting."""
    if highlight_atoms:
        ha_set = set(highlight_atoms)
        highlight_atom_map = {}
        highlight_bond_map = {}
        highlight_radii = {}

        for idx in highlight_atoms:
            if idx < mol.GetNumAtoms():
                highlight_atom_map[idx] = [(0.0, 0.85, 1.0, 0.5)]
                highlight_radii[idx] = 0.4

        for bond in mol.GetBonds():
            a1 = bond.GetBeginAtomIdx()
            a2 = bond.GetEndAtomIdx()
            if a1 in ha_set and a2 in ha_set:
                highlight_bond_map[bond.GetIdx()] = [(0.0, 0.85, 1.0, 0.5)]

        drawer.DrawMoleculeWithHighlights(
            mol, "", highlight_atom_map, highlight_bond_map, highlight_radii, {}
        )
    else:
        drawer.DrawMolecule(mol)
    drawer.FinishDrawing()
    return drawer.GetDrawingText()


# Valence electrons for common elements
_VALENCE_ELECTRONS = {
    "H": 1, "C": 4, "N": 5, "O": 6, "F": 7, "S": 6, "P": 5,
    "Cl": 7, "Br": 7, "I": 7, "Se": 6, "B": 3, "Si": 4,
}


def get_2d_svg_explicit_h(
    smiles: str, width: int = 400, height: int = 300,
    highlight_atoms: list = None,
) -> str | None:
    """Generate 2D SVG with all hydrogens shown explicitly."""
    mol = Chem.MolFromSmiles(smiles)
    if mol is None:
        return None
    mol = Chem.AddHs(mol)
    AllChem.Compute2DCoords(mol)
    drawer = rdMolDraw2D.MolDraw2DSVG(width, height)
    drawer.drawOptions().addStereoAnnotation = True
    return _draw_with_highlights(mol, drawer, highlight_atoms)


def get_2d_svg_lewis(
    smiles: str, width: int = 500, height: int = 400,
    highlight_atoms: list = None,
) -> str | None:
    """Generate Lewis structure SVG with explicit H and lone pair annotations."""
    mol = Chem.MolFromSmiles(smiles)
    if mol is None:
        return None
    mol = Chem.AddHs(mol)
    AllChem.Compute2DCoords(mol)

    # Calculate and annotate lone pairs
    for atom in mol.GetAtoms():
        sym = atom.GetSymbol()
        valence_e = _VALENCE_ELECTRONS.get(sym)
        if valence_e is None:
            continue

        # Total bond order (sum of bond orders from this atom)
        total_bond_order = 0
        for bond in atom.GetBonds():
            bt = bond.GetBondTypeAsDouble()
            total_bond_order += bt

        formal_charge = atom.GetFormalCharge()
        # Non-bonding electrons = valence_e - total_bond_order - formal_charge
        non_bonding = valence_e - total_bond_order - formal_charge
        lone_pairs = int(non_bonding / 2) if non_bonding > 0 else 0

        if lone_pairs > 0:
            # Use colon-style notation for lone pairs
            if lone_pairs == 1:
                dots = ":"
            elif lone_pairs == 2:
                dots = ": :"
            elif lone_pairs == 3:
                dots = ": : :"
            else:
                dots = f"{lone_pairs}LP"
            atom.SetProp("atomNote", dots)

    drawer = rdMolDraw2D.MolDraw2DSVG(width, height)
    drawer.drawOptions().addStereoAnnotation = True
    drawer.drawOptions().annotationFontScale = 0.6
    return _draw_with_highlights(mol, drawer, highlight_atoms)
