import { Job } from '../models/Job.js';

// @desc    Get salary guide data and market insights
// @route   GET /api/salaries
// @access  Public
export const getSalaryInsights = async (req, res) => {
  try {
    const { role } = req.query;

    const salaryBenchmarkData = [
      {
        title: 'Full Stack Software Engineer',
        category: 'Technology',
        averageSalary: 11786000,
        minSalary: 7885000,
        maxSalary: 16185000,
        sampleSize: '4.2k reported salaries',
        topCompanies: [
          { name: 'Google', avg: 15355000 },
          { name: 'Stripe', avg: 15936000 },
          { name: 'Microsoft', avg: 13695000 },
          { name: 'Netflix', avg: 18260000 },
        ],
        commonSkills: ['React', 'Node.js', 'TypeScript', 'AWS', 'PostgreSQL'],
      },
      {
        title: 'Frontend React Developer',
        category: 'Technology',
        averageSalary: 10375000,
        minSalary: 7055000,
        maxSalary: 13695000,
        sampleSize: '2.8k reported salaries',
        topCompanies: [
          { name: 'Airbnb', avg: 14525000 },
          { name: 'Figma', avg: 14940000 },
          { name: 'Shopify', avg: 12865000 },
        ],
        commonSkills: ['React', 'JavaScript', 'Tailwind CSS', 'Next.js', 'Redux'],
      },
      {
        title: 'Senior Backend Engineer (Node/Go)',
        category: 'Technology',
        averageSalary: 13280000,
        minSalary: 9130000,
        maxSalary: 17845000,
        sampleSize: '3.1k reported salaries',
        topCompanies: [
          { name: 'Datadog', avg: 16185000 },
          { name: 'Stripe', avg: 17015000 },
          { name: 'Amazon', avg: 14774000 },
        ],
        commonSkills: ['Node.js', 'Go', 'Kubernetes', 'Microservices', 'MongoDB'],
      },
      {
        title: 'Product Designer (UI/UX)',
        category: 'Design',
        averageSalary: 10624000,
        minSalary: 7304000,
        maxSalary: 14525000,
        sampleSize: '1.9k reported salaries',
        topCompanies: [
          { name: 'Figma', avg: 14110000 },
          { name: 'Apple', avg: 13695000 },
          { name: 'Airbnb', avg: 13944000 },
        ],
        commonSkills: ['Figma', 'User Research', 'Design Systems', 'Prototyping'],
      },
      {
        title: 'Data Scientist / Machine Learning Engineer',
        category: 'Data Science',
        averageSalary: 12865000,
        minSalary: 8715000,
        maxSalary: 18260000,
        sampleSize: '2.3k reported salaries',
        topCompanies: [
          { name: 'OpenAI', avg: 19920000 },
          { name: 'Google', avg: 15770000 },
          { name: 'Meta', avg: 16185000 },
        ],
        commonSkills: ['Python', 'PyTorch', 'SQL', 'LLMs', 'Scikit-Learn'],
      },
      {
        title: 'Senior Product Manager',
        category: 'Management',
        averageSalary: 13114000,
        minSalary: 9545000,
        maxSalary: 17430000,
        sampleSize: '1.7k reported salaries',
        topCompanies: [
          { name: 'Microsoft', avg: 14940000 },
          { name: 'Amazon', avg: 14525000 },
          { name: 'Salesforce', avg: 14110000 },
        ],
        commonSkills: ['Roadmapping', 'Agile/Scrum', 'Analytics', 'A/B Testing'],
      },
      {
        title: 'DevOps & Cloud Infrastructure Engineer',
        category: 'Technology',
        averageSalary: 12284000,
        minSalary: 8300000,
        maxSalary: 16185000,
        sampleSize: '1.4k reported salaries',
        topCompanies: [
          { name: 'AWS', avg: 15355000 },
          { name: 'Cloudflare', avg: 14525000 },
          { name: 'Datadog', avg: 15106000 },
        ],
        commonSkills: ['Terraform', 'Docker', 'Kubernetes', 'CI/CD', 'AWS / GCP'],
      },
      {
        title: 'Digital Marketing Lead',
        category: 'Marketing',
        averageSalary: 9296000,
        minSalary: 6225000,
        maxSalary: 12450000,
        sampleSize: '950 reported salaries',
        topCompanies: [
          { name: 'HubSpot', avg: 11205000 },
          { name: 'Shopify', avg: 10790000 },
        ],
        commonSkills: ['SEO / SEM', 'Google Analytics', 'Growth Marketing', 'Content Strategy'],
      },
    ];

    let result = salaryBenchmarkData;
    if (role && role.trim() !== '') {
      result = salaryBenchmarkData.filter((item) =>
        item.title.toLowerCase().includes(role.toLowerCase()) ||
        item.category.toLowerCase().includes(role.toLowerCase())
      );
    }

    return res.status(200).json({
      success: true,
      count: result.length,
      salaries: result,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
