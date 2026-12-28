---
title: Calendar client
---

# Calendar client

Provider-agnostic calendar client. The Calendar client abstraction is the product model. Callers do not care whether events live on Google Calendar or another CalDAV server.

**Status:** LATER planned. Implementation has not started. Calendar client sits in Comms and covers scheduled meetings as calendar events.

Macro inspiration: [Macro Calendar](https://docs.macro.com/product/calendar).

## Inspiration

Calendar client takes [DayOtter](https://github.com/Dayotter/dayotter) as the calendar-client inspiration: one view across Google, Microsoft 365, Apple CalDAV, and ICS calendars, conflict-aware booking, and a confirm-first assistant. Callers still talk to the Calendar client abstraction.

## Surfaces

- HTTP/OpenAPI
- MCP
- Operator UI

Both API surfaces talk to this abstraction. Comms requires an operator UI.

## Adapters

Prefer CalDAV ([RFC 4791](https://www.rfc-editor.org/rfc/rfc4791.html)) and iCalendar. Vendor APIs cover booking or free-busy gaps.

| Adapter | Role |
| --- | --- |
| CalDAV | Default CalDAV / iCalendar adapter |
| Google Calendar | First adapter. Google Calendar via CalDAV, with the Google Calendar API only where CalDAV cannot cover booking or free-busy |

Source tree: [`src/comms/calendar/`](https://github.com/Data-Biz-AI-Consultancy/ai-biz/tree/main/src/comms/calendar).
