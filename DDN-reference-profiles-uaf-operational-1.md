[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# uaf.operational@1

UAF Operational domain: operational performers/nodes/activities and exchanges; performs and assignment relations.

graph projection UAF Operational domain view

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-uaf-operational-1)

## Primary palette

[`uaf.opactivity`](DDN-reference-roles-uaf-opactivity) [`uaf.opexchange`](DDN-reference-roles-uaf-opexchange) [`uaf.opnode`](DDN-reference-roles-uaf-opnode) [`uaf.opperformer`](DDN-reference-roles-uaf-opperformer)

Additional context roles

[`uaf.actualorganization`](DDN-reference-roles-uaf-actualorganization) [`uaf.actualperson`](DDN-reference-roles-uaf-actualperson) [`uaf.actualresource`](DDN-reference-roles-uaf-actualresource) [`uaf.archdesc`](DDN-reference-roles-uaf-archdesc) [`uaf.asset`](DDN-reference-roles-uaf-asset) [`uaf.capability`](DDN-reference-roles-uaf-capability) [`uaf.dictionaryentry`](DDN-reference-roles-uaf-dictionaryentry) [`uaf.enterprisegoal`](DDN-reference-roles-uaf-enterprisegoal) [`uaf.enterprisevision`](DDN-reference-roles-uaf-enterprisevision) [`uaf.implementer`](DDN-reference-roles-uaf-implementer) [`uaf.modelref`](DDN-reference-roles-uaf-modelref) [`uaf.organization`](DDN-reference-roles-uaf-organization) [`uaf.person`](DDN-reference-roles-uaf-person) [`uaf.post`](DDN-reference-roles-uaf-post) [`uaf.project`](DDN-reference-roles-uaf-project) [`uaf.projectmilestone`](DDN-reference-roles-uaf-projectmilestone) [`uaf.protocol`](DDN-reference-roles-uaf-protocol) [`uaf.resource`](DDN-reference-roles-uaf-resource) [`uaf.resourcefunction`](DDN-reference-roles-uaf-resourcefunction) [`uaf.resourceperformer`](DDN-reference-roles-uaf-resourceperformer) [`uaf.responsibility`](DDN-reference-roles-uaf-responsibility) [`uaf.securitycontrol`](DDN-reference-roles-uaf-securitycontrol) [`uaf.securityelement`](DDN-reference-roles-uaf-securityelement) [`uaf.servicefunction`](DDN-reference-roles-uaf-servicefunction) [`uaf.servicepolicy`](DDN-reference-roles-uaf-servicepolicy) [`uaf.servicespec`](DDN-reference-roles-uaf-servicespec) [`uaf.standard`](DDN-reference-roles-uaf-standard) [`uaf.standardcollection`](DDN-reference-roles-uaf-standardcollection) [`uaf.strategicphase`](DDN-reference-roles-uaf-strategicphase) [`uaf.system`](DDN-reference-roles-uaf-system) [`uaf.systemfunction`](DDN-reference-roles-uaf-systemfunction) [`uaf.technology`](DDN-reference-roles-uaf-technology) [`uaf.threat`](DDN-reference-roles-uaf-threat) [`uaf.viewpoint`](DDN-reference-roles-uaf-viewpoint) [`uaf.workpackage`](DDN-reference-roles-uaf-workpackage)

## Relationship roles

[`uaf.assignedto`](DDN-reference-roles-relation-uaf-assignedto) [`uaf.capabilitydependency`](DDN-reference-roles-relation-uaf-capabilitydependency) [`uaf.complieswith`](DDN-reference-roles-relation-uaf-complieswith) [`uaf.exhibits`](DDN-reference-roles-relation-uaf-exhibits) [`uaf.forecast`](DDN-reference-roles-relation-uaf-forecast) [`uaf.mapsto`](DDN-reference-roles-relation-uaf-mapsto) [`uaf.milestonedependency`](DDN-reference-roles-relation-uaf-milestonedependency) [`uaf.mitigates`](DDN-reference-roles-relation-uaf-mitigates) [`uaf.owns`](DDN-reference-roles-relation-uaf-owns) [`uaf.performs`](DDN-reference-roles-relation-uaf-performs) [`uaf.satisfiescapability`](DDN-reference-roles-relation-uaf-satisfiescapability) [`uaf.supports`](DDN-reference-roles-relation-uaf-supports) [`uml.flow`](DDN-reference-roles-relation-uml-flow)

Legal endpoints

| Relation | Source roles | Target roles | Self relation |
| --- | --- | --- | --- |
| `uaf.assignedto` | uaf.actualorganization, uaf.actualperson, uaf.organization, uaf.person, uaf.post | uaf.actualorganization, uaf.actualperson, uaf.actualresource, uaf.archdesc, uaf.asset, uaf.capability, uaf.dictionaryentry, uaf.enterprisegoal, uaf.enterprisevision, uaf.implementer, uaf.modelref, uaf.opactivity, uaf.opexchange, uaf.opnode, uaf.opperformer, uaf.organization, uaf.person, uaf.post, uaf.project, uaf.projectmilestone, uaf.protocol, uaf.resource, uaf.resourcefunction, uaf.resourceperformer, uaf.responsibility, uaf.securitycontrol, uaf.securityelement, uaf.servicefunction, uaf.servicepolicy, uaf.servicespec, uaf.standard, uaf.standardcollection, uaf.strategicphase, uaf.system, uaf.systemfunction, uaf.technology, uaf.threat, uaf.viewpoint, uaf.workpackage | Not allowed |
| `uaf.capabilitydependency` | uaf.capability | uaf.capability | Not allowed |
| `uaf.complieswith` | uaf.actualorganization, uaf.actualperson, uaf.actualresource, uaf.archdesc, uaf.asset, uaf.capability, uaf.dictionaryentry, uaf.enterprisegoal, uaf.enterprisevision, uaf.implementer, uaf.modelref, uaf.opactivity, uaf.opexchange, uaf.opnode, uaf.opperformer, uaf.organization, uaf.person, uaf.post, uaf.project, uaf.projectmilestone, uaf.protocol, uaf.resource, uaf.resourcefunction, uaf.resourceperformer, uaf.responsibility, uaf.securitycontrol, uaf.securityelement, uaf.servicefunction, uaf.servicepolicy, uaf.servicespec, uaf.standard, uaf.standardcollection, uaf.strategicphase, uaf.system, uaf.systemfunction, uaf.technology, uaf.threat, uaf.viewpoint, uaf.workpackage | uaf.servicepolicy, uaf.standard, uaf.standardcollection | Not allowed |
| `uaf.exhibits` | uaf.actualresource, uaf.implementer, uaf.opactivity, uaf.opexchange, uaf.opnode, uaf.opperformer, uaf.resource, uaf.resourcefunction, uaf.resourceperformer, uaf.servicespec, uaf.system, uaf.systemfunction | uaf.capability | Not allowed |
| `uaf.forecast` | uaf.actualorganization, uaf.actualperson, uaf.actualresource, uaf.archdesc, uaf.asset, uaf.capability, uaf.dictionaryentry, uaf.enterprisegoal, uaf.enterprisevision, uaf.implementer, uaf.modelref, uaf.opactivity, uaf.opexchange, uaf.opnode, uaf.opperformer, uaf.organization, uaf.person, uaf.post, uaf.project, uaf.projectmilestone, uaf.protocol, uaf.resource, uaf.resourcefunction, uaf.resourceperformer, uaf.responsibility, uaf.securitycontrol, uaf.securityelement, uaf.servicefunction, uaf.servicepolicy, uaf.servicespec, uaf.standard, uaf.standardcollection, uaf.strategicphase, uaf.system, uaf.systemfunction, uaf.technology, uaf.threat, uaf.viewpoint, uaf.workpackage | uaf.actualorganization, uaf.actualperson, uaf.actualresource, uaf.archdesc, uaf.asset, uaf.capability, uaf.dictionaryentry, uaf.enterprisegoal, uaf.enterprisevision, uaf.implementer, uaf.modelref, uaf.opactivity, uaf.opexchange, uaf.opnode, uaf.opperformer, uaf.organization, uaf.person, uaf.post, uaf.project, uaf.projectmilestone, uaf.protocol, uaf.resource, uaf.resourcefunction, uaf.resourceperformer, uaf.responsibility, uaf.securitycontrol, uaf.securityelement, uaf.servicefunction, uaf.servicepolicy, uaf.servicespec, uaf.standard, uaf.standardcollection, uaf.strategicphase, uaf.system, uaf.systemfunction, uaf.technology, uaf.threat, uaf.viewpoint, uaf.workpackage | Not allowed |
| `uaf.mapsto` | uaf.actualorganization, uaf.actualperson, uaf.actualresource, uaf.archdesc, uaf.asset, uaf.capability, uaf.dictionaryentry, uaf.enterprisegoal, uaf.enterprisevision, uaf.implementer, uaf.modelref, uaf.opactivity, uaf.opexchange, uaf.opnode, uaf.opperformer, uaf.organization, uaf.person, uaf.post, uaf.project, uaf.projectmilestone, uaf.protocol, uaf.resource, uaf.resourcefunction, uaf.resourceperformer, uaf.responsibility, uaf.securitycontrol, uaf.securityelement, uaf.servicefunction, uaf.servicepolicy, uaf.servicespec, uaf.standard, uaf.standardcollection, uaf.strategicphase, uaf.system, uaf.systemfunction, uaf.technology, uaf.threat, uaf.viewpoint, uaf.workpackage | uaf.actualorganization, uaf.actualperson, uaf.actualresource, uaf.archdesc, uaf.asset, uaf.capability, uaf.dictionaryentry, uaf.enterprisegoal, uaf.enterprisevision, uaf.implementer, uaf.modelref, uaf.opactivity, uaf.opexchange, uaf.opnode, uaf.opperformer, uaf.organization, uaf.person, uaf.post, uaf.project, uaf.projectmilestone, uaf.protocol, uaf.resource, uaf.resourcefunction, uaf.resourceperformer, uaf.responsibility, uaf.securitycontrol, uaf.securityelement, uaf.servicefunction, uaf.servicepolicy, uaf.servicespec, uaf.standard, uaf.standardcollection, uaf.strategicphase, uaf.system, uaf.systemfunction, uaf.technology, uaf.threat, uaf.viewpoint, uaf.workpackage | Not allowed |
| `uaf.milestonedependency` | uaf.projectmilestone | uaf.project, uaf.projectmilestone | Not allowed |
| `uaf.mitigates` | uaf.securitycontrol | uaf.threat | Not allowed |
| `uaf.owns` | uaf.actualorganization, uaf.actualperson, uaf.organization, uaf.person, uaf.post | uaf.actualorganization, uaf.actualperson, uaf.actualresource, uaf.archdesc, uaf.asset, uaf.capability, uaf.dictionaryentry, uaf.enterprisegoal, uaf.enterprisevision, uaf.implementer, uaf.modelref, uaf.opactivity, uaf.opexchange, uaf.opnode, uaf.opperformer, uaf.organization, uaf.person, uaf.post, uaf.project, uaf.projectmilestone, uaf.protocol, uaf.resource, uaf.resourcefunction, uaf.resourceperformer, uaf.responsibility, uaf.securitycontrol, uaf.securityelement, uaf.servicefunction, uaf.servicepolicy, uaf.servicespec, uaf.standard, uaf.standardcollection, uaf.strategicphase, uaf.system, uaf.systemfunction, uaf.technology, uaf.threat, uaf.viewpoint, uaf.workpackage | Not allowed |
| `uaf.performs` | uaf.actualorganization, uaf.actualperson, uaf.implementer, uaf.opnode, uaf.opperformer, uaf.organization, uaf.person, uaf.post, uaf.resourceperformer | uaf.opactivity, uaf.resourcefunction, uaf.servicefunction, uaf.systemfunction | Not allowed |
| `uaf.satisfiescapability` | uaf.actualorganization, uaf.actualperson, uaf.actualresource, uaf.archdesc, uaf.asset, uaf.capability, uaf.dictionaryentry, uaf.enterprisegoal, uaf.enterprisevision, uaf.implementer, uaf.modelref, uaf.opactivity, uaf.opexchange, uaf.opnode, uaf.opperformer, uaf.organization, uaf.person, uaf.post, uaf.project, uaf.projectmilestone, uaf.protocol, uaf.resource, uaf.resourcefunction, uaf.resourceperformer, uaf.responsibility, uaf.securitycontrol, uaf.securityelement, uaf.servicefunction, uaf.servicepolicy, uaf.servicespec, uaf.standard, uaf.standardcollection, uaf.strategicphase, uaf.system, uaf.systemfunction, uaf.technology, uaf.threat, uaf.viewpoint, uaf.workpackage | uaf.capability | Not allowed |
| `uaf.supports` | uaf.actualorganization, uaf.actualperson, uaf.actualresource, uaf.archdesc, uaf.asset, uaf.capability, uaf.dictionaryentry, uaf.enterprisegoal, uaf.enterprisevision, uaf.implementer, uaf.modelref, uaf.opactivity, uaf.opexchange, uaf.opnode, uaf.opperformer, uaf.organization, uaf.person, uaf.post, uaf.project, uaf.projectmilestone, uaf.protocol, uaf.resource, uaf.resourcefunction, uaf.resourceperformer, uaf.responsibility, uaf.securitycontrol, uaf.securityelement, uaf.servicefunction, uaf.servicepolicy, uaf.servicespec, uaf.standard, uaf.standardcollection, uaf.strategicphase, uaf.system, uaf.systemfunction, uaf.technology, uaf.threat, uaf.viewpoint, uaf.workpackage | uaf.actualorganization, uaf.actualperson, uaf.actualresource, uaf.archdesc, uaf.asset, uaf.capability, uaf.dictionaryentry, uaf.enterprisegoal, uaf.enterprisevision, uaf.implementer, uaf.modelref, uaf.opactivity, uaf.opexchange, uaf.opnode, uaf.opperformer, uaf.organization, uaf.person, uaf.post, uaf.project, uaf.projectmilestone, uaf.protocol, uaf.resource, uaf.resourcefunction, uaf.resourceperformer, uaf.responsibility, uaf.securitycontrol, uaf.securityelement, uaf.servicefunction, uaf.servicepolicy, uaf.servicespec, uaf.standard, uaf.standardcollection, uaf.strategicphase, uaf.system, uaf.systemfunction, uaf.technology, uaf.threat, uaf.viewpoint, uaf.workpackage | Not allowed |
| `uml.flow` | uaf.opactivity | uaf.opactivity | Not allowed |

## Profile verification

- The operational palette contains its named domain roles. Cross-domain UAF context can be selected explicitly without changing those role identities.

- Every UAF verb keeps the exact registry source/target sets; shared arrow artwork does not widen them.

- Roadmaps, forecast tables and dictionaries can reference separate timeline/table views; those projections are not silently enabled inside this graph profile.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "uaf.operational@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create a domain role; add an explicit cross-domain reference when needed; connect a permitted UAF verb; inspect endpoint diagnostics.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- UAF XMI interchange

- architecture analysis/execution

- formal OMG certification

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/uaf-operational-1.html). Current contract: `ddn-next-1`, utility API 1.0.
