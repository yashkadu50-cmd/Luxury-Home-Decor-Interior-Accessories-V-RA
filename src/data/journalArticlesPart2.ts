import { JournalArticleFull } from '../types';
import { IMAGES } from './veraData';

export const JOURNAL_ARTICLES_PART_2: JournalArticleFull[] = [
  {
    id: 'common-problems',
    slug: 'common-indoor-plant-problems',
    category: 'Diagnostics & Recovery',
    title: 'Common Indoor Plant Problems & How to Fix Them',
    seoTitle: 'Common Indoor Plant Problems & Simple Fixes | VÉRA',
    seoDescription:
      'Diagnose yellowing leaves, crisp brown tips, drooping stems, and low-humidity stress in indoor plants with calm, practical recovery steps for your home.',
    time: '7 MIN READ',
    img: IMAGES.plantCalathea,
    alt: 'Close-up of healthy silver-striped Calathea Orbifolia foliage showing proper hydration and indoor humidity balance',
    summary:
      'Diagnosing yellowing leaves, crisp brown tips, and low-humidity stress calmly.',
    body: 'Yellow lower leaves often signal excess moisture; crisp brown margins point to dry indoor air or mineral buildup. Flushing the soil with filtered water and grouping plants helps restore balance.',
    intro: [
      'Even the most thoughtfully cared-for indoor plants occasionally show a yellow lower leaf, a crisp brown edge, or an unexpected afternoon droop. In calm modern interiors where heating, air conditioning, and seasonal light shift quietly behind the scenes, these small visual cues are simply your plant’s way of communicating a change in its environment—not a sign that you have lost the touch.',
      'Before reaching for fertilizer or rearranging an entire room, pause for a methodical check. Almost every common indoor plant problem traces back to one of four fundamentals: watering rhythm, light exposure, humidity balance, or root space. By reading leaf texture alongside soil moisture, you can pinpoint the real cause in minutes and help your specimens recover steadily without unnecessary shock.',
    ],
    sections: [
      {
        id: 'diagnosing-leaf-signals',
        heading: 'Reading What Your Plant’s Leaves Are Telling You',
        paragraphs: [
          'Think of foliage as a clear diagnostic ledger. Rather than reacting to a single cosmetic blemish, step back and observe whether the symptom appears on older lower leaves, tender new shoots, or evenly across the entire canopy. Older leaves naturally retire over time, whereas widespread color or posture shifts point to an environmental imbalance worth correcting.',
        ],
        subsections: [
          {
            heading: 'Yellowing Leaves: Excess Water vs. Low Light',
            paragraphs: [
              'Soft, limp yellow leaves accompanied by damp soil almost always indicate overwatering and oxygen-starved roots. Pause watering until the top half of the mix dries, confirm drainage holes are unobstructed, and empty standing saucer water after every soak. Conversely, dry, fading yellow leaves near the shaded interior of a canopy often appear when a specimen such as a Fiddle Leaf Fig or Rubber Plant needs brighter indirect daylight.',
            ],
          },
          {
            heading: 'Crisp Brown Tips and Dry Margins',
            paragraphs: [
              'Papery brown edges are the signature complaint of humidity-loving foliage like Calathea Orbifolia, Boston Fern, and Peace Lily. Indoor radiators, cooling vents, and dry winter air pull moisture out of delicate leaf tips faster than roots can replenish it. Hard tap water carrying fluoride and mineral salts can produce a similar burnt rim over several months.',
            ],
          },
          {
            heading: 'Drooping Stems, Leggy Growth, and Pale Color',
            paragraphs: [
              'Drooping leaves mean you should immediately test the potting mix by touch. Bone-dry soil calls for a deep, slow soak; saturated soil calls for airflow and drying time. Meanwhile, elongated stems with wide gaps between leaves—common in Trailing Pothos and English Ivy—signal the plant is stretching toward brighter light.',
            ],
          },
        ],
      },
      {
        id: 'step-by-step-recovery',
        heading: 'Step-by-Step Plant Recovery Routine',
        paragraphs: [
          'When a valued specimen looks stressed, resist the urge to change five variables at once. Follow this calm diagnostic sequence so your plant can stabilize.',
        ],
        steps: [
          'Inspect the soil depth first: push a clean finger 4–5cm into the potting mix to verify whether it is wet, evenly cool, or completely dry.',
          'Check beneath the pot and inside any decorative cachepot for trapped runoff water, blocked drainage holes, or tightly circling roots.',
          'Examine leaf undersides and stem joints under bright daylight for fine webbing, sticky residue, or tiny cotton-like tufts that indicate pests.',
          'Prune away fully yellow or crisp brown fronds with clean shears so the plant redirects energy toward fresh, healthy growth.',
          'Adjust only one core condition—watering frequency, distance from the window, or ambient humidity—and observe new growth over the next two to three weeks.',
        ],
      },
      {
        id: 'common-diagnostic-mistakes',
        heading: 'Common Recovery Mistakes and How to Avoid Them',
        bullets: [
          'Fertilizing a stressed or drooping plant: concentrated nutrients burn weakened roots—always wait until fresh growth resumes before applying balanced plant food.',
          'Repotting immediately during mid-winter decline, which adds root disturbance on top of low seasonal daylight.',
          'Placing plants directly beneath air-conditioning vents, ceiling fans, or beside warm radiators where sudden drafts dry foliage unevenly.',
          'Misting heavily at night on velvet or fuzzy leaves, creating damp stillness that encourages spotting without raising long-term humidity.',
          'Assuming one yellow leaf equals crisis—mature specimens naturally shed their oldest base leaves as new foliage unfurls above.',
        ],
      },
      {
        id: 'expert-tips-and-resilience',
        heading: 'Expert Prevention Tips for Calm, Thriving Foliage',
        subsections: [
          {
            heading: 'For Beginners: Flush Soil and Group Companions',
            paragraphs: [
              'If your water carries heavy minerals, flush each pot gently every two months using room-temperature filtered or settled water, letting runoff drain completely. Grouping moisture-loving plants like Calathea Orbifolia, Peace Lily, and Boston Fern on a single tray or shelving ledge creates a softer shared microclimate with noticeably higher humidity—no bulky hardware needed.',
            ],
          },
          {
            heading: 'For Experienced Owners: Fine-Tune Airflow and Substrate',
            paragraphs: [
              'Experienced growers prevent most root and foliage setbacks before they begin by matching substrate porosity to each home’s light level. Blending fresh bark and perlite potting mix keeps roots oxygenated in dimmer corners, while gentle morning airflow across leaves deters fungal marks and spider mites. Keep a fine brass plant mister for delicate light humidity boosts on warm mornings and wipe broad leaves weekly with a soft damp cloth so every surface absorbs maximum natural light.',
            ],
          },
        ],
      },
    ],
    conclusion:
      'Troublesome leaves are rarely permanent setbacks. Once you learn to check soil moisture before watering, flush mineral buildup periodically, protect tropical foliage from harsh drafts, and pause fertilizer during recovery, indoor plant care becomes far more intuitive. Observe calmly, adjust one condition at a time, and let steady new shoots confirm that balance has returned.',
    faqs: [
      {
        id: 'faq-problems-yellow-leaves',
        question: 'Why are the lower leaves on my indoor plant turning yellow?',
        answer:
          'Soft yellow lower leaves most often indicate overwatering or standing water trapped beneath the pot. Test the soil first—if it feels damp several centimetres down, allow the mix to dry out and confirm clear drainage. Occasional yellowing of a single oldest leaf can also be natural aging.',
      },
      {
        id: 'faq-problems-brown-tips',
        question: 'How do I stop crisp brown tips on Calathea and ferns?',
        answer:
          'Brown margins typically stem from dry indoor air, heating vents, or mineral salts in hard tap water. Switch to filtered or settled room-temperature water, move the plant away from direct airflow, and group it with neighboring foliage to gently raise local humidity.',
      },
      {
        id: 'faq-problems-trim-brown',
        question: 'Should I trim brown edges or leave them alone?',
        answer:
          'Trimming crisp brown tips follows the natural shape of the leaf and improves visual calm, though leaving a hairline dry rim avoids reopening living green tissue. Always use clean, sharp shears and avoid cutting into healthy green areas.',
      },
      {
        id: 'faq-problems-fertilize-sick',
        question: 'Should I give plant food to a drooping or stressed plant?',
        answer:
          'No—pause plant food until your specimen recovers and shows new growth. Feeding an already stressed root system can draw moisture out of the roots and worsen leaf scorch.',
      },
    ],
    relatedProductIds: ['calathea-orbifolia', 'plant-misters', 'plant-food', 'potting-mix'],
    relatedArticleSlugs: [
      'how-to-water-indoor-plants',
      'how-to-repot-indoor-plants',
      'seasonal-indoor-plant-care',
    ],
  },
  {
    id: 'seasonal-care',
    slug: 'seasonal-indoor-plant-care',
    category: 'Seasonal Rhythms',
    title: 'Seasonal Indoor Plant Care Across the Year',
    seoTitle: 'Seasonal Indoor Plant Care: Year-Round Guide | VÉRA',
    seoDescription:
      'Adapt watering indoor plants, feeding, light placement, and repotting across spring, summer, autumn, and winter to keep home interiors thriving year-round.',
    time: '6 MIN READ',
    img: IMAGES.spaceBalcony,
    alt: 'Mediterranean olive trees and leafy greenery adapting to shifting seasonal light on a warm terracotta balcony',
    summary:
      'Adjusting watering, misting, and feeding as daylight shifts from summer to winter.',
    body: 'In winter, shorter days slow growth—reduce watering by half and pause liquid plant food until early spring brings longer morning light.',
    intro: [
      'Indoor plants may live behind insulated glass and steady room temperatures, yet they still keep close track of the outdoor seasons. As winter’s low sun gradually climbs into long summer afternoons, the intensity and angle of light crossing your floors changes dramatically—and with it, the pace at which every plant drinks, grows, and rests.',
      'Many homes stumble during the subtle transitions in late autumn and early spring, when watering habits lag weeks behind daylight changes. By making a few deliberate seasonal adjustments to watering rhythm, plant food, placement, and vessel maintenance, you can align your indoor plant care with nature’s calendar and enjoy resilient, balanced foliage from January through December.',
    ],
    sections: [
      {
        id: 'spring-and-summer-growth',
        heading: 'Spring & Summer: Supporting Active Growth',
        paragraphs: [
          'Longer mornings and warmer air awaken indoor specimens from winter dormancy. Fresh light-green shoots, swelling buds, and faster-drying soil all signal that your plants are entering their primary growth window.',
        ],
        subsections: [
          {
            heading: 'Spring Awakening: Refresh, Repot, and Rotate',
            paragraphs: [
              'Early spring is the ideal season to wipe winter dust from broad leaves, inspect roots for crowding, and repot specimens such as Monstera Deliciosa, Peace Lily, or Areca Palm if needed. As the sun arcs higher, begin feeding lightly every two to four weeks with a diluted balanced plant food and rotate pots a quarter turn each week so stems grow symmetrically toward the glass.',
            ],
          },
          {
            heading: 'High Summer: Guarding Against Heat and Intense Glare',
            paragraphs: [
              'During peak summer, bright sunbeams can linger longer across sills and balconies. Porous terracotta pots housing Mediterranean Olive Trees, Aloe Vera, or Echeveria dry out far faster, requiring closer moisture checks with your finger. If midday rays turn harsh against south- or west-facing glass, filter them through sheer linen drapery or shift delicate tropicals like Calathea Orbifolia slightly farther into the room.',
            ],
          },
        ],
      },
      {
        id: 'autumn-and-winter-rest',
        heading: 'Autumn & Winter: Respecting Dormancy & Low Light',
        paragraphs: [
          'When daylight shortens and indoor heating switches on, metabolic activity drops naturally. Even evergreen species like Snake Plant, ZZ Plant, and Rubber Plant pause rapid leaf production to conserve energy until spring returns.',
        ],
        subsections: [
          {
            heading: 'Scaling Back Water and Pausing Fertilizer',
            paragraphs: [
              'The single most valuable winter adjustment is patience with your watering can. Because dimmer light slows photosynthesis, soil stays damp far longer—often requiring half as many waterings as in July. Pause liquid plant food entirely from late autumn through mid-winter so roots are not pressured to push weak, stretched growth in dim light.',
            ],
          },
          {
            heading: 'Managing Dry Heated Air and Cold Glass',
            paragraphs: [
              'Radiators and forced-air heating strip indoor humidity down sharply while nighttime windowpanes turn icy. Keep delicate foliage from brushing directly against cold glass after dark, move tropicals away from heat registers, and dust leaves regularly so they capture every available hour of pale winter daylight.',
            ],
          },
        ],
      },
      {
        id: 'seasonal-transition-steps',
        heading: 'Step-by-Step Seasonal Reset Checklist',
        steps: [
          'At each equinox and solstice, reassess where sunlight actually lands across your rooms at midday—moving sun-lovers closer to winter windows if needed.',
          'Clean every leaf gently with a soft, barely damp cloth so accumulated dust does not filter scarce daylight.',
          'Recalibrate watering intervals by testing soil moisture directly instead of keeping the previous season’s pace.',
          'Inspect terracotta rims and saucers for white mineral crust and flush pots gently with settled water during spring.',
          'Prune spent stems and leggy shoots in early spring rather than late autumn to encourage compact, lush regrowth.',
        ],
      },
      {
        id: 'common-seasonal-mistakes',
        heading: 'Common Seasonal Mistakes and How to Avoid Them',
        bullets: [
          'Continuing a summer weekly watering rhythm right through short, overcast winter months—the primary cause of winter root rot.',
          'Applying full-strength fertilizer during dormancy when plants lack enough daylight to process extra nutrients.',
          'Moving balcony or shaded plants abruptly into blazing June afternoon sun without a gradual week of acclimatization.',
          'Forgetting to step potted plants back from frosty glass doors or roaring radiator vents during cold snaps.',
          'Repotting stressed or slow-growing plants in late December instead of waiting for spring’s stronger light.',
        ],
      },
      {
        id: 'expert-seasonal-tips',
        heading: 'Expert Tips for Year-Round Balance',
        subsections: [
          {
            heading: 'For Beginners: Follow the Soil, Not the Thermostat',
            paragraphs: [
              'Warm indoor heating can trick beginners into thinking plants are still in summer growth mode. Even when your home feels cozy at 21°C, daylight duration—not room warmth—sets a plant’s growth clock. Always let actual potting mix dryness guide your watering can.',
            ],
          },
          {
            heading: 'For Experienced Owners: Pair Vessels With Micro-Seasons',
            paragraphs: [
              'Breathable terracotta pots help balance moisture-sensitive Mediterranean Olive Trees and succulents during damp autumn weeks, while glazed stoneware buffers rapid evaporation on bright summer terraces. Watching how quickly each specific vessel lightens over the week gives you effortless, season-proof intuition across your entire collection.',
            ],
          },
        ],
      },
    ],
    conclusion:
      'Caring for indoor plants across the seasons does not require complicated calendars or guesswork. Lean into feeding, rotating, and gentle repotting during bright spring and summer months; then slow down watering, pause fertilizer, and protect foliage from dry heat and cold drafts in autumn and winter. Matching your routine to natural daylight keeps every corner of your home calm and vibrant year-round.',
    faqs: [
      {
        id: 'faq-seasonal-winter-water',
        question: 'How often should I water indoor plants in winter?',
        answer:
          'Most indoor plants need noticeably less water in winter because shorter days slow growth and evaporation. Check the soil before every watering—many tropical foliage plants drop to once every 10–14 days, while Snake Plant and ZZ Plant may go three to four weeks between soaks.',
      },
      {
        id: 'faq-seasonal-fertilizer',
        question: 'When should I stop and restart feeding indoor plants?',
        answer:
          'Begin light feeding with diluted plant food in early spring as fresh shoots emerge, and continue through late summer. Pause feeding during autumn and winter dormancy when low daylight reduces the plant’s nutrient uptake.',
      },
      {
        id: 'faq-seasonal-balcony-move',
        question: 'Can I move indoor plants outdoors for summer?',
        answer:
          'Yes, resilient species such as Mediterranean Olive Tree, Monstera, and Jade Plant enjoy sheltered outdoor warmth once nighttime temperatures remain mild. Introduce them gradually over a week—starting in dappled shade—so leaves do not scorch.',
      },
      {
        id: 'faq-seasonal-heater-damage',
        question: 'How do I protect plants from dry winter heating?',
        answer:
          'Keep plants at least a metre away from radiators and heating vents, group humidity-sensitive varieties together, and ensure foliage does not touch cold window glass overnight. Regular leaf dusting also helps maximize winter light.',
      },
    ],
    relatedProductIds: [
      'mediterranean-olive-tree',
      'plant-food',
      'watering-cans',
      'terracotta-pots',
    ],
    relatedArticleSlugs: [
      'how-to-water-indoor-plants',
      'low-light-indoor-plants',
      'how-to-repot-indoor-plants',
    ],
  },
  {
    id: 'styling-ideas',
    slug: 'indoor-plant-styling-ideas',
    category: 'Interior Styling',
    title: 'Indoor Plant Styling Ideas for Minimalist Homes',
    seoTitle: 'Indoor Plant Styling Ideas for Modern Homes | VÉRA',
    seoDescription:
      'Style indoor plants with minimalist furniture, stoneware planters, and balanced height using calm interior design principles for serene modern living spaces.',
    time: '6 MIN READ',
    img: IMAGES.stylingInspo,
    alt: 'Architectural trio of indoor plants styled in layered matte ivory and sand-beige ceramic planters against warm plaster',
    summary:
      'Composing height, leaf texture, and stoneware finishes across modern rooms.',
    body: 'Pair one tall focal specimen with a medium sculptural leaf and a trailing vine on a walnut stand. Repeat vessel tones—Warm Ivory, Sand Beige, and Terracotta—to keep the room serene.',
    intro: [
      'When thoughtfully arranged, indoor plants act as living architecture. They soften sharp timber edges, anchor quiet reading corners, filter daylight across linen upholstery, and introduce subtle seasonal movement that static objects rarely achieve. Yet placing greenery around a minimalist home is as much about restraint as it is about abundance.',
      'Crowding a room with mismatched pots and competing leaf shapes quickly trades serenity for visual clutter. By approaching plants the same way you approach minimalist furniture and stoneware home accessories—balancing height, leaf silhouette, vessel tone, and generous negative space—even two or three well-chosen specimens can transform how calm and cohesive an entire interior feels.',
    ],
    sections: [
      {
        id: 'layering-height-and-form',
        heading: 'Composing Height, Silhouette, and Breathing Room',
        paragraphs: [
          'The most enduring botanical interiors borrow from quiet gallery composition: they give each plant enough wall or floor space for its natural silhouette to read clearly. Rather than lining uniform pots across a windowsill, arrange complementary heights in odd-numbered clusters of one or three so the eye moves gracefully through the room.',
        ],
        subsections: [
          {
            heading: 'The Rule of Three: Anchor, Companion, and Cascade',
            paragraphs: [
              'Start with one tall architectural anchor—such as a Fiddle Leaf Fig, Rubber Plant, or Mediterranean Olive Tree—near a window or beside a low sofa to draw the eye upward. Balance it with a medium, sculptural companion like Monstera Deliciosa or Calathea Orbifolia at coffee-table or console height. Finally, soften upper shelving or a walnut plant stand with a gentle trailing vine such as Pothos, English Ivy, or String of Pearls.',
            ],
          },
          {
            heading: 'Balancing Leaf Textures Against Minimalist Materials',
            paragraphs: [
              'Pair bold, glossy foliage with tactile matte surfaces like travertine, lime plaster, brushed oak, and raw linen. Conversely, feathery Areca Palms and airy Spider Plants introduce delicate shadow play against smooth architectural concrete walls and structured leather seating.',
            ],
          },
        ],
      },
      {
        id: 'planters-and-palette',
        heading: 'Coordinating Planters, Finishes, and Tonal Harmony',
        paragraphs: [
          'Uniformity in vessel palette is the simplest secret behind serene luxury home décor. When every pot shares a quiet mineral family—Warm Ivory, Sand Beige, Charcoal Matte, or natural Terracotta—varied plant species instantly read as a deliberate collection.',
        ],
        subsections: [
          {
            heading: 'Repeating Material Notes Across a Room',
            paragraphs: [
              'Repeat no more than two or three vessel materials per room. Echo warm unglazed terracotta planters with oak dining chairs or woven rugs; pair matte ivory minimalist planters with pale bouclé sofas and sheer drapery; ground airy hallways with sculptural concrete planters beside matte black lighting fixtures.',
            ],
          },
          {
            heading: 'Styling Small Surfaces With Quiet Focal Points',
            paragraphs: [
              'On coffee tables, bedside ledges, and home-office desks where floor plants do not fit, a single closed glass terrarium or low stoneware bowl cradling Echeveria delivers quiet botanical detail without crowding books, ceramics, or workspace lighting.',
            ],
          },
        ],
      },
      {
        id: 'step-by-step-styling',
        heading: 'Step-by-Step Guide to Styling a Room With Greenery',
        steps: [
          'Map natural daylight first so every placement matches real plant needs—bright-light specimens near glass, tolerant Snake Plant or ZZ Plant in softer corners.',
          'Select your primary focal plant for the room’s tallest vertical anchor and elevate medium plants on walnut or matte metal plant stands to vary eye levels.',
          'Choose a cohesive vessel palette of two to three neutral finishes that harmonize with existing furniture, rugs, and wall tones.',
          'Layer a mix of upright, broad-leaf, and trailing silhouettes while leaving generous plaster or wall space around each form.',
          'Step back and view the room from the doorway: if a vignette feels busy, edit one smaller pot out rather than adding more.',
        ],
      },
      {
        id: 'common-styling-mistakes',
        heading: 'Common Plant Styling Mistakes and How to Avoid Them',
        bullets: [
          'Putting style ahead of sunlight—placing a Fiddle Leaf Fig in a dim hallway where it quickly drops leaves.',
          'Mixing too many loud glazed pot colors and busy patterns that compete with both the foliage and surrounding furniture.',
          'Using vessels that are far too large or too small for the plant’s canopy, making silhouettes feel awkward or unstable.',
          'Lining small uniform pots in a rigid straight row along a console instead of varying height and spacing gently.',
          'Forgetting negative space—every sculptural stem looks more refined against an uncluttered patch of wall.',
        ],
      },
      {
        id: 'expert-styling-tips',
        heading: 'Expert Tips for Beginners and Experienced Stylists',
        subsections: [
          {
            heading: 'For Beginners: Start With One Deliberate Corner',
            paragraphs: [
              'Instead of styling an entire apartment overnight, begin with one luminous corner beside a lounge chair or dining sideboard. Pair a single statement plant in a matte minimalist planter with one tabletop accent or brass watering can nearby. Live with how the shadows move across that corner before expanding to other rooms.',
            ],
          },
          {
            heading: 'For Experienced Owners: Frame Views and Architectural Lines',
            paragraphs: [
              'Use greenery to frame sightlines rather than block them. Tucking a tall Areca Palm just beside a doorway softens the transition between living and dining zones; positioning a pair of matching stoneware planters beside patio doors draws the eye straight toward natural outdoor light. And remember that functional tools—a sculpted brass watering can or glass mister left beside a shelf—double effortlessly as quiet home accessories.',
            ],
          },
        ],
      },
    ],
    conclusion:
      'Timeless plant styling never chases crowded trends. By matching every specimen to authentic room light, unifying planters around quiet natural materials, layering upright and trailing heights, and protecting breathing room around each silhouette, greenery becomes an effortless part of minimalist interior architecture.',
    faqs: [
      {
        id: 'faq-styling-how-many',
        question: 'How many indoor plants suit a minimalist living room?',
        answer:
          'Most minimalist living rooms feel balanced with three to five intentional placements—for example, one tall architectural floor plant, a medium sculptural companion on a sideboard or stand, and one trailing vine or tabletop terrarium. Leave clear wall and floor space so each specimen reads clearly.',
      },
      {
        id: 'faq-styling-pot-color',
        question: 'What planter colors work best with neutral modern furniture?',
        answer:
          'Warm Ivory, Sand Beige, unglazed Terracotta, and matte Charcoal harmonize effortlessly with oak, travertine, linen, and plaster interiors. Limiting a room to two or three complementary matte finishes lets the natural greens take center stage.',
      },
      {
        id: 'faq-styling-stands',
        question: 'Why use plant stands instead of placing every pot on the floor?',
        answer:
          'Plant stands lift medium specimens closer to bright window light, protect hardwood flooring from trapped condensation, and introduce varied heights that prevent a room from feeling flat or bottom-heavy.',
      },
      {
        id: 'faq-styling-small-spaces',
        question: 'How can I style indoor plants in a compact apartment?',
        answer:
          'Draw the eye upward using narrow vertical forms like Snake Plant, hanging trailing Pothos from high shelves or window frames, and styling a compact closed terrarium on a coffee table or desk where floor footprint is limited.',
      },
    ],
    relatedProductIds: [
      'fiddle-leaf-fig',
      'plant-stands',
      'minimalist-planters',
      'closed-terrariums',
    ],
    relatedArticleSlugs: [
      'low-light-indoor-plants',
      'best-indoor-plants-for-beginners',
      'seasonal-indoor-plant-care',
    ],
  },
];
