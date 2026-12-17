'use strict';
// Short, practical articles for students and colleges. Plain data: add an object to POSTS to publish another.
// Block types: { h: 'Heading' }, { p: 'Paragraph' }, { ul: ['Point', ...] }, { code: 'git status' }.
// 'published' is the real date the post went live (used in Article data and the sitemap); add 'updated' when you edit a post.
// Keep every claim true and avoid dates, fees or seat numbers in the text; the programme pages carry those and stay current.
const POSTS = [
  {
    slug: 'three-git-commands-to-learn-first',
    published: '2026-11-28',
    title: 'Three Git commands to learn first: clone, commit, push',
    metaDesc: 'Learn the three Git commands every beginner needs first: git clone, git commit and git push, plus two helper commands that cover most of a first project.',
    summary: 'Git looks bigger than it is. These three commands, plus two helpers, cover most of a first project.',
    topic: 'Skills', read: 3,
    body: [
      { p: 'Git keeps the history of your project, and GitHub keeps a shared copy online. You can use both from day one with just a handful of commands.' },
      { h: '1. git clone: get a project onto your computer' },
      { code: 'git clone https://github.com/your-name/your-project.git' },
      { p: 'This copies a repository, with its full history, into a new folder. You do it once per project.' },
      { h: '2. git commit: save a snapshot' },
      { code: 'git add .\ngit commit -m "Add contact form validation"' },
      { p: 'git add chooses what goes into the snapshot, and git commit saves it with a short message. Write the message for your future self: what changed, in plain words.' },
      { h: '3. git push: send your commits to GitHub' },
      { code: 'git push' },
      { p: 'Your work is now online, backed up, and ready to show a mentor or a recruiter.' },
      { h: 'Two helpers worth knowing' },
      { ul: ['git status shows what changed and what is ready to commit.', 'git pull brings in updates that were pushed from somewhere else.'] },
      { h: 'A 15-minute practice run' },
      { ul: ['Create a new repository on GitHub with a README.', 'Clone it, edit the README, and run git status.', 'Add, commit with a clear message, and push.', 'Refresh the GitHub page and find your change.'] },
      { p: 'Small commits with clear messages make a project easy to review. Git and GitHub are part of the project work in our Software Engineering and Full Stack Web Development programmes.' }
    ]
  },
  {
    slug: 'what-a-verifiable-internship-letter-includes',
    published: '2026-11-28',
    title: 'What a verifiable internship letter should include',
    metaDesc: 'A simple checklist to read any internship letter before you send it to college: your name, dates, role, the work done, the signatory and an ID you can verify.',
    summary: 'A checklist any student can use to read an internship letter, from any provider, before sending it to college.',
    topic: 'Internships', read: 4,
    body: [
      { p: 'Colleges, parents and recruiters want to know that an internship was real and that someone can confirm it. A good letter makes that easy.' },
      { h: 'The checklist' },
      { ul: [
        'Your name, college and course.',
        'The role you worked in.',
        'Exact start and end dates, and the hours or weeks.',
        'Whether the work was online or on site.',
        'Two or three lines on the work you actually did.',
        'The company name and registration details.',
        'A named signatory with a designation, a phone number and an email, so the letter can be checked.',
        'An ID on the letter, with a place to verify it.'
      ] },
      { h: 'How to check one' },
      { ul: ['Call or email the signatory and ask them to confirm the dates and role.', 'Look up the ID on the issuer\u2019s verification page.', 'Compare the dates and hours with what your college asks for.'] },
      { h: 'Your college decides' },
      { p: 'Only your college can say whether it accepts an external internship, and in which format. Read its circular first, then ask the provider for a letter that matches it.' },
      { h: 'What GoForge Digital includes' },
      { p: 'Our internship letter names the student, college and course, role, exact dates, that the work was online, and two or three lines on the work. It is signed by Rohit Sharma, Founder & Director, with a phone and email for checks, and carries an ID you can verify at goforgedigital.com/verify. Colleges that need their own format or an NOC can ask us to prepare it.' }
    ]
  },
  {
    slug: '3-month-or-6-month-programme-how-to-choose',
    published: '2026-11-28',
    title: '3-Month or 6-Month programme: how to choose',
    metaDesc: 'Start from your college internship rule, then choose between the 3-Month and 6-Month programme. A plain guide to how the two GoForge programmes differ.',
    summary: 'Start from your college rule, then pick the length that matches. Here is how the two programmes differ.',
    topic: 'Programmes', read: 3,
    body: [
      { p: 'Both programmes have live online training, mentor reviews, a supervised internship and a verifiable letter. The difference is time and depth.' },
      { h: 'The two programmes' },
      { ul: ['3-Month Programme: 1 month of training, then a 2-month internship. A good fit for a semester or summer internship requirement.', '6-Month Programme: 3 months of training, then a 3-month internship. A good fit for final years, graduates and 6-month requirements.'] },
      { h: 'Step 1: read your college circular' },
      { p: 'Note the weeks or hours your college asks for, the deadline, and whether it needs an NOC or its own letter format. This tells you the length you need.' },
      { h: 'Step 2: think about your goal' },
      { ul: ['Need a letter for a requirement and a first real project? The 3-Month Programme is built for that.', 'Want more training time, a capstone and a portfolio to show employers? The 6-Month Programme gives you that.'] },
      { h: 'Step 3: talk it through' },
      { p: 'Bring the circular to a free counselling call and we will help you match it to a programme. Fees and batch dates are always on the internship page.' }
    ]
  },
  {
    slug: 'choosing-a-track-full-stack-data-science-business-analyst',
    published: '2026-11-28',
    seoTitle: 'Choosing a Track: Full Stack, Data Science or BA | GoForge',
    title: 'Choosing a track: Full Stack, Data Science or Business Analyst',
    metaDesc: 'Full Stack, Data Science or Business Analyst: who each track suits, what you learn, and a simple way to decide which GoForge Digital programme fits you.',
    summary: 'Three popular tracks, who each one suits, and a simple way to decide.',
    topic: 'Programmes', read: 4,
    body: [
      { p: 'The right track is the one you will enjoy practising. Here is how three of our seven tracks differ.' },
      { h: 'Full Stack Web Development' },
      { p: 'Build whole products, from the screen a user sees to the server and database behind it. You work with React, Node.js and Express, a database, login and deployment. It suits students who want to build and ship.' },
      { h: 'Data Science' },
      { p: 'Use Python, statistics and machine learning to find patterns in data. You work with tools like Pandas, scikit-learn and Streamlit. It suits students who are curious about numbers and comfortable with some maths.' },
      { h: 'Business Analyst' },
      { p: 'Turn business needs into clear requirements, process maps and reports a team can build from, using tools such as Excel, SQL, Power BI and Jira. It suits students who enjoy asking questions and writing clearly.' },
      { h: 'A simple way to decide' },
      { ul: ['Spend an hour on a small task in each area and notice which one you keep going with.', 'Look at the typical project for each track and ask which one you would be proud to explain.', 'Book a free counselling call and talk it through.'] },
      { p: 'Also available: Software Engineering, AI/ML Engineer, Data Analyst and Digital Marketing. You can read each track\u2019s curriculum on its programme page.' }
    ]
  }
];

// Weekly articles written in Markdown (content/blog/*.md) are added after the hand-written posts above.
const { loadMarkdownPosts, inline, plain } = require('./blog-md');
loadMarkdownPosts().forEach(p => {
  if (POSTS.some(x => x.slug === p.slug)) throw new Error('Duplicate blog slug: ' + p.slug);
  POSTS.push(p);
});

// Date-gated publishing: a post is live from 00:00 IST on its 'published' date. Pages are rendered per request,
// so a scheduled post appears on /blog, /blog/<slug>, the sitemap and llms.txt on its date with no rebuild.
const publishMs = p => Date.parse(p.published + 'T00:00:00+05:30');
const isLive = (p, now = Date.now()) => publishMs(p) <= now;
const livePosts = (now = Date.now()) => POSTS.filter(p => isLive(p, now))
  .sort((a, b) => publishMs(b) - publishMs(a) || POSTS.indexOf(a) - POSTS.indexOf(b));
const liveBySlug = (slug, now = Date.now()) => POSTS.find(p => p.slug === slug && isLive(p, now));
const fmtDate = iso => new Date(iso + 'T12:00:00+05:30').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' });

// "Helpful guides" blocks (home, /internship, programme pages). Keys: 'home', 'internship' or a programme slug.
// Each list names the most relevant posts first; only published posts are used, and the list is filled up to
// 'limit' with the latest published posts. Scheduled posts never appear (same IST-midnight gate as /blog).
const GUIDE_PICKS = {
  home: [],
  internship: ['internship-for-btech-students-faridabad', 'what-a-verifiable-internship-letter-includes', 'choosing-a-track-full-stack-data-science-business-analyst', 'how-to-get-internship-in-2nd-year-btech'],
  'full-stack-web-development': ['full-stack-developer-course-faridabad', 'three-git-commands-to-learn-first', 'full-stack-vs-data-science-for-freshers', 'github-portfolio-projects-for-freshers'],
  'data-science': ['data-science-course-in-faridabad-guide', 'python-course-faridabad-beginner-roadmap', 'data-analyst-vs-data-scientist-freshers', 'full-stack-vs-data-science-for-freshers'],
  'ai-ml-engineer': ['ai-ml-course-faridabad-what-to-learn-first', 'python-course-faridabad-beginner-roadmap', 'data-science-course-in-faridabad-guide'],
  'data-analyst': ['data-analyst-vs-data-scientist-freshers', 'data-science-course-in-faridabad-guide', 'python-course-faridabad-beginner-roadmap'],
  'software-engineering': ['three-git-commands-to-learn-first', 'github-portfolio-projects-for-freshers', 'full-stack-developer-course-faridabad'],
  'business-analyst': ['choosing-a-track-full-stack-data-science-business-analyst', 'data-analyst-vs-data-scientist-freshers', '3-month-or-6-month-programme-how-to-choose'],
  'digital-marketing': ['github-portfolio-projects-for-freshers', 'weekend-coding-classes-faridabad', 'live-online-vs-recorded-coding-course']
};
function guidesFor(key, now = Date.now(), limit = 3) {
  const live = livePosts(now);
  const picks = (GUIDE_PICKS[key] || []).map(slug => live.find(p => p.slug === slug)).filter(Boolean);
  const out = picks.slice();
  live.forEach(p => { if (out.length < limit && !out.includes(p)) out.push(p); });
  return out.slice(0, limit);
}

module.exports = { POSTS, bySlug: slug => POSTS.find(p => p.slug === slug), publishMs, isLive, livePosts, liveBySlug, fmtDate, inline, plain, guidesFor, GUIDE_PICKS };
