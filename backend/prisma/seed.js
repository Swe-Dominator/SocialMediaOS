const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
    // Check if seed data already exists
    const existingAdmin = await prisma.user.findUnique({ where: { email: 'admin@smos.dev' } });
    if (existingAdmin) {
        console.log('Seed data already exists, skipping...');
        return;
    }

    console.log('Seeding database...');

    // Create admin user
    const adminHash = await bcrypt.hash('Admin123!', 12);
    const admin = await prisma.user.create({
        data: {
            email: 'admin@smos.dev',
            passwordHash: adminHash,
            name: 'Alex Johnson',
            role: 'ADMIN',
        },
    });

    // Create demo user
    const demoHash = await bcrypt.hash('Demo123!', 12);
    const demo = await prisma.user.create({
        data: {
            email: 'demo@smos.dev',
            passwordHash: demoHash,
            name: 'Sarah Miller',
            role: 'MANAGER',
        },
    });

    // Social accounts
    const accounts = await Promise.all([
        prisma.socialAccount.create({ data: { userId: admin.id, platform: 'INSTAGRAM', accountName: 'BrandHQ Official', username: 'brandhq_official', followers: 24500, engagement: 4.2, isConnected: true } }),
        prisma.socialAccount.create({ data: { userId: admin.id, platform: 'FACEBOOK', accountName: 'BrandHQ', username: 'brandhq', followers: 15800, engagement: 2.8, isConnected: true } }),
        prisma.socialAccount.create({ data: { userId: admin.id, platform: 'TWITTER', accountName: 'BrandHQ', username: 'brandhq_x', followers: 8900, engagement: 3.1, isConnected: true } }),
        prisma.socialAccount.create({ data: { userId: admin.id, platform: 'TIKTOK', accountName: 'BrandHQ', username: 'brandhq.tok', followers: 45200, engagement: 7.5, isConnected: true } }),
        prisma.socialAccount.create({ data: { userId: admin.id, platform: 'LINKEDIN', accountName: 'BrandHQ Inc.', username: 'brandhq-inc', followers: 5400, engagement: 1.9, isConnected: false } }),
        prisma.socialAccount.create({ data: { userId: admin.id, platform: 'YOUTUBE', accountName: 'BrandHQ Channel', username: 'brandhqchannel', followers: 12300, engagement: 5.1, isConnected: true } }),
    ]);

    // Posts
    const now = new Date();
    await prisma.post.createMany({
        data: [
            { userId: admin.id, socialAccountId: accounts[0].id, content: '🚀 Excited to launch our new product line! Stay tuned for something amazing. #newproduct #launch2026', platforms: ['INSTAGRAM', 'FACEBOOK'], status: 'PUBLISHED', publishedAt: new Date(now - 86400000 * 2), likes: 342, comments: 28, shares: 15, reach: 8400 },
            { userId: admin.id, socialAccountId: accounts[2].id, content: 'Thread: 5 Tips to Boost Your Social Media ROI 🧵\n\n1. Consistency beats frequency\n2. Engage before you broadcast\n3. Use data, not gut feelings\n4. Repurpose across platforms\n5. Build community, not just followers', platforms: ['TWITTER'], status: 'PUBLISHED', publishedAt: new Date(now - 86400000), likes: 156, comments: 42, shares: 89, reach: 12300 },
            { userId: admin.id, content: '📊 Weekly engagement report is in! Our TikTok content saw a 45% increase in views. Here\'s what changed...', platforms: ['INSTAGRAM', 'TIKTOK', 'FACEBOOK'], status: 'SCHEDULED', scheduledAt: new Date(now + 86400000) },
            { userId: admin.id, content: 'Behind the scenes: How we create our viral TikTok content 🎬 #bts #contentcreation', platforms: ['TIKTOK', 'INSTAGRAM'], status: 'SCHEDULED', scheduledAt: new Date(now + 86400000 * 2) },
            { userId: admin.id, content: 'New blog post: "The Ultimate Guide to Affiliate Marketing in 2026" — Link in bio! 🔗', platforms: ['LINKEDIN', 'TWITTER', 'FACEBOOK'], status: 'DRAFT' },
            { userId: admin.id, socialAccountId: accounts[3].id, content: 'POV: When you realize your social media tool does EVERYTHING 🤯 #socialmedia #marketing #smm', platforms: ['TIKTOK'], status: 'PUBLISHED', publishedAt: new Date(now - 86400000 * 4), likes: 2340, comments: 187, shares: 456, reach: 89000, clicks: 1240 },
        ],
    });

    // Leads
    const leads = await Promise.all([
        prisma.lead.create({ data: { userId: admin.id, email: 'john.doe@techcorp.com', name: 'John Doe', company: 'TechCorp', source: 'Landing Page', status: 'QUALIFIED', score: 85, tags: ['high-value', 'enterprise'], notes: 'Interested in Business plan', phone: '+1-555-0101' } }),
        prisma.lead.create({ data: { userId: admin.id, email: 'jane.smith@startup.io', name: 'Jane Smith', company: 'Startup.io', source: 'Instagram DM', status: 'CONTACTED', score: 72, tags: ['startup', 'social-media'], phone: '+1-555-0102' } }),
        prisma.lead.create({ data: { userId: admin.id, email: 'bob.wilson@agency.co', name: 'Bob Wilson', company: 'Digital Agency Co', source: 'Referral', status: 'QUALIFIED', score: 92, tags: ['agency', 'high-value', 'white-label'], notes: 'Needs multi-workspace for 15 clients' } }),
        prisma.lead.create({ data: { userId: admin.id, email: 'alice.chen@ecom.com', name: 'Alice Chen', company: 'E-Commerce Plus', source: 'Facebook Ad', status: 'NEW', score: 45, tags: ['ecommerce', 'affiliate'] } }),
        prisma.lead.create({ data: { userId: admin.id, email: 'carlos.r@freelance.com', name: 'Carlos Rodriguez', source: 'TikTok', status: 'CONTACTED', score: 58, tags: ['freelancer', 'content-creator'] } }),
        prisma.lead.create({ data: { userId: admin.id, email: 'emma.k@brand.com', name: 'Emma King', company: 'Brand Strategy Ltd', source: 'LinkedIn', status: 'CONVERTED', score: 95, tags: ['enterprise', 'converted'], notes: 'Signed Business plan' } }),
        prisma.lead.create({ data: { userId: admin.id, email: 'david.l@market.com', name: 'David Lee', company: 'MarketForce', source: 'Landing Page', status: 'NEW', score: 38, tags: ['smb'] } }),
        prisma.lead.create({ data: { userId: admin.id, email: 'sarah.w@creator.co', name: 'Sarah Williams', source: 'Bridge Page', status: 'QUALIFIED', score: 78, tags: ['creator', 'affiliate'] } }),
    ]);

    // Pipeline
    const pipeline = await prisma.pipeline.create({
        data: {
            name: 'Sales Pipeline',
            isDefault: true,
            stages: {
                create: [
                    { name: 'New Lead', order: 0, color: '#6366f1' },
                    { name: 'Discovery Call', order: 1, color: '#8b5cf6' },
                    { name: 'Proposal Sent', order: 2, color: '#a855f7' },
                    { name: 'Negotiation', order: 3, color: '#f59e0b' },
                    { name: 'Closed Won', order: 4, color: '#10b981' },
                    { name: 'Closed Lost', order: 5, color: '#ef4444' },
                ],
            },
        },
        include: { stages: { orderBy: { order: 'asc' } } },
    });

    // Deals
    await Promise.all([
        prisma.deal.create({ data: { userId: admin.id, leadId: leads[0].id, stageId: pipeline.stages[2].id, title: 'TechCorp Business Plan', value: 4788, currency: 'USD' } }),
        prisma.deal.create({ data: { userId: admin.id, leadId: leads[1].id, stageId: pipeline.stages[1].id, title: 'Startup.io Professional', value: 1788, currency: 'USD' } }),
        prisma.deal.create({ data: { userId: admin.id, leadId: leads[2].id, stageId: pipeline.stages[3].id, title: 'Agency Co Enterprise', value: 14400, currency: 'USD' } }),
        prisma.deal.create({ data: { userId: admin.id, leadId: leads[5].id, stageId: pipeline.stages[4].id, title: 'Brand Strategy Business', value: 4788, currency: 'USD' } }),
        prisma.deal.create({ data: { userId: admin.id, leadId: leads[3].id, stageId: pipeline.stages[0].id, title: 'E-Commerce Plus Starter', value: 588, currency: 'USD' } }),
    ]);

    // Landing pages
    await prisma.landingPage.createMany({
        data: [
            { userId: admin.id, title: 'Free Social Media Checklist', slug: 'free-checklist', template: 'hero-cta', content: { headline: 'Get Your Free Social Media Checklist', subheadline: 'The same checklist used by 10,000+ marketers to 3x their engagement', ctaText: 'Download Now', formFields: ['name', 'email'] }, isPublished: true, visits: 3420, conversions: 274 },
            { userId: admin.id, title: 'Webinar Registration', slug: 'webinar-2026', template: 'video-opt-in', content: { headline: 'Live Webinar: Scale Your Social Media in 30 Days', subheadline: 'Join our expert panel for actionable strategies', ctaText: 'Reserve Your Spot', formFields: ['name', 'email', 'company'] }, isPublished: true, visits: 1890, conversions: 312 },
            { userId: admin.id, title: 'Product Demo', slug: 'demo', template: 'split-feature', content: { headline: 'See SMOS in Action', subheadline: 'Book a personalized demo with our team', ctaText: 'Book Demo', formFields: ['name', 'email', 'company', 'phone'] }, isPublished: false, visits: 0, conversions: 0 },
        ],
    });

    // Affiliate links
    await prisma.affiliateLink.createMany({
        data: [
            { userId: admin.id, name: 'ClickBank Weight Loss Offer', originalUrl: 'https://clickbank.com/offer/weightloss123', cloakedSlug: 'go/fit2026', linkType: 'CLOAKED', subId: 'tiktok_video_001', platform: 'TikTok', totalClicks: 1234, conversions: 45, revenue: 2250.00, isActive: true, geoRouting: { US: 'https://clickbank.com/offer/weightloss-us', UK: 'https://clickbank.com/offer/weightloss-uk' } },
            { userId: admin.id, name: 'Amazon Associates Tech Gadget', originalUrl: 'https://amazon.com/dp/B0EXAMPLE', cloakedSlug: 'go/gadget1', linkType: 'CLOAKED', subId: 'ig_story_042', platform: 'Instagram', totalClicks: 890, conversions: 34, revenue: 680.00, isActive: true, deviceRouting: { ios: 'https://apps.apple.com/app/example', android: 'https://play.google.com/store/apps/example' } },
            { userId: admin.id, name: 'JVZoo Marketing Tool', originalUrl: 'https://jvzoo.com/product/tool456', cloakedSlug: 'go/mktgtool', linkType: 'BRIDGE', subId: 'fb_ad_007', platform: 'Facebook', totalClicks: 2100, conversions: 78, revenue: 5460.00, isActive: true },
            { userId: admin.id, name: 'Course Affiliate', originalUrl: 'https://course-platform.com/ref/smos', cloakedSlug: 'go/learn2026', linkType: 'CLOAKED', subId: 'linkedin_post_015', platform: 'LinkedIn', totalClicks: 456, conversions: 12, revenue: 1440.00, isActive: true },
        ],
    });

    // Bridge pages
    await prisma.bridgePage.createMany({
        data: [
            { userId: admin.id, title: 'Weight Loss Transformation', slug: 'bridge/fitness-review', affiliateUrl: 'https://clickbank.com/offer/weightloss123', headline: 'The #1 Method for Sustainable Weight Loss in 2026', subheadline: 'Backed by 50,000+ success stories', benefits: ['Clinically proven formula', '30-day money back guarantee', 'Free bonus meal plan included', 'Used by top fitness influencers'], ctaText: 'Get Your Transformation Kit', theme: 'modern', visits: 3400, clickThrough: 1234, isActive: true },
            { userId: admin.id, title: 'Marketing Tool Review', slug: 'bridge/tool-review', affiliateUrl: 'https://jvzoo.com/product/tool456', headline: 'I Tested 47 Marketing Tools — This One Won', subheadline: 'Honest review after 6 months of daily use', benefits: ['Saves 10+ hours per week', 'All-in-one platform', '14-day free trial', 'No credit card required'], ctaText: 'Try It Free for 14 Days', theme: 'minimal', visits: 2100, clickThrough: 890, isActive: true },
        ],
    });

    // Compliance rules
    await prisma.complianceRule.createMany({
        data: [
            { platform: 'FACEBOOK', ruleType: 'banned_word', pattern: 'guaranteed results', severity: 'error' },
            { platform: 'INSTAGRAM', ruleType: 'banned_word', pattern: 'make money online', replacement: 'grow your business online', severity: 'warning' },
            { platform: 'TIKTOK', ruleType: 'banned_word', pattern: 'crypto scheme', severity: 'error' },
            { platform: 'TWITTER', ruleType: 'disclosure', pattern: 'affiliate', replacement: '#ad #affiliate', severity: 'warning' },
        ],
    });

    // Analytics events (last 30 days)
    const eventTypes = ['post_published', 'lead_created', 'deal_created', 'link_click', 'page_visit', 'form_submission'];
    const events = [];
    for (let i = 0; i < 150; i++) {
        const daysAgo = Math.floor(Math.random() * 30);
        events.push({
            eventType: eventTypes[Math.floor(Math.random() * eventTypes.length)],
            source: ['social', 'landing_page', 'affiliate_link', 'bridge_page', 'direct'][Math.floor(Math.random() * 5)],
            createdAt: new Date(now - daysAgo * 86400000 - Math.random() * 86400000),
        });
    }
    await prisma.analyticsEvent.createMany({ data: events });

    console.log('✅ Database seeded successfully!');
    console.log('  Admin: admin@smos.dev / Admin123!');
    console.log('  Demo:  demo@smos.dev / Demo123!');
}

main()
    .catch(console.error)
    .finally(() => prisma.$disconnect());
