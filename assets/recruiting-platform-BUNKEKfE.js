var e=`<h2>Where this came from</h2>
<p>In 2023 I was a recruiting intern. My job was to read resumes for engineering and IT roles, find the ones that matched, and pass them to the senior recruiters.</p>
<p>Now I'm building the tool I could have used. When I sat down with the staffing firm I'm making it for, the big headache was the pile of people who had already applied. Somebody has to open every resume just to find out who's even qualified.</p>
<p>A computer can do the reading. The recruiter should be spending that time talking to people.</p>
<h2>What it does</h2>
<ol>
<li><strong>Post a role.</strong> The recruiter fills in the title, location, years of experience and must-have skills.</li>
<li><strong>Sort the pile.</strong> They upload the applicants. Everyone gets a label: qualified, maybe or not qualified, with the reasons written out. If the recruiter disagrees, they change it, and their call wins.</li>
<li><strong>Write the first email.</strong> The tool drafts one for each match, and the recruiter reads it before it goes.</li>
<li><strong>Get out of the way.</strong> When someone writes back, the recruiter gets an alert and takes it from there.</li>
</ol>
<h2>Rules I built in</h2>
<ul>
<li><strong>No mystery scores.</strong> A 74 doesn't tell you anything. "Has 3 of 3 required skills, but is not open to relocating" does, and you can check it.</li>
<li><strong>It can't email anyone by accident.</strong> It starts in a practice mode where nothing leaves the computer. You have to turn real sending on, and even then there's a daily limit.</li>
<li><strong>No means no.</strong> Every email says how to opt out. If someone does, the tool never matches them again.</li>
<li><strong>No scraping.</strong> It works from resumes and files the firm is allowed to download. For new people, it writes the search and the recruiter runs it.</li>
</ul>
<h2>Where it's at</h2>
<p>The first version works from start to finish, but only on people I made up: 60 candidates and 16 applicants. The real test is next. We'll run two or three of the firm's open roles through it and see if its top picks match the recruiter's. Until that happens, I can't tell you it saves anyone time.</p>
<p>This is my project, and AI tools assist me with the code. Talking to the client and deciding what it should and shouldn't do is on me.</p>`;export{e as default};