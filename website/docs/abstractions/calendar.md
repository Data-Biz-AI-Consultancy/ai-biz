---
title: Calendar
---

# Calendar

Provider-agnostic calendar. The Calendar abstraction is the product model. Callers do not care whether events live on Google Calendar or another CalDAV server.

**Status:** v1 planned. Implementation has not started.

Macro inspiration: [Macro Calendar](https://docs.macro.com/product/calendar).

## Surfaces

- HTTP/OpenAPI
- MCP

Both surfaces talk to this abstraction.

## Adapters

Prefer CalDAV ([RFC 4791](https://www.rfc-editor.org/rfc/rfc4791.html)) and iCalendar. Vendor APIs cover booking or free-busy gaps.

| Adapter | Role |
| --- | --- |
| CalDAV | Default CalDAV / iCalendar adapter |
| Google Calendar | First adapter. Google Calendar via CalDAV, with the Google Calendar API only where CalDAV cannot cover booking or free-busy |

Source tree: [`src/calendar/`](https://github.com/Data-Biz-AI-Consultancy/ai-biz/tree/main/src/calendar).
