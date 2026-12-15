/* WhiskyBoss Beyond — Help FAQ catalogue
   Rendered as the hub help accordion.
   Copyright (c) WhiskyBoss. All Rights Reserved. WHISKYBOSS-BEYOND-1004-4AB7A3B66C1B9BBB */
(function(g){'use strict';var WB=g.WB=g.WB||{};WB.data=WB.data||{};
WB.data.faq=[
{
id:"FAQ-001",q:"What is WhiskyBoss Beyond?",
a:"Site #1004: ten unique worlds fused into one site, sharing one soul — your profile, DNA, vocabulary, tastes, rhythms and memories persist across every world in your browser."},
{
id:"FAQ-002",q:"Is any of this real?",
a:"The lore, chronicle, genes, relics and star catalogue are fictional (虛構) and labelled as such. Your soul state is real data stored locally in your browser; nothing is sent to a server."},
{
id:"FAQ-003",q:"What is the soul?",
a:"A shared state object (WB.soul) every world can read and mutate: profile, a 256-byte DNA strand, vocabulary, tastes, visit rhythms and a memory ledger. It persists in localStorage under the wb: prefix."},
{
id:"FAQ-004",q:"What does DNA mutation do?",
a:"Worlds and hub actions call WB.soul.mutate(amount, source), which perturbs DNA bytes deterministically from the source string. The dashboard decodes expressed genes from the current bytes."},
{
id:"FAQ-005",q:"How do I open a world?",
a:"Click a world card, or use a hash route such as #/world/mirror. Leaving a world calls its destroy function and returns you to the hub."},
{
id:"FAQ-006",q:"Why does a world card say 'not loaded'?",
a:"That world's script has not registered itself yet. The hub lists all ten worlds from its catalogue regardless; loaded worlds become openable as soon as they register."},
{
id:"FAQ-007",q:"How do quests work?",
a:"Each quest names a metric (visits, memories, vocabulary size, mutations and more) and a target. The board evaluates your live soul snapshot; claimable quests grant DNA mutation and XP."},
{
id:"FAQ-008",q:"How do achievements differ from quests?",
a:"Achievements unlock automatically when their metric target is met and are shown in the gallery with progress. Quests are claimed manually for a reward."},
{
id:"FAQ-009",q:"What is the Codex?",
a:"A searchable fictional lore catalogue covering all ten worlds plus the hub. Reading entries is tracked in your soul and feeds quest and achievement metrics."},
{
id:"FAQ-010",q:"What is the Chronicle?",
a:"A fictional timeline of Beyond history. Filter by world or era; impact scores and tags help you browse 3,200 entries."},
{
id:"FAQ-011",q:"What is the Lexicon analyser?",
a:"Paste text and the hub scores it against an English sentiment/taste lexicon plus fictional Beyond terms, updating your vocabulary and taste profile."},
{
id:"FAQ-012",q:"What are tastes?",
a:"Six taste kinds — sweet, sour, bitter, salty, umami, spicy — accumulated from analysed text and world interactions, shown as bars on the dashboard."},
{
id:"FAQ-013",q:"What are rhythms?",
a:"Visit timestamps recorded in your profile. The dashboard renders a 24-hour histogram so you can see when you tend to visit."},
{
id:"FAQ-014",q:"How do relics unlock?",
a:"Each vault relic names a metric and target. When your snapshot meets it, the relic can be collected; collection is persisted and itself feeds other metrics."},
{
id:"FAQ-015",q:"What does the palette lab do?",
a:"It applies one of 540 catalogued colour palettes as CSS variables across the hub and saves your choice in the soul."},
{
id:"FAQ-016",q:"Can I export my soul?",
a:"Yes. The dashboard exports your full soul state as JSON and can import it back, with validation. Keep the file private; it contains your memories."},
{
id:"FAQ-017",q:"How do I reset everything?",
a:"Use Reset soul on the dashboard. This clears the wb: localStorage state and starts a fresh profile, DNA strand and memory ledger."},
{
id:"FAQ-018",q:"Is my data uploaded anywhere?",
a:"No. This is a static site with zero external dependencies. Soul state lives only in your browser's localStorage."},
{
id:"FAQ-019",q:"What is the fingerprint in the footer?",
a:"A build identifier (WHISKYBOSS-BEYOND-1004-…) marking this site's provenance, alongside the copyright notice."},
{
id:"FAQ-020",q:"Who owns this site?",
a:"Copyright © WhiskyBoss, All Rights Reserved. Licensing enquiries go through a GitHub issue on the repository; see LICENSE."},
{
id:"FAQ-021",q:"Does it work offline?",
a:"Once loaded, the hub and worlds run entirely client-side. Soul persistence uses localStorage, so it survives reloads on the same browser."},
{
id:"FAQ-022",q:"Why 256 DNA bytes?",
a:"One byte per position gives a compact, visualisable strand that the gene catalogue can decode position-by-position in the dashboard."},
{
id:"FAQ-023",q:"What happens when I rename myself?",
a:"Your profile name updates everywhere, a memory is recorded, and your DNA mutates slightly — identity changes leave a mark."},
{
id:"FAQ-024",q:"Can worlds read my memories?",
a:"Yes, by design: WB.soul.memory is shared. Worlds may remember things about your visit and read earlier entries to personalise their behaviour."},
{
id:"FAQ-025",q:"What is WB.logic?",
a:"Each world exposes pure, headless-testable logic under WB.logic.<world>; the hub's own logic lives at WB.logic.core and is covered by tests/test-core.js."},
{
id:"FAQ-026",q:"How are random events seeded?",
a:"WB.rng(seed) is a mulberry32 generator; WB.hash(str) turns strings into stable seeds, so the same source produces the same mutation pattern."},
{
id:"FAQ-027",q:"What keyboard shortcuts exist?",
a:"Press 1–0 to open worlds by position, h for hub, s for soul, c for codex, q for quests, and ? for help. Shortcuts pause while typing in inputs."},
{
id:"FAQ-028",q:"Why does the starfield change?",
a:"The hero canvas projects the star catalogue and twinkles by magnitude; applying a palette recolours the hub around it."},
{
id:"FAQ-029",q:"What does 'simulated' mean on a world?",
a:"That world is a 示意/虛構 simulation or fictional model, not a factual instrument. Honesty labels appear in each world and in the README."},
{
id:"FAQ-030",q:"How many lines is this site?",
a:"The build targets roughly one million lines across core and ten worlds, mostly genuinely-consumed catalogues and logic. The hub reports its own build line count."},
];
})(typeof window!=='undefined'?window:globalThis);
