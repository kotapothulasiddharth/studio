import type { CaseStudy } from './types';
import { PlaceHolderImages } from './placeholder-images';

const findImage = (id: string) => {
    const img = PlaceHolderImages.find(img => img.id === id);
    if (img) {
        return { url: img.imageUrl, hint: img.imageHint };
    }
    return { url: '', hint: '' };
};

export const caseStudies: CaseStudy[] = [
  {
    case_id: 'cs-mumbai-plastic-1',
    title: 'Tackling Plastic Pollution in Mumbai\'s Urban Slums',
    location: 'Dharavi, Mumbai, Maharashtra',
    category: 'Waste Management',
    problem_summary: 'The dense urban slums of Mumbai, particularly Dharavi, face a severe crisis of plastic pollution, leading to clogged drainage systems, increased health risks, and environmental degradation.',
    description: `Plastic waste poses one of the most significant environmental challenges in Mumbai. In densely populated areas like Dharavi, single-use plastics accumulate at an alarming rate. The lack of an efficient waste management infrastructure exacerbates the problem.
    
    Causes:
    - High population density and consumption rates.
    - Widespread use of single-use plastic bags, bottles, and packaging.
    - Inadequate municipal waste collection services in informal settlements.
    - Lack of community awareness about proper waste segregation and disposal.
    
    Community Impact:
    - Clogged drains lead to severe waterlogging during monsoons, causing property damage and spreading waterborne diseases.
    - Plastic waste contaminates local water sources and soil.
    - The burning of plastic waste releases toxic fumes, contributing to air pollution and respiratory illnesses.`,
    issues_raised_total: 1280,
    issues_raised_this_year: 350,
    impact_statistics: [
      { label: 'Tons of Waste Daily', value: '11,000+' },
      { label: 'People Affected', value: '5M+' },
      { label: 'Area Impacted (sq km)', value: '50+' },
      { label: 'Issues This Year', value: '350' },
    ],
    images: [
        findImage('case-study-mumbai-plastic'),
    ],
    videos: [
      'https://www.youtube.com/embed/watch?v=dQw4w9WgXcQ'
    ],
    solutions_taken: `Several initiatives have been launched by local NGOs, community groups, and the municipal corporation.
    
    - Community-Led Waste Segregation: Grassroots programs trained residents to segregate wet, dry, and plastic waste at the source. Over 50,000 households are participating.
    - Micro-Recycling Centers: Small-scale recycling units were set up within Dharavi, employing local youth to collect, clean, and process plastic waste, turning it into pellets for industrial use.
    - Government Collaboration: Partnered with the Brihanmumbai Municipal Corporation (BMC) to schedule regular plastic waste pickups from designated community collection points.
    - Awareness Campaigns: Street plays, workshops, and door-to-door campaigns were conducted to educate over 200,000 residents about the hazards of plastic pollution and the benefits of recycling.`,
    contributors: [
      'Earth5R Foundation',
      'Brihanmumbai Municipal Corporation (BMC)',
      'Dharavi Redevelopment Project',
      'Local Community Leaders',
    ],
    source_links: [
      { title: 'BMC Solid Waste Management Report', url: '#' },
      { title: 'The Guardian: The Problem with Plastic', url: '#' },
      { title: 'Times of India: Mumbai\'s War on Waste', url: '#' },
    ],
    created_at: new Date('2024-01-15T12:00:00Z'),
    updated_at: new Date('2024-07-01T09:30:00Z'),
    analytics: {
        monthly_trends: [
            { month: 'Jan', issues: 25 },
            { month: 'Feb', issues: 30 },
            { month: 'Mar', issues: 28 },
            { month: 'Apr', issues: 40 },
            { month: 'May', issues: 45 },
            { month: 'Jun', issues: 60 },
            { month: 'Jul', issues: 55 },
            { month: 'Aug', issues: 67 },
        ],
        comments_count: 142,
        likes: 1250,
    }
  },
  {
    case_id: 'cs-yamuna-water-2',
    title: 'Water Contamination in Yamuna River',
    location: 'New Delhi, Delhi',
    category: 'Water Pollution',
    problem_summary: 'Industrial discharge and untreated sewage have turned the Yamuna into one of India\'s most polluted rivers, characterized by toxic foam and high contamination levels impacting millions.',
    description: 'The Yamuna River, a lifeline for Delhi, is grappling with severe pollution from industrial effluents, untreated sewage, and agricultural runoff. This has led to the formation of hazardous chemical foam on the river\'s surface and dangerously high levels of pollutants in the water, making it unfit for human or animal consumption.',
    issues_raised_total: 2350,
    issues_raised_this_year: 410,
    impact_statistics: [
        { label: 'People Affected', value: '20M+' },
        { label: 'Pollution Index (Avg)', value: '92/100' },
        { label: 'Untreated Sewage', value: '70%+' },
        { label: 'Related Issues', value: '2350' }
    ],
    images: [findImage('case-study-yamuna-water')],
    videos: [],
    solutions_taken: 'Multiple government agencies and non-profits are working on sewage treatment plants and awareness drives to restore the river\'s health, but progress remains slow.',
    contributors: ['Delhi Jal Board', 'Yamuna Mission Foundation', 'Greenpeace India'],
    source_links: [],
    created_at: new Date('2023-11-20T10:00:00Z'),
    updated_at: new Date('2024-06-25T14:00:00Z'),
  },
  {
    case_id: 'cs-delhi-air-3',
    title: 'Hazardous Air Quality Crisis in Delhi',
    location: 'New Delhi, Delhi',
    category: 'Air Quality',
    problem_summary: 'Delhi consistently ranks among the world\'s most polluted cities, with severe smog during winter months caused by vehicular emissions, industrial pollution, and crop burning.',
    description: 'Delhi\'s air quality plummets to hazardous levels, especially post-monsoon, due to a combination of factors including large-scale vehicular traffic, industrial emissions, construction dust, and stubble burning in neighboring states. This leads to a thick, toxic smog that poses severe health risks to its residents.',
    issues_raised_total: 5100,
    issues_raised_this_year: 1200,
    impact_statistics: [
        { label: 'Avg. AQI (Winter)', value: '450+' },
        { label: 'Health Impact', value: 'Severe' },
        { label: 'Vehicles on Road', value: '11M+' },
        { label: 'Issues This Year', value: '1200' }
    ],
    images: [findImage('case-study-delhi-air')],
    videos: [],
    solutions_taken: 'Government initiatives like the Graded Response Action Plan (GRAP), promoting electric vehicles, and controlling industrial emissions are in place, but enforcement and public participation are key challenges.',
    contributors: ['Central Pollution Control Board', 'SAFAR-India', 'Centre for Science and Environment'],
    source_links: [],
    created_at: new Date('2023-10-01T09:00:00Z'),
    updated_at: new Date('2024-07-10T11:00:00Z'),
  },
  {
    case_id: 'cs-chennai-floods-4',
    title: 'Recurrent Urban Flooding in Chennai',
    location: 'Chennai, Tamil Nadu',
    category: 'Urban Flooding',
    problem_summary: 'Rapid, unplanned urbanization and encroachment of water bodies have made Chennai highly vulnerable to severe flooding during the monsoon season, causing widespread disruption.',
    description: 'Chennai faces an annual threat of urban flooding, exacerbated by heavy monsoon rains and a crippled drainage system. The city\'s natural floodplains and wetlands have been encroached upon by construction, leaving little room for rainwater to drain, resulting in inundated streets and homes.',
    issues_raised_total: 1800,
    issues_raised_this_year: 650,
    impact_statistics: [
        { label: 'People Displaced (2023)', value: '50,000+' },
        { label: 'Affected Area', value: '40% of City' },
        { label: 'Economic Loss', value: '₹1,500 Cr+' },
        { label: 'Issues Raised', value: '1800' }
    ],
    images: [findImage('case-study-chennai-floods')],
    videos: [],
    solutions_taken: 'The Chennai Corporation has initiated projects to restore water bodies, build stormwater drains, and create better early warning systems. Community-led initiatives focus on rainwater harvesting.',
    contributors: ['Greater Chennai Corporation', 'Chennai Smart City Limited', 'Local Resident Associations'],
    source_links: [],
    created_at: new Date('2024-01-20T16:00:00Z'),
    updated_at: new Date('2024-07-15T10:00:00Z'),
  },
  {
    case_id: 'cs-aravalli-deforestation-5',
    title: 'Deforestation Threatening the Aravalli Range',
    location: 'Gurugram, Haryana',
    category: 'Deforestation',
    problem_summary: 'Illegal mining and rampant construction are causing significant deforestation in the Aravalli Range, one of the world\'s oldest mountain ranges and a critical green lung for North India.',
    description: 'The Aravalli Range, which acts as a natural barrier against desertification, is under severe threat from illegal quarrying for minerals and encroachment for real estate development. This loss of forest cover is leading to soil erosion, loss of biodiversity, and a decline in groundwater levels.',
    issues_raised_total: 950,
    issues_raised_this_year: 150,
    impact_statistics: [
        { label: 'Forest Cover Lost', value: '25,000 ha' },
        { label: 'Species Threatened', value: '100+' },
        { label: 'Illegal Mines', value: '~500' },
        { label: 'Community Protests', value: '50+' }
    ],
    images: [findImage('case-study-aravalli-deforestation')],
    videos: [],
    solutions_taken: 'Environmental activists and local communities are legally challenging the encroachments and organizing plantation drives. The Supreme Court of India has passed several orders to curb illegal mining activities.',
    contributors: ['Aravalli Bachao', 'WWF India', 'Forest Department of Haryana'],
    source_links: [],
    created_at: new Date('2023-09-10T12:00:00Z'),
    updated_at: new Date('2024-06-28T18:00:00Z'),
  },
  {
    case_id: 'cs-bengaluru-ewaste-6',
    title: 'The Growing Challenge of E-Waste in Bengaluru',
    location: 'Bengaluru, Karnataka',
    category: 'E-Waste Management',
    problem_summary: 'As India\'s IT hub, Bengaluru generates a massive amount of electronic waste, but a lack of formal recycling channels leads to hazardous informal processing and environmental pollution.',
    description: 'Bengaluru produces an estimated 100,000 tonnes of e-waste annually. Much of this is handled by the informal sector, where hazardous materials like lead and mercury are extracted using unsafe methods, contaminating soil, water, and air, and posing severe health risks to workers.',
    issues_raised_total: 1500,
    issues_raised_this_year: 320,
    impact_statistics: [
        { label: 'E-Waste/Year (Tonnes)', value: '100,000+' },
        { label: 'Informal Recycling', value: '90%' },
        { label: 'Health Risk', value: 'High' },
        { label: 'Issues This Year', value: '320' }
    ],
    images: [findImage('case-study-bengaluru-ewaste')],
    videos: [],
    solutions_taken: 'The Karnataka State Pollution Control Board has authorized formal e-waste recyclers and is working to create more collection centers. NGOs are running awareness campaigns to encourage citizens to dispose of e-waste responsibly.',
    contributors: ['KSPCB', 'Saahas Zero Waste', 'E-Waste Busters'],
    source_links: [],
    created_at: new Date('2024-02-01T11:00:00Z'),
    updated_at: new Date('2024-07-20T09:00:00Z'),
  },
  {
    case_id: 'cs-swachh-bharat-sanitation-7',
    title: 'Improving Rural Sanitation under Swachh Bharat Mission',
    location: 'Villages across India',
    category: 'Sanitation & Hygiene',
    problem_summary: 'Despite the construction of millions of toilets under the Swachh Bharat Mission, ensuring their sustained use and promoting behavioral change in rural areas remains a significant challenge.',
    description: 'The Swachh Bharat Mission aimed to make India open-defecation free by constructing toilets. However, deep-rooted cultural habits, lack of water supply, and poor maintenance have led to many of these toilets falling into disuse, undermining the mission\'s public health goals.',
    issues_raised_total: 8500,
    issues_raised_this_year: 1100,
    impact_statistics: [
        { label: 'Toilets Built', value: '100M+' },
        { label: 'ODF Villages', value: '600k+' },
        { label: 'Behavioral Change', value: 'Ongoing' },
        { label: 'Issues Raised', value: '8500' }
    ],
    images: [findImage('case-study-swachh-bharat-sanitation')],
    videos: [],
    solutions_taken: 'The government has shifted focus to behavioral change campaigns (Darwaza Band), water supply infrastructure (Jal Jeevan Mission), and community-led total sanitation (CLTS) models to ensure long-term success.',
    contributors: ['Ministry of Jal Shakti', 'UNICEF India', 'WaterAid India'],
    source_links: [],
    created_at: new Date('2023-08-15T10:00:00Z'),
    updated_at: new Date('2024-07-22T13:00:00Z'),
  },
  {
    case_id: 'cs-gujarat-solar-8',
    title: 'Bhadla Solar Park: A Renewable Energy Success Story',
    location: 'Bhadla, Rajasthan',
    category: 'Renewable Energy',
    problem_summary: 'While a massive success in generating clean energy, the Bhadla Solar Park also raises questions about land use, water consumption for panel cleaning, and the impact on the local ecosystem in an arid region.',
    description: 'Located in the Thar Desert, the Bhadla Solar Park is one of the largest solar parks in the world. It plays a crucial role in India\'s renewable energy targets. However, its development required vast tracts of arid land and consumes significant amounts of water for cleaning solar panels, creating a complex environmental trade-off.',
    issues_raised_total: 450,
    issues_raised_this_year: 80,
    impact_statistics: [
        { label: 'Capacity (MW)', value: '2,245' },
        { label: 'Area (Acres)', value: '14,000' },
        { label: 'Clean Energy', value: 'Significant' },
        { label: 'Water Usage', value: 'High' }
    ],
    images: [findImage('case-study-gujarat-solar')],
    videos: [],
    solutions_taken: 'Developers are experimenting with robotic, water-less cleaning technologies. The project has provided employment to local communities and spurred economic growth in a previously barren region, demonstrating the potential of large-scale renewable projects.',
    contributors: ['Ministry of New and Renewable Energy', 'Adani Green Energy', 'ACME Solar'],
    source_links: [],
    created_at: new Date('2024-03-12T15:00:00Z'),
    updated_at: new Date('2024-07-18T16:00:00Z'),
  },
  {
    case_id: 'cs-landfill-management-9',
    title: 'Ghazipur Landfill: A Mountain of Urban Waste',
    location: 'Ghazipur, Delhi',
    category: 'Waste Management',
    problem_summary: 'The Ghazipur landfill is a towering mountain of garbage that has exceeded its capacity decades ago. It poses extreme environmental and health hazards, including air pollution from fires and groundwater contamination.',
    description: 'The Ghazipur landfill is a symbol of India\'s urban waste crisis. It frequently catches fire, releasing toxic smoke over East Delhi. Leachate from the dump pollutes groundwater, and the structural instability of the garbage mountain itself poses a physical threat to nearby communities.',
    issues_raised_total: 3200,
    issues_raised_this_year: 500,
    impact_statistics: [
        { label: 'Height (Meters)', value: '65+' },
        { label: 'Waste (Million Tonnes)', value: '14+' },
        { label: 'Fires/Year', value: 'Frequent' },
        { label: 'Health Hazard', value: 'Extreme' }
    ],
    images: [findImage('case-study-landfill-management')],
    videos: [],
    solutions_taken: 'The East Delhi Municipal Corporation has initiated biomining projects to process the legacy waste and reduce the landfill\'s height. Waste-to-energy plants are also part of the long-term solution, but the scale of the problem is immense.',
    contributors: ['East Delhi Municipal Corporation', 'GAIL India', 'Local Activist Groups'],
    source_links: [],
    created_at: new Date('2023-07-01T09:00:00Z'),
    updated_at: new Date('2024-07-25T10:00:00Z'),
  }
];
