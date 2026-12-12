---
description: Read when the task is validating and encoding data.
---

# Validating and encoding data

Describe data once and decode, validate, encode or convert it to and from JSON, YAML, TOML, CSV, XML and binary formats.

A package marked pre-release has a pre-release as its latest version on npm. One marked behind effect depends on an `effect` range that leaves out the latest stable Effect 4 release, so installing it holds `effect` back.

- `effect`: Schema, SchemaGetter, SchemaTransformation, JsonSchema, SchemaRepresentation, Codegen, SchemaParser, SchemaIssue. Schemas that decode, encode and validate values, derive JSON Schema and Standard Schema, read JSON Schema documents, generate schema source and back errors and classes. Use for every boundary where untyped data enters. Do not add zod or another validator next to it.
- `effect/encoding`: Yaml, Toml, Jsonc, Json5, Csv, Xml, Ini, Ndjson, Base64, Base64Url, Hex, Tar, Zip, Sse, SchemaBinary, JsonArray. Readers and writers for common text and archive formats, server-sent events and a compact binary codec derived from a Schema. Use before reaching for js-yaml, toml, csv-parse or an archive library.
- `effect/protobuf`: ProtobufMessage, ProtobufReader, ProtobufWriter, ProtobufDescriptor. Protocol Buffers messages read and written with Schema. Use instead of protobufjs when a service speaks Protocol Buffers.
- `effect/schema`: Model, VariantSchema. Domain models with variants for the database, JSON input and JSON output of the same entity. Use when one entity needs different shapes for insert, update and API responses.
- `effect/schema`: SchemaJITCompiler, SchemaAOTCompiler. Compiles Schema decoders to JavaScript, lazily at run time or ahead of time into modules a build writes. Use when decoding is hot; the AOT compiler suits runtimes that forbid building functions at run time.
- `@thomasfosterau/effect-parse`: Parser combinators ported from Rust's nom and winnow, for text and bytes. Use to parse a custom text or binary format that no encoding module covers.
- `effect-grammar`: Bidirectional grammar combinators that become Schema codecs, so one grammar both parses and prints. Use when a text format must round-trip through parse and print.
- `effect-units`: Quantities with units whose conversions are checked by the type system. Use when values carry physical or monetary units.
- `effect-pdf`: Reads, creates and edits PDF documents and their forms. Use instead of pdf-lib or pdf-parse.
- `@aidenzepp/effect-xml`: Decodes XML documents into Schema values and encodes them back, with namespaces, from one declaration per element. Use when XML must map to typed values; effect/encoding/Xml alone streams events and elements.
- `effect-schemas` (behind effect): Schemas for common domain values: IP addresses and CIDR blocks, MAC addresses, BICs, crypto addresses, coordinates, postal codes and temperatures. Use when one of these values must be validated and Schema has no built-in for it.
- `effect-libreoffice`: Converts office documents, such as DOCX to PDF, with LibreOffice compiled to WebAssembly. Use to convert documents between office formats and PDF.
- `@thomasfosterau/effect-ical`: iCalendar (RFC 5545) and vCard (RFC 6350) encoding and decoding: typed components, parsers, encoders and builders. Choose it to read or write .ics calendars and vCards; effect/encoding has no calendar or contact format.
- `@effected/images`: Reads the format, MIME type and pixel size of a PNG, JPEG, GIF, WebP or AVIF file from its header bytes, and caches generated images by their parameters. Choose it to learn an image's type and dimensions without decoding it; effect reads no image headers.
