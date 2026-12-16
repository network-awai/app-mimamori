<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/app-mimamori — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-app-mimamori-v1`
- **Display Name**: Mimamori Covenant Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `mimamoriCovenantKeepingToRepositoryAnchor` -> `gov.RepositoryAnchor`, `mimamoriCovenantKeepingToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ActorIdentity` (PK: `entityId`) — A registered social actor within the AWAI network plane, bound by manifest.edn contract.
- `KeepingBond` (PK: `entityId`) — An explicit, consent-bound covenant between actors that enables mutual observation without surveillance.
- `SocialCell` (PK: `entityId`) — A bounded social unit with a state machine governing publication lifecycle.
- `KotobaArtifact` (PK: `entityId`) — A S-form specification artifact validated through the Kotoba pipeline.
- `SocialPublication` (PK: `entityId`) — A published artifact within a social cell, governed by bond and cell state.
- `CoverageReport` (PK: `entityId`) — A generated report summarizing bond coverage and cell activity.
