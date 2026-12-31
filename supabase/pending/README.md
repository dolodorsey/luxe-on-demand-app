# Pending database changes (test-only)

Not in `supabase/migrations` on purpose, so nothing applies them to production automatically.
Written and tested against an isolated local Postgres built from the live `cs_*` schema and catalog, with no client data.

- `20261230_prive_sos_parity.up.sql`
- `20261230_prive_sos_parity.down.sql`

Beauty data only (`cs_*`). Nothing here touches the ride tables (`lm_*`) or the older `lod_*` catalog.
Both registries ship empty: no service and no territory is open until the founder opens it.
