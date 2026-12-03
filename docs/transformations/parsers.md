---
sidebar_position: 2
---

# Parsers

Parsing turns an incoming payload into a record governed by the target data type. Test with the same content type, schema, and representative payload that the source system will send.

For JSON document types, [API v3](../gateway/api_v3.md) can validate and persist records against the schema. Cenit's data type parsing also supports XML and EDI when the data type and format are configured for them. The [orders example](../basic_integration.md) uses Cenit's EDI parser for its X12 850 sample.

An [import flow](../workflows/import_flows.md) can pass an HTTP response body to a configured parser. On development builds, the older **Ruby Parser** implementation has been removed. Review import flows that reference it before upgrading and validate the replacement with representative payloads.
