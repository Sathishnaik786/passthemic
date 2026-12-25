import type { MockArticle } from './index.js';

const REGIONS = ['HYDERABAD', 'TELANGANA', 'ANDHRA_PRADESH'] as const;
const AUTHORS = [
  'Meghana Reddy',
  'Lakshmi Narayana',
  'Karthikeya Varma',
  'Ananya Rao',
  'Srinivasulu K',
];

function buildSectionItems(
  contentType: string,
  prefix: string,
  titlesEn: string[],
  titlesTe: string[],
  youtubeIds?: string[],
): MockArticle[] {
  return titlesEn.map((title, idx) => {
    const region = REGIONS[idx % REGIONS.length];
    const authorName = AUTHORS[idx % AUTHORS.length];
    const ytId = youtubeIds?.[idx % youtubeIds.length];
    const slug = `${prefix}-${idx + 1}`;
    return {
      id: `${prefix}-${idx + 1}`,
      contentType,
      status: 'PUBLISHED',
      region,
      categorySlug: region.toLowerCase().replace('_', '-'),
      authorName,
      isBreaking: contentType === 'NEWS' && idx < 3,
      isFeatured: idx < 2,
      isSponsored: false,
      publishedAt: new Date(Date.now() - idx * 86400000).toISOString(),
      viewCount: 450 + idx * 110,
      slug,
      title,
      subtitle: titlesTe[idx % titlesTe.length],
      summary: `${title} — Regional demonstration story from ${region.replace('_', ' ')} covering community voices, local governance, and culture.`,
      readingTimeMinutes: 3 + (idx % 5),
      language: 'en',
      translationStatus: 'PUBLISHED',
      sourceAttribution: ytId
        ? contentType === 'PODCAST'
          ? `https://youtu.be/${ytId}`
          : `https://www.youtube.com/shorts/${ytId}`
        : undefined,
      featuredImage: ytId
        ? `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`
        : contentType === 'PODCAST'
          ? undefined
          : `https://picsum.photos/seed/${slug}/800/450`,
      likesCount: 24 + idx * 3,
      commentsCount: 4 + (idx % 7),
      blocks: [
        {
          id: `${prefix}-b1-${idx}`,
          type: 'paragraph',
          data: {
            text: `${title}. Across ${region.replace('_', ' ')}, local communities, educators, and innovators are shaping conversations that go beyond daily headlines.`,
          },
        },
        {
          id: `${prefix}-b2-${idx}`,
          type: 'quote',
          data: {
            text: titlesTe[idx % titlesTe.length],
          },
        },
      ],
    };
  });
}

export const CATALOG_ARTICLES: MockArticle[] = [
  ...buildSectionItems(
    'NEWS',
    'news',
    [
      'Hyderabad Metro Phase II Corridor Expands to Airport Link',
      'Telangana Farmers Adopt Solar Micro-Irrigation in Nalgonda',
      'Visakhapatnam Port Records Highest Coastal Cargo Volume',
      'Warangal Textile Park Attracts New Handloom Cooperatives',
      'Vijayawada Smart Traffic Grid Reduces Peak-Hour Delays',
      'Karimnagar Youth Launch Open-Source Civic Water Tracker',
      'Tirupati Deploys Electric Shuttle Fleet for Pilgrim Routes',
      'Guntur Chilli Farmers Pilot Direct Digital Export Platform',
      'Hyderabad IT Corridor Sees Surge in Regional AI Startups',
      'Adilabad Tribal Craft Collective Opens Direct Online Store',
      'Khammam Schools Introduce Bilingual STEM Labs in Telugu',
      'Nizamabad Turmeric Growers Form Quality Certification Guild',
      'Secunderabad Heritage Clock Tower Restoration Completed',
      'Kakinada Coastal Mangrove Restoration Crosses 500 Hectares',
      'Mahabubnagar Women Self-Help Groups Launch Millet Bakery',
      'Rajahmundry Book Festival Celebrates Contemporary Telugu Writers',
      'Siddipet Lakefront Park Becomes Zero-Waste Community Zone',
      'Nellore Aquaculture Producers Adopt Clean Water Sensors',
      'Medak Rural Libraries Digitise 10,000 Rare Telugu Manuscripts',
      'Anantapur Wind-Solar Hybrid Park Powers 40,000 Rural Homes',
    ],
    [
      'హైదరాబాద్ మెట్రో రెండో దశ విస్తరణ వేగవంతం',
      'నల్గొండలో సౌర నీటిపారుదల వైపు రైతుల అడుగులు',
      'విశాఖపట్నం పోర్టులో రికార్డు స్థాయి కార్గో రవాణా',
      'వరంగల్ టెక్స్‌టైల్ పార్కుకు కొత్త చేనేత సంఘాలు',
    ],
  ),
  ...buildSectionItems(
    'CONVERSATION',
    'conv',
    [
      'In Conversation with Hyderabad Urban Planners on Walkable Cities',
      'Talking Cinema & Regional Storytelling with Independent Directors',
      'Founders Unplugged: Building Telugu-First EdTech from Warangal',
      'Voices of Women Entrepreneurs Shaping Telangana Rural Markets',
      'Climate Scientists Discuss Godavari Basin Resilience',
      'Inside the Revival of Kuchipudi & Folk Theatre in Andhra',
      'Public Health Doctors on Preventive Care in Tier-2 Towns',
      'Campus Voices: Student Journalists on Local Accountability',
      'Artisans of Kondapalli & Etikoppaka on Preserving Craft',
      'Sports Coaches on Discovering Athletics Talent in Karimnagar',
    ],
    [
      'హైదరాబాద్ నగర ప్రణాళికా నిపుణులతో ప్రత్యేక సంభాషణ',
      'స్వతంత్ర చిత్ర దర్శకులతో ప్రాంతీయ కథనాలపై చర్చ',
    ],
  ),
  ...buildSectionItems(
    'PEOPLE_PROFILE',
    'people',
    [
      'The Teacher Running a Floating Library on the Godavari',
      'Meet the 22-Year-Old Innovator Building Low-Cost Soil Sensors',
      'From Village Radio to Podcasting: A Storyteller from Guntur',
      'Guardians of the Visakhapatnam Coastline: Student Volunteers',
      'The Retired Engineer Restoring Stepwells Across Telangana',
      'How a Tirupati Baker Built a Community Zero-Hunger Kitchen',
      'The Classical Violinist Teaching Free Music in Secunderabad',
      'A Young Para-Athlete from Warangal Aiming for Gold',
      'The Botanist Documenting Medicinal Plants of Nallamala Forest',
      'Three Generations of Brass-Craft Artisans in Pembarthi',
    ],
    [
      'గోదావరిపై తేలియాడే గ్రంథాలయం నడుపుతున్న ఉపాధ్యాయుడు',
      'తక్కువ ఖర్చుతో మట్టి సెన్సార్లు తయారు చేసిన యువ ఆవిష్కర్త',
    ],
  ),
  ...buildSectionItems(
    'PERSPECTIVE',
    'persp',
    [
      'Why Bilingual Journalism Matters More Than Ever',
      'Beyond GDP: Measuring Civic Well-Being in Growing Cities',
      'The Case for Protecting Urban Lakes in Hyderabad',
      'Why Tier-2 Cities Are India’s Next Startup Frontier',
      'Reimagining Public Libraries as Community Digital Hubs',
      'Sustainable Agriculture Needs Local Knowledge, Not Just Tech',
      'What Regional Media Owes to Young First-Time Voters',
      'Preserving Telugu Dialects in the Age of Short-Form Video',
      'Public Transit Equity: Listening to Daily Bus Commuters',
      'Why Fact-Checking Must Be Transparent and Community-Driven',
    ],
    [
      'ద్విభాషా జర్నలిజం ఎందుకు మరింత కీలకమైంది?',
      'నగరాల వృద్ధిలో పౌర సంక్షేమాన్ని కొలవడం ఎలా?',
    ],
  ),
  ...buildSectionItems(
    'UNFILTERED',
    'unf',
    [
      'Unfiltered: Are Hyderabad’s Co-Working Spaces Priced Out for Students?',
      'Open Mic: What Should Change in Local Municipal Governance?',
      'Renting in Gachibowli vs Living in Old City: Real Voices',
      'Gig Workers Speak Out on Delivery Timelines and Safety',
      'Is Telugu Cinema Losing Its Middle-Class Family Stories?',
      'Fresh Graduates Discuss Campus Placements vs Entrepreneurship',
      'Commuters Rate Metro Connectivity Across East Hyderabad',
      'Small Shopkeepers on Digital Payments and Credit Access',
      'Parents & Teachers Debate Homework Load in Primary Schools',
      'Artists Discuss Funding Gaps for Independent Music',
      'Farmers Share Honest Feedback on Crop Insurance Delays',
      'Youth Voices on Mental Health Support in Colleges',
      'Residents React to Nightlife & Noise Regulations in Jubilee Hills',
      'Local Creators on Algorithm Pressure vs Authentic Stories',
      'Readers Debate Print Newspapers vs Mobile News Apps',
    ],
    [
      'అన్‌ఫిల్టర్డ్: హైదరాబాద్‌లో విద్యార్థులకు కో-వర్కింగ్ ధరలు అందుబాటులో ఉన్నాయా?',
      'ఓపెన్ మైక్: స్థానిక మున్సిపల్ పాలనలో ఏం మారాలి?',
    ],
  ),
  ...buildSectionItems(
    'VIDEO',
    'video',
    [
      'PASS THE MIC Short #1',
      'PASS THE MIC Short #2',
      'PASS THE MIC Short #3',
      'PASS THE MIC Short #4',
      'PASS THE MIC Short #5',
      'PASS THE MIC Short #6',
      'PASS THE MIC Short #7',
      'PASS THE MIC Short #8',
      'PASS THE MIC Short #9',
    ],
    [
      'పాస్ ది మైక్ షార్ట్ #1',
      'పాస్ ది మైక్ షార్ట్ #2',
      'పాస్ ది మైక్ షార్ట్ #3',
      'పాస్ ది మైక్ షార్ట్ #4',
      'పాస్ ది మైక్ షార్ట్ #5',
      'పాస్ ది మైక్ షార్ట్ #6',
      'పాస్ ది మైక్ షార్ట్ #7',
      'పాస్ ది మైక్ షార్ట్ #8',
      'పాస్ ది మైక్ షార్ట్ #9',
    ],
    [
      'T1eMtSTyv7Y',
      'ByIrEzIBvHE',
      'kvzjuej3t0M',
      'sE7PnH81HmQ',
      'AkkNVr4RYYw',
      'gULELnEKfYI',
      'pPZBq71nQuo',
      '6G5fu10Rpq8',
      'GlARoTvp82A',
    ],
  ),
  ...buildSectionItems(
    'PODCAST',
    'pod',
    [
      'Podcast Episode 01',
      'Podcast Episode 02',
      'Podcast Episode 03',
      'Podcast Episode 04',
      'Podcast Episode 05',
      'Podcast Episode 06',
      'Podcast Episode 07',
      'Podcast Episode 08',
    ],
    [
      'పాడ్‌కాస్ట్ ఎపిసోడ్ 01',
      'పాడ్‌కాస్ట్ ఎపిసోడ్ 02',
      'పాడ్‌కాస్ట్ ఎపిసోడ్ 03',
      'పాడ్‌కాస్ట్ ఎపిసోడ్ 04',
      'పాడ్‌కాస్ట్ ఎపిసోడ్ 05',
      'పాడ్‌కాస్ట్ ఎపిసోడ్ 06',
      'పాడ్‌కాస్ట్ ఎపిసోడ్ 07',
      'పాడ్‌కాస్ట్ ఎపిసోడ్ 08',
    ],
    [
      'Vq4w8JAWjtE',
      'X1a7pY5GNjs',
      'w-9tTQZm1Zk',
      '1IxG7ywSNXk',
      'xAt1xcC6qfM',
      'o-wv_szZ0V0',
      '80ETOGyTZhs',
      '7MjeH-hE9yw',
    ],
  ),
];
