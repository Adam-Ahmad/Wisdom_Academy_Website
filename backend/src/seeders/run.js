const fs = require('fs');
const path = require('path');
require('dotenv').config();
const { sequelize, News, Event } = require('../config/db');

const sampleNews = [
  {
    title: 'New High Performance Center Opened',
    excerpt: 'Wisdom Academy Football unveils state-of-the-art training facility with advanced analytics and recovery technology.',
    content: `
      <p>Wisdom Academy Football is proud to announce the opening of our new High Performance Center, 
      a cutting-edge facility designed to elevate player development to professional standards.</p>
      <p>The center features GPS tracking systems, force plates, video analysis suites, and dedicated 
      recovery zones with cryotherapy and compression therapy. Our sports science team can now provide 
      real-time biomechanical feedback during every training session.</p>
      <p>"This investment reflects our commitment to giving every player the tools they need to reach 
      their full potential," said Academy Director. "We're bridging the gap between youth development 
      and professional football."</p>
      <p>The facility will serve all age groups from U10 through Senior teams, with specialized 
      programming for each development stage.</p>
    `,
    category: 'announcement',
    status: 'published',
    publishDate: new Date(),
    tags: ['facility', 'performance', 'technology', 'development']
  },
  {
    title: 'Five W.A.F Players Join National Team',
    excerpt: 'Academy graduates selected for national youth squad ahead of upcoming international tournament.',
    content: `
      <p>Five graduates from Wisdom Academy Football have been called up to the national U17 team 
      for the upcoming continental championship.</p>
      <p>The selected players - three midfielders, one defender, and one forward - have progressed 
      through our development pathway from U10 to the senior academy. Their selection validates 
      our long-term player development model.</p>
      <p>"These players embody our philosophy: technical excellence, tactical intelligence, and 
      mental resilience," said the Head of Coaching. "We're proud to see them represent their 
      country on the international stage."</p>
      <p>The tournament begins next month, with the national team grouped alongside regional 
      powerhouses.</p>
    `,
    category: 'selection',
    status: 'published',
    publishDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    tags: ['national-team', 'graduates', 'youth', 'achievement']
  },
  {
    title: 'The Importance of Nutritional Wisdom',
    excerpt: 'Our nutritionist shares insights on fueling young athletes for optimal performance and recovery.',
    content: `
      <p>Proper nutrition is the foundation of athletic performance, yet it's often overlooked 
      in youth development programs. At Wisdom Academy Football, we take a scientific approach 
      to fueling our players.</p>
      <p>Our sports nutritionist works with each age group to create individualized meal plans 
      that support growth, training demands, and recovery. Key principles include:</p>
      <ul>
        <li>Carbohydrate periodization around training sessions</li>
        <li>Protein distribution throughout the day for muscle repair</li>
        <li>Hydration strategies for different climates and intensities</li>
        <li>Supplementation only where evidence-based and age-appropriate</li>
      </ul>
      <p>Parents receive monthly nutrition workshops to reinforce healthy habits at home, 
      creating a holistic support system for every player.</p>
    `,
    category: 'academy',
    status: 'published',
    publishDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    tags: ['nutrition', 'health', 'education', 'parents']
  },
  {
    title: 'W.A.F Announces New Global Sponsor',
    excerpt: 'Strategic partnership with leading sports technology company enhances player development resources.',
    content: `
      <p>Wisdom Academy Football is delighted to announce a multi-year partnership with a global 
      leader in sports performance technology as our official innovation partner.</p>
      <p>The partnership provides our academy with access to cutting-edge wearable technology, 
      AI-powered video analysis, and a comprehensive athlete management platform. This technology 
      will be integrated across all age groups, from U10 through Senior teams.</p>
      <p>"This collaboration aligns perfectly with our vision of data-informed coaching," said 
      the Technical Director. "Our coaches will have unprecedented insights into player workloads, 
      movement patterns, and technical metrics."</p>
      <p>The partnership also includes coach education programs and player workshops on 
      leveraging technology for self-improvement.</p>
    `,
    category: 'partnership',
    status: 'published',
    publishDate: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
    tags: ['sponsor', 'technology', 'partnership', 'innovation']
  }
];

const sampleEvents = [
  {
    title: 'U15 Pro Path Training Camp',
    description: 'Intensive 3-day training camp focusing on tactical awareness, position-specific skills, and video analysis. Led by UEFA A-licensed coaches.',
    date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
    endDate: new Date(Date.now() + 16 * 24 * 60 * 60 * 1000),
    location: 'Wisdom Academy High Performance Center',
    type: 'camp',
    isPublic: true,
    maxParticipants: 30,
    registeredCount: 18,
    ageGroups: ['U15']
  },
  {
    title: 'Foundation Phase Tournament',
    description: 'Annual tournament for U8-U12 teams showcasing technical development. Festival format with emphasis on learning and enjoyment over results.',
    date: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000),
    location: 'Academy Training Grounds',
    type: 'tournament',
    isPublic: true,
    maxParticipants: 16,
    registeredCount: 12,
    ageGroups: ['U8', 'U10', 'U12']
  },
  {
    title: 'Senior Team Pre-Season Friendly',
    description: 'Senior W.A.F squad faces visiting professional club academy in preparation for the upcoming league season. Open to spectators.',
    date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    location: 'Main Stadium',
    type: 'training',
    isPublic: true,
    maxParticipants: 22,
    registeredCount: 20,
    ageGroups: ['Senior']
  },
  {
    title: 'Parent Education Workshop: Long-Term Athlete Development',
    description: 'Interactive workshop for parents covering growth & maturation, nutrition basics, psychological support, and navigating the pathway to professional football.',
    date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    location: 'Academy Classroom / Online',
    type: 'social',
    isPublic: true,
    maxParticipants: 50,
    registeredCount: 32,
    ageGroups: ['U8', 'U10', 'U12', 'U15', 'U16', 'U18']
  }
];

async function seedDatabase() {
  try {
    // Seed News
    console.log('Seeding News...');
    for (const article of sampleNews) {
      const existing = await News.findOne({ where: { title: article.title } });
      if (!existing) {
        await News.create(article);
        console.log(`Created: ${article.title}`);
      } else {
        console.log(`Skipped (exists): ${article.title}`);
      }
    }

    // Seed Events
    console.log('Seeding Events...');
    for (const event of sampleEvents) {
      const existing = await Event.findOne({ where: { title: event.title } });
      if (!existing) {
        await Event.create(event);
        console.log(`Created: ${event.title}`);
      } else {
        console.log(`Skipped (exists): ${event.title}`);
      }
    }

    console.log('Database seeding completed successfully');
    process.exit(0);
  } catch (err) {
    console.error('Seeding failed:', err);
    process.exit(1);
  }
}

seedDatabase();