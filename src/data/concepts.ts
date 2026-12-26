export const CATEGORIES = [
  'Editorial & Print',
  'OS & Desktop Interfaces',
  'Retro & Nostalgia',
  'Data, Maps & Systems',
  'Games & Interactive Play',
  'Minimalist & Typographic',
  'Real-World Artifacts',
  'Social, Chat & Feeds',
  'Creative & Experimental',
  'Product & Conversion',
] as const;

export type Category = (typeof CATEGORIES)[number];

export interface Concept {
  id: number;
  slug: string;
  title: string;
  category: Category;
  tagline: string;
  aesthetic: string;
  batch: number;
}

type Pitch = readonly [title: string, tagline: string, aesthetic: string];

const batches = [
  [
    ['The Farooq Times Broadsheet', 'AI engineer makes front-page news; side projects get their own desk.', 'Inky serif masthead, ruled columns, warm newsprint'],
    ['Swiss International Grid', 'Read a career in a precise grid of numbered modules.', 'Red accents, asymmetric columns, Helvetica-style type'],
    ['Literary Magazine Essay', 'Follow a first-person story with margin notes and long-form chapters.', 'Quiet serif prose, drop caps, wide margins'],
    ['Academic LaTeX Paper', 'Abstract, methodology, results and citations for one engineering career.', 'Two-column paper, formula-like metadata, numbered references'],
    ['Vintage Book Jacket', 'Open the cover to read about the author and browse the contents.', 'Cloth binding, embossed title, illustrated dust jacket'],
    ['Risograph Punk Zine', 'Flip a DIY zine of project cutouts and handwritten annotations.', 'Photocopy grain, torn edges, hot-orange ink'],
    ['Museum Exhibition Catalog', 'Walk between numbered exhibits spanning work, study and travel.', 'Gallery placards, generous white space, accession numbers'],
    ['Architecture Monograph', 'Browse systems as elevations and site plans, with a caption for each build.', 'Large plates, ruler guides, architectural typesetting'],
    ['Pocket Field Guide', 'Identify projects and skills using a trail-side reference guide.', 'Olive canvas, tab indexes, field sketches'],
    ['Classified Ads Board', 'Read short listings for collaborations, projects and noteworthy achievements.', 'Dense classifieds, boxed ads, tear-off contact tab'],
  ],
  [
    ['Interactive Bash Terminal', 'Type commands to discover projects, print the résumé and find contact details.', 'Monospace shell, green cursor, dark prompt'],
    ['Classic Mac OS 9', 'Double-click a desktop icon to open the portfolio in a period window.', 'Platinum titlebars, pixel icons, gray pinstripes'],
    ['Windows 95 Desktop', 'Launch the résumé, projects and contact book from a Start menu.', 'Teal desktop, beveled controls, gray taskbar'],
    ['macOS Glass Desktop', 'Browse app-like portfolio sections from a dock of frosted windows.', 'Translucent panes, wallpaper gradients, floating dock'],
    ['Hyprland Tiling WM', 'Switch keyboard-driven workspaces to rearrange experience, projects and outreach.', 'Bordered tiles, workspace indicators, bright status bar'],
    ['VS Code IDE Workspace', 'Explore an annotated career repository one file and tab at a time.', 'Syntax highlighting, activity rail, file explorer'],
    ['Notion Wiki Workspace', 'Follow breadcrumbs between linked pages in a personal knowledge base.', 'Nested pages, toggles, soft blocks'],
    ['Spreadsheet / Airtable DB', 'Sort and filter projects into views by tool and category.', 'Frozen columns, colored tags, record drawers'],
    ['Email Inbox Client', 'Open messages from different eras and reply from the contact thread.', 'Folder sidebar, unread badges, message preview'],
    ['Finder File Tree', 'Descend from a top-level folder into projects, places and experience.', 'Three-column file browser, folder icons, preview pane'],
  ],
  [
    ['90s GeoCities Shrine', 'Visit a hand-built homepage with a links page, guestbook and web ring.', 'Tiled backgrounds, pixel badges, neon headings'],
    ['Teletext Ceefax Broadcast', 'Enter a three-digit page number to flip between profile headlines.', 'Block glyphs, black backdrop, bright broadcast colors'],
    ['CRT Green Mainframe', 'Select numbered records from a read-only personnel console.', 'Phosphor green, scanlines, uppercase readout'],
    ['Game Boy DMG-01', 'Use a directional pad to browse a pocket-size portfolio cartridge.', 'Pea-green LCD, dot-matrix pixels, molded controls'],
    ['Arcade High-Score Cabinet', 'Read achievements as scores and pick a project to see its run.', 'Cabinet marquee, score counters, arcade pixels'],
    ['VHS & CRT TV Guide', 'Tune to a channel for work, projects or the travel story.', 'Blue OSD, rounded tube, tape labels'],
    ['Cassette Mixtape J-Card', 'Unfold a printed tracklist split between shipped work and personal projects.', 'A/B sides, handwritten labels, translucent plastic'],
    ['Polaroid Corkboard', 'Pick up pinned snapshots from different moments and turn them over.', 'Cork grain, tape, white instant-film frames'],
    ['Postcard & Stamp Album', 'Flip postcards from Karachi, Long Island, MIT and New York.', 'Perforated stamps, cancellation marks, inked notes'],
    ['Airport Split-Flap Board', 'Pick a departure row to follow a chapter of the work or travel story.', 'Mechanical letter tiles, cream-on-black signage'],
  ],
  [
    ['NYC Subway / LIRR Map', 'Follow lines for work, study and projects, with transfer stations for overlaps.', 'Colored routes, schematic stations, transit wayfinding'],
    ['World Travel Atlas', 'Explore a map index of locations, moves and stories.', 'Cartographic contours, coordinates, map legend'],
    ['Git Commit Graph', 'Walk a branching history of roles, side projects and milestones.', 'Colored branches, commit hashes, diff-like details'],
    ['System Architecture DAG', 'Trace dependencies from skills through roles to the systems they enabled.', 'Node cards, directed edges, technical grid'],
    ['Bloomberg Terminal', 'Flip between dense project, experience and travel panels.', 'Amber data rows, market-style panels, dark console'],
    ['Telemetry Radar Dashboard', 'Select signals on a radar to inspect areas of activity.', 'Concentric scans, accents on deep navy, signal readouts'],
    ['Periodic Table of Ashar', 'Open an element tile to discover a skill, project or milestone.', 'Color-coded tiles, atomic-style labels, grouped columns'],
    ['Interactive Gantt Timeline', 'Compare overlapping roles, school and research by moving through time.', 'Time ruler, colored ranges, aligned swimlanes'],
    ['Knowledge Network Graph', 'Follow connected topics from technologies to projects and back.', 'Radial nodes, relationship labels, detail drawer'],
    ['Weather Telemetry Station', 'Read current work as conditions and past milestones as historical observations.', 'Instrument dials, weather map shading, forecast cards'],
  ],
  [
    ['RPG Character Sheet', 'Inspect stats, equipment and completed quests on a character dossier.', 'Parchment, ink seals, illustrated stat blocks'],
    ['Trading Card Deck', 'Draw project cards, then inspect the stats and backstory on the reverse.', 'Foil frames, portrait art, rarity-style accents'],
    ['Text Adventure Quest', 'Choose where to go next in a playable tour of work, study and travel.', 'Interactive fiction prose, verb menu, chapter inventory'],
    ['Board Game Path', 'Advance across story squares and open the milestone at each stop.', 'Printed board, wooden tokens, branching paths'],
    ['Gacha Capsule Machine', 'Turn a crank to discover a project or life event in a surprise capsule.', 'Translucent shells, candy colors, mechanical dial'],
    ['Pinball Scoreboard', 'Trigger lanes for projects, skills and experience to light their panels.', 'Backglass art, numeric displays, illuminated lanes'],
    ['Chess Match Notation', 'Replay a sequence of career moves with short annotations for each.', 'Checkerboard, algebraic move list, classic pieces'],
    ['Crossword & Wordle Page', 'Solve optional clues linked to real projects and skills.', 'Puzzle grids, newspaper clue lists, green tiles'],
    ['Escape Room Clue Board', 'Connect clues and unlock an annotated dossier without hiding core links.', 'String lines, evidence tags, lock indicators'],
    ['Vinyl Record Jukebox', 'Queue a selection of projects and read each one as it comes up.', 'Chrome trim, numbered selector, rotating records'],
  ],
  [
    ['Kinetic Type Poster', 'Move through a sequence of huge words that reveal the biography underneath.', 'Overscale lettering, tight tracking, restrained motion'],
    ['Brutalist Raw HTML', 'Get the entire profile as a direct, no-frills index of links and facts.', 'System serif, underlined blue links, exposed structure'],
    ['Japanese Wabi-Sabi', 'Explore an understated collection of small, deliberate details.', 'Earth tones, handmade textures, asymmetrical spacing'],
    ['Single-Column Manifesto', 'Read an uninterrupted statement about the work, then open supporting examples.', 'Text-led hierarchy, strong rhythm, simple dividers'],
    ['Dark Obsidian Luxury', 'Browse a tightly curated set of work, credits and ways to get in touch.', 'Midnight black, metallic highlights, fine rules'],
    ['Black & Acid Yellow', 'Navigate compact, high-contrast blocks with large directional labels.', 'Hazard yellow, dense black, heavy geometric type'],
    ['Modular Bento Grid', 'Open flexible tiles for the résumé, featured work and life facts.', 'Soft containers, varied tile sizes, small vivid accents'],
    ['Giant Index Table', 'Scan the complete inventory as an oversized sortable table.', 'Oversized row numbers, visible grid lines, sticky headings'],
    ['Quiet Serif & Whitespace', 'Meet Ashar through a portrait, a few generous paragraphs and understated links.', 'Bookish serif, wide gutters, warm neutral palette'],
    ['Split-Screen Narrative', 'Scroll a story on one side while the other holds related role and project details.', 'Two-tone panels, fixed reference column, editorial type'],
  ],
  [
    ['Passport & Boarding Pass', 'Turn passport pages and use boarding passes to jump between life chapters.', 'Security patterns, entry stamps, ticket stubs'],
    ['Restaurant Tasting Menu', 'Work through courses of projects, skills and experience in a fixed progression.', 'Menu typography, tasting notes, chef signature'],
    ['Coffee Shop Chalkboard', 'Browse the day’s project specials and the standing menu of technologies.', 'Handwriting, chalk texture, café signboards'],
    ['Thermal Receipt Roll', 'Unroll one long itemized history of work, travel and project links.', 'Monospaced figures, dashed rules, receipt paper'],
    ['Vinyl Liner Notes', 'Read credits, collaborators and context in an annotated gatefold.', 'Gatefold sleeves, record-label typography, liner booklet'],
    ['Lab Report', 'Review quantified outcomes as observations, experiments and conclusions.', 'Scientific form, measurement tables, lab notebook margins'],
    ['Library Checkout Card', 'Browse drawer cards filed by subject and check out a project detail.', 'Manila pockets, date stamps, classic catalog type'],
    ['Concert Tour Poster', 'Find stops on an engineering tour and open the work performed at each venue.', 'Screenprint poster, show dates, oversized lineup'],
    ['Extreme Couponer Circular', 'Clip offers for projects, tools and the résumé into a printable-style savings list.', 'Red price bursts, dashed cut lines, supermarket newsprint'],
    ['Architectural Blueprint', 'Inspect a measured plan of how skills connect to delivered work.', 'Blueprint blue, white dimension lines, annotation arrows'],
  ],
  [
    ['iMessage Chat Thread', 'Read a conversation about Ashar with replies branching into projects.', 'Chat bubbles, date separators, mobile message stack'],
    ['Slack Workspace', 'Switch between project, experience and travel channels; inspect threaded details.', 'Workspace rail, emoji metadata, threaded chat'],
    ['X / Twitter Profile', 'Skim a pinned introduction and timeline of short project launch posts.', 'Compact social feed, left rail, pinned-post styling'],
    ['Reddit AMA Thread', 'Expand question threads to find answers about research, work and school.', 'Nested replies, vote gutter, AMA header'],
    ['Hacker News Show HN', 'Open a plain-text ranked list of small things Ashar built.', 'Orange header, compact numbered stories, tiny metadata'],
    ['Spotify Artist Profile', 'Browse top projects as tracks and clusters of work as releases.', 'Artist banner, numbered tracklist, dark player chrome'],
    ['Letterboxd Filmography', 'Browse a poster wall of projects and read production notes for each.', 'Poster thumbnails, dark cinema palette, diary grid'],
    ['Wikipedia Biography', 'Jump through a neutral reference page with an infobox and source links.', 'Reference layout, contents rail, restrained serif headings'],
    ['GitHub Profile Supercharged', 'Explore repositories, a profile README and a timeline of milestones.', 'Pinned repo cards, contribution-style grid, markdown'],
    ['Swipeable Profile Cards', 'Swipe or use buttons to flip through short cards, from work to ways to connect.', 'Stacked rounded cards, gestures, large portrait crops'],
  ],
  [
    ['Bauhaus Geometric Poster', 'Select a primary shape to reveal one domain of Ashar’s work.', 'Primary colors, bold circles and squares, asymmetry'],
    ['Vaporwave Synthwave Grid', 'Cruise a horizon of staged project panels and travel memories.', 'Magenta sunsets, wireframe perspective, retro gradients'],
    ['Origami Paper Fold', 'Unfold sections of one digital sheet to find work and life details.', 'Paper creases, folded corners, tonal planes'],
    ['Risograph Color Layers', 'Toggle stacked ink layers to isolate projects, experience and places.', 'Offset overprints, grain, overlapping flat inks'],
    ['Kinetic Marquee Ticker', 'Pause and select a headline from moving bands of ideas and shipped work.', 'Scrolling text bands, sharp black and white, editorial motion'],
    ['Isometric 3D Desk', 'Inspect objects on a desk to open the profile, résumé and projects.', 'Isometric blocks, desk objects, dimensional shadows'],
    ['Comic Book Panels', 'Read short illustrated scenes about school, work and places in sequence.', 'Halftones, speech balloons, heavy panel frames'],
    ['Stained Glass Mosaic', 'Explore a colorful story assembled from separately labeled panes.', 'Jewel tones, dark leading, translucent facets'],
    ['Cyberpunk Neon HUD', 'Inspect a layered scan of Ashar’s work with switchable signal overlays.', 'Angular chrome, cyan and magenta, scan labels'],
    ['Botanical Sketchbook', 'Flip annotated sketches that show where lines of work took root and branched.', 'Pencil linework, specimen labels, cream paper'],
  ],
  [
    ['SaaS Landing Page', 'Meet Ashar through an outcome-led introduction and a short list of reasons to connect.', 'Product hero, proof points, decisive CTA'],
    ['Apple Keynote Launch', 'Step through a theatrical presentation, one headline and proof point at a time.', 'Big product type, dark stage, dramatic photography'],
    ['YC Demo Day Deck', 'Flip a timed or manual deck from background to shipped work to outreach.', 'Slide numbers, bold headings, compact evidence'],
    ['E-Commerce Product Page', 'Compare projects as featured products with specs, previews and related picks.', 'Product photos, inventory details, sticky CTA'],
    ['Stripe-Style API Docs', 'Navigate a profile reference with structured examples in a parallel pane.', 'Docs rail, readable samples, fine lavender gradients'],
    ['Command Palette Cmd+K', 'Search for anything from a keyboard-first palette of profile actions.', 'Palette overlay, shortcut chips, suggested commands'],
    ['Recruiter 30-Sec Brief', 'Get a scannable snapshot of current role, results and links to a résumé and contact.', 'Executive summary, bold metrics, minimal badges'],
    ['Podcast Show Notes', 'Skip to a chapter of the career story using note timestamps and related links.', 'Episode art, chapter list, waveform visuals'],
    ['Release Changelog', 'Read versions of the career in reverse chronological order, annotated with what changed.', 'Version badges, dated entries, dev-tool type'],
    ['Interactive Fit Quiz', 'Answer a few short questions and find relevant work or the best way to reach out.', 'Step indicators, choice cards, personalized result page'],
  ],
] as const satisfies readonly (readonly Pitch[])[];

export const CONCEPTS: readonly Concept[] = batches.flatMap((batch, index) =>
  batch.map(([title, tagline, aesthetic], offset) => ({
    id: index * 10 + offset + 1,
    slug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
    title,
    category: CATEGORIES[index],
    tagline,
    aesthetic,
    batch: index + 1,
  })),
);
