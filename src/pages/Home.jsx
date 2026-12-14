import React from 'react';
import { Element } from 'react-scroll';
import './Home.css';

const skills = [
    { title: 'Programming Languages', items: ['JavaScript', 'TypeScript'] },
    {
        title: 'Back-End',
        items: ['Node.js', 'NestJS', 'Express.js', 'GraphQL', 'REST', 'Swagger / OpenAPI', 'Socket.IO', 'WebSockets', 'Zod', 'Nx', 'Strapi CMS'],
    },
    { title: 'ORMs / ODMs', items: ['Prisma', 'TypeORM', 'Sequelize', 'Mongoose'] },
    { title: 'Front-End', items: ['React', 'Next.js', 'Vite', 'TanStack Query', 'Tailwind CSS', 'shadcn/ui'] },
    { title: 'Databases', items: ['PostgreSQL', 'MySQL', 'MS SQL Server', 'MongoDB', 'Redis', 'Firebase', 'Supabase'] },
    { title: 'Message Queues', items: ['RabbitMQ', 'Apache Pulsar', 'AWS SQS'] },
    { title: 'AI / LLM', items: ['OpenAI', 'Claude', 'Gemini', 'DeepSeek', 'Grok', 'Perplexity', 'fal.ai'] },
    { title: 'Auth', items: ['JWT', 'Auth0', 'Keycloak', 'Firebase Auth', 'Supabase Auth', 'AWS Cognito'] },
    {
        title: 'Payments & Integrations',
        items: ['Stripe', 'RevenueCat', 'SendGrid', 'Mailgun', 'Postmark', 'Resend', 'Brevo', 'Twilio', 'APNs', 'Slack API', 'Pipedream'],
    },
    { title: 'Search', items: ['Algolia', 'Elasticsearch'] },
    { title: 'Testing', items: ['Jest', 'Mocha'] },
    { title: 'DevOps', items: ['Docker', 'Kubernetes', 'GitHub Actions', 'CI/CD'] },
    {
        title: 'Cloud & Hosting',
        items: [
            'AWS (EC2, Lambda, API Gateway, S3, RDS, Cognito, Elastic Beanstalk, SQS, DocumentDB, CloudWatch)',
            'GCP (Cloud SQL, API Gateway, Cloud Build, Cloud Vision API, Artifact Registry)',
            'Cloudflare (R2, KV, Custom Domains, DNS)',
            'Vercel',
            'Render',
            'Railway',
            'Heroku',
        ],
    },
    { title: 'Monitoring & Analytics', items: ['Sentry', 'Mixpanel', 'AppsFlyer'] },
    { title: 'Version Control', items: ['Git', 'GitHub', 'GitLab'] },
    { title: 'Project Management', items: ['Jira', 'Trello', 'Asana'] },
];

const Home = () => {
    return (
        <Element name="home" className="home-section">
            <div className="home-container">
                {/* Left Column */}
                <div className="home-left">
                    <h1>Artem Chornyi (Bondar)</h1>
                    <p className="description">
                        I'm a full-stack developer with a back-end focus and over three years of commercial experience building products with Node.js, NestJS, and TypeScript. I design APIs and database schemas, integrate payments, notifications, and AI models (OpenAI, Claude, Gemini), and build admin panels with React. I have worked with PostgreSQL, MongoDB, MySQL, Redis, Firebase, and Supabase, and deployed to AWS, GCP, Kubernetes, and cloud platforms such as Render and Vercel. I have delivered 10+ products for international teams, from initial concept to production. I'm self-organized, communicate confidently in English, and focus on building reliable, well-tested systems.
                    </p>
                    <div className="info-cards">
                        <div className="card education">
                            <h2>Education</h2>
                            <ul>
                                <li>
                                    <strong>Master’s Degree in Computer Science</strong>
                                    <br />
                                    NTU “KhPI”
                                </li>
                                <li>
                                    <strong>Bachelor’s Degree in Computer Science</strong>
                                    <br />
                                    NTU “KhPI”
                                </li>
                                <li>
                                    <strong>Educational Program for IT Specialists</strong>
                                    <br />
                                    Innovation Campus of NTU “KhPI”
                                </li>
                                <li>
                                    <strong>Professional Computer Education</strong>
                                    <br />
                                    IT STEP Academy
                                </li>
                            </ul>
                        </div>
                        <div className="card languages">
                            <h2>Languages</h2>
                            <ul>
                                <li>
                                    <strong>Ukrainian:</strong> Native
                                </li>
                                <li>
                                    <strong>English:</strong> B2 (Upper-Intermediate)
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Right Column */}
                <div className="home-right">
                    <div className="photo-wrapper">
                        <img src={`${process.env.PUBLIC_URL}/abondar.png`} alt="Artem Chornyi (Bondar)" className="profile-photo" />
                    </div>
                    <div className="technologies">
                        {skills.map(({ title, items }) => (
                            <React.Fragment key={title}>
                                <h2>{title}</h2>
                                <ul className="tech-list">
                                    {items.map((item) => (
                                        <li key={item}>{item}</li>
                                    ))}
                                </ul>
                            </React.Fragment>
                        ))}
                    </div>
                </div>
            </div>
        </Element>
    );
};

export default Home;
