[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# c4.dynamic@1

C4 dynamic view: rebadge of the uml.communication@2 machinery — numbered messages (x_message.seq ordering), combined fragments, time/duration constraints.

graph projection C4 dynamic diagram

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-c4-dynamic-1)

## Primary palette

[`object`](DDN-reference-roles-object) [`service`](DDN-reference-roles-service) [`uml.actor`](DDN-reference-roles-uml-actor) [`uml.class`](DDN-reference-roles-uml-class) [`uml.component`](DDN-reference-roles-uml-component)

Additional context roles

[`activity`](DDN-reference-roles-activity) [`aggregate`](DDN-reference-roles-aggregate) [`api`](DDN-reference-roles-api) [`application`](DDN-reference-roles-application) [`archive`](DDN-reference-roles-archive) [`array`](DDN-reference-roles-array) [`backup`](DDN-reference-roles-backup) [`binding`](DDN-reference-roles-binding) [`blob`](DDN-reference-roles-blob) [`bridge`](DDN-reference-roles-bridge) [`bucket`](DDN-reference-roles-bucket) [`c4.container`](DDN-reference-roles-c4-container) [`c4.person`](DDN-reference-roles-c4-person) [`cache`](DDN-reference-roles-cache) [`catalog`](DDN-reference-roles-catalog) [`change`](DDN-reference-roles-change) [`checkpoint`](DDN-reference-roles-checkpoint) [`cloud`](DDN-reference-roles-cloud) [`cloud_account`](DDN-reference-roles-cloud-account) [`cls`](DDN-reference-roles-cls) [`cluster`](DDN-reference-roles-cluster) [`collection`](DDN-reference-roles-collection) [`colocation`](DDN-reference-roles-colocation) [`command`](DDN-reference-roles-command) [`connector`](DDN-reference-roles-connector) [`constraint`](DDN-reference-roles-constraint) [`consumer_group`](DDN-reference-roles-consumer-group) [`container`](DDN-reference-roles-container) [`context`](DDN-reference-roles-context) [`cube`](DDN-reference-roles-cube) [`dashboard`](DDN-reference-roles-dashboard) [`data_product`](DDN-reference-roles-data-product) [`database`](DDN-reference-roles-database) [`dataset`](DDN-reference-roles-dataset) [`dcl`](DDN-reference-roles-dcl) [`dct`](DDN-reference-roles-dct) [`decision`](DDN-reference-roles-decision) [`device`](DDN-reference-roles-device) [`dimension`](DDN-reference-roles-dimension) [`document`](DDN-reference-roles-document) [`domain`](DDN-reference-roles-domain) [`endpoint`](DDN-reference-roles-endpoint) [`entity`](DDN-reference-roles-entity) [`entl`](DDN-reference-roles-entl) [`enumeration`](DDN-reference-roles-enumeration) [`environment`](DDN-reference-roles-environment) [`export`](DDN-reference-roles-export) [`ext`](DDN-reference-roles-ext) [`extension`](DDN-reference-roles-extension) [`fact`](DDN-reference-roles-fact) [`feature`](DDN-reference-roles-feature) [`federation`](DDN-reference-roles-federation) [`field`](DDN-reference-roles-field) [`file`](DDN-reference-roles-file) [`file_set`](DDN-reference-roles-file-set) [`fixture`](DDN-reference-roles-fixture) [`folder`](DDN-reference-roles-folder) [`foreign_table`](DDN-reference-roles-foreign-table) [`function`](DDN-reference-roles-function) [`gateway`](DDN-reference-roles-gateway) [`gpo`](DDN-reference-roles-gpo) [`graph`](DDN-reference-roles-graph) [`graph_edge`](DDN-reference-roles-graph-edge) [`graph_node`](DDN-reference-roles-graph-node) [`history`](DDN-reference-roles-history) [`host`](DDN-reference-roles-host) [`identity`](DDN-reference-roles-identity) [`index`](DDN-reference-roles-index) [`issue`](DDN-reference-roles-issue) [`job`](DDN-reference-roles-job) [`key_value`](DDN-reference-roles-key-value) [`keyspace`](DDN-reference-roles-keyspace) [`log`](DDN-reference-roles-log) [`manifest`](DDN-reference-roles-manifest) [`manual_activity`](DDN-reference-roles-manual-activity) [`map`](DDN-reference-roles-map) [`materialized_view`](DDN-reference-roles-materialized-view) [`message`](DDN-reference-roles-message) [`metric`](DDN-reference-roles-metric) [`model_artifact`](DDN-reference-roles-model-artifact) [`namespace`](DDN-reference-roles-namespace) [`network`](DDN-reference-roles-network) [`note`](DDN-reference-roles-note) [`note.sticky`](DDN-reference-roles-note-sticky) [`observation`](DDN-reference-roles-observation) [`opr`](DDN-reference-roles-opr) [`organization`](DDN-reference-roles-organization) [`partition`](DDN-reference-roles-partition) [`partition_rule`](DDN-reference-roles-partition-rule) [`pipeline`](DDN-reference-roles-pipeline) [`pkg`](DDN-reference-roles-pkg) [`placement`](DDN-reference-roles-placement) [`pol`](DDN-reference-roles-pol) [`procedure`](DDN-reference-roles-procedure) [`prv`](DDN-reference-roles-prv) [`pub`](DDN-reference-roles-pub) [`qlr`](DDN-reference-roles-qlr) [`qry`](DDN-reference-roles-qry) [`query_operation`](DDN-reference-roles-query-operation) [`queue`](DDN-reference-roles-queue) [`rdf`](DDN-reference-roles-rdf) [`record`](DDN-reference-roles-record) [`recovery`](DDN-reference-roles-recovery) [`region`](DDN-reference-roles-region) [`registry`](DDN-reference-roles-registry) [`rel`](DDN-reference-roles-rel) [`replica`](DDN-reference-roles-replica) [`replica_set`](DDN-reference-roles-replica-set) [`report`](DDN-reference-roles-report) [`retention`](DDN-reference-roles-retention) [`role`](DDN-reference-roles-role) [`router`](DDN-reference-roles-router) [`rule`](DDN-reference-roles-rule) [`run`](DDN-reference-roles-run) [`sample`](DDN-reference-roles-sample) [`saved_view`](DDN-reference-roles-saved-view) [`schedule`](DDN-reference-roles-schedule) [`schema`](DDN-reference-roles-schema) [`schema_registry`](DDN-reference-roles-schema-registry) [`search_index`](DDN-reference-roles-search-index) [`security_zone`](DDN-reference-roles-security-zone) [`semantic_model`](DDN-reference-roles-semantic-model) [`sequence`](DDN-reference-roles-sequence) [`set`](DDN-reference-roles-set) [`shard`](DDN-reference-roles-shard) [`site`](DDN-reference-roles-site) [`slo`](DDN-reference-roles-slo) [`snapshot`](DDN-reference-roles-snapshot) [`sql_domain`](DDN-reference-roles-sql-domain) [`sql_type`](DDN-reference-roles-sql-type) [`sub`](DDN-reference-roles-sub) [`subscription`](DDN-reference-roles-subscription) [`synonym`](DDN-reference-roles-synonym) [`table`](DDN-reference-roles-table) [`team`](DDN-reference-roles-team) [`tensor`](DDN-reference-roles-tensor) [`term`](DDN-reference-roles-term) [`test`](DDN-reference-roles-test) [`time_series`](DDN-reference-roles-time-series) [`timeline`](DDN-reference-roles-timeline) [`topic`](DDN-reference-roles-topic) [`trigger`](DDN-reference-roles-trigger) [`uml.artifact`](DDN-reference-roles-uml-artifact) [`uml.collaboration`](DDN-reference-roles-uml-collaboration) [`uml.device`](DDN-reference-roles-uml-device) [`uml.enumeration`](DDN-reference-roles-uml-enumeration) [`uml.executionenv`](DDN-reference-roles-uml-executionenv) [`uml.interface`](DDN-reference-roles-uml-interface) [`uml.metaclass`](DDN-reference-roles-uml-metaclass) [`uml.node`](DDN-reference-roles-uml-node) [`uml.package`](DDN-reference-roles-uml-package) [`uml.stereotype`](DDN-reference-roles-uml-stereotype) [`uml.subject`](DDN-reference-roles-uml-subject) [`uml.usecase`](DDN-reference-roles-uml-usecase) [`unit`](DDN-reference-roles-unit) [`variant`](DDN-reference-roles-variant) [`vector`](DDN-reference-roles-vector) [`view`](DDN-reference-roles-view) [`volume`](DDN-reference-roles-volume) [`webhook`](DDN-reference-roles-webhook) [`wide_column`](DDN-reference-roles-wide-column) [`window`](DDN-reference-roles-window) [`workspace`](DDN-reference-roles-workspace) [`write_operation`](DDN-reference-roles-write-operation) [`zone`](DDN-reference-roles-zone)

## Relationship roles

[`uml.message`](DDN-reference-roles-relation-uml-message)

Legal endpoints

| Relation | Source roles | Target roles | Self relation |
| --- | --- | --- | --- |
| `uml.message` | activity, aggregate, api, application, archive, array, backup, binding, blob, bridge, bucket, c4.container, c4.person, cache, catalog, change, checkpoint, cloud, cloud_account, cls, cluster, collection, colocation, command, connector, constraint, consumer_group, container, context, cube, dashboard, data_product, database, dataset, dcl, dct, decision, device, dimension, document, domain, endpoint, entity, entl, enumeration, environment, export, ext, extension, fact, feature, federation, field, file, file_set, fixture, folder, foreign_table, function, gateway, gpo, graph, graph_edge, graph_node, history, host, identity, index, issue, job, key_value, keyspace, log, manifest, manual_activity, map, materialized_view, message, metric, model_artifact, namespace, network, note, note.sticky, object, observation, opr, organization, partition, partition_rule, pipeline, pkg, placement, pol, procedure, prv, pub, qlr, qry, query_operation, queue, rdf, record, recovery, region, registry, rel, replica, replica_set, report, retention, role, router, rule, run, sample, saved_view, schedule, schema, schema_registry, search_index, security_zone, semantic_model, sequence, service, set, shard, site, slo, snapshot, sql_domain, sql_type, sub, subscription, synonym, table, team, tensor, term, test, time_series, timeline, topic, trigger, uml.actor, uml.artifact, uml.class, uml.collaboration, uml.component, uml.device, uml.enumeration, uml.executionenv, uml.interface, uml.metaclass, uml.node, uml.package, uml.stereotype, uml.subject, uml.usecase, unit, variant, vector, view, volume, webhook, wide_column, window, workspace, write_operation, zone | activity, aggregate, api, application, archive, array, backup, binding, blob, bridge, bucket, c4.container, c4.person, cache, catalog, change, checkpoint, cloud, cloud_account, cls, cluster, collection, colocation, command, connector, constraint, consumer_group, container, context, cube, dashboard, data_product, database, dataset, dcl, dct, decision, device, dimension, document, domain, endpoint, entity, entl, enumeration, environment, export, ext, extension, fact, feature, federation, field, file, file_set, fixture, folder, foreign_table, function, gateway, gpo, graph, graph_edge, graph_node, history, host, identity, index, issue, job, key_value, keyspace, log, manifest, manual_activity, map, materialized_view, message, metric, model_artifact, namespace, network, note, note.sticky, object, observation, opr, organization, partition, partition_rule, pipeline, pkg, placement, pol, procedure, prv, pub, qlr, qry, query_operation, queue, rdf, record, recovery, region, registry, rel, replica, replica_set, report, retention, role, router, rule, run, sample, saved_view, schedule, schema, schema_registry, search_index, security_zone, semantic_model, sequence, service, set, shard, site, slo, snapshot, sql_domain, sql_type, sub, subscription, synonym, table, team, tensor, term, test, time_series, timeline, topic, trigger, uml.actor, uml.artifact, uml.class, uml.collaboration, uml.component, uml.device, uml.enumeration, uml.executionenv, uml.interface, uml.metaclass, uml.node, uml.package, uml.stereotype, uml.subject, uml.usecase, unit, variant, vector, view, volume, webhook, wide_column, window, workspace, write_operation, zone | Allowed |

## Profile verification

- Every visible message has well-formed explicit sequence numbering; reply numbering is dotted beneath its request.

- Numbering is semantic interaction order; screen geometry and node order do not replace it.

- Add combined-fragment references and time/duration constraints; referenced messages must resolve. Preserve explicit numbering independently of graph layout.

- Reuse the named base machinery while retaining this profile identity, method route, styling scope and exclusions. Renderer reuse does not import unrelated method permissions.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "c4.dynamic@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Place participants; connect messages; edit sequence labels and return status.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- runtime execution

- formal conformance

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/c4-dynamic-1.html). Current contract: `ddn-next-1`, utility API 1.0.
