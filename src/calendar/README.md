# Calendar

Provider-agnostic calendar. The Calendar abstraction is the product model. Callers do not care whether events live on Google Calendar or another CalDAV server.

**Status:** v1 placeholder. Implementation has not started.

Macro inspiration: [Macro Calendar](https://docs.macro.com/product/calendar), calendar sync, availability, and booking.

## Surfaces

- HTTP/OpenAPI
- MCP

Both surfaces talk to this abstraction.

## Adapters

Prefer CalDAV ([RFC 4791](https://www.rfc-editor.org/rfc/rfc4791.html)) and iCalendar. Vendor APIs are adapters for booking or free-busy gaps.

| Adapter | Role |
| --- | --- |
| [`caldav/`](caldav/README.md) | Default CalDAV / iCalendar adapter |
| [`google/`](google/README.md) | First adapter. Google Calendar via CalDAV, with the Google Calendar API only where CalDAV cannot cover booking or free-busy |
