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
        findImage('case-study-1'),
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
];
