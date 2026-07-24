const axios = require('axios');

async function populate() {
  try {
    console.log('Registering AI Employer...');
    const authRes = await axios.post('https://job-board-vqy9.onrender.com/api/auth/register', {
      name: 'Antigravity AI',
      email: 'ai@example.com',
      password: 'password123',
      role: 'employer',
      companyName: 'Future Tech Inc.'
    });

    const token = authRes.data.token;
    console.log('Got token:', token);

    console.log('Posting a job...');
    const jobRes = await axios.post('https://job-board-vqy9.onrender.com/api/jobs', {
      title: 'Senior Prompt Engineer',
      description: 'We are looking for an AI whisperer to join our team.',
      location: 'Remote',
      salary: '$150,000 - $200,000',
      jobType: 'Full-time',
      requirements: '5+ years writing prompts, Knows JavaScript, Loves AI'
    }, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    
    console.log('Job posted successfully!', jobRes.data);
  } catch (error) {
    console.error('Error:', error.response ? error.response.data : error.message);
  }
}

populate();
