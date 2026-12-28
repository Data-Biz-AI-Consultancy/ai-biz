# Calendar client

Provider-agnostic calendar client. The Calendar client abstraction is the product model. Callers do not care whether events live on Google Calendar or another CalDAV server.

**Status:** LATER placeholder. Implementation has not started. Calendar client sits in [Comms](../README.md) and covers scheduled meetings as calendar events.

Macro inspiration: [Macro Calendar](https://docs.macro.com/product/calendar), calendar sync, availability, and booking.

## Inspiration

[DayOtter](https://github.com/Dayotter/dayotter) is the calendar-client inspiration. Callers still talk to the Calendar client abstraction.

## Surfaces

- HTTP/OpenAPI
- MCP
- Operator UI

Both API surfaces talk to this abstraction. Comms requires an operator UI.

## Adapters

Prefer CalDAV ([RFC 4791](https://www.rfc-editor.org/rfc/rfc4791.html)) and iCalendar. Vendor APIs are adapters for booking or free-busy gaps.

| Adapter | Role |
| --- | --- |
| [`caldav/`](caldav/README.md) | Default CalDAV / iCalendar adapter |
| [`google/`](google/README.md) | First adapter. Google Calendar via CalDAV, with the Google Calendar API only where CalDAV cannot cover booking or free-busy |
