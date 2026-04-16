import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    console.log('Seeding database...');

    // 1. Members
    const membersData = [
        { name: 'Alice Chen', email: 'alice@example.com', avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=AC' },
        { name: 'Bob Kumar', email: 'bob@example.com', avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=BK' },
        { name: 'Carol Smith', email: 'carol@example.com', avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=CS' },
        { name: 'David Lee', email: 'david@example.com', avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=DL' },
        { name: 'Emma Wilson', email: 'emma@example.com', avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=EW' },
    ];

    const members = await Promise.all(
        membersData.map((m) => prisma.member.upsert({
            where: { email: m.email },
            update: {},
            create: m,
        }))
    );

    // 2. Labels
    const labelsData = [
        { name: 'Feature', color: '#61bd4f' },
        { name: 'Bug', color: '#f2d600' },
        { name: 'Design', color: '#ff9f1a' },
        { name: 'Testing', color: '#eb5a46' },
        { name: 'Urgent', color: '#c377e0' },
        { name: 'Backend', color: '#0079bf' },
        { name: 'Frontend', color: '#00c2e0' },
        { name: 'Blocked', color: '#ff78cb' },
    ];

    const labels = await Promise.all(
        labelsData.map((l) => prisma.label.create({ data: l }))
    );

    // 2.5 Cleanup (Optional: clear existing boards to ensure exactly 12)
    await prisma.board.deleteMany();

    // Helper for mixed assignments
    const getRandom = <T>(arr: T[], count: number) => {
        const shuffled = [...arr].sort(() => 0.5 - Math.random());
        return shuffled.slice(0, count);
    };

    // 3. Boards and Cards
    const boardTemplates = [
        {
            title: 'Product Roadmap',
            background: '#0052cc',
            lists: ['Backlog', 'In Progress', 'In Review', 'Done'],
            cards: [
                { title: 'Design user onboarding flow', description: 'Create wireframes and interactive prototypes for the new user onboarding experience.' },
                { title: 'Fix login API bug', description: 'The login endpoint returns a 500 error when special characters are used.' },
                { title: 'Implement dark mode', description: 'Add a dark theme to the application.' },
                { title: 'Setup CI/CD pipeline', description: 'Automate testing and deployment.' }
            ]
        },
        {
            title: 'Engineering Sprint',
            background: '#026aa7',
            lists: ['To Do', 'Doing', 'Blocked', 'Done'],
            cards: [
                { title: 'Database migration', description: 'Update schema for new features.' },
                { title: 'Unit tests for auth', description: 'Increase coverage for authentication logic.' },
                { title: 'Refactor components', description: 'Improve code quality and reusability.' }
            ]
        },
        {
            title: 'Marketing Campaign',
            background: '#519839',
            lists: ['Ideas', 'Design', 'Copywriting', 'Launched'],
            cards: [
                { title: 'Social media graphics', description: 'Create assets for Twitter and LinkedIn.' },
                { title: 'Blog post drafting', description: 'Write about the new update.' },
                { title: 'Email newsletter', description: 'Send update to subscribers.' }
            ]
        },
        {
            title: 'Hiring Pipeline',
            background: '#b04632',
            lists: ['Applied', 'Interviewing', 'Take-home Test', 'Offer'],
            cards: [
                { title: 'John Doe - Backend', description: 'Resume looks strong.' },
                { title: 'Jane Smith - Frontend', description: 'Portfolio is impressive.' },
                { title: 'Sam Wilson - QA', description: 'Interview scheduled.' }
            ]
        },
        {
            title: 'Sales Pipeline',
            background: '#d29034',
            lists: ['Leads', 'Contacted', 'Meeting', 'Closed'],
            cards: [
                { title: 'Acme Corp', description: 'Interested in enterprise plan.' },
                { title: 'Global Tech', description: 'Following up on initial demo.' },
                { title: 'Startup Inc', description: 'Signed the contract.' }
            ]
        },
        {
            title: 'Customer Feedback',
            background: '#89609e',
            lists: ['Inbox', 'Planned', 'In Progress', 'Fixed'],
            cards: [
                { title: 'Feature request: Export to PDF', description: 'Multiple users asking for this.' },
                { title: 'Bug: Mobile menu doesn\'t close', description: 'Occurs on iOS Safari.' },
                { title: 'UI Improvement: More icons', description: 'Better visual cues needed.' }
            ]
        },
        {
            title: 'Content Calendar',
            background: '#cd5a91',
            lists: ['Ideas', 'Writing', 'Editing', 'Published'],
            cards: [
                { title: 'How to use Trello effectively', description: 'Complete guide for beginners.' },
                { title: 'Top 10 productivity hacks', description: 'Quick tips for busy people.' },
                { title: 'Case study: Scaling with TrelloClone', description: 'How our tool helped a real team.' }
            ]
        },
        {
            title: 'Event Planning',
            background: '#0079bf',
            lists: ['Logistics', 'Speakers', 'Attendees', 'Marketing'],
            cards: [
                { title: 'Venue booking', description: 'Confirm dates and payment.' },
                { title: 'Speaker outreach', description: 'Send invitations to potential speakers.' },
                { title: 'Ticket sales launch', description: 'Set up payments and promotions.' }
            ]
        },
        {
            title: 'Company Wiki',
            background: '#838c91',
            lists: ['Guidelines', 'Benefits', 'IT Support', 'FAQ'],
            cards: [
                { title: 'Code of conduct', description: 'Expected behavior and values.' },
                { title: 'Insurance policy', description: 'Details about health and dental coverage.' },
                { title: 'VPN setup guide', description: 'How to connect to the internal network.' }
            ]
        },
        {
            title: 'Website Redesign',
            background: '#42526e',
            lists: ['Research', 'Wireframes', 'UI Design', 'Development'],
            cards: [
                { title: 'Competitor analysis', description: 'Study other Trello clones.' },
                { title: 'Hero section mockups', description: 'Focus on clear value proposition.' },
                { title: 'Responsive grid setup', description: 'Ensure it works on all screen sizes.' }
            ]
        },
        {
            title: 'Mobile App Dev',
            background: '#00c2e0',
            lists: ['iOS', 'Android', 'Shared', 'Design'],
            cards: [
                { title: 'Push notifications', description: 'Implement using Firebase.' },
                { title: 'Offline mode', description: 'Cache data locally for basic access.' },
                { title: 'App Store submission', description: 'Prepare screenshots and metadata.' }
            ]
        },
        {
            title: 'Personal To-Do',
            background: '#ff9f1a',
            lists: ['Daily', 'Weekly', 'Goals', 'Completed'],
            cards: [
                { title: 'Morning workout', description: '30 mins of cardio.' },
                { title: 'Read 20 pages', description: 'Currently reading "Atomic Habits".' },
                { title: 'Plan summer vacation', description: 'Look for hotels and flights.' }
            ]
        }
    ];

    for (const template of boardTemplates) {
        const board = await prisma.board.create({
            data: {
                title: template.title,
                background: template.background,
                lists: {
                    create: template.lists.map((l, index) => ({
                        title: l,
                        position: index + 1.0,
                    })),
                },
            },
            include: { lists: true },
        });

        // Add cards to the first list of each board
        for (let i = 0; i < template.cards.length; i++) {
            const labelCount = Math.floor(Math.random() * 2) + 1;
            const memberCount = Math.floor(Math.random() * 2) + 1;

            await prisma.card.create({
                data: {
                    title: template.cards[i].title,
                    description: template.cards[i].description,
                    position: i + 1.0,
                    listId: board.lists[0].id,
                    labels: {
                        create: getRandom(labels, labelCount).map(l => ({ labelId: l.id }))
                    },
                    members: {
                        create: getRandom(members, memberCount).map(m => ({ memberId: m.id }))
                    }
                }
            });
        }
    }

    console.log('Seeding completed!');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
