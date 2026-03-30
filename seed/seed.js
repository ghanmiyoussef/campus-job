// ============================================================
// Seed Script – populates MongoDB with sample data
// Run with: npm run seed
// ============================================================
require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt   = require('bcryptjs');
const User     = require('../backend/models/User');
const Job      = require('../backend/models/Job');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/campusjob';

const sampleJobs = [
  {
    title:        'Library Assistant',
    company:      'University Main Library',
    location:     'Campus – Block A',
    category:     'Library',
    type:         'Part-time',
    salary:       '$12/hr',
    description:  'Help students locate books, manage returns, maintain shelf order, and assist librarians with daily operations. Great role for book-lovers!',
    requirements: 'Must be a current student. Organized and reliable. No experience required.',
    deadline:     new Date('2025-06-30'),
    contactEmail: 'library@university.edu',
  },
  {
    title:        'Math Tutor',
    company:      'Department of Mathematics',
    location:     'Campus – Science Building',
    category:     'Tutoring',
    type:         'Part-time',
    salary:       '$15/hr',
    description:  'Provide one-on-one and group tutoring sessions for undergraduate students in calculus, linear algebra, and statistics.',
    requirements: 'GPA ≥ 3.5 in Math courses. Strong communication skills. Prior tutoring experience a plus.',
    deadline:     new Date('2025-05-15'),
    contactEmail: 'math.dept@university.edu',
  },
  {
    title:        'Campus IT Support Intern',
    company:      'IT Services Department',
    location:     'Campus – IT Center',
    category:     'IT',
    type:         'Internship',
    salary:       '$14/hr',
    description:  'Assist with helpdesk tickets, computer lab maintenance, software installations, and network troubleshooting across campus.',
    requirements: 'Studying Computer Science or related field. Basic troubleshooting skills. Friendly attitude.',
    deadline:     new Date('2025-07-01'),
    contactEmail: 'it@university.edu',
  },
  {
    title:        'Research Assistant – Biology',
    company:      'Faculty of Life Sciences',
    location:     'Campus – Bio Lab',
    category:     'Research',
    type:         'Part-time',
    salary:       '$13/hr',
    description:  'Support ongoing research projects by preparing samples, recording data, and maintaining lab equipment. Excellent research exposure!',
    requirements: 'Enrolled in Biology, Chemistry, or related. Lab safety training required (can be done on site).',
    deadline:     new Date('2025-05-31'),
    contactEmail: 'research@university.edu',
  },
  {
    title:        'Cafeteria Crew Member',
    company:      'Campus Food Services',
    location:     'Campus – Main Cafeteria',
    category:     'Food Services',
    type:         'Part-time',
    salary:       '$11/hr',
    description:  'Assist with food preparation, serving students, cleaning, and cash register operations during lunch and dinner shifts.',
    requirements: 'No experience required. Must be available at least 3 days/week. Food hygiene certificate preferred.',
    deadline:     new Date('2025-06-01'),
    contactEmail: 'foodservices@university.edu',
  },
  {
    title:        'Student Events Coordinator',
    company:      'Student Affairs Office',
    location:     'Campus – Admin Block',
    category:     'Administration',
    type:         'Part-time',
    salary:       '$12/hr',
    description:  'Help plan and coordinate campus events including orientation week, club fairs, and cultural festivals. Perfect for outgoing students!',
    requirements: 'Strong organisational skills. Prior event planning experience helpful. Must be comfortable with public speaking.',
    deadline:     new Date('2025-06-15'),
    contactEmail: 'studentaffairs@university.edu',
  },
  {
    title:        'Web Development Intern',
    company:      'University Communications',
    location:     'Remote / Campus',
    category:     'IT',
    type:         'Internship',
    salary:       '$16/hr',
    description:  'Build and maintain university web pages, assist with the student portal, and create small internal tools using HTML, CSS, and JavaScript.',
    requirements: 'Studying Computer Science or Web Design. Portfolio of projects preferred. Familiarity with HTML & CSS required.',
    deadline:     new Date('2025-07-15'),
    contactEmail: 'webteam@university.edu',
  },
  {
    title:        'Campus Tour Guide',
    company:      'Admissions Office',
    location:     'Campus – Admissions Hall',
    category:     'Administration',
    type:         'Part-time',
    salary:       '$10/hr',
    description:  'Lead prospective students and families on guided tours of campus. Be the face of the university! Fun and flexible schedule.',
    requirements: 'Excellent communication skills. Enthusiasm for the university. Weekends required.',
    deadline:     new Date('2025-05-20'),
    contactEmail: 'admissions@university.edu',
  },
  {
    title:        'English Language Tutor',
    company:      'Language Centre',
    location:     'Campus – Humanities Block',
    category:     'Tutoring',
    type:         'Part-time',
    salary:       '$14/hr',
    description:  'Tutor international students in academic English writing, reading comprehension, and conversation skills.',
    requirements: 'Native or fluent English speaker. Patience and empathy required. TEFL certificate is a plus.',
    deadline:     new Date('2025-06-20'),
    contactEmail: 'languagecentre@university.edu',
  },
  {
    title:        'Gym & Recreation Volunteer',
    company:      'Campus Sports Centre',
    location:     'Campus – Sports Complex',
    category:     'Sports',
    type:         'Volunteer',
    salary:       'Free gym membership',
    description:  'Assist with equipment setup for sports events, supervise the weight room, and help with fitness class registrations.',
    requirements: 'Passion for fitness. Reliable and punctual. First Aid certification preferred.',
    deadline:     new Date('2025-06-05'),
    contactEmail: 'sports@university.edu',
  },
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('✅  Connected to MongoDB');

    // Clear existing data
    await Job.deleteMany({});
    await User.deleteMany({});
    console.log('🧹  Cleared existing data');

    // Create an admin user
    const adminUser = await User.create({
      name:     'Admin User',
      email:    'admin@campusjob.com',
      password: 'admin123',   // will be hashed automatically
      role:     'admin',
    });

    // Create a sample student
    await User.create({
      name:     'Alice Student',
      email:    'alice@student.edu',
      password: 'student123',
      role:     'student',
    });

    console.log('👤  Created admin (admin@campusjob.com / admin123) and student (alice@student.edu / student123)');

    // Attach admin as job poster
    const jobsWithAdmin = sampleJobs.map(j => ({ ...j, postedBy: adminUser._id }));
    await Job.insertMany(jobsWithAdmin);
    console.log(`💼  Inserted ${sampleJobs.length} sample jobs`);

    console.log('\n🎉  Seed complete! You can now run: npm start\n');
    process.exit(0);
  } catch (err) {
    console.error('❌  Seed failed:', err.message);
    process.exit(1);
  }
}

seed();
