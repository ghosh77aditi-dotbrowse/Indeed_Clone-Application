// End-to-end API test script for Indeed Clone REST API
const BASE_URL = 'http://localhost:5000/api';

async function runTests() {
  console.log('🧪 Starting Indeed Clone REST API Automated Tests...\n');

  try {
    // Test 1: Health Check
    console.log('1. Testing GET /api/health ...');
    const healthRes = await fetch(`${BASE_URL}/health`);
    const healthData = await healthRes.json();
    console.log('   Status:', healthRes.status, '| Output:', healthData.message);
    if (healthRes.status !== 200) throw new Error('Health check failed');

    // Test 2: Get Jobs
    console.log('\n2. Testing GET /api/jobs (Search & Filter) ...');
    const jobsRes = await fetch(`${BASE_URL}/jobs?what=React&locationType=Remote`);
    const jobsData = await jobsRes.json();
    console.log(`   Found ${jobsData.count} matching jobs out of ${jobsData.totalJobs} total.`);
    if (!jobsData.success || jobsData.jobs.length === 0) throw new Error('Jobs fetch failed');
    const sampleJob = jobsData.jobs[0];
    console.log(`   Sample Job: "${sampleJob.title}" at "${sampleJob.companyName}" (${sampleJob.location})`);

    // Test 3: Auth - Seeker Login
    console.log('\n3. Testing POST /api/auth/login (Seeker Login) ...');
    const loginRes = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'seeker@example.com',
        password: 'password123',
      }),
    });
    const loginData = await loginRes.json();
    console.log(`   Logged in as: ${loginData.user.name} (${loginData.user.role})`);
    const seekerToken = loginData.token;
    if (!seekerToken) throw new Error('Seeker login failed');

    // Test 4: Auth - Employer Login
    console.log('\n4. Testing POST /api/auth/login (Employer Login) ...');
    const empLoginRes = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'recruiter@stripe.com',
        password: 'password123',
      }),
    });
    const empLoginData = await empLoginRes.json();
    console.log(`   Logged in as Employer: ${empLoginData.user.name} (${empLoginData.user.companyName})`);
    const employerToken = empLoginData.token;
    if (!employerToken) throw new Error('Employer login failed');

    // Test 5: Save Job Toggle
    console.log('\n5. Testing POST /api/saved-jobs/:jobId ...');
    const saveRes = await fetch(`${BASE_URL}/saved-jobs/${sampleJob._id}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${seekerToken}`,
      },
    });
    const saveData = await saveRes.json();
    console.log('   Save result:', saveData.message, '| Saved:', saveData.saved);

    // Test 6: Companies List
    console.log('\n6. Testing GET /api/companies ...');
    const compRes = await fetch(`${BASE_URL}/companies`);
    const compData = await compRes.json();
    console.log(`   Retrieved ${compData.count} companies.`);
    if (compData.companies.length > 0) {
      console.log(`   First company: ${compData.companies[0].name} (Rating: ${compData.companies[0].rating} ★)`);
    }

    // Test 7: Salaries Guide
    console.log('\n7. Testing GET /api/salaries ...');
    const salRes = await fetch(`${BASE_URL}/salaries?role=Engineer`);
    const salData = await salRes.json();
    console.log(`   Retrieved ${salData.count} salary benchmark entries.`);
    if (salData.salaries.length > 0) {
      console.log(`   Role: ${salData.salaries[0].title} -> Avg: $${salData.salaries[0].averageSalary.toLocaleString()}/yr`);
    }

    console.log('\n✅ ALL REST API TESTS PASSED WITH 100% SUCCESS! 🎉');
  } catch (err) {
    console.error('\n❌ Test error:', err.message);
    process.exit(1);
  }
}

runTests();
