# Destination-first navigation

| ID | Contract | Acceptance condition |
|---|---|---|
| NAV01 | Immediate destination | A navigation click commits its destination and loading state before any destination read or model resolution. Foreground browser work yields a paint before starting reads. |
| NAV02 | Explicit lifecycle | Loading, running, result and failure remain distinguishable. A loading or failed destination never displays the previous graph as its result. Failures offer Retry without losing Back. |
| NAV03 | Navigation ownership | Source hierarchy, repository scopes, imported files and sessions, Map reports and published model graphs share this lifecycle. Inspector previews update their selected subject before fetching source. |
| NAV04 | Supersession | Back, Forward and a newer destination invalidate prior reads and layout replies. A late success or failure cannot replace the current destination. Reading or returning to a screen never confirms external execution. |
| NAV05 | Verification access and evidence | Source nodes expose Verify model in their header options menu, usable without first selecting anything in Inspector. The header has no separate Verify button. Published node result marks are directly clickable and keyboard accessible. Linked Map objects expose Open verification report only in their context menu, opening directly or presenting an on-canvas report chooser without an Inspector prerequisite. Map captions contain no report controls. Results retain snapshot, reported scope, source correspondence and incomplete outcomes; attempts and loading do not imply verification success. |

The page owns navigation and presentation. Canvas owns revisioned imported sessions. The extension provider owns authorized execution and publication. Existing action confirmation and source/snapshot authority remain unchanged.

| PV01 | Project execution | A C4 system/container options menu exposes Verify project. Its destination appears before availability/preparation reads. The screen shows the selected subject, configuration and exact snapshot, then Run verification submits the registered Invar project action. |
| PV02 | Project result | A new execution never substitutes a previous report for its result. Running, cancellation/failure and published passed/failed/incomplete remain distinguishable. The complete specification, implementation and correspondence inventory remains visible. Back never starts or redispatches execution. |
| PV03 | Reviewed project gates | Schema-2 project reports retain the producer's five ordered workflow gates and return stage. Missing/blocked reviews cannot produce a green whole-project verdict even when scoped evidence passed. Gate nodes remain selectable and the summary exposes the return stage. Historical schema-1 reports retain their original evidence presentation. |

A source workspace exposes its root specification and published project workflow from the Workspace node, including a workspace without production source or a declared C4 boundary. Specification reads are bound to the displayed snapshot and distinguish an absent specification from unavailable recorded bytes. The project action and published report retain the original workspace subject. When a live System Context query has no nodes, open Modules with the Workspace available. Apply this to startup, home, view selection and history navigation. Preserve an explicitly selected snapshot and replace the empty destination in the current history entry.

The live source toolbar opens the workspace root specification directly from the landing view in one click with no selection. The reader uses the displayed snapshot and commits its loading state before reading. It shows the file content or an explicit missing state, and supports Back, Forward, and retry on read failure. Returning restores the originating graph selection and camera. Repository collections, imported diagrams and saved exports do not offer the workspace action.

| SEQ01 | Sequence access | Workspace and Map-node menus open the pinned sequence catalogue. Node entry limits results to that subject or its participants. |
| SEQ02 | Sequence presentation | Opening a scenario paints its loading state first. The Canvas shows participants and ordered messages. The Inspector shows the original DSL statement and the evidence from the same snapshot. |
| SEQ03 | Navigation and failure | Back restores the list and its source view. Missing and invalid declarations have distinct states. A failed sequence does not replace the C4 Map. |

| NAV06 | Internal structure on selection | Selecting a Map object exposes its owned children, outgoing dependencies and pinned source entry or boundary evidence. Selecting a relationship exposes the ordered endpoints and the declaration's implementation citations. An unresolved entry and a resolved leaf have distinct presentations. |
