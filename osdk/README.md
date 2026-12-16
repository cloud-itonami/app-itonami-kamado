<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-kamado — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-kamado-v1`
- **Display Name**: Kamado Closed-Loop Carbon Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kamadoCarbonRefiningToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kamadoCarbonRefiningToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `CarbonBalance` (PK: `entityId`) — Net tCO₂e accounting record per tonne of product, decomposing origin, process, and fate emissions into a D3-compliant total.
- `DecommissionPlan` (PK: `entityId`) — Governed plan for retiring a fossil refinery unit, tracking authorization gates and robotic decommissioning milestones.
- `FeedstockProvenance` (PK: `entityId`) — Origin and geological-storage history of a carbon feedstock, establishing whether it is biogenic or fossil-derived.
- `RefineryAsset` (PK: `entityId`) — Physical refinery asset record tracking observation state, operational status, and decommissioning linkage.
- `RefineryUnit` (PK: `entityId`) — Process unit within a refinery (distillation, cracking, reforming, hydrotreating) with pathway-specific emission profiles.
- `SynthesisRun` (PK: `entityId`) — A closed-loop carbon synthesis execution record tracking feedstock input, product output, and emission accounting.
