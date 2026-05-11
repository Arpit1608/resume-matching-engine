export default function ResumeMatchingDashboard() {
  const resumes = [
    {
      id: '01',
      name: 'Arjun Sharma',
      raw: 'Pyhton, MachineLearning, SQL, pandas, numpy, Deep-learning',
      background: 'TCS Intern · BITS Pilani CSE 2024'
    },
    {
      id: '02',
      name: 'Priya Nair',
      raw: 'JavaScrpit, Reacts, Node.JS, MongoDb, REST api, HTML/CSS',
      background: 'Freelance Web Developer · VIT IT 2024'
    },
    {
      id: '03',
      name: 'Rahul Gupta',
      raw: 'Java, Spring Boot, MySql, Microservices, Docker, kubernates',
      background: 'Infosys SDE Intern · IIT Delhi 2023'
    },
    {
      id: '04',
      name: 'Sneha Patel',
      raw: 'Python, TensorFlow, Keras, NLP, BERT, data-viz, matplotlib',
      background: 'IISc Research Assistant · IIIT Hyderabad AI 2024'
    },
    {
      id: '05',
      name: 'Vikram Singh',
      raw: 'C++, Algoritms, Data Structure, competitive programming, python',
      background: 'Google SWE Intern · IIT Bombay 2024'
    },
    {
      id: '06',
      name: 'Ananya Krishnan',
      raw: 'javascript, vue.js, python, flask, PostgreSQL, AWS, CI/CD',
      background: 'Full Stack Developer · NIT Trichy 2022'
    },
    {
      id: '07',
      name: 'Karan Mehta',
      raw: 'Python, Sklearn, XGboost, feature engineering, SQL, tableau',
      background: 'Data Analyst · Delhi University 2023'
    },
    {
      id: '08',
      name: 'Deepika Rao',
      raw: 'Java, Android, Kotlin, Firebase, REST, UI/UX, figma',
      background: 'Samsung Android Intern · NSIT 2024'
    },
    {
      id: '09',
      name: 'Aditya Kumar',
      raw: 'Reactjs, TypeScrpit, GraphQL, redux, tailwind, nodejs, jest',
      background: 'Frontend SDE · Flipkart / IIIT Bangalore'
    },
    {
      id: '10',
      name: 'Meera Iyer',
      raw: 'python, R, statistics, ML, regression, clustering, Power-BI',
      background: 'Data Science Intern · Wipro 2024'
    }
  ];

  const jds = [
    {
      id: 'JD-1',
      company: 'Kakao',
      role: 'ML Engineer',
      skills: ['python','machine_learning','deep_learning','tensorflow','pytorch','sql','data_visualization','nlp','bert','feature_engineering','statistics']
    },
    {
      id: 'JD-2',
      company: 'Naver',
      role: 'Backend Engineer',
      skills: ['java','spring_boot','mysql','postgresql','microservices','docker','kubernetes','rest_api','ci_cd','redis']
    },
    {
      id: 'JD-3',
      company: 'Line',
      role: 'Frontend Engineer',
      skills: ['javascript','react','vue','typescript','rest_api','html_css','nodejs','graphql','redux','jest','aws']
    }
  ];

  const aliases = {
    python: 'python',
    pyhton: 'python',
    java: 'java',
    javascript: 'javascript',
    javascrpit: 'javascript',
    typescript: 'typescript',
    typescrpit: 'typescript',
    ml: 'machine_learning',
    machinelearning: 'machine_learning',
    'machine learning': 'machine_learning',
    deeplearning: 'deep_learning',
    'deep-learning': 'deep_learning',
    tensorflow: 'tensorflow',
    keras: 'keras',
    nlp: 'nlp',
    bert: 'bert',
    sklearn: 'machine_learning',
    xgboost: 'xgboost',
    'feature engineering': 'feature_engineering',
    statistics: 'statistics',
    regression: 'regression',
    clustering: 'clustering',
    pandas: 'pandas',
    numpy: 'numpy',
    sql: 'sql',
    mysql: 'mysql',
    postgresql: 'postgresql',
    docker: 'docker',
    kubernates: 'kubernetes',
    kubernetes: 'kubernetes',
    java: 'java',
    'spring boot': 'spring_boot',
    microservices: 'microservices',
    javascript: 'javascript',
    reacts: 'react',
    reactjs: 'react',
    'node.js': 'nodejs',
    nodejs: 'nodejs',
    mongodb: 'mongodb',
    'rest api': 'rest_api',
    rest: 'rest_api',
    'html/css': 'html_css',
    'vue.js': 'vue',
    aws: 'aws',
    'ci/cd': 'ci_cd',
    graphql: 'graphql',
    redux: 'redux',
    tailwind: 'tailwind',
    jest: 'jest',
    cplusplus: 'cpp',
    'c++': 'cpp',
    algoritms: 'algorithms',
    'data structure': 'data_structures',
    'competitive programming': 'competitive_programming',
    kotlin: 'kotlin',
    firebase: 'firebase',
    'ui/ux': 'ui_ux',
    figma: 'figma',
    tableau: 'data_visualization',
    'power-bi': 'data_visualization',
    r: 'r'
  };

  function normalizeSkills(raw) {
    const tokens = raw.toLowerCase().split(',').map(s => s.trim());
    const mapped = [];

    tokens.forEach(token => {
      if (aliases[token]) {
        mapped.push(aliases[token]);
      }
    });

    return [...new Set(mapped)];
  }

  const normalizedResumes = resumes.map(r => ({
    ...r,
    normalized: normalizeSkills(r.raw)
  }));

  const vocabulary = [...new Set(
    normalizedResumes.flatMap(r => r.normalized)
  )].sort();

  const totalDocs = normalizedResumes.length;

  function idf(skill) {
    const df = normalizedResumes.filter(r => r.normalized.includes(skill)).length;
    return Math.log(totalDocs / df);
  }

  function tfidfVector(skills) {
    return vocabulary.map(skill => {
      if (!skills.includes(skill)) return 0;
      const tf = 1 / skills.length;
      return tf * idf(skill);
    });
  }

  function jdVector(jdSkills) {
    return vocabulary.map(skill => jdSkills.includes(skill) ? 1 : 0);
  }

  function cosineSimilarity(a, b) {
    const dot = a.reduce((sum, val, i) => sum + val * b[i], 0);

    const magA = Math.sqrt(a.reduce((sum, val) => sum + val * val, 0));
    const magB = Math.sqrt(b.reduce((sum, val) => sum + val * val, 0));

    if (magA === 0 || magB === 0) return 0;

    return dot / (magA * magB);
  }

  const rankings = jds.map(jd => {
    const jdVec = jdVector(jd.skills);

    const ranked = normalizedResumes.map(r => {
      const vec = tfidfVector(r.normalized);
      const score = cosineSimilarity(vec, jdVec);

      const matched = r.normalized.filter(skill => jd.skills.includes(skill));
      const missing = jd.skills.filter(skill => !r.normalized.includes(skill));

      return {
        ...r,
        score,
        matched,
        missing
      };
    }).sort((a, b) => b.score - a.score);

    return {
      ...jd,
      ranked
    };
  });

  function getColor(score) {
    if (score > 0.5) return 'bg-green-500';
    if (score > 0.2) return 'bg-yellow-500';
    return 'bg-red-500';
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">
      <div className="max-w-7xl mx-auto space-y-8">

        <div className="text-center space-y-3">
          <h1 className="text-5xl font-bold">AI Resume Matching Engine</h1>
          <p className="text-slate-400 text-lg">
            Redrob Hackathon ATS Dashboard
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {rankings.map(jd => (
            <div key={jd.id} className="bg-slate-900 rounded-3xl p-6 border border-slate-800 shadow-2xl">
              <div className="space-y-2 mb-5">
                <h2 className="text-2xl font-bold">{jd.company}</h2>
                <p className="text-blue-400">{jd.role}</p>
              </div>

              <div className="space-y-4">
                {jd.ranked.slice(0, 3).map((candidate, idx) => (
                  <div key={candidate.id} className="bg-slate-800 rounded-2xl p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <h3 className="font-semibold text-lg">
                          #{idx + 1} {candidate.name}
                        </h3>
                        <p className="text-sm text-slate-400">
                          {candidate.background}
                        </p>
                      </div>

                      <div className={`px-3 py-1 rounded-full text-sm font-bold ${getColor(candidate.score)}`}>
                        {(candidate.score * 100).toFixed(2)}%
                      </div>
                    </div>

                    <div className="mt-4">
                      <p className="text-sm text-green-400 mb-2">Matched Skills</p>
                      <div className="flex flex-wrap gap-2">
                        {candidate.matched.map(skill => (
                          <span key={skill} className="bg-green-900/40 border border-green-700 text-xs px-2 py-1 rounded-full">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-4">
                      <p className="text-sm text-red-400 mb-2">Missing Skills</p>
                      <div className="flex flex-wrap gap-2">
                        {candidate.missing.slice(0,5).map(skill => (
                          <span key={skill} className="bg-red-900/30 border border-red-700 text-xs px-2 py-1 rounded-full">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-slate-900 rounded-3xl p-6 border border-slate-800">
          <h2 className="text-3xl font-bold mb-6">Skill Normalization Engine</h2>

          <div className="grid md:grid-cols-2 gap-5">
            {normalizedResumes.map(candidate => (
              <div key={candidate.id} className="bg-slate-800 rounded-2xl p-5">
                <h3 className="text-xl font-semibold mb-3">{candidate.name}</h3>

                <div className="mb-4">
                  <p className="text-sm text-slate-400 mb-2">Raw Skills</p>
                  <p className="text-sm">{candidate.raw}</p>
                </div>

                <div>
                  <p className="text-sm text-blue-400 mb-2">Normalized Skills</p>
                  <div className="flex flex-wrap gap-2">
                    {candidate.normalized.map(skill => (
                      <span key={skill} className="bg-blue-900/40 border border-blue-700 text-xs px-2 py-1 rounded-full">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-900 rounded-3xl p-6 border border-slate-800">
          <h2 className="text-3xl font-bold mb-6">Shared Vocabulary</h2>

          <div className="flex flex-wrap gap-3">
            {vocabulary.map(skill => (
              <span key={skill} className="bg-purple-900/40 border border-purple-700 px-3 py-2 rounded-full text-sm">
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-slate-900 rounded-3xl p-6 border border-slate-800 overflow-x-auto">
          <h2 className="text-3xl font-bold mb-6">Cosine Similarity Heatmap</h2>

          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="text-left p-3">Candidate</th>
                {jds.map(jd => (
                  <th key={jd.id} className="text-left p-3">{jd.company}</th>
                ))}
              </tr>
            </thead>

            <tbody>
              {normalizedResumes.map(candidate => {
                const scores = rankings.map(jd => {
                  const match = jd.ranked.find(r => r.id === candidate.id);
                  return match.score;
                });

                return (
                  <tr key={candidate.id} className="border-b border-slate-800">
                    <td className="p-3 font-medium">{candidate.name}</td>

                    {scores.map((score, i) => (
                      <td key={i} className="p-3">
                        <div className="flex items-center gap-3">
                          <div className="w-full bg-slate-700 rounded-full h-3 overflow-hidden">
                            <div
                              className={`h-3 ${getColor(score)}`}
                              style={{ width: `${score * 100}%` }}
                            />
                          </div>

                          <span className="text-sm min-w-[60px]">
                            {(score * 100).toFixed(2)}%
                          </span>
                        </div>
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="text-center text-slate-500 text-sm pb-10">
          Built for Redrob AI Campus Hackathon • Explainable AI Recruitment System
        </div>
      </div>
    </div>
  );
}
