[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# packet.layout@1

Packet (bit-field) layout: a record's fields drawn as boxes on rows of a fixed number of bits under a bit ruler, as in protocol header figures. Field widths come from the record's data table. Display only: nothing is encoded or decoded.

graph projection Packet header (bit-field) diagram

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-packet-layout-1)

## Primary palette

[`record`](DDN-reference-roles-record)

Additional context roles

[`field`](DDN-reference-roles-field) [`note`](DDN-reference-roles-note)

## Profile verification

- Each record is one packet: its data table has a field column (the field name) and an integer bits column (its width); an optional integer start column places a field at a given bit, and an optional boolean variable column marks a field of variable length drawn at its stated width.

- Fields are drawn in order as boxes on rows of row_bits bits (projection option, default 32) under a bit ruler; bit_origin (left, the default, or right) sets the side of bit 0. A field crossing a row end continues on the next row. Several records are drawn one under another.

- A field without a positive bits value gives error DDN-PACKET-WIDTH; a field that starts before the previous one ends gives error DDN-PACKET-OVERLAP; uncovered bits are drawn hatched and give warning DDN-PACKET-GAP. Notes are drawn beside the packets.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "packet.layout@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create a record and list its fields with their widths in the data table; set bits per row and bit 0 side in the view options.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- encoding or decoding packets

- field values, checksums and byte order

- computing variable lengths

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/packet-layout-1.html). Current contract: `ddn-next-1`, utility API 1.0.
