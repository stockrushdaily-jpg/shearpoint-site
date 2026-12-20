// Interview formats built from candidate reports (Glassdoor, Reddit) and the founder's own interviews. Questions are written in our own words.
window.SP_PROFILES = {
 "SpaceX": {
  "f": "tech",
  "d": 45,
  "p": false,
  "t": "Statics|Beam|Stress|Fatigue|Heat|Thermo|Fluids|Materials|Failure|Manufacturing|DFM",
  "n": "Straight technical from the first minute, no behavioral or HR questions. Start with a hard deep dive into one of their projects (design choices, materials, manufacturing, scaling up), then rapid-fire fundamentals and open design problems with follow-ups on every answer.",
  "src": "Candidates, including a Shearpoint user, describe a straight technical call of 30 to 45 minutes with an engineer: no behavioral questions, a hard deep dive into your projects, then rapid-fire fundamentals and open design problems (95 intern reports on Glassdoor).",
  "ng": {
   "f": "tech",
   "d": 60,
   "pres": true,
   "src": "Candidate reports describe several technical phone screens, then about 6 back-to-back onsite rounds and a presentation to the team. This practices one deep technical round with a short project presentation."
  }
 },
 "Samsung Electronics": {
  "f": "beh",
  "d": 30,
  "src": "A Shearpoint user's own Samsung interview was behavioral only: your background, motivation, teamwork and how you handle pressure.",
  "n": "Behavioral only: background, motivation for the company, teamwork and pressure."
 },
 "Samsung Semiconductor": {
  "f": "beh-lean",
  "d": 30,
  "p": true,
  "t": "Operating|Memory|C|Data structures|Digital|Circuits",
  "src": "A Shearpoint user's Samsung interview was behavioral only. Glassdoor reports for US internships vary by team: some had only HR and manager rounds, others added resume deep dives and basics like operating systems and C memory.",
  "n": "Mostly behavioral, with resume deep dives; software teams may add operating system and C basics."
 },
 "Samsung SDI": {
  "f": "beh",
  "d": 30,
  "src": "Based on a Shearpoint user's behavioral-only Samsung interview; few public reports for Samsung SDI's US roles.",
  "n": "Behavioral only."
 },
 "Lockheed Martin": {
  "f": "beh",
  "d": 30,
  "p": true,
  "src": "Candidate reports (15 on Glassdoor) describe behavioral questions about past experience and teamwork, sometimes situational ones, and almost no technical questions beyond which software you've used.",
  "n": "Behavioral and situational questions about teamwork and past experience; maybe which software tools they've used."
 },
 "Boeing": {
  "f": "beh",
  "d": 30,
  "p": true,
  "src": "Candidate reports (32 on Glassdoor) describe mostly behavioral STAR questions with a hiring manager, plus a walk-through of your resume and college projects.",
  "n": "STAR behavioral questions and a resume project walk-through; know your own projects well."
 },
 "Northrop Grumman": {
  "f": "beh",
  "d": 30,
  "p": true,
  "src": "Candidate reports (14 on Glassdoor) describe 30 minute calls with a hiring manager, mainly behavioral STAR questions about past experience.",
  "n": "Behavioral STAR questions about past experience with a hiring manager."
 },
 "Apple": {
  "f": "tech",
  "d": 30,
  "t": "Circuits|Analog|PCB|Signals|Protocols|Digital|Materials|Beam|Thermal|Tolerancing",
  "src": "Candidate reports describe a resume review, then 30 minute one-on-ones with several team members, each testing a different area, such as circuits, filters and signals, PCB design and serial buses like I2C, or mechanical design for product roles.",
  "n": "Each interviewer tests one area hard after a quick resume look; ask why, not just what, and expect follow-ups until they hit the limit of what they know."
 },
 "Intel": {
  "f": "mixed",
  "d": 45,
  "p": true,
  "t": "Digital|FIFO|Verilog|Computer|Memory|C",
  "src": "Candidate reports describe technical questions on digital design, Verilog, computer architecture and C, plus a walk-through of resume projects and a friendly 'why Intel' talk. One loop ran about 70 minutes.",
  "n": "Digital design, HDL and architecture questions, plus resume projects."
 },
 "Tesla": {
  "f": "proj",
  "d": 30,
  "p": false,
  "t": "Failure|Tolerancing|GD&T|DFM|Manufacturing|Materials|Statics",
  "src": "Candidate reports (17 on Glassdoor) describe about 30 minute one-on-ones that are mostly about your past projects and internships, the hard parts and your decisions, plus a few technical questions such as spotting risks on an engineering drawing.",
  "n": "Mostly a hard look at their projects and internships, with a few technical questions such as spotting risks on a drawing.",
  "ng": {
   "f": "proj",
   "d": 45,
   "pres": true,
   "src": "Candidate reports describe a recruiter call, 2 to 3 technical interviews about your projects, then a panel, often with a presentation."
  }
 },
 "Nvidia": {
  "f": "mixed",
  "d": 45,
  "p": false,
  "t": "Digital|Computer|Circuits|Memory|Concurrency|C|Systems",
  "n": "Questions tied closely to the team's work, from hardware fundamentals to coding, with a deep dive into one project. Interviewers care about reasoning more than memorized answers and may give hints.",
  "src": "Candidate reports (40 on Glassdoor) describe a recruiter or manager screen, then about two technical interviews tied to the team: hardware fundamentals or coding, a project deep dive and practical problems. Some teams add a take-home."
 },
 "AECOM": {
  "f": "beh",
  "d": 30,
  "p": true,
  "src": "Candidate reports (47 on Glassdoor) describe relaxed 30 minute calls with a hiring manager and a project manager about your experience, projects and fit, with a few technical questions in some roles.",
  "n": "Relaxed conversation about experience, school projects and fit, with two interviewers."
 },
 "Google": {
  "f": "code",
  "d": 45,
  "p": false,
  "src": "Candidate reports (856 on Glassdoor) describe an online coding test, then two back-to-back 45 minute coding interviews on data structures and algorithms, usually medium problems with a twist added once you solve it, then team matching.",
  "n": "Pure coding: one problem, then a harder variation once they solve it."
 },
 "Meta": {
  "f": "code",
  "d": 45,
  "p": false,
  "t": "Arrays and strings|Hash maps|Trees and graphs",
  "n": "Usually two coding problems in one round, easy to medium. Push the candidate to explain data structure tradeoffs and time and space complexity out loud.",
  "src": "Candidate reports (194 intern reports on Glassdoor) describe an online assessment, then coding rounds with two problems each and a lot of talking through tradeoffs.",
  "ng": {
   "f": "code",
   "d": 45,
   "src": "New grad loops add more coding rounds and a behavioral round.",
   "pres": false
  }
 },
 "Amazon": {
  "f": "mixed",
  "d": 60,
  "p": false,
  "t": "Data structures|Recursion|Leadership principles",
  "n": "Each round mixes Leadership Principles stories (ownership, customer obsession, dive deep) with one or two coding problems. Ask for STAR-style stories with numbers.",
  "src": "Candidate reports on Glassdoor describe an online assessment, then about two one-hour rounds that each mix Leadership Principles questions with coding.",
  "ng": {
   "f": "mixed",
   "d": 60,
   "src": "New grad loops add a third round, still mixing coding and Leadership Principles.",
   "pres": false
  }
 },
 "Microsoft": {
  "f": "code",
  "d": 45,
  "p": false,
  "t": "Data structures|Object oriented design|Arrays and strings",
  "n": "Coding rounds with standard data structure problems and some emphasis on designing classes. Ask about the candidate's projects briefly at the start.",
  "src": "Candidate reports (788 intern reports on Glassdoor) describe an online assessment, then two back to back technical rounds of data structures with some class design.",
  "ng": {
   "f": "code",
   "d": 45,
   "src": "New grad loops run three to four rounds of coding with some design.",
   "pres": false
  }
 },
 "Qualcomm": {
  "f": "tech",
  "d": 45,
  "p": false,
  "t": "C programming|Pointers and memory|Embedded systems",
  "n": "Straight to technical with almost no small talk. C programming, memory and addresses, small exercises on the spot, and detailed questions about the candidate's projects.",
  "src": "Candidate reports (67 intern reports on Glassdoor) describe technical interviews on C, memory and role topics, often with no behavioral questions.",
  "ng": {
   "f": "tech",
   "d": 60,
   "src": "New grad loops can be a multi-hour panel of technical rounds.",
   "pres": false
  }
 },
 "Texas Instruments": {
  "f": "mixed",
  "d": 60,
  "p": false,
  "t": "Circuits basics|Problem solving|Resume projects",
  "n": "About half behavioral and fit, half technical on core basics for the role. Care about how the candidate works through a problem, not just the answer.",
  "src": "Candidate reports (106 intern reports on Glassdoor) describe an hour split between fit questions and technical basics, sometimes after a recorded video screen.",
  "ng": {
   "f": "mixed",
   "d": 60,
   "src": "New grad reports mention a panel of several technical and fit interviews.",
   "pres": false
  }
 },
 "Rivian": {
  "f": "proj",
  "d": 45,
  "p": true,
  "t": "Manufacturing|Project presentation|Role technical",
  "n": "A panel with a short presentation on a past project, then questions. Role technical questions, often manufacturing terms for hardware roles and coding for software roles.",
  "src": "Candidate reports (16 intern reports on Glassdoor) describe a recruiter call, then a panel with a 15 to 30 minute project presentation and questions, plus coding for software roles.",
  "ng": {
   "f": "proj",
   "d": 60,
   "src": "New grad loops add more technical panels.",
   "pres": true
  }
 },
 "Blue Origin": {
  "f": "proj",
  "d": 45,
  "p": true,
  "t": "Fluids|Structures|Materials",
  "n": "Starts with a short presentation on the candidate's projects, then a panel asks detailed follow ups and core aerospace and mechanical questions (fluids, structures, materials), plus a few behavioral ones.",
  "src": "Candidate reports (16 intern reports on Glassdoor) describe a 20 minute project presentation to a panel, followed by technical fundamentals and some behavioral questions.",
  "ng": {
   "f": "proj",
   "d": 60,
   "src": "New grad loops run several back to back panel sessions after the presentation.",
   "pres": true
  }
 },
 "Anduril": {
  "f": "tech",
  "d": 45,
  "p": false,
  "t": "Design tradeoffs|Resume deep dive|Coding",
  "n": "Tough and technical. Grill the candidate on every resume project and its design tradeoffs, keep a straight face, and add a coding or hands-on section for the role.",
  "src": "Only a few candidate reports (2 intern reports on Glassdoor, more for full time) describe a phone screen, then a hard technical interview on resume projects and design tradeoffs, with coding for software.",
  "ng": {
   "f": "tech",
   "d": 60,
   "src": "Full time reports describe a multi-person technical panel, sometimes with a presentation.",
   "pres": false
  }
 },
 "Applied Materials": {
  "f": "beh-lean",
  "d": 45,
  "p": false,
  "t": "Resume projects|Role technical|Teamwork",
  "n": "Conversational and friendly, mostly about the candidate's projects and background, with some role technical questions.",
  "src": "Candidate reports (17 intern reports on Glassdoor) describe relaxed conversations about projects, sometimes with a short coding or technical test for software roles.",
  "ng": {
   "f": "mixed",
   "d": 60,
   "src": "Full time candidates describe several technical rounds.",
   "pres": false
  }
 },
 "Ford": {
  "f": "beh-lean",
  "d": 45,
  "p": false,
  "t": "Projects|Decision making|Design and manufacturing",
  "n": "Mostly behavioral with an engineering angle. Ask about projects in detail and how the candidate would help Ford in design or manufacturing.",
  "src": "Only a few candidate reports (4 engineering intern reports on Glassdoor) describe an hour with one engineer, mostly behavioral with engineering questions about projects.",
  "ng": {
   "f": "mixed",
   "d": 45,
   "src": "New grad reports mention a recruiter screen, an assessment and role technical questions.",
   "pres": false
  }
 },
 "Micron": {
  "f": "beh-lean",
  "d": 30,
  "p": true,
  "t": "Resume projects|Semiconductor basics|Motivation",
  "n": "Often two interviewers and no screening test. Mostly about the candidate's background, resume projects and motivation, with some basic technical questions for the role.",
  "src": "Candidate reports (30 intern reports on Glassdoor) describe a 30 to 45 minute video interview, often with two interviewers, focused on background and resume projects with some basic technical questions.",
  "ng": {
   "f": "mixed",
   "d": 45,
   "src": "New grad reports add more technical rounds with the hiring team.",
   "pres": false
  }
 },
 "RTX (Raytheon)": {
  "f": "beh-lean",
  "d": 30,
  "p": true,
  "t": "Teamwork|Past projects|Engineering basics",
  "n": "Friendly and mostly behavioral: past projects, teamwork, problem solving. Add one or two light technical questions on basics for the role.",
  "src": "Candidate reports (50 intern reports on Glassdoor) describe mostly behavioral calls about the resume and past projects, sometimes with an engineer panel and a few light technical questions.",
  "ng": {
   "f": "beh-lean",
   "d": 45,
   "src": "New grad interviews add more role questions and sometimes a short project presentation.",
   "pres": false
  }
 },
 "General Motors": {
  "f": "beh",
  "d": 30,
  "p": true,
  "t": "Teamwork|Resume|Why GM",
  "n": "Almost all behavioral, often with two or three managers on the call. Ask STAR-style questions about teamwork, challenges and the resume.",
  "src": "Candidate reports (11 engineering intern reports on Glassdoor) describe a recruiter screen, sometimes a recorded video round, then one interview with managers that was nearly all behavioral.",
  "ng": {
   "f": "beh-lean",
   "d": 45,
   "src": "New grad reports add some role technical questions to the behavioral interview.",
   "pres": false
  }
 },
 "General Dynamics": {
  "f": "beh-lean",
  "d": 45,
  "p": true,
  "t": "Resume walkthrough|Problem solving|Teamwork",
  "n": "A friendly panel of engineers. Mostly personality and problem solving questions and walking through each item on the resume, with only a few technical questions.",
  "src": "A few candidate reports (Mission Systems engineering intern reports on Glassdoor) describe a phone screen, then a panel of 3 to 4 engineers, mostly behavioral and resume questions with a few technical ones.",
  "ng": {
   "f": "beh-lean",
   "d": 60,
   "src": "New grad panels ask more technical questions about the resume.",
   "pres": false
  }
 },
 "L3Harris": {
  "f": "beh-lean",
  "d": 45,
  "p": true,
  "t": "Project experience|Engineering fundamentals|Teamwork",
  "n": "HR round then a team panel. Mostly behavioral and project experience, with some foundational technical questions from a senior engineer.",
  "src": "Candidate reports (12 intern reports on Glassdoor) describe an HR call, then a panel or a senior engineer asking mostly behavioral and project questions plus some basic technical ones.",
  "ng": {
   "f": "mixed",
   "d": 60,
   "src": "New grad panels go about an hour with more technical questions.",
   "pres": false
  }
 },
 "GE Aerospace": {
  "f": "beh",
  "d": 30,
  "p": false,
  "t": "Past internships|Motivation|Teamwork",
  "n": "Conversational and behavioral: past internships, academics, motivation and teamwork. Often follows a recorded video screen.",
  "src": "Candidate reports (73 intern reports on Glassdoor) describe a recorded video screen, then a conversational, mostly behavioral interview about experience and academics.",
  "ng": {
   "f": "beh-lean",
   "d": 45,
   "src": "Leadership program candidates describe behavioral rounds with some technical questions.",
   "pres": false
  }
 },
 "AMD": {
  "f": "proj",
  "d": 45,
  "p": false,
  "t": "Resume projects|C and C++|Pointers",
  "n": "Most questions come from the resume. Ask the candidate to explain projects and how they work in detail, then some problem solving or C and C++ questions for the role.",
  "src": "Candidate reports (33 intern reports on Glassdoor) describe one round mostly about resume projects in detail, sometimes after a test with C or C++ coding.",
  "ng": {
   "f": "mixed",
   "d": 60,
   "src": "New grad loops add more technical rounds and coding.",
   "pres": false
  }
 },
 "Caterpillar": {
  "f": "beh",
  "d": 30,
  "p": true,
  "t": "STAR stories|Projects|Why Caterpillar",
  "n": "Pure behavioral with two interviewers back to back. Expect every answer in STAR format: situation, task, action, result.",
  "src": "Candidate reports (33 engineering intern reports on Glassdoor) describe two behavioral interviews where every answer is expected in STAR format.",
  "ng": {
   "f": "beh",
   "d": 45,
   "src": "New grad reports are also behavioral and STAR focused.",
   "pres": false
  }
 },
 "Medtronic": {
  "f": "beh",
  "d": 30,
  "p": true,
  "t": "Why Medtronic|Resume and coursework|Teamwork",
  "n": "Behavioral only, no coding or technical problems. STAR questions about experience, coursework, hobbies on the resume and why Medtronic, sometimes with a panel from the team.",
  "src": "Candidate reports (18 engineering intern reports on Glassdoor) describe a recorded video screen, then behavioral and team interviews with no technical questions.",
  "ng": {
   "f": "beh-lean",
   "d": 45,
   "src": "New grad reports add some role questions in a final team panel.",
   "pres": false
  }
 },
 "Siemens": {
  "f": "mixed",
  "d": 45,
  "p": true,
  "t": "Machine design basics|Motors and bearings|Behavioral",
  "n": "A panel of about three people mixing technical and behavioral questions. For mechanical roles expect basics like picking a motor or bearing and tolerances; for software or chip roles, questions on the tools and concepts on the resume.",
  "src": "Candidate reports (117 intern reports on Glassdoor) describe a recorded screen or test, then one panel interview mixing technical basics and behavioral questions.",
  "ng": {
   "f": "mixed",
   "d": 60,
   "src": "New grad reports describe two rounds with more technical depth.",
   "pres": false
  }
 },
 "John Deere": {
  "f": "beh",
  "d": 45,
  "p": true,
  "t": "STAR stories|Technical projects|Clubs and teams",
  "n": "Two interviewers using STAR questions, not much technical depth, but they want to hear about technical projects, clubs and teams in detail.",
  "src": "Candidate reports (13 engineering intern reports on Glassdoor) describe STAR behavioral interviews with two interviewers, about an hour, focused on projects and experience.",
  "ng": {
   "f": "beh",
   "d": 45,
   "src": "New grad reports are also STAR based with a project walkthrough.",
   "pres": false
  }
 },
 "Kiewit": {
  "f": "beh",
  "d": 30,
  "p": true,
  "t": "Why construction|Handling many bosses|Situational",
  "n": "Simple behavioral and situational questions in STAR format: why construction, why Kiewit, handling work from several people at once, staying on top of a heavy workload.",
  "src": "Candidate reports (8 engineering intern reports on Glassdoor) describe a short behavioral and situational screen, sometimes after a recorded video round, with STAR-style questions.",
  "ng": {
   "f": "beh",
   "d": 45,
   "src": "Field engineer reports describe a longer behavioral interview, sometimes in person.",
   "pres": false
  }
 },
 "Jane Street": {
  "f": "tech",
  "d": 45,
  "p": false,
  "t": "Probability|Mental math|Expected value",
  "n": "Purely technical. Probability and expected value problems with several parts, mental math and puzzles. The candidate should think out loud and can ask for hints. Almost no behavioral questions until the final round.",
  "src": "Candidate reports (79 trading intern reports on Glassdoor) describe several rounds that are nearly all technical: probability, math problems with sub-parts and brainteasers.",
  "ng": {
   "f": "tech",
   "d": 60,
   "src": "Full time loops add more rounds of probability, markets games and a final behavioral chat.",
   "pres": false
  }
 }
};
