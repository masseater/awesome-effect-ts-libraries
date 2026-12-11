---
description: Read when the task is validating and encoding data.
---

# Validating and encoding data

Describe data once and decode, validate, encode or convert it to and from JSON, YAML, TOML, CSV, XML and binary formats.

- `effect`: Schema, SchemaGetter, SchemaTransformation, JsonSchema. Schemas that decode, encode and validate values, derive JSON Schema and Standard Schema, and back errors and classes. Use for every boundary where untyped data enters. Do not add zod or another validator next to it.
- `effect/encoding`: Yaml, Toml, Jsonc, Json5, Csv, Xml, Ini, Ndjson, Base64, Hex, Tar, Zip. Readers and writers for common text and archive formats that plug into Schema. Use before reaching for js-yaml, toml, csv-parse or an archive library.
- `effect/schema`: Model, VariantSchema. Domain models with variants for the database, JSON input and JSON output of the same entity. Use when one entity needs different shapes for insert, update and API responses.
- `@thomasfosterau/effect-parse` (effect `^4.0.0`): Parser combinators ported from Rust's nom and winnow, for text and bytes. Use to parse a custom text or binary format that no encoding module covers.
- `effect-grammar` (effect `>=4.0.0-rc.112 <5`): Bidirectional grammar combinators that become Schema codecs, so one grammar both parses and prints. Use when a text format must round-trip through parse and print.
- `effect-units` (effect `^4.0.0`): Quantities with units whose conversions are checked by the type system. Use when values carry physical or monetary units.
