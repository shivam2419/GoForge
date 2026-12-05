// Student video stories shown in the "Student stories" section (views/partials/student-stories.ejs).
// To add a story: copy the MP4 (H.264, faststart, vertical 9:16, ideally under 3 MB) and a poster JPG into public/video/,
// then add one object below. The first entry is the lead story (shown first and in the homepage featured strip).
// Optional: `linkedin` (student's public profile URL, shown as a small icon link), `built` or `learned` (one short pill). Cards share one fixed size, so no other change is needed.
// Use only what the student actually said: the quote must be a line from the video. No ratings, numbers or placement claims.
// `programme` is shown as plain text. Set `programmeUrl` only when that programme has a page on the site.
const STORIES = [
  {
    id: 'ayush',
    name: 'Ayush Raghav',
    linkedin: 'https://www.linkedin.com/in/araghav251002',
    programme: 'AI/ML Engineer Internship',
    programmeUrl: '/internship/programs/ai-ml-engineer',
    learned: 'AI, ML and databases',
    quote: 'Through this journey I have learned various aspects of emerging technology in AI, ML and databases.',
    video: '/video/ayush-review-v1.mp4',
    poster: '/video/ayush-review-poster-v1.jpg',
    captions: '/video/ayush-review-v1.vtt',
    seconds: 22,
  },
  {
    id: 'randeep',
    name: 'Randeep',
    programme: 'Software Developer Internship (6 months)',
    programmeUrl: '',
    built: 'A full-stack task tracking web app',
    quote: 'Building the complete application from scratch that actually works was a complete different experience.',
    video: '/video/randeep-review-v1.mp4',
    poster: '/video/randeep-review-poster-v1.jpg',
    captions: '/video/randeep-review-v1.vtt',
    seconds: 43,
  },
  {
    id: 'vanshika',
    name: 'Vanshika',
    programme: 'Software Developer Internship (6 months)',
    programmeUrl: '',
    built: 'A full-stack task tracking web app',
    quote: 'I built a full web app from scratch and it actually works.',
    video: '/video/vanshika-review.mp4',
    poster: '/video/vanshika-review-poster.jpg',
    captions: '/video/vanshika-review.vtt',
    seconds: 17,
  },
  {
    id: 'bhumika',
    name: 'Bhumika',
    programme: 'AI/ML Engineer Internship (3 months)',
    programmeUrl: '/internship/programs/ai-ml-engineer',
    built: 'An AI chatbot using an LLM API',
    quote: 'I went from beginner to building my own AI chatbot.',
    video: '/video/bhumika-review-v2.mp4',
    poster: '/video/bhumika-review-poster-v2.jpg',
    captions: '/video/bhumika-review-v2.vtt',
    seconds: 23,
  },
  {
    id: 'lakshya',
    name: 'Lakshya Sharma',
    programme: 'Data Analyst Internship (3 months)',
    programmeUrl: '/internship/programs/data-analyst',
    built: 'An HR attrition analytics project using SQL and Excel',
    quote: 'I learned how to identify key patterns and uncover reasons behind employee turnover.',
    video: '/video/lakshya-review-v2.mp4',
    poster: '/video/lakshya-review-poster-v2.jpg',
    captions: '/video/lakshya-review-v2.vtt',
    seconds: 34,
  },
];


module.exports = { STORIES };
