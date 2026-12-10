# Image Search & Generation Prompts

Reusable prompts for sourcing the site's photography. Use these to find **unique,
specific** images rather than recycled stock — or to generate original ones.

Related docs:
- `docs/image-asset-brief.md` — art direction, filenames and output dimensions.
- `scripts/check-image-budget.mjs` — 350 KB per-image budget (`npm run check:images`).

---

## 1. Web image search

### Operators that make results less generic

- `site:unsplash.com` / `site:pexels.com` / `site:wikimedia.org` / `site:flickr.com` — free/CC sources
- `-shutterstock -istock -getty -dreamstime` — strip paid stock
- `"exact phrase"` for equipment names; `OR` for variants
- Add a region: `Zimbabwe`, `Southern Africa`, `Harare`
- On Google Images: **Tools → Usage rights → Creative Commons licenses**, then
  reverse-image search the pick to confirm it is not recycled stock.

### Homepage hero

```
("commercial building" OR "industrial facility") ("solar array" OR "switchgear room") blue hour wide -shutterstock -istock
site:unsplash.com industrial electrical infrastructure dusk
```

### Solution / industry page heroes

| Slot | Query |
| --- | --- |
| Electrical | `"LV switchroom" OR "main distribution board" copper busbar "cable management" -shutterstock` |
| Power & energy | `"battery energy storage system" container commercial rooftop solar -stock` |
| Building automation | `"building management system" control room operator SCADA dashboard -shutterstock` |
| Industrial automation | `"PLC cabinet" OR "motor control centre" industrial wiring -stock` |
| Electronic security | `"access control reader" "CCTV dome" "fire alarm panel" commercial building -shutterstock` |
| Fire & life safety | `"fire alarm control panel" "addressable" commercial building -stock` |
| Systems integration | `"network rack" "BMS" "SCADA" control room integration -shutterstock` |
| Automatic doors | `"automatic sliding door" commercial lobby motion sensor -stock` |
| Lead & lag controllers | `"pump control panel" "duty standby" PLC -stock` |
| LoRa telemetry | `"LoRaWAN gateway" OR "LoRa antenna" outdoor enclosure installation -stock` |
| Asset tracking | `"UHF RFID portal" warehouse "fixed reader" antenna -shutterstock` |
| Asset tracking (alt) | `"handheld UHF RFID reader" warehouse inventory` |

### Homepage "In the field" gallery

```
"electrical switchroom" professional installation -shutterstock
"commercial solar" "battery storage" inverter room -stock
"BMS control room" operator monitoring -shutterstock
```

### Industries

| Slot | Query |
| --- | --- |
| Mining | `"mine site" electrical substation conveyor Zimbabwe -stock` |
| Manufacturing | `"factory floor" control panel production line Africa -shutterstock` |
| Commercial | `"office building" facade Harare OR Zimbabwe modern -stock` |
| Healthcare | `"hospital" critical care power infrastructure -shutterstock` |
| Education | `"university campus" Africa modern buildings -stock` |
| Hospitality | `"hotel lobby" Zimbabwe OR "Southern Africa" interior -stock` |

### People / team

```
"African engineers" site meeting PPE technical drawings -shutterstock -istock
site:unsplash.com african engineer technician portrait
```

---

## 2. AI-generation prompts

Use with Midjourney / Firefly / DALL·E. Prepend the shared art direction from
`docs/image-asset-brief.md` (navy/charcoal/steel + champagne-gold, photoreal,
Zimbabwe context, no text/logos/watermarks). Distinctive angle and lighting is what
stops them looking like stock.

**Homepage hero**
> Wide cinematic 16:9 photograph of a modern glass-and-steel engineering facility at
> blue hour in Harare, a visible rooftop solar array and a lit LV switchroom window,
> warm interior glow against midnight-blue shadows, building offset to the right with
> dark negative space on the left for a headline. Restrained champagne-gold highlights,
> no text or logos.

**Asset tracking (RFID warehouse)**
> Warehouse entrance with a fixed UHF RFID portal — twin antenna panels on a steel
> gantry framing a pallet passing through, tagged cartons on racking behind, a technician
> in navy workwear holding a handheld UHF reader mid-scan. Shallow depth of field, cool
> steel-grey palette with a single warm gold accent light, no readable labels.

**Electrical switchroom**
> Low-angle 4:3 shot inside a pristine LV switchroom: accurate circuit breakers, copper
> busbars, neatly combed cable looms, subtle status LEDs. Deep navy and steel-grey, one
> warm practical light raking across the panel, hyper-real materials, no text.

**BMS control room**
> Over-the-shoulder 4:3 of an African engineer at a curved BMS operator desk, wall of
> abstract HVAC/energy dashboards (unreadable), cool blue screen glow on their face, dark
> room with gold accent strip lighting. Documentary realism, no logos.

**Solar & storage**
> Commercial rooftop solar array with a containerised battery energy-storage unit and
> inverters, technician in PPE inspecting a combiner box, golden-hour light, Zimbabwean
> industrial park skyline softly out of focus. Technically plausible cabling,
> navy-and-gold grade.

**LoRa telemetry**
> Close 4:3 of a weatherproof LoRaWAN gateway and antenna mounted on a mast at a remote
> pump station, low sun flaring behind the antenna, dusty Southern African landscape, one
> technician's hand adjusting the bracket. Gritty realism, restrained palette, no text.

**Team / about**
> Documentary 4:3 of three African electrical and systems engineers reviewing technical
> drawings and a tablet inside a modern technical facility, navy workwear and PPE, real
> expressions, electrical cabinets softly behind, warm-gold window light against cool blue
> shadows. Not posed, no logos.

---

## 3. Missing-assets checklist

Audit of every image slot on the site (as of December 2026). Every placeholder below has a
matching query in section 1; existing assets need no search.

### Already supplied ✅

- `electrical-engineering.jpg` — Electrical Engineering hero
- `power-energy.jpg` — Power & Energy hero
- `lora-telemetry-networks.jpg` — LoRa Telemetry hero
- `electrical-switchroom.jpg` — homepage "In the field" card
- `solar-storage.jpg` — homepage "In the field" card

### Still placeholders — solution page heroes (8)

| Filename | Used by | Query |
| --- | --- | --- |
| `building-automation.jpg` | `/solutions/building-automation` | Building automation |
| `industrial-automation.jpg` | `/solutions/industrial-automation` | Industrial automation |
| `electronic-security.jpg` | `/solutions/electronic-security` | Electronic security |
| `fire-life-safety.jpg` | `/solutions/fire-life-safety` | Fire & life safety |
| `systems-integration.jpg` | `/solutions/systems-integration` | Systems integration |
| `automatic-door-systems.jpg` | `/solutions/automatic-door-systems` | Automatic doors |
| `lead-lag-controllers.jpg` | `/solutions/lead-lag-controllers` | Lead & lag controllers |
| `asset-tracking.jpg` | `/solutions/asset-tracking` | Asset tracking |

### Still placeholders — industries (6, reused on homepage cards)

| Filename | Used by | Query |
| --- | --- | --- |
| `mining.jpg` | `/industries/mining` + homepage card | Mining |
| `manufacturing.jpg` | `/industries/manufacturing` + homepage card | Manufacturing |
| `commercial.jpg` | `/industries/commercial` + homepage card | Commercial |
| `healthcare.jpg` | `/industries/healthcare` + homepage card | Healthcare |
| `education.jpg` | `/industries/education` + homepage card | Education |
| `hospitality.jpg` | `/industries/hospitality` + homepage card | Hospitality |

### Still placeholder — homepage gallery (1)

| Filename | Used by | Query |
| --- | --- | --- |
| `bms-control-room.jpg` | homepage "In the field" → Control rooms & BMS | BMS control room |

### Existing — no action

- `eng.jpg` — homepage hero (could be upgraded to a true 1920×1080)
- `hh.png`, `lds.jpg`, `turn.png`, `board.webp`, `mtgs.jpg`, `byd-600x338.webp` — project cards
- Logos, favicons, app icons and the solution icon SVGs

**Total unique files still needed: 15** (8 solution heroes + 6 industries + 1 gallery).

---

## 4. Avoiding recycled stock

1. Run each pick through **Google Lens / TinEye** and reject anything that appears on
   multiple stock sites.
2. Prefer action/context shots (someone doing the work) over posed "pointing at a tablet".
3. Match the output dimensions and weight in `docs/image-asset-brief.md`
   (e.g. heroes 1920×1080, cards 1200×900 / 1200×800, projects 1600×900; ≤350 KB).
4. Keep a consistent navy/charcoal/steel + restrained gold grade across the set.
