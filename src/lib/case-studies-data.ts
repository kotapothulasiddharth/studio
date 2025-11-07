
import type { CaseStudy } from './types';
import { PlaceHolderImages } from './placeholder-images';

const findImage = (id: string) => {
  const found = PlaceHolderImages.find(img => img.id === id);
  if (!found) {
    // Return a default or throw an error if an image is not found
    return { imageUrl: 'https://placehold.co/600x400', imageHint: 'placeholder' };
  }
  return { imageUrl: found.imageUrl, imageHint: found.imageHint };
};

export const CASE_STUDIES: Omit<CaseStudy, 'case_id'>[] = [
  {
    case_title: "The Plastic Waste Crisis in Mumbai's Slums",
    location: "Mumbai, Maharashtra",
    category: "Waste Management",
    status: "Under Review",
    case_description: "For years, plastic waste has been a growing problem in Mumbai's coastal areas and slums. The lack of segregation, poor waste disposal systems, and rising consumption have caused flooding, pollution, and severe health hazards for local communities.",
    problem_summary: "Plastic accumulation in Mumbai's waterways and slums is affecting marine life, increasing waterborne diseases, and significantly reducing the quality of living.",
    issues_raised_total: 582,
    issues_raised_this_year: 76,
    impact_statistics: [
      { label: "People Affected", value: "25,000+" },
      { label: "Waste Generated (Tons/Day)", value: "1,200" },
      { label: "Cleanup Drives", value: "18" },
      { label: "Recycling Rate", value: "<15%" }
    ],
    images: [{
      case_image_url: findImage('case-study-mumbai-plastic').imageUrl,
      hint: findImage('case-study-mumbai-plastic').imageHint
    }],
    videos: [],
    solutions_taken: "BMC initiated coastal clean-up drives in partnership with NGOs. Earth5R inspired community-led plastic collection programs. Awareness campaigns were conducted in local schools to promote waste segregation at the source.",
    contributors: ["Mumbai Municipal Corporation", "Earth5R Foundation", "Local Community Volunteers"],
    source_links: [
      { title: "Earth5R Mumbai Plastic Case Study", url: "#" },
      { title: "Times of India: Plastic Pollution", url: "#" }
    ],
    created_at: new Date("2024-03-15T12:30:00Z"),
    updated_at: new Date("2024-07-10T08:45:00Z"),
    analytics: {
        monthly_trends: [
            { month: "Jan", issues: 5 }, { month: "Feb", issues: 8 }, { month: "Mar", issues: 12 },
            { month: "Apr", issues: 7 }, { month: "May", issues: 15 }, { month: "Jun", issues: 10 },
            { month: "Jul", issues: 19 }
        ],
        comments_count: 120,
        likes: 450
    }
  },
  {
    case_title: "Reviving the Yamuna: Delhi's Fight Against Water Pollution",
    location: "New Delhi, India",
    category: "Water Pollution",
    status: "Pending",
    case_description: "Industrial discharge, untreated sewage, and agricultural runoff have turned the Yamuna River into one of the most polluted waterways in India, posing a severe threat to ecosystems and public health.",
    problem_summary: "Toxic foam and high levels of contaminants in the Yamuna impact aquatic life, make water unsafe for consumption, and affect millions who depend on it.",
    issues_raised_total: 2300,
    issues_raised_this_year: 250,
    impact_statistics: [
      { label: "Affected Population", value: "18M" },
      { label: "BOD Level (mg/L)", value: "40-80" },
      { label: "Untreated Sewage", value: "58%" },
      { label: "Aquatic Life", value: "Critically low" }
    ],
    images: [{
      case_image_url: findImage('case-study-yamuna-water').imageUrl,
      hint: findImage('case-study-yamuna-water').imageHint
    }],
    videos: [],
    solutions_taken: "Installation of new sewage treatment plants (STPs) and upgrading existing ones. Public awareness campaigns to reduce idol immersion and waste dumping.",
    contributors: ["Delhi Jal Board", "Yamuna Mission Foundation", "Government of Delhi"],
    source_links: [],
    created_at: new Date("2024-01-10T08:00:00Z"),
    updated_at: new Date("2024-07-01T10:00:00Z"),
    analytics: {
        monthly_trends: [
            { month: "Jan", issues: 30 }, { month: "Feb", issues: 25 }, { month: "Mar", issues: 40 },
            { month: "Apr", issues: 35 }, { month: "May", issues: 50 }, { month: "Jun", issues: 45 },
            { month: "Jul", issues: 25 }
        ],
        comments_count: 340,
        likes: 1200
    }
  },
  {
    case_title: "Delhi's Battle with Hazardous Air Quality",
    location: "New Delhi, India",
    category: "Air Pollution",
    status: "Solved",
    case_description: "A combination of vehicular emissions, industrial pollution, construction dust, and seasonal crop burning makes Delhi one of the world's most polluted cities, especially during winter.",
    problem_summary: "Extremely high levels of PM2.5 and PM10 particles lead to severe respiratory illnesses, reduced visibility, and a significant drop in overall quality of life.",
    issues_raised_total: 4500,
    issues_raised_this_year: 600,
    impact_statistics: [
        { label: "Avg. AQI (Winter)", value: "300-500" },
        { label: "Health Impact", value: "High" },
        { label: "School Closures", value: "Frequent" },
        { label: "Odd-Even Scheme", value: "Implemented" }
    ],
    images: [{
      case_image_url: findImage('case-study-delhi-air').imageUrl,
      hint: findImage('case-study-delhi-air').imageHint
    }],
    videos: [],
    solutions_taken: "Implementation of the Graded Response Action Plan (GRAP), promotion of electric vehicles, and restrictions on construction activities during peak pollution.",
    contributors: ["CPCB", "Delhi Government", "EPCA"],
    source_links: [],
    created_at: new Date("2023-11-20T09:00:00Z"),
    updated_at: new Date("2024-06-25T11:00:00Z"),
    analytics: {
        monthly_trends: [
            { month: "Jan", issues: 120 }, { month: "Feb", issues: 80 }, { month: "Mar", issues: 60 },
            { month: "Oct", issues: 150 }, { month: "Nov", issues: 250 }, { month: "Dec", issues: 200 }
        ],
        comments_count: 890,
        likes: 2500
    }
  },
  {
    case_title: "Urban Flooding in Chennai: A Man-Made Disaster",
    location: "Chennai, Tamil Nadu",
    category: "Urban Flooding",
    status: "Under Review",
    case_description: "Rapid urbanization, encroachment on wetlands and floodplains, and an outdated drainage system have made Chennai highly vulnerable to severe flooding during monsoon seasons.",
    problem_summary: "Annual floods displace thousands, disrupt economic activity, and lead to widespread property damage and health crises due to water contamination.",
    issues_raised_total: 1200,
    issues_raised_this_year: 150,
    impact_statistics: [
        { label: "Displaced (2015)", value: "1.8M" },
        { label: "Wetland Loss", value: "60%" },
        { label: "Economic Loss", value: "Billions" },
        { label: "Affected Areas", value: "Widespread" }
    ],
    images: [{
      case_image_url: findImage('case-study-chennai-floods').imageUrl,
      hint: findImage('case-study-chennai-floods').imageHint
    }],
    videos: [],
    solutions_taken: "Restoration of water bodies and marshlands, construction of integrated stormwater drain networks, and implementation of early warning systems.",
    contributors: ["Greater Chennai Corporation", "State Disaster Management", "Local NGOs"],
    source_links: [],
    created_at: new Date("2024-02-01T14:00:00Z"),
    updated_at: new Date("2024-07-15T16:00:00Z"),
     analytics: {
        monthly_trends: [
            { month: "Aug", issues: 20 }, { month: "Sep", issues: 40 }, { month: "Oct", issues: 80 },
            { month: "Nov", issues: 120 }, { month: "Dec", issues: 60 }
        ],
        comments_count: 450,
        likes: 1800
    }
  },
  {
    case_title: "Protecting the Aravalli Range from Deforestation",
    location: "Aravalli Range, Haryana & Rajasthan",
    category: "Deforestation",
    status: "Pending",
    case_description: "Illegal mining and unchecked urbanization are causing rapid deforestation in the Aravalli Range, one of the world's oldest fold mountains, which acts as a crucial green lung for North India.",
    problem_summary: "Loss of biodiversity, increased air pollution in surrounding cities, and depletion of the water table are direct consequences of the destruction of the Aravalli forest cover.",
    issues_raised_total: 750,
    issues_raised_this_year: 90,
    impact_statistics: [
        { label: "Forest Cover Lost", value: "25%" },
        { label: "Illegal Mines", value: "Thousands" },
        { label: "Wildlife Affected", value: "Significant" },
        { label: "Water Table", value: "Depleting" }
    ],
    images: [{
      case_image_url: findImage('case-study-aravalli-deforestation').imageUrl,
      hint: findImage('case-study-aravalli-deforestation').imageHint
    }],
    videos: [],
    solutions_taken: "Supreme Court interventions banning mining activities, community-led afforestation drives, and the use of satellite imagery to monitor illegal encroachments.",
    contributors: ["Aravalli Bachao Campaign", "Forest Department", "Supreme Court of India"],
    source_links: [],
    created_at: new Date("2024-04-10T11:00:00Z"),
    updated_at: new Date("2024-07-20T12:00:00Z"),
    analytics: {
        monthly_trends: [
            { month: "Jan", issues: 10 }, { month: "Feb", issues: 15 }, { month: "Mar", issues: 20 },
            { month: "Apr", issues: 25 }, { month: "May", issues: 18 }, { month: "Jun", issues: 22 }
        ],
        comments_count: 210,
        likes: 980
    }
  },
  {
    case_title: "Bengaluru's E-Waste Challenge",
    location: "Bengaluru, Karnataka",
    category: "E-Waste Management",
    status: "Under Review",
    case_description: "As India's Silicon Valley, Bengaluru generates enormous amounts of electronic waste. The informal recycling sector handles most of it, using hazardous methods that pollute the environment and harm workers.",
    problem_summary: "Toxic materials like lead, mercury, and cadmium from e-waste are contaminating soil and water, leading to severe long-term health problems for informal recyclers.",
    issues_raised_total: 980,
    issues_raised_this_year: 120,
    impact_statistics: [
        { label: "E-Waste/Year (Tons)", value: "92,000" },
        { label: "Formal Recycling", value: "<10%" },
        { label: "Health Issues", value: "Rising" },
        { label: "Contaminated Sites", value: "Multiple" }
    ],
    images: [{
      case_image_url: findImage('case-study-bengaluru-ewaste').imageUrl,
      hint: findImage('case-study-bengaluru-ewaste').imageHint
    }],
    videos: [],
    solutions_taken: "Establishment of authorized e-waste collection centers, producer responsibility organizations (PROs) partnering with companies, and awareness programs for citizens.",
    contributors: ["Karnataka State Pollution Control Board", "Saahas Zero Waste", "Tech Companies"],
    source_links: [],
    created_at: new Date("2024-05-05T10:00:00Z"),
    updated_at: new Date("2024-07-22T14:00:00Z"),
    analytics: {
        monthly_trends: [
            { month: "Jan", issues: 12 }, { month: "Feb", issues: 18 }, { month: "Mar", issues: 25 },
            { month: "Apr", issues: 30 }, { month: "May", issues: 22 }, { month: "Jun", issues: 15 }
        ],
        comments_count: 320,
        likes: 1500
    }
  },
  {
    case_title: "Swachh Bharat Abhiyan: Revolutionizing Rural Sanitation",
    location: "Rural India",
    category: "Sanitation & Hygiene",
    status: "Solved",
    case_description: "Launched in 2014, the Swachh Bharat Abhiyan (Clean India Mission) aimed to eliminate open defecation and improve solid waste management across rural India.",
    problem_summary: "Lack of access to toilets in rural areas led to widespread open defecation, causing waterborne diseases, and posing safety risks, especially for women and children.",
    issues_raised_total: 10000,
    issues_raised_this_year: 500,
    impact_statistics: [
        { label: "Toilets Built", value: "100M+" },
        { label: "ODF Villages", value: "600,000+" },
        { label: "Behavioral Change", value: "Ongoing" },
        { label: "Disease Reduction", value: "Notable" }
    ],
    images: [{
      case_image_url: findImage('case-study-swachh-bharat-sanitation').imageUrl,
      hint: findImage('case-study-swachh-bharat-sanitation').imageHint
    }],
    videos: [],
    solutions_taken: "Massive government-funded toilet construction drive, accompanied by large-scale information, education, and communication (IEC) campaigns to drive behavioral change.",
    contributors: ["Ministry of Drinking Water and Sanitation", "State Governments", "UNICEF"],
    source_links: [],
    created_at: new Date("2023-10-02T10:00:00Z"),
    updated_at: new Date("2024-07-18T09:00:00Z"),
    analytics: {
        monthly_trends: [
            { month: "2018", issues: 2000 }, { month: "2019", issues: 1500 }, { month: "2020", issues: 1000 },
            { month: "2021", issues: 800 }, { month: "2022", issues: 600 }, { month: "2023", issues: 500 }
        ],
        comments_count: 5000,
        likes: 25000
    }
  },
  {
    case_title: "Gujarat's Solar Power Success Story",
    location: "Gujarat, India",
    category: "Renewable Energy",
    status: "Solved",
    case_description: "Gujarat has emerged as a leader in solar energy in India, leveraging its sunny climate and policy incentives to build large-scale solar parks and rooftop solar projects.",
    problem_summary: "High dependence on fossil fuels was leading to rising carbon emissions and energy insecurity. A shift to renewable energy was needed to ensure sustainable growth.",
    issues_raised_total: 250,
    issues_raised_this_year: 40,
    impact_statistics: [
        { label: "Solar Capacity (MW)", value: "5,700+" },
        { label: "CO2 Reduction (Tons)", value: "Millions" },
        { label: "Rooftop Solar", value: "Leading State" },
        { label: "Investment", value: "Billions" }
    ],
    images: [{
      case_image_url: findImage('case-study-gujarat-solar').imageUrl,
      hint: findImage('case-study-gujarat-solar').imageHint
    }],
    videos: [],
    solutions_taken: "The Gujarat Solar Park at Charanka, one of the largest in the world, and a supportive rooftop solar policy have been key drivers of its success.",
    contributors: ["Government of Gujarat", "Gujarat Urja Vikas Nigam Ltd (GUVNL)", "Private Investors"],
    source_links: [],
    created_at: new Date("2024-06-15T15:00:00Z"),
    updated_at: new Date("2024-07-25T11:00:00Z"),
    analytics: {
        monthly_trends: [
            { month: "Jan", issues: 2 }, { month: "Feb", issues: 5 }, { month: "Mar", issues: 8 },
            { month: "Apr", issues: 10 }, { month: "May", issues: 12 }, { month: "Jun", issues: 3 }
        ],
        comments_count: 150,
        likes: 800
    }
  },
  {
    case_title: "Ghazipur Landfill: A Mountain of Waste",
    location: "New Delhi, India",
    category: "Waste Management",
    status: "Pending",
    case_description: "The Ghazipur landfill is a massive dumpsite that has exceeded its capacity decades ago. It frequently catches fire, releasing toxic smoke and polluting the surrounding environment.",
    problem_summary: "The landfill is a major source of air and water pollution, poses a constant fire hazard, and is a symbol of India's urban waste management crisis.",
    issues_raised_total: 3200,
    issues_raised_this_year: 400,
    impact_statistics: [
        { label: "Height (Meters)", value: "65+" },
        { label: "Area (Acres)", value: "70" },
        { label: "Waste (Million Tons)", value: "14" },
        { label: "Fires/Year", value: "Frequent" }
    ],
    images: [{
      case_image_url: findImage('case-study-landfill-management').imageUrl,
      hint: findImage('case-study-landfill-management').imageHint
    }],
    videos: [],
    solutions_taken: "Efforts are underway to clear the legacy waste through biomining and install a waste-to-energy plant to process fresh garbage.",
    contributors: ["East Delhi Municipal Corporation", "GAIL", "Environmental Activists"],
    source_links: [],
    created_at: new Date("2023-12-01T18:00:00Z"),
    updated_at: new Date("2024-07-28T13:00:00Z"),
    analytics: {
        monthly_trends: [
            { month: "Jan", issues: 40 }, { month: "Feb", issues: 35 }, { month: "Mar", issues: 50 },
            { month: "Apr", issues: 60 }, { month: "May", issues: 70 }, { month: "Jun", issues: 45 }
        ],
        comments_count: 650,
        likes: 2200
    }
  }
];

// Add case_id to each study
CASE_STUDIES.forEach((study, index) => {
  (study as CaseStudy).case_id = `CS${(index + 1).toString().padStart(3, '0')}`;
});
