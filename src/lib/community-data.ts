

export const communities = [
    {
        id: 'comm-kukatpally',
        name: 'Kukatpally Clean Up Team',
        location: 'Kukatpally, Hyderabad',
        members: 5,
        points: 190,
        description: 'Daily clean up drive around the metro station and local markets to ensure our neighborhood stays pristine.',
        imageUrl: 'https://picsum.photos/seed/kukatpally/600/400',
        imageHint: 'people cleaning park',
        tag: 'Cleanliness'
    },
    {
        id: 'comm-indiranagar',
        name: 'Indiranagar Green Warriors',
        location: 'Indiranagar, Bengaluru',
        members: 2,
        points: 250,
        description: 'Monthly tree plantation drives to increase the green cover in our neighborhood and combat urban heat.',
        imageUrl: 'https://picsum.photos/seed/indiranagar/600/400',
        imageHint: 'forest trees',
        tag: 'Plantation'
    },
    {
        id: 'comm-bandra',
        name: 'Helping Hands Mumbai',
        location: 'Bandra, Mumbai',
        members: 3,
        points: 420,
        description: 'Distributing food and essentials to the homeless every weekend, making a direct impact on lives.',
        imageUrl: 'https://picsum.photos/seed/bandra/600/400',
        imageHint: 'homeless food distribution',
        tag: 'Social Help'
    },
];

export const leaderboard = [
    {
        id: 'comm-bandra',
        name: 'Helping Hands Mumbai',
        location: 'Bandra, Mumbai',
        members: 3,
        points: 420,
        imageUrl: 'https://picsum.photos/seed/bandra/64/64',
        imageHint: 'homeless food distribution',
    },
    {
        id: 'comm-indiranagar',
        name: 'Indiranagar Green Warriors',
        location: 'Indiranagar, Bengaluru',
        members: 2,
        points: 250,
        imageUrl: 'https://picsum.photos/seed/indiranagar/64/64',
        imageHint: 'forest trees',
    },
     {
        id: 'comm-kukatpally',
        name: 'Kukatpally Clean Up Team',
        location: 'Kukatpally, Hyderabad',
        members: 5,
        points: 190,
        imageUrl: 'https://picsum.photos/seed/kukatpally/64/64',
        imageHint: 'people cleaning park',
    },
];

export const upcomingEvents = [
    {
        id: 'event-1',
        title: 'Clean Metro Area',
        location: 'Kukatpally',
        time: 'Today 4:00 PM',
        participants: 18,
        imageUrl: 'https://picsum.photos/seed/metroclean/600/400',
        imageHint: 'people cleaning'
    },
    {
        id: 'event-2',
        title: 'Tree Plantation Drive',
        location: 'Indiranagar',
        time: 'Today 9:00 AM',
        participants: 25,
        imageUrl: 'https://picsum.photos/seed/treedrive/600/400',
        imageHint: 'tree plantation'
    }
];

export const pastActivities = [
    {
        id: 'activity-3',
        groupId: 'comm-indiranagar',
        timestamp: new Date('2024-11-14T10:00:00Z'),
        groupName: 'Indiranagar Green Warriors',
        memberCount: 12,
        description: 'Begumpet Tree Plantation',
        imageUrl: 'https://picsum.photos/seed/100ftroad/600/400',
        imageHint: 'saplings planting',
        pointsEarned: 110,
    },
    {
        id: 'activity-4',
        groupId: 'comm-bandra',
        timestamp: new Date('2024-11-13T12:00:00Z'),
        groupName: 'Helping Hands Mumbai',
        memberCount: 8,
        description: 'Distributed Food at Jubilee Hills',
        imageUrl: 'https://picsum.photos/seed/fooddrive/600/400',
        imageHint: 'food distribution',
        pointsEarned: 70,
    },
    {
        id: 'activity-1',
        groupId: 'comm-kukatpally',
        timestamp: new Date('2024-11-11T09:00:00Z'),
        groupName: 'Kukatpally Clean Up Team',
        memberCount: 5,
        description: 'Cleaned SR Nagar Park',
        imageUrl: 'https://picsum.photos/seed/begumpet/600/400',
        imageHint: 'people cleaning street',
        pointsEarned: 50,
    },
    {
        id: 'activity-2',
        groupId: 'comm-indiranagar',
        timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
        groupName: 'Indiranagar Green Warriors',
        memberCount: 2,
        description: 'Planted 50 new saplings near the 100ft road park.',
        imageUrl: 'https://picsum.photos/seed/100ftroad/600/400',
        imageHint: 'saplings planting',
        pointsEarned: 80,
    },
];


export const activeMissions = [
    {
        id: 'mission-1',
        title: 'Plant 3 saplings',
        groupName: 'Indiranagar Green Warriors',
        points: 90,
        icon: 'Plant',
    },
    {
        id: 'mission-2',
        title: 'Report a new pothole',
        groupName: 'City Wide',
        points: 30,
        icon: 'Search',
    },
    {
        id: 'mission-3',
        title: 'Verify 5 resolved issues',
        groupName: 'City Wide',
        points: 50,
        icon: 'default',
    }
];

export const groupTasks = [
    { id: 'task-1', groupId: 'comm-kukatpally', name: 'Clean up the market square', description: 'Collect litter and segregate waste at the main market.', deadline: '2024-08-15', rewardPoints: 50 },
    { id: 'task-2', groupId: 'comm-kukatpally', name: 'Report broken streetlights', description: 'Survey and report all non-functional streetlights in Zone 3.', deadline: '2024-08-20', rewardPoints: 30 },
    { id: 'task-3', groupId: 'comm-indiranagar', name: 'Water new saplings', description: 'Ensure all recently planted saplings are watered twice a week.', deadline: '2024-08-30', rewardPoints: 40 },
    { id: 'task-4', groupId: 'comm-indiranagar', name: 'Organize composting workshop', description: 'Host a workshop for residents on how to start home composting.', deadline: '2024-09-05', rewardPoints: 100 },
    { id: 'task-5', groupId: 'comm-bandra', name: 'Evening food distribution', description: 'Help prepare and distribute food packets to the homeless near the station.', deadline: '2024-08-18', rewardPoints: 70 },
    { id: 'task-6', groupId: 'comm-bandra', name: 'Collect old clothes', description: 'Organize a collection drive for old clothes to be donated.', deadline: '2024-09-01', rewardPoints: 60 },
];
    
