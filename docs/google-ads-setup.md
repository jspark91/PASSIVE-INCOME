# Ethnic House Seoul search campaign setup

Use the public site only after the updated pages and Instagram DM links have
been checked on production. This change does not create or enable a campaign.

| Ad group | Final URL | Initial keywords |
| --- | --- | --- |
| Seoul tattoo | `https://ethnichouseseoul.com/tattoo-in-seoul` | `[tattoo in seoul]`, `"english speaking tattoo seoul"` |
| Fine-line | `https://ethnichouseseoul.com/fine-line-tattoo-seoul` | `[fine line tattoo seoul]`, `"fine line tattoo studio seoul"` |

1. Configure the production GA4 measurement ID with the existing
   `NEXT_PUBLIC_GA_ID` setting at build time. In an eligible test session,
   verify that clicking Instagram DM fires one `instagram_dm_click` event in
   GA4. `dm_placement` identifies the button location; no inquiry text or
   visitor contact details are attached by the click handler.
2. Link GA4 and Google Ads, then create a **secondary** conversion action from
   `instagram_dm_click`. This measures opening Instagram, not a message sent
   or a confirmed booking. Record received inquiries and bookings separately.
3. Create an English Search campaign. Start with Seoul presence targeting, and
   set the approved budget after checking Keyword Planner. Keep search partners
   and Display off during the initial test. Review actual search terms before
   expanding targeting.

References: [Search campaigns](https://support.google.com/google-ads/answer/9510373),
[Keyword Planner](https://support.google.com/google-ads/answer/7337243),
[GA4 conversions in Google Ads](https://support.google.com/google-ads/answer/2375435).
