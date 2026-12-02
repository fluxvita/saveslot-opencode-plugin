# Changelog

## 0.1.1

- The skill keeps the rules the cross-platform test runs showed are needed: no offer to revoke records one by one or in batches when the user asks to delete everything; no internal identifiers in replies; text filters match case exactly and are checked before saying nothing was found; totals come from `saveslot_sql`; "today" and "this month" come from `saveslot_today()`; the answer goes in the reply.

## 0.1.0

- First release: a OpenCode plugin that adds the SaveSlot MCP server (`https://api.saveslot.ai/mcp`, OAuth sign-in) and a `saveslot` skill that says when SaveSlot fits, when to read, and when to offer to record.
