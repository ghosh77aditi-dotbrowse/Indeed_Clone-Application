import dotenv from 'dotenv';
dotenv.config();

import { connectDB, closeDB } from './config/db.js';
import { User } from './models/User.js';
import { Company } from './models/Company.js';
import { Job } from './models/Job.js';
import { Review } from './models/Review.js';
import { Application } from './models/Application.js';
import { SavedJob } from './models/SavedJob.js';
import { seedCompanies, seedJobs, seedReviews } from './seedData.js';

export const runSeed = async () => {
  try {
    console.log('[Seed] Cleaning old collection data...');
    await Promise.all([
      User.deleteMany(),
      Company.deleteMany(),
      Job.deleteMany(),
      Review.deleteMany(),
      Application.deleteMany(),
      SavedJob.deleteMany(),
    ]);

    console.log('[Seed] Creating demo users...');
    // Create Seeker
    const seeker = await User.create({
      name: 'Aditi Ghosh',
      email: 'seeker@example.com',
      password: 'password123',
      role: 'seeker',
      headline: 'Senior Full Stack Developer (React & Node.js)',
      bio: 'Passionate full-stack developer with 5+ years of building web applications, APIs, and scalable distributed systems. Open to opportunities across India.',
      location: 'Kolkata, West Bengal',
      phone: '+91 98300 12345',
      avatar: '/aditi-ghosh.jpg',
      skills: ['React', 'JavaScript', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS', 'Next.js', 'PostgreSQL', 'Docker'],
      experience: [
        {
          title: 'Senior Frontend Engineer',
          company: 'Infosys Technologies',
          startDate: '2022-01',
          endDate: 'Present',
          current: true,
          description: 'Architected design system and migrated legacy UI to modern React and Tailwind CSS for enterprise clients.',
        },
        {
          title: 'Full Stack Developer',
          company: 'Wipro Digital',
          startDate: '2019-06',
          endDate: '2021-12',
          current: false,
          description: 'Built high-throughput REST APIs with Node.js and MongoDB serving 500k+ monthly active users.',
        },
      ],
      education: [
        {
          degree: 'B.Tech in Information Technology',
          field: 'Information Technology',
          school: 'MAKAUT (Maulana Abul Kalam Azad University of Technology), West Bengal',
          year: '2026',
        },
      ],
    });

    // Create Recruiter (Stripe)
    const recruiterStripe = await User.create({
      name: 'Priya Sharma',
      email: 'recruiter@stripe.com',
      password: 'password123',
      role: 'employer',
      companyName: 'Stripe',
      companyRole: 'Lead Technical Recruiter',
      headline: 'Lead Technical Recruiter at Stripe India',
      location: 'Mumbai, Maharashtra',
      phone: '+91 98200 56789',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&auto=format&fit=crop&q=80',
    });

    // Create Recruiter (Google)
    const recruiterGoogle = await User.create({
      name: 'Rahul Verma',
      email: 'recruiter@google.com',
      password: 'password123',
      role: 'employer',
      companyName: 'Google',
      companyRole: 'Senior Talent Acquisition Partner',
      headline: 'Senior Tech Recruiter at Google India',
      location: 'Bengaluru, Karnataka',
      phone: '+91 97300 45678',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80',
    });

    console.log('[Seed] Inserting companies...');
    const createdCompanies = await Company.insertMany(seedCompanies);
    const companyMap = {};
    createdCompanies.forEach((c) => {
      companyMap[c.name] = c;
    });

    console.log('[Seed] Linking and inserting jobs...');
    const jobsWithCompanyRefs = seedJobs.map((j) => {
      const comp = companyMap[j.companyName];
      const isStripe = j.companyName === 'Stripe';
      const isGoogle = j.companyName === 'Google';

      return {
        ...j,
        company: comp ? comp._id : null,
        companyLogo: comp ? comp.logo : '',
        companyRating: comp ? comp.rating : 4.3,
        companyReviewCount: comp ? comp.reviewCount : 50,
        postedBy: isStripe ? recruiterStripe._id : isGoogle ? recruiterGoogle._id : recruiterStripe._id,
        applicantsCount: Math.floor(Math.random() * 18) + 2,
        viewsCount: Math.floor(Math.random() * 120) + 45,
      };
    });

    const createdJobs = await Job.insertMany(jobsWithCompanyRefs);

    console.log('[Seed] Creating company reviews...');
    const reviewsToInsert = seedReviews.map((r) => {
      const comp = companyMap[r.companyName];
      return {
        ...r,
        company: comp ? comp._id : createdCompanies[0]._id,
        user: seeker._id,
      };
    });
    await Review.insertMany(reviewsToInsert);

    console.log('[Seed] Creating sample application for demo seeker...');
    if (createdJobs.length > 0) {
      await Application.create({
        job: createdJobs[0]._id,
        applicant: seeker._id,
        fullName: seeker.name,
        email: seeker.email,
        phone: seeker.phone,
        coverLetter: 'I am excited to apply for this Senior Full Stack position at Stripe. My background with React and Node.js aligns perfectly with your requirements.',
        screeningAnswers: [
          { question: 'How many years of professional experience do you have with React and Node.js?', answer: '5 years' },
          { question: 'Are you legally authorized to work in the United States?', answer: 'Yes' },
        ],
        status: 'Reviewing',
        recruiterNotes: 'Strong frontend portfolio and solid systems knowledge.',
      });

      // Save a job
      await SavedJob.create({
        user: seeker._id,
        job: createdJobs[1]._id,
      });
    }

    console.log('[Seed] Database seeding completed successfully! ✨');
    console.log('----------------------------------------------------');
    console.log('Demo Credentials:');
    console.log('  Job Seeker: seeker@example.com / password123');
    console.log('  Employer:   recruiter@stripe.com / password123');
    console.log('  Employer 2: recruiter@google.com / password123');
    console.log('----------------------------------------------------');
  } catch (error) {
    console.error('[Seed Error]:', error);
  }
};

// If run directly via node seed.js
if (process.argv[1] && process.argv[1].endsWith('seed.js')) {
  (async () => {
    await connectDB();
    await runSeed();
    await closeDB();
    process.exit(0);
  })();
}
