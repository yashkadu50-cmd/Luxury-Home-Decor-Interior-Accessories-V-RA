import { JournalArticleFull } from '../types';
import { IMAGES } from './veraData';

export const JOURNAL_ARTICLES_PART_1: JournalArticleFull[] = [
  {
    id: 'watering-guide',
    slug: 'how-to-water-indoor-plants',
    category: 'Watering & Soil',
    title: 'Indoor Plant Watering Guide',
    seoTitle: 'How to Water Indoor Plants: Complete Guide | VÉRA',
    seoDescription:
      'Master watering indoor plants with soil-moisture checks, step-by-step technique, common mistakes, and practical tips for calm, thriving home interiors.',
    time: '6 MIN READ',
    img: IMAGES.journalWatering,
    alt: 'Brushed brass watering can gently hydrating soil inside a warm terracotta indoor planter',
    summary:
      'Learn to read soil moisture by touch rather than following rigid calendar schedules.',
    body: 'Most indoor plants suffer from overwatering rather than drought. Always test the top 4cm of potting mix with your finger: water thoroughly until it drains from the base, then empty the saucer after 15 minutes.',
    featuredOnHome: true,
    intro: [
      'When people first bring greenery into modern interiors, watering is almost always the single routine that raises the most doubt. It is tempting to set a phone reminder for every Sunday morning and give each vessel the same polite splash. Yet living plants rarely operate on fixed calendars. Their water use shifts constantly with window brightness, indoor heating, humidity, pot material, and the season.',
      'Across years of caring for architectural specimens, our horticulturalists have noticed a clear pattern: far more indoor plants decline from overly damp soil than from an extra day of dryness. Roots need both moisture and oxygen to function properly. Learning to read the potting mix by touch—and watering deeply only when the plant genuinely asks for it—transforms indoor plant care from guesswork into a calm, rewarding rhythm.',
    ],
    sections: [
      {
        id: 'why-soil-moisture-matters',
        heading: 'Why Reading Soil Moisture Beats a Rigid Schedule',
        paragraphs: [
          'Every container inside your home is its own miniature climate. A Monstera Deliciosa standing beside a sunlit living room window in mid-summer consumes moisture far faster than the same species resting three metres back from the glass in winter. Vessel materials matter just as much: porous unglazed terracotta pulls moisture outward through the pot walls, while glazed ceramic and sealed concrete retain water for noticeably longer stretches.',
        ],
        subsections: [
          {
            heading: 'Recognizing Healthy vs. Waterlogged Roots',
            paragraphs: [
              'Healthy potting mix feels evenly cool and lightly crumbly—never soggy or slick—a day after watering. Between waterings, air fills the tiny pockets around bark and perlite particles so roots can absorb oxygen and draw nutrients upward into the stems and leaves.',
              'When soil stays saturated for days at a time, those air pockets collapse. Roots suffocate, soften, and lose their ability to move water upward, which explains why an overwatered plant paradoxically begins to droop and look thirsty.',
            ],
          },
          {
            heading: 'How Pot Material Influences Your Watering Rhythm',
            paragraphs: [
              'Choosing the right planter quietly does half the work for you. Breathable terracotta suits drought-tolerant succulents, Mediterranean Olive Trees, and owners who enjoy watering slightly more often. Matte stoneware and self-watering pots with internal reservoirs suit steady-moisture foliage and busy weeks away from home.',
            ],
          },
        ],
      },
      {
        id: 'step-by-step-watering',
        heading: 'Step-by-Step Guide to Watering Indoor Plants Properly',
        paragraphs: [
          'When a plant is ready for water, give it a thorough, unhurried soak rather than small sips. Shallow watering leaves the lower root zone dry and encourages weak surface roots.',
        ],
        steps: [
          'Test the top 4–5cm of potting mix with your index finger. If it still feels cool and damp, wait two to three days and check again.',
          'For large floor planters, check pot weight or insert a clean wooden dowel into the soil for a minute; dry wood signals it is time to water.',
          'Pour room-temperature filtered or settled tap water slowly around the soil perimeter using a long-spout watering can so every root zone hydrates evenly without splashing leaves.',
          'Continue pouring until water flows steadily from the drainage holes into the saucer or sink, flushing out leftover mineral salts.',
          'Allow the vessel to drain freely for 15 minutes, then empty all standing water from the saucer or decorative cachepot so roots never sit submerged.',
        ],
      },
      {
        id: 'common-watering-mistakes',
        heading: 'Common Watering Mistakes and How to Avoid Them',
        bullets: [
          'Watering on autopilot every seven days regardless of light, temperature, or seasonal slowdown.',
          'Using tiny splashes of water that dampen only the top crust while lower roots remain parched.',
          'Leaving excess runoff trapped inside decorative outer planters or deep saucers after watering.',
          'Using ice-cold water straight from the tap, which can shock sensitive tropical foliage such as Calathea Orbifolia.',
          'Ignoring pot size after repotting—an oversized vessel holds far more wet mix than compact roots can absorb.',
        ],
      },
      {
        id: 'expert-tips-and-examples',
        heading: 'Expert Watering Tips & Specimen Examples',
        subsections: [
          {
            heading: 'For Beginners: Start With Clear Signals',
            paragraphs: [
              'If you are building confidence with beginner plant care, group species with forgiving watering needs. A Snake Plant or ZZ Plant prefers its potting mix to dry almost completely before the next soak, typically every two to three weeks. A Peace Lily gently lowers its leaves when genuinely thirsty and lifts them within hours of a proper drink.',
            ],
          },
          {
            heading: 'For Experienced Owners: Match Watering to Leaf Texture',
            paragraphs: [
              'Thin, papery leaves—like Calathea Orbifolia and Boston Fern—prefer lightly moist substrate and consistent humidity rather than sharp dry-outs. Thick, waxy leaves—such as Rubber Plant, Jade Plant, and Aloe Vera—store water internally and reward patient intervals between waterings.',
            ],
          },
        ],
        bullets: [
          'Areca Palm & Monstera Deliciosa: Water thoroughly when the top 3–4cm of mix feels dry.',
          'Fiddle Leaf Fig: Keep a steady weekly rhythm in bright filtered light; avoid swinging between bone dry and flooded.',
          'Snake Plant & ZZ Plant: Let nearly the full pot dry out before soaking deeply again.',
          'Succulents & Cacti: Wait until soil is completely dry through the base, especially during cooler months.',
        ],
      },
    ],
    conclusion:
      'Confident indoor plant watering comes down to observation rather than strict rules. Touch the soil before reaching for your watering can, soak the root ball deeply when dry, empty standing saucers after 15 minutes, and adjust your pace as daylight shifts from summer to winter. Within a few weeks, checking your plants becomes an effortless part of caring for your home.',
    faqs: [
      {
        id: 'wq-1',
        question: 'How often should I water indoor plants in general?',
        answer:
          'Most leafy indoor plants need water roughly every 7 to 10 days in bright, warm seasons and every 12 to 20 days during cooler, darker winter months. Always verify by feeling the top 4cm of potting mix rather than relying solely on the calendar.',
      },
      {
        id: 'wq-2',
        question: 'Should I use tap water, filtered water, or rainwater?',
        answer:
          'Most resilient specimens handle room-temperature tap water comfortably. Sensitivity-prone varieties like Calathea Orbifolia and Peace Lily respond best to filtered water, rainwater, or tap water left overnight in an open watering can to soften chlorine and mineral buildup.',
      },
      {
        id: 'wq-3',
        question: 'Is bottom watering better than watering from the top?',
        answer:
          'Both methods work well when done thoughtfully. Bottom watering rehydrates compacted soil evenly and keeps crowns dry for trailing plants like String of Pearls, while periodic top watering flushes away excess mineral salts from fertilizers.',
      },
      {
        id: 'wq-4',
        question: 'What are the first signs that I am overwatering my plant?',
        answer:
          'Watch for lower leaves turning soft yellow, soil that smells sour or stays wet beyond ten days, damp stems near the soil line, and fungus gnats hovering over the surface. Allow the mix to dry thoroughly and ensure the vessel has unobstructed drainage holes.',
      },
    ],
    relatedProductIds: ['watering-cans', 'terracotta-pots', 'self-watering-pots', 'calathea-orbifolia'],
    relatedArticleSlugs: [
      'common-indoor-plant-problems',
      'seasonal-indoor-plant-care',
      'best-indoor-plants-for-beginners',
    ],
  },
  {
    id: 'beginners',
    slug: 'best-indoor-plants-for-beginners',
    category: 'Beginner Care',
    title: 'Best Indoor Plants for Beginners',
    seoTitle: 'Best Indoor Plants for Beginners: Easy Guide | VÉRA',
    seoDescription:
      'Discover the best indoor plants for beginners with low-effort routines, lighting guidance, common mistakes to avoid, and styling ideas for modern interiors.',
    time: '6 MIN READ',
    img: IMAGES.plantSnake,
    alt: 'Resilient upright Snake Plant in a matte charcoal planter demonstrating easy beginner indoor greenery',
    summary:
      'Five forgiving architectural specimens—including Snake Plant, ZZ Plant, and Pothos.',
    body: 'Start with resilient species adapted to variable indoor humidity. Snake Plant, ZZ Plant, Pothos, Spider Plant, and Peace Lily communicate clearly when they need attention and recover quickly.',
    featuredOnHome: true,
    intro: [
      'Bringing living greenery into a home should feel calm and restorative, never stressful. Yet many first-time plant owners feel discouraged after picking delicate species that demand tropical humidity or exact midday light. The secret to thriving beginner plant care is starting with architectural, resilient varieties naturally adapted to indoor life.',
      'The best indoor plants for beginners share three dependable traits: they tolerate changing light levels, they forgive an occasional missed watering, and they communicate their needs clearly before any lasting stress sets in. Whether you are styling a quiet apartment bedroom, a minimalist living room, or a home office desk, choosing the right starter specimens lets you build confidence while elevating your interior immediately.',
    ],
    sections: [
      {
        id: 'what-makes-beginner-plant',
        heading: 'What Makes an Indoor Plant Truly Beginner-Friendly?',
        paragraphs: [
          'Hardy houseplants evolved beneath forest canopies or in dry rocky climates where rain arrives unpredictably and sunlight filters softly through taller trees. Those natural instincts mirror the conditions found inside modern apartments—moderate indoor warmth, lower humidity, and indirect window light.',
        ],
        subsections: [
          {
            heading: 'Flexible Light Tolerance',
            paragraphs: [
              'Forgiving plants keep their colour and poise across bright rooms, medium filtered light, and even gently shaded corners. While every living plant still requires some natural daylight, beginner species adapt gracefully without dramatic leaf drop.',
            ],
          },
          {
            heading: 'Resilient Root Systems & Built-In Reserves',
            paragraphs: [
              'Specimens like ZZ Plant and Snake Plant store moisture inside fleshy underground rhizomes or upright fibrous blades. That natural reserve cushions them against busy weeks, travel, or slightly dry winter air.',
            ],
          },
        ],
      },
      {
        id: 'five-best-starter-plants',
        heading: 'Five Architectural Starter Plants to Know',
        bullets: [
          'Snake Plant: Crisp upright variegated blades that thrive in low to bright light and need water only every two weeks.',
          'ZZ Plant: Waxy, deep-green stems ideal for shaded home offices and minimalist credenzas; water every two to three weeks.',
          'Pothos & Trailing Pothos: Fast-growing heart-shaped vines that soften open shelving and adapt to nearly any indirect window exposure.',
          'Spider Plant: Verified pet-friendly arching foliage that handles variable light and signals thirst subtly by paling slightly.',
          'Peace Lily: Classic ivory blooms over glossy green leaves that gracefully droop slightly when ready for a deep watering.',
        ],
      },
      {
        id: 'first-90-days-steps',
        heading: 'Step-by-Step Routine for Your First 90 Days',
        steps: [
          'Observe where morning and afternoon sunlight lands in your room before choosing a spot for each new arrival.',
          'Keep newly brought-home plants in their fitted vessel for the first month so they acclimate without repotting shock.',
          'Check soil dryness with your finger once a week rather than watering automatically on a schedule.',
          'Wipe broad leaves gently with a soft damp cloth every two to three weeks so dust never blocks light absorption.',
          'Rotate each pot a quarter-turn every fortnight to encourage balanced, symmetrical growth toward the window.',
        ],
      },
      {
        id: 'beginner-mistakes',
        heading: 'Common Beginner Mistakes (and Simple Fixes)',
        bullets: [
          'Placing plants in windowless corners: Even low-light indoor plants need ambient daylight or close-by architectural task light.',
          'Repotting immediately into a much larger planter: Tight roots settle faster and avoid soggy unused potting mix.',
          'Moving plants repeatedly across rooms: Pick one calm spot and give the specimen three weeks to settle.',
          'Over-loving with fertilizer: Newly purchased plants have fresh nutrients; pause feeding until steady active growth appears in spring or summer.',
        ],
      },
      {
        id: 'pairing-vessels-tips',
        heading: 'Expert Styling Tips for New and Growing Collections',
        paragraphs: [
          'Pair beginner specimens with timeless stoneware or self-watering planters so the display looks composed from day one. Keep pot finishes unified across Warm Ivory, Sand Beige, and matte charcoal to let the natural greens read cleanly beside minimalist timber and linen furniture.',
          'Once you feel comfortable reading moisture and light across two or three hardy plants, step up gradually to sculptural medium-care icons like Monstera Deliciosa, Fiddle Leaf Fig, or silver-striped Calathea Orbifolia.',
        ],
      },
    ],
    conclusion:
      'Great beginner plant care starts with matching resilient species to the light and pace of your home. Begin with dependable classics like Snake Plant, ZZ Plant, Pothos, Spider Plant, or Peace Lily, water thoughtfully only when soil dries, and give each specimen time to settle. Calm, consistent habits yield lush foliage year after year.',
    faqs: [
      {
        id: 'bg-1',
        question: 'Which indoor plant is the hardest to kill for total beginners?',
        answer:
          'Snake Plant and ZZ Plant are widely regarded as the most resilient indoor choices. Both tolerate low to bright indirect light, dry indoor air, and bi-weekly or tri-weekly watering without losing their sculptural shape.',
      },
      {
        id: 'bg-2',
        question: 'Are any beginner-friendly indoor plants safe for cats and dogs?',
        answer:
          'Yes. Spider Plant, Areca Palm, Echeveria, and Calathea Orbifolia are verified pet-friendly options in our collection. Always double-check toxicity before placing trailing or flowering varieties within curious pets’ reach.',
      },
      {
        id: 'bg-3',
        question: 'How many plants should I start with as a beginner?',
        answer:
          'Starting with two to four plants in one or two rooms makes learning their rhythms simple and enjoyable. You will quickly notice how differences in window light change how fast each vessel dries out.',
      },
      {
        id: 'bg-4',
        question: 'Do starter plants need fertilizer right away?',
        answer:
          'No. Fresh nursery potting mix usually supports healthy growth for the first couple of months. Once spring or summer arrives, feed lightly with a gentle diluted liquid plant food once a month.',
      },
    ],
    relatedProductIds: ['snake-plant', 'zz-plant', 'pothos', 'spider-plant'],
    relatedArticleSlugs: [
      'how-to-water-indoor-plants',
      'low-light-indoor-plants',
      'indoor-plant-styling-ideas',
    ],
  },
  {
    id: 'indirect-sunlight',
    slug: 'low-light-indoor-plants',
    category: 'Light & Placement',
    title: 'Understanding Indirect Sunlight & Low-Light Plants',
    seoTitle: 'Low-Light Indoor Plants & Indirect Sunlight Guide | VÉRA',
    seoDescription:
      'Learn to read bright indirect light vs. low-light corners, match the right indoor plants to every window, and avoid common placement mistakes.',
    time: '6 MIN READ',
    img: IMAGES.heroLivingRoom,
    alt: 'Soft filtered daylight streaming across indoor plants and minimalist furniture in a sunlit living room',
    summary:
      'How window orientation, sheer curtains, and distance shape leaf vitality across low-light and bright rooms.',
    body: 'Bright indirect light means your plant can see a wide patch of sky without harsh midday sunbeams scorching its foliage. South- and west-facing rooms benefit from sheer linen drapery.',
    featuredOnHome: true,
    intro: [
      'Of all the care instructions tucked beside a new houseplant, “bright indirect light” is easily the most misunderstood—and “low light” is the most frequently stretched. Light is the fuel that allows every leaf to drink water, build sturdy stems, and hold vibrant colour. Getting placement right makes every other care step noticeably easier.',
      'Fortunately, you do not need a south-facing glass conservatory to live beautifully with greenery. By learning how window direction, sheer drapery, and room depth alter natural light intensity, you can style lush low-light indoor plants in calm bedrooms and offices while reserving sunlit window sills for sculptural sun-lovers like Mediterranean Olive Trees and succulents.',
    ],
    sections: [
      {
        id: 'three-light-zones',
        heading: 'The Three Essential Light Zones Inside a Home',
        subsections: [
          {
            heading: 'Bright Indirect Light',
            paragraphs: [
              'Imagine standing in the plant’s spot and looking straight at the window: if you can see a generous patch of open sky without harsh direct midday sunbeams landing on the leaves, that is bright indirect light. Rooms softened by sheer linen curtains excel here, supporting Monstera Deliciosa, Fiddle Leaf Fig, and Areca Palm.',
            ],
          },
          {
            heading: 'Medium Filtered Light',
            paragraphs: [
              'Medium light sits one to two metres back from a bright window or beside an east-facing window that catches gentle early morning rays. Calathea Orbifolia, Rubber Plant, Philodendron, and Boston Fern flourish in this soft, steady luminance.',
            ],
          },
          {
            heading: 'Low-Light Corners',
            paragraphs: [
              'Low light means you can comfortably read a printed book during daytime without switching on a lamp, even though direct sky exposure is limited. True shade-tolerant low-light plants—never complete darkness—adapt calmly here.',
            ],
          },
        ],
      },
      {
        id: 'how-to-measure-steps',
        heading: 'Step-by-Step: How to Read Light in Any Room',
        steps: [
          'Observe the spot at 9:00 AM, noon, and 4:00 PM on a clear day to note any patches of direct sun.',
          'Use the hand-shadow test: hold your hand 30cm above a sheet of white paper where the plant will sit. A crisp shadow indicates bright direct light; a soft-edged shadow signals bright indirect light; a very faint shadow indicates low to medium light.',
          'Notice how far the location sits from the window glass—light intensity drops sharply with every metre moved inward.',
          'Check for exterior overhangs, adjacent buildings, or mature street trees that filter rays unexpectedly.',
          'Match the plant’s care profile to the real light zone, then reduce watering frequency for dimmer spots.',
        ],
      },
      {
        id: 'best-low-light-plants',
        heading: 'Top Low-Light Indoor Plants for Calm Interiors',
        bullets: [
          'Snake Plant: Upright sculptural form tolerating deep room interiors with minimal watering.',
          'ZZ Plant: Glossy architectural stems built for shaded studies, hallways, and commercial offices.',
          'Pothos & Trailing Pothos: Effortless green vines that maintain lush trails well back from windows.',
          'Peace Lily: Graceful flowering accent thriving in calm bedrooms and softly lit living rooms.',
          'Philodendron: Heart-toned foliage adapting smoothly to indirect filtered interiors.',
        ],
      },
      {
        id: 'light-mistakes',
        heading: 'Common Lighting Mistakes to Avoid',
        bullets: [
          'Treating “low light” as zero light: Every living plant requires natural daylight or nearby balanced lighting to photosynthesize.',
          'Scorching tropical leaves behind unshaded afternoon glass: Diffuse hot west-facing rays with sheer linen curtains.',
          'Watering a low-light plant as often as a sunny windowsill plant: Shaded foliage drinks much more slowly.',
          'Forgetting to rotate vessels: Plants bend gradually toward light sources unless turned a quarter-turn periodically.',
        ],
      },
      {
        id: 'lighting-expert-tips',
        heading: 'Expert Tips for Styling Plants With Natural & Ambient Lighting',
        paragraphs: [
          'Pair sculptural leaves near angled afternoon light so broad fenestrations cast calm organic shadows across warm plaster walls. In bedrooms and hallways with modest daylight, choose architectural silhouettes like Snake Plant or ZZ Plant in matte stoneware vessels that read beautifully beneath warm evening floor lamps.',
          'If a plant in a dim corner starts growing unusually long, pale stems with wide gaps between leaves, move it half a metre closer to the nearest window rather than adding extra fertilizer.',
        ],
      },
    ],
    conclusion:
      'Understanding indirect sunlight removes the mystery from plant placement. Use the simple hand-shadow test to identify bright, medium, and low-light zones, place shade-tolerant varieties like Snake Plant, ZZ Plant, and Pothos in softer corners, and reserve sunlit sills for Mediterranean trees and succulents. Proper light makes indoor plant care remarkably effortless.',
    faqs: [
      {
        id: 'lt-1',
        question: 'Can low-light indoor plants live in a room with no windows?',
        answer:
          'No natural foliage plant can thrive indefinitely in total darkness. Windowless rooms require dedicated full-spectrum lighting kept on for 8 to 10 hours daily, or rotating plants periodically into daylight.',
      },
      {
        id: 'lt-2',
        question: 'How close to a bright window should my Fiddle Leaf Fig stand?',
        answer:
          'Position a Fiddle Leaf Fig within one metre of a bright east-facing window, or slightly behind sheer drapery near a south- or west-facing window so leaves enjoy generous sky light without scorching.',
      },
      {
        id: 'lt-3',
        question: 'Why are my variegated leaves turning solid green?',
        answer:
          'Pale or striped variegation holds less chlorophyll, so plants gradually revert to solid green when placed in dim light to capture more energy. Moving the vessel closer to bright indirect light restores contrast.',
      },
      {
        id: 'lt-4',
        question: 'Does watering change in low-light rooms?',
        answer:
          'Yes. Because photosynthesis slows under softer lighting, low-light plants consume water much more gradually. Always verify dryness in the soil before watering again.',
      },
    ],
    relatedProductIds: ['zz-plant', 'snake-plant', 'fiddle-leaf-fig', 'monstera-deliciosa'],
    relatedArticleSlugs: [
      'best-indoor-plants-for-beginners',
      'how-to-water-indoor-plants',
      'indoor-plant-styling-ideas',
    ],
  },
  {
    id: 'repotting',
    slug: 'how-to-repot-indoor-plants',
    category: 'Repotting & Soil',
    title: 'How to Repot Indoor Plants',
    seoTitle: 'How to Repot Indoor Plants Without Shock | VÉRA',
    seoDescription:
      'Step-by-step guide on when and how to repot indoor plants safely—choosing the right planter size, aerated potting mix, and post-repot care tips.',
    time: '6 MIN READ',
    img: IMAGES.catPlanters,
    alt: 'Row of matte stoneware, terracotta, and mineral concrete planters illustrating size progression for seasonal repotting',
    summary:
      'When to step up a vessel size, refresh organic substrate, and protect delicate roots.',
    body: 'Repot in spring when roots begin circling the drainage holes. Choose a pot only 3–5cm wider than the current vessel, and use an aerated bark-and-perlite potting mix.',
    featuredOnHome: true,
    intro: [
      'Repotting is one of the most rewarding milestones in indoor plant care, yet many owners hesitate out of concern for shocking their favourite specimen. Done at the right moment—and with a well-aerated blend suited to indoor containers—stepping up a planter refreshes tired nutrients, relieves cramped roots, and invites fuller seasonal foliage.',
      'Timing and restraint make all the difference. Rather than repotting on a rigid annual calendar or jumping straight into an oversized statement pot, watch the plant itself for clear physical cues. Here is our calm, step-by-step studio process for repotting everything from compact tabletop succulents to tall living room focal trees.',
    ],
    sections: [
      {
        id: 'signs-its-time-to-repot',
        heading: 'How to Tell When Your Plant Is Ready for a New Vessel',
        paragraphs: [
          'Most indoor plants grow comfortably in the same planter for 18 to 24 months, while slow growers like Snake Plant and ZZ Plant often prefer snug roots for even longer. Spring and early summer offer the ideal window because longer daylight hours help roots recover rapidly.',
        ],
        bullets: [
          'Roots visibly emerging through bottom drainage holes or tightly circling the inner wall.',
          'Water rushing straight through the soil within seconds because roots dominate the pot volume.',
          'Compacted, chalky potting mix that shrinks noticeably away from the planter rim.',
          'Stunted new leaves during warm growing months despite balanced light and watering.',
        ],
      },
      {
        id: 'choosing-pot-and-soil',
        heading: 'Selecting the Right Planter Size & Potting Mix',
        subsections: [
          {
            heading: 'Follow the 3–5cm Rule',
            paragraphs: [
              'Choose a new vessel only 3 to 5cm wider in diameter than the current one for medium plants, or up to 7cm wider for tall specimen trees like Fiddle Leaf Fig. Jumping straight into a huge planter surrounds roots with wet, unused soil that stays soggy far too long.',
            ],
          },
          {
            heading: 'Why Aerated Substrate Matters Indoors',
            paragraphs: [
              'Standard outdoor garden soil compacts heavily inside interior pots. An indoor blend combining organic bark, coco coir, and perlite mimics airy forest floors—holding steady moisture while letting oxygen circulate freely around young feeder roots.',
            ],
          },
        ],
      },
      {
        id: 'repotting-steps',
        heading: 'Step-by-Step Guide to Repotting Safely',
        steps: [
          'Water the plant lightly a day beforehand so roots feel supple rather than brittle and soil slides cleanly from the walls.',
          'Prepare the new ceramic, terracotta, or concrete planter by checking that drainage holes are clear and lining the bottom third with fresh aerated potting mix.',
          'Support the stem base gently, tip the old vessel sideways, and ease the root ball free—never yank upward by the foliage.',
          'Loosen tightly circling outer roots delicately with your fingers and trim away any visibly darkened or mushy strands using clean pruning shears.',
          'Seat the plant at the exact same soil depth inside the new planter, fill gently around the sides, and tap the rim to remove large air pockets without packing tightly.',
          'Water deeply until runoff clears the drainage hole, allow it to drain for 15 minutes, and return the plant to soft indirect light.',
        ],
      },
      {
        id: 'repotting-mistakes',
        heading: 'Common Repotting Mistakes to Avoid',
        bullets: [
          'Burying the stem deeper than before, which encourages moisture rot along the crown.',
          'Repotting in mid-winter when dormant roots heal slowly.',
          'Fertilizing immediately after repotting—fresh mix already contains nutrients and sensitive roots can burn.',
          'Using vessels without drainage holes unless keeping the plant inside a removable nursery liner.',
        ],
      },
      {
        id: 'repotting-tips-examples',
        heading: 'Expert Tips & Specimen Notes',
        paragraphs: [
          'If a mature Fiddle Leaf Fig or Areca Palm has already reached its ideal architectural size, skip moving to a heavier vessel. Instead, gently scrape away the top 4cm of tired mix and “top-dress” with fresh organic potting blend every spring.',
          'Terracotta pots dry faster and anchor airy balconies beautifully for Aloe Vera and Jade Plants, while matte ceramic vessels hold steady comfort for tropical broad-leaf specimens indoors.',
        ],
      },
    ],
    conclusion:
      'Repotting does not need to feel intimidating. Wait for genuine root signals during spring, step up only 3 to 5cm in diameter, pair the vessel with breathable bark-and-perlite mix, and pause fertilizer for four weeks afterward. Your plants will reward that gentle reset with crisp, resilient growth.',
    faqs: [
      {
        id: 'rp-1',
        question: 'Should I put gravel or pebbles at the bottom of a planter for drainage?',
        answer:
          'Skip the gravel layer. Placing stones at the base actually raises the soggy water table closer to the roots. Instead, rely on an unobstructed drainage hole and an aerated indoor potting mix.',
      },
      {
        id: 'rp-2',
        question: 'Can I repot a healthy plant if it is flowering?',
        answer:
          'Whenever possible, wait until flowering concludes—for example, on Peace Lily—so the plant does not drop blooms prematurely while redirecting energy toward recovering roots.',
      },
      {
        id: 'rp-3',
        question: 'Why does my plant droop slightly a few days after repotting?',
        answer:
          'Mild transplant shock is completely normal while fine roots settle into fresh mix. Keep the plant out of harsh direct sun, avoid fertilizing, and wait until the top layer dries before watering again.',
      },
      {
        id: 'rp-4',
        question: 'How long should I wait before feeding a freshly repotted plant?',
        answer:
          'Wait approximately four to six weeks before resuming liquid plant food. Fresh organic potting blend supplies gentle baseline nutrition while new roots establish.',
      },
    ],
    relatedProductIds: ['ceramic-pots', 'terracotta-pots', 'potting-mix', 'gardening-tools'],
    relatedArticleSlugs: [
      'how-to-water-indoor-plants',
      'common-indoor-plant-problems',
      'seasonal-indoor-plant-care',
    ],
  },
];
