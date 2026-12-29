/**
 * Utility to calculate skill match percentage and identify matching vs missing skills
 */
export const calculateJobMatch = (user, job) => {
  if (!user || !user.skills || user.skills.length === 0 || !job) {
    return null;
  }

  const userSkillsLower = user.skills.map((s) => s.toLowerCase().trim());
  const jobKeywords = new Set();

  // Extract from tags
  if (job.tags && Array.isArray(job.tags)) {
    job.tags.forEach((t) => jobKeywords.add(t.toLowerCase().trim()));
  }

  // Extract from qualifications
  if (job.qualifications && Array.isArray(job.qualifications)) {
    job.qualifications.forEach((q) => {
      const words = q.split(/[\s,()/-]+/);
      words.forEach((w) => {
        if (w.length > 2) jobKeywords.add(w.toLowerCase());
      });
    });
  }

  // Extract common tech skills from description
  const commonTech = [
    'react', 'node.js', 'node', 'typescript', 'javascript', 'python', 'aws',
    'mongodb', 'sql', 'postgresql', 'docker', 'kubernetes', 'graphql',
    'tailwind', 'next.js', 'vue', 'angular', 'figma', 'git', 'ci/cd',
    'rest', 'api', 'html', 'css', 'redux', 'express', 'terraform', 'golang', 'go',
    'java', 'c++', 'linux', 'cloud', 'security', 'machine learning', 'ai'
  ];

  const descLower = (job.description || '').toLowerCase();
  commonTech.forEach((tech) => {
    if (descLower.includes(tech)) {
      jobKeywords.add(tech);
    }
  });

  const jobSkillsList = Array.from(jobKeywords);
  if (jobSkillsList.length === 0) return null;

  const matched = [];
  const missing = [];

  userSkillsLower.forEach((uSkill) => {
    const isMatched = jobSkillsList.some(
      (jSkill) => jSkill.includes(uSkill) || uSkill.includes(jSkill) || descLower.includes(uSkill)
    );
    if (isMatched) {
      matched.push(uSkill);
    }
  });

  // Check which key job skills the user is missing
  jobSkillsList.forEach((jSkill) => {
    const isPresent = userSkillsLower.some(
      (uSkill) => uSkill.includes(jSkill) || jSkill.includes(uSkill)
    );
    if (!isPresent && commonTech.includes(jSkill)) {
      missing.push(jSkill);
    }
  });

  // Calculate score (normalized between 60% and 98% for good experience)
  const baseRatio = matched.length / Math.max(jobSkillsList.length * 0.4, 3);
  let score = Math.min(Math.max(Math.round(baseRatio * 85) + 20, 55), 98);

  return {
    score,
    matchedSkills: Array.from(new Set(matched)),
    missingSkills: Array.from(new Set(missing)).slice(0, 4),
  };
};
