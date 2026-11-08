# Future request automation — proposal only

There is no backend or automation in this concept demo. Its in-memory “Simulate request” interaction never sends data or creates a request.

If a separate, owner-approved production scope is created, the future flow should be designed and reviewed before implementation:

1. **Validate server-side:** accept only the minimum fields required; validate allowed service/format combinations, preferred local date/time and supplied time zone, lengths, and email syntax. Treat client-side validation as convenience, not security.
2. **Create a private request record:** use an access-controlled store, limit collection to the approved practical fields, and avoid requesting sensitive personal information. Record the request's stated timezone and preserve the visitor's preferred wall-clock date/time accurately.
3. **Notify the owner:** send only the necessary request details through an approved channel and reviewed processor. A notification does not make an appointment.
4. **Acknowledge the visitor:** send an approved receipt that says the request is not a confirmed booking and that Josie must personally confirm availability and details.
5. **Protect and govern the flow:** use anti-spam and rate limiting, secure access and transport, defined deletion/retention, a request deletion process, processor review, and owner-approved privacy/legal disclosures.
6. **Keep confirmation manual:** no slot is reserved and no appointment is confirmed until Josie reviews the request and responds.

Timezone handling must be tested for daylight-saving changes, ambiguous/nonexistent local times, and the visitor's declared zone. A preferred time is a request, not a calendar reservation.

Any later AI FAQ integration is optional, disabled by default, and outside this demo. If separately approved, API keys belong only in server environment variables—not client JavaScript. Review the processor, data sent, disclosure, consent requirements, safety boundaries, fallback, and retention before enabling it.

Newsletter or reminder automation requires separate scope and appropriate permission. Do not send unsolicited marketing.
