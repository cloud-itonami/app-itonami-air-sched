<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-air-sched — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-air-sched-v1`
- **Display Name**: Air Schedule Management
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `airSchedToRepositoryAnchor` -> `gov.RepositoryAnchor`, `airSchedToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `FlightSchedule` (PK: `entityId`) — A registered airline flight schedule entry containing route, timing, and operational day-of-week information.
- `AirportSlot` (PK: `entityId`) — An airport slot allocation record governing take-off or landing permission at a specific airport.
- `FleetAssignment` (PK: `entityId`) — A record binding a specific aircraft registration to a flight schedule for operational execution.
- `GateAssignment` (PK: `entityId`) — A record assigning a terminal gate to a flight for passenger boarding and baggage handling.
- `FrequencyChange` (PK: `entityId`) — A submitted request to modify the operating frequency or schedule of an existing flight route.
- `CodeshareAgreement` (PK: `entityId`) — A registered codeshare agreement between two airlines allowing one carrier to market flights operated by another.
