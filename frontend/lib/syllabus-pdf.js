'use strict';
// Week-by-week syllabus PDFs for the two Cohort 1 courses (/internship/programs/<slug>/syllabus.pdf).
// Built with pdfkit and the bundled brand fonts, like lib/pdf.js. Week topics follow GoForge Digital's own course outlines.
const path = require('path');

const FONT_DIR = path.join(__dirname, '..', 'assets', 'fonts');
const LOGO = path.join(__dirname, '..', 'assets', 'gf-logo-256.png');
const C = { navy: '#1B2744', gold: '#CAA465', goldDeep: '#7C5C20', ink2: '#47526C', sheet: '#FBF8F2', line: '#DDD5C4', wash: '#F6EEDD' };
const M = 44;
const W = 595.28 - M * 2;

const WEEKENDS = [
  'Sat 9 – Sun 10 Jan', 'Sat 16 – Sun 17 Jan', 'Sat 23 – Sun 24 Jan', 'Sat 30 – Sun 31 Jan',
  'Sat 6 – Sun 7 Feb', 'Sat 13 – Sun 14 Feb', 'Sat 20 – Sun 21 Feb', 'Sat 27 – Sun 28 Feb',
  'Sat 6 – Sun 7 Mar', 'Sat 13 – Sun 14 Mar', 'Sat 20 – Sun 21 Mar', 'Sat 27 – Sun 28 Mar'
];

const COURSES = {
  'full-stack-web-development': {
    name: 'Full Stack Web Development',
    file: 'goforge-full-stack-syllabus-cohort-1.pdf',
    timing: 'Saturday and Sunday, 10:00 AM to 1:00 PM IST',
    lead: 'A 12-weekend live online course for college students and freshers, starting from the basics. You learn HTML, CSS, JavaScript, Git, React, Node and Express, databases, login and deployment, and finish each phase with a working project on GitHub.',
    tools: 'HTML, CSS, JavaScript, Git and GitHub, React, Node.js, Express, MongoDB, SQL',
    weeks: [
      ['HTML, and Git and GitHub setup', 'Your first web page for a local tiffin service, published online', ''],
      ['CSS, Flexbox, Grid and responsive layouts', 'Style the tiffin site so it works well on a phone', ''],
      ['JavaScript basics', 'A bill calculator and a bill splitter', 'Milestone 1'],
      ['The DOM, events, fetch and async code', 'An interactive order form and a weather card', ''],
      ['React basics', 'Price cards and a small score keeper built in React', ''],
      ['React hooks, routing and forms, with a short Tailwind CSS intro', 'A price tracker that reads a live API', 'Milestone 2'],
      ['Node.js and Express REST APIs', 'A notice board API for a housing society', ''],
      ['MongoDB and SQL basics', 'Move the society API to a database and write a dues report in SQL', ''],
      ['Sign-up and login (JWT, bcrypt) and middleware', 'Add secure login to the society app', 'Milestone 3'],
      ['Connect React with Express for full create, read, update and delete flows', 'Resident and secretary dashboards', ''],
      ['Deploy on free hosting, plus resume and GitHub profile', 'Put the society tracker online and prepare your profile pack', ''],
      ['Build sprint, demo rehearsal and Demo Day', 'Present your project on Demo Day, Sun 28 Mar 2027', 'Demo Day']
    ],
    projects: [
      ['Weekends 1–3', 'A responsive website for a local tiffin service: home page, weekly menu and an order enquiry form.'],
      ['Weekends 4–6', 'A React app that shows daily crop prices with search, filters and a details page.'],
      ['Weekends 7–12', 'A society maintenance tracker with dues, complaints and separate resident and secretary logins.']
    ]
  },
  'data-science': {
    name: 'Data Science',
    file: 'goforge-data-science-syllabus-cohort-1.pdf',
    timing: 'Saturday and Sunday, 3:00 PM to 6:00 PM IST',
    lead: 'A 12-weekend live online course for college students and freshers, starting from the basics. You learn Python, spreadsheets, SQL, pandas, charts, Power BI, statistics, machine learning and Generative AI with RAG, and finish each phase with a project on GitHub.',
    tools: 'Python, Google Colab, Excel or Google Sheets, SQL, pandas, NumPy, Power BI, scikit-learn, Streamlit',
    weeks: [
      ['Python for data, plus Colab and GitHub', 'A cricket scorecard in Python and a hostel mess spend report', ''],
      ['Spreadsheets and SQL basics', 'A coaching centre fee tracker and train booking queries', ''],
      ['Advanced SQL, and SQL from Python', 'JOIN drills on kirana chain data', 'Milestone 1'],
      ['NumPy and pandas', 'A monsoon rainfall lab and a food delivery data clean-up', ''],
      ['Exploratory analysis, charts and collecting data', 'A T20 season in six charts and a city air quality snapshot', ''],
      ['Power BI dashboards and telling a story with data', 'A quick-commerce store dashboard', 'Milestone 2'],
      ['Statistics done properly', 'Toss, dice and delivery time simulations, and an A/B test of a banner', ''],
      ['Machine learning: regression and classification', 'A used bike price estimator and a loan approval classifier', ''],
      ['Better models and customer segments', 'Tune a late-delivery model and group customers', 'Milestone 3'],
      ['Text data, neural networks and large language models', 'Sort reviews and draw insights from them with an LLM', ''],
      ['A RAG app, deployment and a career kit', 'Build and deploy a question-answering app, and prepare your profile pack', ''],
      ['Build sprint, demo rehearsal and Demo Day', 'Present your project on Demo Day, Sun 28 Mar 2027', 'Demo Day']
    ],
    projects: [
      ['Weekends 1–3', 'SQL and spreadsheet work on everyday Indian business data, such as fees, bookings and shop sales.'],
      ['Weekends 4–6', 'A cleaned dataset, clear charts and a Power BI dashboard for a quick-commerce store.'],
      ['Weekends 7–12', 'A machine learning model and a deployed RAG app that answers questions from documents.']
    ]
  }
};

async function syllabusPdf(slug) {
  const c = COURSES[slug];
  if (!c) return null;
  const PDFDocument = (await import('pdfkit')).default;
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({
      size: 'A4', margins: { top: M, bottom: 0, left: M, right: M }, bufferPages: true,
      info: { Title: 'GoForge Digital: ' + c.name + ' syllabus, Cohort 1', Author: 'GoForge Digital', Subject: 'Week-by-week syllabus for Cohort 1', Keywords: 'GoForge Digital, ' + c.name + ', syllabus, Cohort 1, Faridabad' }
    });
    const chunks = [];
    doc.on('data', d => chunks.push(d)); doc.on('end', () => resolve(Buffer.concat(chunks))); doc.on('error', reject);
    doc.registerFont('Body', path.join(FONT_DIR, 'Inter-Regular.ttf'));
    doc.registerFont('Bold', path.join(FONT_DIR, 'Inter-Bold.ttf'));
    doc.registerFont('Head', path.join(FONT_DIR, 'Cormorant-Bold.ttf'));

    // Header band
    doc.rect(0, 0, doc.page.width, 112).fill(C.navy);
    doc.rect(0, 112, doc.page.width, 3).fill(C.gold);
    doc.image(LOGO, M, 24, { height: 30 });
    doc.font('Head').fontSize(19).fillColor('#FFFFFF').text('GoForge Digital', M + 58, 27, { lineBreak: false, characterSpacing: 1.1 });
    doc.font('Body').fontSize(8).fillColor(C.gold).text('WEEKEND TRAINING  \u00B7  COHORT 1  \u00B7  FARIDABAD', M, 62, { characterSpacing: 1.2 });
    doc.font('Head').fontSize(23).fillColor('#FFFFFF').text(c.name + ' syllabus', M, 76, { width: W });
    doc.y = 130;

    doc.font('Body').fontSize(10).fillColor(C.ink2).text(c.lead, M, doc.y, { width: W, lineGap: 2.5 });
    doc.moveDown(0.8);

    // Key facts, two columns of compact rows
    const facts = [
      ['Cohort 1 starts', 'Saturday 9 January 2027'],
      ['Duration', '12 weekends, ending Sunday 28 March 2027'],
      ['Live classes', c.timing],
      ['Demo Day', 'Sunday 28 March 2027'],
      ['Format', 'Live online, and every class is recorded'],
      ['Tools', c.tools]
    ];
    const colW = W / 2, rowH = 30, boxTop = doc.y;
    doc.roundedRect(M, boxTop, W, rowH * 3 + 8, 8).fillAndStroke(C.sheet, C.line);
    facts.forEach((f, i) => {
      const x = M + 14 + (i % 2) * colW, y = boxTop + 8 + Math.floor(i / 2) * rowH;
      doc.font('Bold').fontSize(7.5).fillColor(C.goldDeep).text(f[0].toUpperCase(), x, y, { characterSpacing: 0.8, width: colW - 24 });
      doc.font('Body').fontSize(9).fillColor(C.navy).text(f[1], x, y + 10, { width: colW - 24 });
    });
    doc.y = boxTop + rowH * 3 + 20;

    // Week table
    const cols = [34, 104, 150, W - 34 - 104 - 150 - 62, 62];
    const head = ['Week', 'Dates', 'What you learn', 'Practice and mini project', 'Check'];
    const drawHead = () => {
      const y = doc.y;
      doc.rect(M, y, W, 20).fill(C.navy);
      let x = M;
      head.forEach((h, i) => { doc.font('Bold').fontSize(8).fillColor('#FFFFFF').text(h, x + 6, y + 6, { width: cols[i] - 10 }); x += cols[i]; });
      doc.y = y + 20;
    };
    doc.font('Bold').fontSize(8.5).fillColor(C.goldDeep).text('WEEK BY WEEK', M, doc.y, { characterSpacing: 1.4 });
    doc.y += 6;
    drawHead();
    c.weeks.forEach((w, i) => {
      doc.font('Body').fontSize(8.5);
      const h = Math.max(
        doc.heightOfString(w[0], { width: cols[2] - 10 }),
        doc.heightOfString(w[1], { width: cols[3] - 10 }),
        12
      ) + 10;
      if (doc.y + h > doc.page.height - 60) { doc.addPage(); doc.y = M; drawHead(); }
      const y = doc.y;
      if (i % 2 === 1) doc.rect(M, y, W, h).fill(C.sheet);
      if (w[2] === 'Demo Day') doc.rect(M, y, W, h).fill(C.wash);
      const cells = ['W' + (i + 1), WEEKENDS[i], w[0], w[1], w[2]];
      let x = M;
      cells.forEach((t, k) => {
        doc.font(k === 0 || k === 4 ? 'Bold' : 'Body').fontSize(8.5).fillColor(k === 4 ? C.goldDeep : C.navy).text(t, x + 6, y + 5, { width: cols[k] - 10 });
        x += cols[k];
      });
      doc.moveTo(M, y + h).lineTo(M + W, y + h).lineWidth(0.5).strokeColor(C.line).stroke();
      doc.y = y + h;
    });
    doc.y += 12;

    // Projects
    if (doc.y + 120 > doc.page.height - 40) { doc.addPage(); doc.y = M; }
    doc.font('Bold').fontSize(8.5).fillColor(C.goldDeep).text('PROJECTS YOU BUILD', M, doc.y, { characterSpacing: 1.4 });
    doc.y += 8;
    c.projects.forEach(p => {
      const y = doc.y;
      doc.font('Bold').fontSize(8.5).fillColor(C.navy).text(p[0], M, y, { width: 90 });
      doc.font('Body').fontSize(9).fillColor(C.navy).text(p[1], M + 96, y, { width: W - 96, lineGap: 2 });
      doc.y = Math.max(doc.y, y + 12) + 5;
    });
    doc.y += 8;

    // Internship and certificate
    if (doc.y + 90 > doc.page.height - 40) { doc.addPage(); doc.y = M; }
    doc.font('Bold').fontSize(8.5).fillColor(C.goldDeep).text('INTERNSHIP AND CERTIFICATE', M, doc.y, { characterSpacing: 1.4 });
    doc.y += 8;
    const notes = [
      'After Demo Day, selected students can continue with a supervised internship on real projects. The internship is for selected students, with limited seats, and is included in the Cohort 1 fee. It is a learning internship with no stipend.',
      'Every student who completes the training receives a training certificate. Selected students who complete the internship also receive an internship letter. Each document has an ID that anyone can check at goforgedigital.com/verify.',
      'If your college exams fall during the course, you can pause and catch up from the recordings.'
    ];
    notes.forEach(t => {
      const y = doc.y;
      doc.circle(M + 3, y + 4.5, 1.6).fill(C.gold);
      doc.font('Body').fontSize(9).fillColor(C.navy).text(t, M + 14, y, { width: W - 14, lineGap: 2 });
      doc.y += 4;
    });

    // How learning works (fills page 2 neatly)
    doc.y += 14;
    doc.font('Bold').fontSize(8.5).fillColor(C.goldDeep).text('HOW LEARNING WORKS', M, doc.y, { characterSpacing: 1.4 });
    doc.y += 10;
    const ways = [
      ['Live and recorded', 'Join the live weekend classes on Google Meet or Zoom. Every class is recorded, so you can revise anytime.'],
      ['Practice each week', 'Each weekend ends with hands-on practice or a small project, so every topic turns into something you build.'],
      ['Milestones', 'Milestones 1, 2 and 3 check your progress at Weekends 3, 6 and 9, and help you see what to revise.'],
      ['Projects on GitHub', 'You publish your projects on GitHub, which builds a portfolio you can show with your resume.'],
      ['Mentor support', 'Ask questions in class and in the student group, and get feedback on your projects.'],
      ['Demo Day', 'On Sunday 28 March 2027 you present your project on Demo Day, the finish of the 12 weekends.']
    ];
    const bw = (W - 12) / 2, bh = 84, gap = 18;
    const baseY = doc.y;
    ways.forEach((w2, i) => {
      const col = i % 2, row = Math.floor(i / 2);
      const x = M + col * (bw + 12), y = baseY + row * (bh + gap);
      doc.roundedRect(x, y, bw, bh, 5).fillAndStroke(C.sheet, C.line);
      doc.font('Bold').fontSize(9.5).fillColor(C.navy).text(w2[0], x + 12, y + 10, { width: bw - 24 });
      doc.font('Body').fontSize(9).fillColor(C.ink2).text(w2[1], x + 12, y + 27, { width: bw - 24, lineGap: 2.5, height: bh - 30 });
    });
    doc.y = baseY + 3 * (bh + gap);

    // Closing band on the last page
    const cbY = doc.page.height - 34 - 22 - 84;
    doc.roundedRect(M, cbY, W, 84, 6).fill(C.navy);
    doc.font('Head').fontSize(17).fillColor('#FFFFFF').text('Ready to start Cohort 1?', M + 18, cbY + 14, { width: W - 36 });
    doc.font('Body').fontSize(9).fillColor('#E8E2D4').text('Cohort 1 starts Saturday 9 January 2027. Apply online or ask us a question on WhatsApp.', M + 18, cbY + 40, { width: W - 36 });
    doc.font('Bold').fontSize(9.5).fillColor(C.gold).text('goforgedigital.com/internship', M + 18, cbY + 58, { lineBreak: false });
    doc.font('Bold').fontSize(9.5).fillColor(C.gold).text('WhatsApp +91 84488 52971', M + 18, cbY + 58, { width: W - 36, align: 'right', lineBreak: false });

    // Footer on every page
    const range = doc.bufferedPageRange();
    for (let i = 0; i < range.count; i++) {
      doc.switchToPage(i);
      const y = doc.page.height - 34;
      doc.moveTo(M, y - 6).lineTo(M + W, y - 6).lineWidth(0.5).strokeColor(C.line).stroke();
      doc.page.margins.bottom = 0;
      doc.font('Body').fontSize(7.5).fillColor(C.ink2).text('GoForge Digital  \u00B7  goforgedigital.com  \u00B7  Questions? WhatsApp +91 84488 52971', M, y, { lineBreak: false });
      doc.font('Body').fontSize(7.5).fillColor(C.ink2).text('Page ' + (i + 1) + ' of ' + range.count, M, y, { width: W, align: 'right', lineBreak: false });
    }
    doc.end();
  });
}

module.exports = { syllabusPdf, COURSES };
