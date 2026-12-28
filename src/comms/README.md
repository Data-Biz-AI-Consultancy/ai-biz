# Comms

Communications for the working day. Comms groups Mail client, Calendar client, and Messages client. Comms is part of the AI Biz aggregator.

**Status:** group placeholder. Mail client, Calendar client, and Messages client wait in LATER.

Callers talk to the abstraction inside this group. They do not talk to Gmail, Google Calendar, or an IM network as the product model.

Calendar client covers scheduled meetings as calendar events. Calendar client takes [DayOtter](https://github.com/Dayotter/dayotter) as the calendar-client inspiration. MeetingMinds can do speech-to-text and LLM summaries. It is a meeting extension, at most of Google Meet. It is not a Meetings product in this group.

## Blocks

| Folder | Abstraction | Status |
| --- | --- | --- |
| [`email/`](email/README.md) | Mail client. OpenWren UI study, Godwit AI-native study | LATER |
| [`calendar/`](calendar/README.md) | Calendar client. DayOtter inspiration | LATER |
| [`messages/`](messages/README.md) | Messages client. Direct messages and channels | LATER. Adapter inventory stays later |

## Surfaces

Each block exposes HTTP/OpenAPI, MCP, and an operator UI.

## Boundaries

- Whether Comms writes CRM Leads stays [OD-12](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/open-decisions.md)
