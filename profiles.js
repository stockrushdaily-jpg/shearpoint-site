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
  },
  "roles": {
   "aero": {
    "label": "Propulsion engineering interns",
    "f": "tech",
    "d": 30,
    "t": "Fluids and propellant flow|Thermodynamics|Deep dive on one project",
    "n": "No behavioral warm up. Start straight into a deep dive on one project the candidate picks, then fluids and thermodynamics questions such as flow between tanks at different pressures or how a fluid behaves when it is heated in a line. Push on first principles.",
    "src": "Only a few candidate reports (6 on Glassdoor) for propulsion interns. They describe two 30 minute technical interviews with propulsion engineers: a project deep dive, then fluids and thermodynamics questions, with no behavioral questions."
   }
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
  "n": "Behavioral and situational questions about teamwork and past experience; maybe which software tools they've used.",
  "roles": {
   "software": {
    "label": "Software engineering interns",
    "f": "beh",
    "d": 60,
    "p": true,
    "t": "Background and experience|Teamwork and leadership|Light questions on past code",
    "n": "A relaxed hour with two interviewers who take turns, one often the manager. Ask mostly about background, school projects and teamwork. Keep technical depth light, only follow ups on code they wrote.",
    "src": "Only a few candidate reports (14 on Glassdoor) for software interns. They describe one behavioral interview of about an hour, often with the manager, about background and experience, and not very technical."
   },
   "aero": {
    "label": "Systems engineering interns",
    "f": "beh",
    "d": 30,
    "p": true,
    "t": "STAR behavioral|Situational questions|Past work experience",
    "n": "A 30 minute panel with two or three engineers. Use STAR behavioral and situational questions about past work, teamwork and handling ambiguity. Let the candidate ask about daily work at the end.",
    "src": "Only a few candidate reports (14 on Glassdoor) for systems engineering interns. They describe a virtual panel of two or three engineers asking mainly behavioral and situational questions in STAR format."
   }
  }
 },
 "Boeing": {
  "f": "beh",
  "d": 30,
  "p": true,
  "src": "Candidate reports (32 on Glassdoor) describe mostly behavioral STAR questions with a hiring manager, plus a walk-through of your resume and college projects.",
  "n": "STAR behavioral questions and a resume project walk-through; know your own projects well.",
  "roles": {
   "mech": {
    "label": "Engineering interns",
    "f": "beh",
    "d": 30,
    "t": "STAR behavioral|Teamwork stories|Why Boeing",
    "n": "Behavioral, often after a short campus screen. Use simple STAR questions about teamwork, challenges and why Boeing. At most one light technical question on their field.",
    "src": "Candidate reports (35 on Glassdoor) for engineering interns describe campus screens and behavioral interviews with managers, mostly STAR questions and rarely technical."
   },
   "software": {
    "label": "Software engineering interns",
    "f": "beh",
    "d": 20,
    "t": "Why computer science|Most technical project|Leadership and group work",
    "n": "A short behavioral screen. Ask why computer science, the most technically difficult project they did and how they worked in a group. No coding.",
    "src": "Only a few candidate reports (9 on Glassdoor) for software interns. They describe a short phone or campus interview with STAR questions about projects, leadership and group work, and no technical questions."
   }
  }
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
  "n": "Each interviewer tests one area hard after a quick resume look; ask why, not just what, and expect follow-ups until they hit the limit of what they know.",
  "roles": {
   "elec": {
    "label": "Hardware engineering interns",
    "f": "tech",
    "d": 30,
    "t": "Signals and filters|Resume deep dive|Circuit questions",
    "n": "Grill the resume first, then technical questions such as what a filter does to a step input. Several short 30 minute calls with the manager and team members.",
    "src": "Only a few candidate reports (3 on Glassdoor) for hardware interns. They describe several 30 minute calls with the manager and team: resume deep dive, then technical questions like signals and filters."
   },
   "mech": {
    "label": "Mechanical engineering interns",
    "f": "tech",
    "d": 30,
    "t": "Mechanical design questions|Past experience|Technical questions from several engineers",
    "n": "Technical, in short 30 minute talks with several engineers. Ask about previous experience, then mechanical design questions. It is fine to say you don't know, then reason it out.",
    "src": "Only a few candidate reports (5 on Glassdoor) for mechanical interns. They describe rounds of six people at 30 minutes each, mostly technical questions about design and past experience."
   },
   "software": {
    "label": "Software engineering interns",
    "f": "mixed",
    "d": 45,
    "t": "Medium coding problems|Resume and projects|System design or debugging",
    "n": "Varies by team. Ask about resume projects in detail, then a medium coding problem written for the interview. For some teams add a debugging or system design question.",
    "src": "Candidate reports (19 on Glassdoor) for software interns describe non standard interviews by team: two rounds of medium coding problems, deep resume talks, and sometimes system design or debugging."
   }
  }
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
  },
  "roles": {
   "mech": {
    "label": "Mechanical engineering interns",
    "f": "tech",
    "d": 45,
    "t": "Statics, stress and strain|Beams and degrees of freedom|Open ended design problem",
    "n": "Open with why Tesla, then go fully technical. Ask about degrees of freedom, stress and strain, and a cantilever beam. Add one open ended design question with no single answer and push on first principles thinking.",
    "src": "Candidate reports (29 on Glassdoor) for mechanical interns describe two rigorous technical rounds on engineering fundamentals like stress, strain and beams, plus an open ended problem that tests first principles thinking."
   },
   "software": {
    "label": "Software engineering interns",
    "f": "mixed",
    "d": 60,
    "t": "Resume deep dive|Coding|Computer science theory",
    "n": "Start with a resume deep dive, then a coding problem, then theory questions about the languages and systems the candidate used. Keep behavioral questions short.",
    "src": "Only a few candidate reports (12 on Glassdoor) for software interns. They describe a recruiter screen, a hiring manager call, then technical rounds with a resume deep dive, coding and theory questions."
   }
  }
 },
 "Nvidia": {
  "f": "mixed",
  "d": 45,
  "p": false,
  "t": "Digital|Computer|Circuits|Memory|Concurrency|C|Systems",
  "n": "Questions tied closely to the team's work, from hardware fundamentals to coding, with a deep dive into one project. Interviewers care about reasoning more than memorized answers and may give hints.",
  "src": "Candidate reports (40 on Glassdoor) describe a recruiter or manager screen, then about two technical interviews tied to the team: hardware fundamentals or coding, a project deep dive and practical problems. Some teams add a take-home.",
  "roles": {
   "elec": {
    "label": "Hardware engineering interns",
    "f": "tech",
    "d": 45,
    "t": "Digital design basics|Setup and hold timing|Resume projects",
    "n": "Technical. Ask about resume projects, then digital design basics like adders, flip flops, setup and hold time and a small logic design problem. Interviewers are often the future mentor and manager.",
    "src": "Only a few candidate reports (6 on Glassdoor) for hardware interns. They describe an online test and interviews with the mentor and manager on digital design fundamentals and resume projects."
   },
   "software": {
    "label": "Software interns",
    "f": "tech",
    "d": 45,
    "t": "Operating systems and memory|Caches and latency|One coding problem",
    "n": "Spend about half the time on operating system concepts like page tables, memory, caches and the kernel, then one coding problem. Expect questions beyond class material.",
    "src": "Candidate reports (23 on Glassdoor) for software interns describe several technical interviews, often half operating systems questions on memory, caches and kernels and half a coding problem."
   },
   "data": {
    "label": "Deep learning interns",
    "f": "proj",
    "d": 45,
    "t": "Deep dive on an ML project|How the model works|Short Python coding",
    "n": "Deep dive on one machine learning project: how the model works, why each choice, how training was tuned. Then a short practical Python coding task.",
    "src": "Only a few candidate reports (5 on Glassdoor) for deep learning interns. They describe a resume and project deep dive on how models work, plus short Python coding."
   }
  }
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
 },
 "McKinsey": {
  "f": "mixed",
  "d": 60,
  "p": false,
  "t": "Case interview|Personal experience|Market sizing",
  "n": "Each interview pairs a 40 minute interviewer-led case (structure, numbers, charts, a recommendation) with a 15 to 20 minute personal experience story about leadership or impact. Dig deep into one story rather than many.",
  "src": "Candidate reports (90 business analyst intern reports on Glassdoor) describe an online problem solving game, then rounds of interviews that each pair a 40 to 45 minute case with a 15 to 20 minute fit story.",
  "ng": {
   "f": "mixed",
   "d": 60,
   "src": "Full time reports describe two rounds of case plus fit interviews, the last with partners.",
   "pres": false
  }
 },
 "BCG": {
  "f": "mixed",
  "d": 45,
  "p": false,
  "t": "Case interview|Market sizing|Probability",
  "n": "Mostly case: about 30 minutes on one case with market sizing or a bit of probability, plus a short 15 minute behavioral part.",
  "src": "Candidate reports (257 summer associate reports on Glassdoor) describe three rounds, each a short behavioral part then a longer case, sometimes after a timed online case.",
  "ng": {
   "f": "mixed",
   "d": 45,
   "src": "Full time reports describe the same case plus behavioral structure over two to three rounds.",
   "pres": false
  }
 },
 "Bain": {
  "f": "mixed",
  "d": 45,
  "p": false,
  "t": "Case interview|Profitability|Why Bain",
  "n": "Case focused with only one or two fit questions (why Bain, why consulting). The interviewer guides the case and gives time for math; expect profitability and new market cases.",
  "src": "Candidate reports (246 associate consultant intern reports on Glassdoor) describe a first round of two cases with different consultants, then a final round of about 45 minute cases with very few behavioral questions.",
  "ng": {
   "f": "mixed",
   "d": 45,
   "src": "Full time reports describe the same two round case process.",
   "pres": false
  }
 },
 "JPMorgan": {
  "f": "beh-lean",
  "d": 30,
  "p": false,
  "t": "Why banking|Markets|Teamwork",
  "n": "Mostly behavioral: why JPMorgan, why banking, teamwork and problem solving, plus one question on current markets and a light technical or two.",
  "src": "Candidate reports (224 summer analyst reports on Glassdoor) describe a recorded video round of mostly behavioral questions, then a Superday of short interviews that stay mostly behavioral with a markets question.",
  "ng": {
   "f": "mixed",
   "d": 30,
   "src": "Full time analyst reports add more technical finance questions.",
   "pres": false
  }
 },
 "Goldman Sachs": {
  "f": "mixed",
  "d": 30,
  "p": false,
  "t": "Behavioral|Valuation basics|Commercial awareness",
  "n": "A fast, conversational 20 to 30 minute interview mixing behavioral and competency questions with finance technicals and some market awareness. Depth depends on the interviewer.",
  "src": "Candidate reports (20 investment banking summer analyst reports on Glassdoor) describe a first round, then a Superday of quick back to back interviews mixing behavioral and technical finance questions.",
  "ng": {
   "f": "mixed",
   "d": 30,
   "src": "Full time reports describe the same Superday style with more technical depth.",
   "pres": false
  }
 },
 "Morgan Stanley": {
  "f": "beh-lean",
  "d": 30,
  "p": false,
  "t": "Why Morgan Stanley|Market trends|Teamwork",
  "n": "Mostly behavioral and personality questions, with questions on Morgan Stanley itself, challenges it faces, and basic market awareness.",
  "src": "Candidate reports (480 summer analyst reports on Glassdoor) describe online tests and a recorded video round, then a video interview and a Superday that are mostly behavioral with some market questions.",
  "ng": {
   "f": "mixed",
   "d": 30,
   "src": "Full time reports add more technical finance questions.",
   "pres": false
  }
 },
 "Optiver": {
  "f": "tech",
  "d": 45,
  "p": false,
  "t": "Market making|Expected value|Mental math",
  "n": "Technical rounds on market making, expected value and fast mental math. Give ranges on estimates and make quick markets. A separate short HR chat covers motivation for trading.",
  "src": "Candidate reports (50 trading intern reports on Glassdoor) describe timed online math and estimation games, a behavioral HR call, then technical rounds on market making, expected value and mental math.",
  "ng": {
   "f": "tech",
   "d": 60,
   "src": "Full time reports describe the same tests with a longer final round.",
   "pres": false
  }
 },
 "Deloitte": {
  "f": "mixed",
  "d": 30,
  "p": false,
  "t": "Case interview|Behavioral|Technology case",
  "n": "Short back to back sessions: a case, a behavioral interview, and sometimes a technology case. Keep each part conversational.",
  "src": "Candidate reports (32 consulting intern reports on Glassdoor) describe back to back 30 minute interviews, one case, one behavioral and sometimes a technical case.",
  "ng": {
   "f": "mixed",
   "d": 45,
   "src": "Full time reports describe a similar case plus behavioral final round.",
   "pres": false
  }
 },
 "Susquehanna (SIG)": {
  "f": "tech",
  "d": 45,
  "p": false,
  "t": "Probability|Expected value|Game theory",
  "n": "Mostly probability and expected value problems, with a few questions about the candidate's background. Think out loud and check edge cases.",
  "src": "Candidate reports (27 quant trading intern reports on Glassdoor) describe a timed probability test, sometimes a coding test, a phone screen, then interviews mixing expected value problems with a few behavioral questions.",
  "ng": {
   "f": "tech",
   "d": 60,
   "src": "Full time reports describe a longer in person final round of technical interviews.",
   "pres": false
  }
 },
 "Blackstone": {
  "f": "beh-lean",
  "d": 30,
  "p": false,
  "t": "Background|Why private markets|Valuation basics",
  "n": "Mostly behavioral and fit: background, school involvement, why Blackstone, with one or two technical finance questions.",
  "src": "Candidate reports (15 summer analyst reports on Glassdoor) describe game assessments and a recorded video, then an interview mostly on background with a couple of technical questions; the final Superday is more technical.",
  "ng": {
   "f": "mixed",
   "d": 45,
   "src": "Superday reports are described as highly technical.",
   "pres": false
  }
 },
 "Oliver Wyman": {
  "f": "mixed",
  "d": 60,
  "p": false,
  "t": "Case interview|Resume walkthrough|Math",
  "n": "Mostly cases, often two back to back, plus a short resume or behavioral interview.",
  "src": "Only a few candidate reports (6 summer consultant reports on Glassdoor) describe two rounds of case interviews with a resume or behavioral interview, the final round with several cases back to back.",
  "ng": {
   "f": "mixed",
   "d": 60,
   "src": "Full time reports describe the same case plus resume structure.",
   "pres": false
  }
 },
 "Pratt & Whitney": {
  "f": "beh",
  "d": 30,
  "p": false,
  "t": "Why Pratt & Whitney|Past projects|Teamwork",
  "n": "Short, friendly and mostly behavioral: why Pratt & Whitney, teamwork, and a walk through past technical projects. Occasionally a larger panel.",
  "src": "Candidate reports (31 intern reports on Glassdoor) describe one or two relaxed 30 minute interviews, mostly behavioral with some questions on past projects.",
  "ng": {
   "f": "beh-lean",
   "d": 45,
   "src": "New grad reports add a few technical questions on the role.",
   "pres": false
  }
 },
 "Stryker": {
  "f": "beh",
  "d": 60,
  "p": false,
  "t": "Behavioral stories|Teamwork|Medical device interest",
  "n": "Behavioral interviews of up to an hour with team members. Ask for detailed STAR stories; software roles may add data structure questions.",
  "src": "Candidate reports (142 intern reports on Glassdoor) describe a phone screen, then back to back hour long behavioral interviews with team members; software roles add some data structure questions.",
  "ng": {
   "f": "beh-lean",
   "d": 60,
   "src": "New grad program reports add technical questions and sometimes a presentation.",
   "pres": false
  }
 },
 "Cummins": {
  "f": "mixed",
  "d": 45,
  "p": false,
  "t": "Engineering approach|Taking responsibility|Project presentation",
  "n": "General questions first, then a couple of technical questions where the approach matters more than the exact answer, plus one or two behavioral questions. Some sites ask for a short presentation about yourself and a project.",
  "src": "Only a few candidate reports (9 engineering intern reports on Glassdoor) describe a 45 minute call with general questions, two technical questions focused on approach, and a behavioral question, sometimes with short presentations.",
  "ng": {
   "f": "mixed",
   "d": 45,
   "src": "Full time reports describe a similar mix with a project presentation.",
   "pres": true
  }
 },
 "Toyota": {
  "f": "beh",
  "d": 45,
  "p": true,
  "t": "School projects|Failures|Working with peers",
  "n": "Mostly STAR behavioral questions, often from a panel: school projects, challenges, failures, working with peers and interest in Toyota.",
  "src": "Candidate reports (28 Toyota North America intern reports on Glassdoor) describe panel and one on one interviews that are mostly STAR behavioral questions about projects and teamwork.",
  "ng": {
   "f": "beh",
   "d": 45,
   "src": "New grad reports also describe behavioral panel interviews.",
   "pres": false
  }
 },
 "Netflix": {
  "f": "code",
  "d": 60,
  "p": false,
  "t": "Coding|System design|Past projects",
  "n": "About an hour per round: a coding problem at a medium level, then talk through a system design such as a recommendation service, and discuss past projects.",
  "src": "Only a few candidate reports (5 intern reports on Glassdoor) describe an online test, hour long coding rounds, a system design round and a hiring manager chat about past projects.",
  "ng": {
   "f": "code",
   "d": 60,
   "src": "New grad reports describe several coding rounds plus system design.",
   "pres": false
  }
 },
 "Boston Scientific": {
  "f": "beh",
  "d": 30,
  "p": true,
  "t": "Teamwork|Culture fit|Resume skills",
  "n": "Behavioral and team focused: teamwork, conflict, culture fit and the skills listed on the resume. Short panel format.",
  "src": "Only a few candidate reports (5 engineering intern reports on Glassdoor) describe short behavioral interviews, sometimes a 20 minute panel, about teamwork and resume skills.",
  "ng": {
   "f": "beh-lean",
   "d": 45,
   "src": "New grad reports add some role technical questions.",
   "pres": false
  }
 },
 "Collins Aerospace": {
  "f": "beh",
  "d": 30,
  "p": true,
  "t": "Past projects|Teamwork|Work style",
  "n": "Mostly behavioral: past projects and how they went, familiarity with tools, teamwork and work style. Little technical depth.",
  "src": "Candidate reports (14 intern reports on Glassdoor) describe panel or one on one interviews that are mostly behavioral about projects and teamwork.",
  "ng": {
   "f": "beh-lean",
   "d": 45,
   "src": "New grad reports add a few technical questions.",
   "pres": false
  }
 },
 "Gulfstream": {
  "f": "beh",
  "d": 60,
  "p": true,
  "t": "Career goals|Leadership projects|Resume",
  "n": "A panel of team members taking turns with behavioral and personal questions: career goals, leadership in school projects, and the resume.",
  "src": "Candidate reports (12 intern reports on Glassdoor) describe a phone call then a panel of engineers or team members, about an hour, with behavioral questions and no technical problems.",
  "ng": {
   "f": "beh-lean",
   "d": 60,
   "src": "New grad reports add some technical questions on the role.",
   "pres": false
  }
 },
 "Lucid": {
  "f": "beh-lean",
  "d": 45,
  "p": false,
  "t": "Resume projects|Prior experience|Interest in EVs",
  "n": "Mostly behavioral with deep dives into resume projects and prior experience, plus why this role. Some candidates prepare a short presentation.",
  "src": "Candidate reports (10 intern reports on Glassdoor) describe a recruiter screen, then one or two rounds with the hiring manager and team, mostly behavioral with project deep dives.",
  "ng": {
   "f": "proj",
   "d": 60,
   "src": "New grad reports mention a project presentation and more technical questions.",
   "pres": true
  }
 },
 "Rocket Lab": {
  "f": "proj",
  "d": 45,
  "p": false,
  "t": "Project presentation|Sensors and measurement|Brain teasers",
  "n": "Very technical. The candidate presents a personal technical project and defends what they would change, then gets hands on technical questions and brain teasers, such as how to measure tank pressure remotely and the tradeoffs.",
  "src": "Only a few candidate reports (5 intern reports on Glassdoor) describe a very technical interview with a project presentation, technical questions and brain teasers.",
  "ng": {
   "f": "proj",
   "d": 60,
   "src": "New grad reports describe the same project plus technical format with the team.",
   "pres": true
  }
 },
 "Parker Hannifin": {
  "f": "beh",
  "d": 45,
  "p": true,
  "t": "School projects|Why Parker|Teamwork",
  "n": "Mostly behavioral, sometimes from a large panel of managers and engineers: walk through school projects and your part in them, why Parker, and teamwork examples.",
  "src": "Candidate reports (9 engineering intern reports on Glassdoor) describe one mostly behavioral interview, sometimes with a six person panel, about projects and teamwork.",
  "ng": {
   "f": "beh-lean",
   "d": 45,
   "src": "Leadership program reports add some technical questions.",
   "pres": false
  }
 },
 "Cisco": {
  "f": "mixed",
  "d": 45,
  "p": false,
  "t": "Java and C++|Testing and debugging|Why Cisco",
  "n": "One HR style chat on background and fit, then a technical round with a manager: language differences such as Java versus C++, writing tests and fixing bugs in code.",
  "src": "Candidate reports (78 software intern reports on Glassdoor) describe a coding test, an HR round on background and fit, and a technical round on programming basics, testing and debugging.",
  "ng": {
   "f": "mixed",
   "d": 45,
   "src": "New grad reports describe two or three technical rounds plus behavioral.",
   "pres": false
  }
 },
 "Analog Devices": {
  "f": "proj",
  "d": 30,
  "p": false,
  "t": "Circuit design choices|Coursework|Lab automation",
  "n": "Resume driven: why you made each design decision in your projects, how you chose component values, coursework, and for some teams how to automate lab tests and debug odd results. Interviewers correct mistakes on the spot.",
  "src": "Candidate reports (25 intern reports on Glassdoor) describe short interviews mixing behavioral questions with technical questions on resume projects, circuit design choices and coursework.",
  "ng": {
   "f": "proj",
   "d": 45,
   "src": "New grad reports describe several technical interviews with the team.",
   "pres": false
  }
 },
 "Honda": {
  "f": "beh-lean",
  "d": 45,
  "p": true,
  "t": "Engineering problem solving|STAR stories|Fit",
  "n": "Two engineers, mostly STAR behavioral questions (a complicated technical problem you solved, a weakness, why you fit) with a few general engineering questions.",
  "src": "Only a few candidate reports (3 engineering intern reports on Glassdoor) describe a 40 minute video interview with two engineers, mostly STAR behavioral with some general engineering questions.",
  "ng": {
   "f": "beh-lean",
   "d": 45,
   "src": "New grad reports describe a similar format.",
   "pres": false
  }
 },
 "Whirlpool": {
  "f": "beh",
  "d": 40,
  "p": false,
  "t": "Team conflict|Setbacks|Career goals",
  "n": "Mostly behavioral: team conflict, handling setbacks, career goals, with at most one light technical idea question about a Whirlpool product.",
  "src": "Candidate reports (7 engineering intern reports on Glassdoor) describe a 35 to 45 minute behavioral screen, then a round with engineers that stays mostly behavioral.",
  "ng": {
   "f": "beh",
   "d": 45,
   "src": "Rotational program reports describe behavioral rounds with engineers and managers.",
   "pres": false
  }
 },
 "Epic Systems": {
  "f": "code",
  "d": 60,
  "p": true,
  "t": "Logic and math|Coding|Software knowledge",
  "n": "After long logic, math and coding tests, a long interview day of back to back sessions with coding problems and general software questions. Keep the pace brisk.",
  "src": "Candidate reports (52 software developer intern reports on Glassdoor) describe online tests with logic, math and coding, then a day of about six back to back video sessions with coding and software questions.",
  "ng": {
   "f": "code",
   "d": 60,
   "src": "Full time reports describe the same tests and long interview day.",
   "pres": false
  }
 },
 "Rockwell Automation": {
  "f": "beh",
  "d": 45,
  "p": true,
  "t": "Teamwork|Handling challenges|Company research",
  "n": "Mostly behavioral with little technical content: teamwork, handling challenges, introducing yourself and what you know about Rockwell.",
  "src": "Candidate reports (21 intern reports on Glassdoor) describe a short phone screen, then one or two 30 to 60 minute interviews with managers or panels, mostly behavioral.",
  "ng": {
   "f": "beh-lean",
   "d": 45,
   "src": "New grad reports add some automation and controls questions.",
   "pres": false
  }
 },
 "Emerson": {
  "f": "beh",
  "d": 30,
  "p": false,
  "t": "Education|Projects|Motivation",
  "n": "Behavioral rounds about education, projects and motivation, sometimes after a short aptitude check.",
  "src": "Candidate reports (32 intern reports on Glassdoor) describe up to three behavioral rounds and sometimes an aptitude test.",
  "ng": {
   "f": "beh-lean",
   "d": 45,
   "src": "Graduate program reports add some technical questions.",
   "pres": false
  }
 },
 "Salesforce": {
  "f": "mixed",
  "d": 45,
  "p": false,
  "t": "Coding|Resume deep dive|Behavioral",
  "n": "A 45 minute coding interview at a medium level plus a resume deep dive and behavioral questions with a hiring manager.",
  "src": "Candidate reports (52 software intern reports on Glassdoor) describe a coding test, then a 45 minute coding interview and a 30 to 45 minute behavioral and resume interview.",
  "ng": {
   "f": "mixed",
   "d": 45,
   "src": "New grad reports describe more coding rounds.",
   "pres": false
  }
 },
 "Bloomberg": {
  "f": "code",
  "d": 60,
  "p": false,
  "t": "AI assisted coding|System design|Testing",
  "n": "Coding on a small existing codebase: read a spec, use the tests, and extend it, with AI help allowed in recent reports. Later rounds add system design and a hiring manager chat.",
  "src": "Candidate reports (97 software intern reports on Glassdoor) describe AI assisted live coding rounds on a codebase with a spec and tests, then system design and a manager round.",
  "ng": {
   "f": "code",
   "d": 60,
   "src": "New grad reports describe several coding and system design rounds.",
   "pres": false
  }
 },
 "3M": {
  "f": "beh",
  "d": 30,
  "p": false,
  "t": "Experience|Goals|Why 3M",
  "n": "One friendly interview with a hiring manager about experience, goals, skills and why 3M. Little technical content.",
  "src": "Candidate reports (45 intern reports on Glassdoor) describe a single friendly interview with a hiring manager about experience, skills and goals.",
  "ng": {
   "f": "beh-lean",
   "d": 45,
   "src": "New grad reports add some technical questions on the role.",
   "pres": false
  }
 },
 "Uber": {
  "f": "code",
  "d": 45,
  "p": false,
  "t": "Arrays and recursion|Object oriented design|Trees",
  "n": "Coding rounds with a data structure problem and an object oriented design problem, such as tracking visitors and times, plus a short behavioral question.",
  "src": "Candidate reports (29 software intern reports on Glassdoor) describe an online test, then two coding interviews with data structure and object oriented design problems.",
  "ng": {
   "f": "code",
   "d": 60,
   "src": "New grad reports add system design.",
   "pres": false
  }
 },
 "Stellantis": {
  "f": "beh",
  "d": 30,
  "p": true,
  "t": "STAR stories|Teamwork|Interest in cars",
  "n": "STAR behavioral questions with two interviewers, sometimes recruiters, sometimes after an automated video round.",
  "src": "Only a few candidate reports (7 engineering intern reports on Glassdoor) describe a video interview with two people asking STAR behavioral questions.",
  "ng": {
   "f": "beh",
   "d": 45,
   "src": "Engineering program reports also describe behavioral interviews.",
   "pres": false
  }
 },
 "KLA": {
  "f": "mixed",
  "d": 30,
  "p": false,
  "t": "Coding|Software concepts|Resume",
  "n": "A coding problem plus general software concept questions and a resume walkthrough; some teams ask deep language questions.",
  "src": "Only a few candidate reports (8 intern reports on Glassdoor) describe a 30 minute interview with a team member, a coding test, and questions on software concepts and the resume.",
  "ng": {
   "f": "mixed",
   "d": 45,
   "src": "Full time reports describe two technical rounds.",
   "pres": false
  }
 },
 "IBM": {
  "f": "mixed",
  "d": 45,
  "p": false,
  "t": "Coding basics|Debugging|Resume",
  "n": "One interview of about 45 minutes after a coding test: easy to medium coding or debugging questions, Python basics, plus resume and behavioral questions. Some teams stay mostly behavioral.",
  "src": "Candidate reports (148 software intern reports on Glassdoor) describe an online coding test, then one interview of about 45 minutes mixing coding basics with resume and behavioral questions.",
  "ng": {
   "f": "mixed",
   "d": 45,
   "src": "New grad reports describe a similar test plus one or two interviews.",
   "pres": false
  }
 },
 "Joby Aviation": {
  "f": "proj",
  "d": 45,
  "p": true,
  "t": "Past projects|Why Joby|Role technical",
  "n": "Detailed questions on past experience and projects, why Joby, and some technical questions for the role. Interviewers help if you get stuck. Some tracks end with a large panel.",
  "src": "Only a few candidate reports (3 intern reports on Glassdoor) describe an HR screen, then team interviews digging into projects with some technical questions, sometimes a large panel.",
  "ng": {
   "f": "proj",
   "d": 60,
   "src": "Full time reports describe several rounds and a panel.",
   "pres": true
  }
 },
 "Zoox": {
  "f": "proj",
  "d": 45,
  "p": false,
  "t": "Project presentation|Programming basics|System design",
  "n": "Present a project you built, then technical rounds with the team: programming basics, some system design or hardware design for the role, and why Zoox.",
  "src": "Only a few candidate reports (3 intern reports on Glassdoor) describe phone screens, a project presentation and technical rounds with different teams.",
  "ng": {
   "f": "proj",
   "d": 60,
   "src": "Full time reports describe a presentation and several technical rounds.",
   "pres": true
  }
 },
 "Otis": {
  "f": "beh",
  "d": 45,
  "p": false,
  "t": "Resume experience|Coursework|Teamwork",
  "n": "Behavioral and situational questions with a manager: resume experience, coursework, teamwork and why this role. Little technical content.",
  "src": "Candidate reports (13 intern reports on Glassdoor) describe a phone screen and a 30 to 45 minute manager interview with behavioral and situational questions.",
  "ng": {
   "f": "beh-lean",
   "d": 45,
   "src": "New grad program reports add some technical questions.",
   "pres": false
  }
 },
 "Trane Technologies": {
  "f": "beh",
  "d": 45,
  "p": true,
  "t": "Projects|Challenging situations|Leadership and clubs",
  "n": "Mostly behavioral: resume projects, challenging situations, leadership and club experience, even hobbies. Sometimes a panel of about five team members.",
  "src": "Candidate reports (7 engineering intern reports on Glassdoor) describe one to three mostly behavioral rounds, sometimes ending with a team panel, and no technical questions.",
  "ng": {
   "f": "beh",
   "d": 45,
   "src": "New grad reports also describe behavioral panels.",
   "pres": false
  }
 },
 "Broadcom": {
  "f": "tech",
  "d": 45,
  "p": false,
  "t": "Data structures|Java basics|Resume",
  "n": "Mostly technical rounds: data structures such as linked lists, sorting and arrays, language basics, and questions on the resume, plus a short HR chat.",
  "src": "Candidate reports (77 intern reports on Glassdoor) describe two to four rounds, mostly technical on data structures, language basics and the resume, plus an HR screen.",
  "ng": {
   "f": "tech",
   "d": 60,
   "src": "Full time reports describe several technical rounds.",
   "pres": false
  }
 },
 "Carrier": {
  "f": "mixed",
  "d": 30,
  "p": false,
  "t": "Project deep dive|Technical basics|Logic puzzles",
  "n": "Friendly mix: a deep dive into your projects and CV, a few technical basics for the role and a logic puzzle, plus fit questions.",
  "src": "Candidate reports (15 intern reports on Glassdoor) describe a phone screen and a one on one interview mixing project questions, technical basics and logic puzzles.",
  "ng": {
   "f": "mixed",
   "d": 45,
   "src": "New grad reports describe a similar mix.",
   "pres": false
  }
 },
 "Jacobs": {
  "f": "beh-lean",
  "d": 30,
  "p": true,
  "t": "Personality and fit|Engineering basics|Teamwork",
  "n": "Mostly about personality and fit in a relaxed panel, though some teams ask a lot of technical questions and run long. Prepare both.",
  "src": "Only a few candidate reports (3 engineering intern reports on Glassdoor) describe approachable interviews focused on personality, with one team asking many technical questions for about an hour.",
  "ng": {
   "f": "beh-lean",
   "d": 45,
   "src": "Full time reports describe a team interview mixing behavioral and technical questions.",
   "pres": false
  }
 },
 "The Boring Company": {
  "f": "tech",
  "d": 45,
  "p": false,
  "t": "Beam bending|Gears and torque|Thermal expansion",
  "n": "Mechanical fundamentals and project work: beam stresses under load, gear ratios with speed and torque, thermal expansion of different metals, load sharing in composite parts. A short intro, then mostly technical.",
  "src": "Only a few candidate reports (6 mechanical intern reports on Glassdoor) describe two rounds focused on mechanical fundamentals like beam bending and on past projects, after a short intro.",
  "ng": {
   "f": "tech",
   "d": 45,
   "src": "Full time reports describe similar fundamentals with project deep dives.",
   "pres": false
  }
 },
 "Adobe": {
  "f": "mixed",
  "d": 45,
  "p": true,
  "t": "Coding|Personal projects|Use of AI",
  "n": "After a coding test, one coding interview at about a medium level, then a behavioral panel with two engineers about personal projects and how you use AI tools.",
  "src": "Candidate reports (31 software intern reports on Glassdoor) describe a coding test, one technical interview and a behavioral panel interview.",
  "ng": {
   "f": "mixed",
   "d": 45,
   "src": "New grad reports describe more coding rounds.",
   "pres": false
  }
 },
 "Eaton": {
  "f": "beh-lean",
  "d": 30,
  "p": false,
  "t": "Resume projects|Domain questions|Behavioral",
  "n": "A short HR screen, then a 30 minute interview with a hiring manager or senior engineers, mostly behavioral with domain and resume questions; software roles add data structure problems.",
  "src": "Candidate reports (68 intern reports on Glassdoor) describe a short HR screen and a 30 minute interview, mostly behavioral with resume and domain questions.",
  "ng": {
   "f": "beh-lean",
   "d": 45,
   "src": "Leadership program reports add some technical questions.",
   "pres": false
  }
 },
 "Bosch": {
  "f": "beh-lean",
  "d": 45,
  "p": true,
  "t": "Interests|Past experience|Role specific work",
  "n": "One main round with a couple of team members: mostly behavioral about interests and past work, with some discussion of past technical work related to the role.",
  "src": "Candidate reports (50 intern reports on Glassdoor) describe an HR screen and one main team interview, mostly behavioral with discussion of past work.",
  "ng": {
   "f": "mixed",
   "d": 45,
   "src": "New grad reports add more technical questions.",
   "pres": false
  }
 },
 "Synopsys": {
  "f": "tech",
  "d": 45,
  "p": false,
  "t": "C and C++|Linux|Digital logic",
  "n": "A non technical first round, then a technical round deep into projects: C and C++, data structures, Linux commands and digital logic for chip roles.",
  "src": "Candidate reports (61 intern reports on Glassdoor) describe an HR screen with some resume questions, then a technical round on projects, C and C++, Linux and digital logic.",
  "ng": {
   "f": "tech",
   "d": 60,
   "src": "New grad reports describe several technical rounds.",
   "pres": false
  }
 },
 "Relativity Space": {
  "f": "mixed",
  "d": 30,
  "p": false,
  "t": "Team specific engineering|Behavioral|Problem walkthrough",
  "n": "Two short calls, one with an engineer and one with the manager: a couple of behavioral questions and focused technical questions on the kind of engineering the team does. Ask for specifics and draw things out.",
  "src": "Only a few candidate reports (6 intern reports on Glassdoor) describe a 30 minute call with an engineer and a 30 minute call with the manager, mixing behavioral questions with team specific technical ones.",
  "ng": {
   "f": "tech",
   "d": 45,
   "src": "Full time reports describe more technical rounds.",
   "pres": false
  }
 },
 "Palantir": {
  "f": "code",
  "d": 45,
  "p": false,
  "t": "Coding|Breaking down a problem|Learning a new system",
  "n": "After a recruiter chat about genuine interest, a coding interview, then a round on breaking down an open ended problem and learning something new on the spot, plus discussion of a past project.",
  "src": "Candidate reports (42 software intern reports on Glassdoor) describe a recruiter screen, a coding test, a 45 minute coding interview, then problem breakdown and learning rounds.",
  "ng": {
   "f": "code",
   "d": 60,
   "src": "New grad reports describe the same coding plus problem breakdown rounds.",
   "pres": false
  }
 },
 "Lam Research": {
  "f": "beh",
  "d": 45,
  "p": false,
  "t": "Internship project|Your experience|Questions for them",
  "n": "Conversational, often an hour with the hiring manager: company overview, the internship project, your experience, then your questions. Little technical testing.",
  "src": "Candidate reports (13 intern reports on Glassdoor) describe one conversational interview with the hiring manager about the project and your experience.",
  "ng": {
   "f": "beh-lean",
   "d": 45,
   "src": "Full time reports add technical questions on the role.",
   "pres": false
  }
 },
 "Waymo": {
  "f": "mixed",
  "d": 45,
  "p": false,
  "t": "Coding|Machine learning|Projects",
  "n": "A coding test, then rounds mixing coding with machine learning or role questions, and discussion of your projects and skills.",
  "src": "Only a few candidate reports (5 intern reports on Glassdoor) describe a coding test and up to three rounds mixing coding, machine learning and project questions.",
  "ng": {
   "f": "code",
   "d": 60,
   "src": "Full time reports describe several coding and design rounds.",
   "pres": false
  }
 },
 "Stripe": {
  "f": "code",
  "d": 45,
  "p": false,
  "t": "Parsing data|Hash maps|Multi part practical coding",
  "n": "Practical coding, not puzzle style: a multi part problem like parsing a data format with hash maps, building on each part. Some rounds allow AI help or ask you to integrate with an existing system.",
  "src": "Candidate reports (34 software intern reports on Glassdoor) describe an online test and 45 minute practical coding rounds, often parsing data, with an integration round.",
  "ng": {
   "f": "code",
   "d": 60,
   "src": "New grad reports describe the same practical coding plus integration and bug fixing rounds.",
   "pres": false
  }
 },
 "Cadence": {
  "f": "tech",
  "d": 30,
  "p": false,
  "t": "Digital electronics|Timing analysis|Object oriented design",
  "n": "Mostly technical: digital electronics and timing for chip roles, or core programming and object oriented design for software roles. Some teams ask for a 10 minute project presentation.",
  "src": "Candidate reports (65 intern reports on Glassdoor) describe a short screen and one or two technical interviews on digital design or programming, sometimes with a short presentation.",
  "ng": {
   "f": "tech",
   "d": 45,
   "src": "New grad reports describe two technical rounds and an HR chat.",
   "pres": false
  }
 },
 "Johnson Controls": {
  "f": "beh",
  "d": 30,
  "p": false,
  "t": "Who you are|What you would contribute|Teamwork",
  "n": "Friendly and behavioral: who you are, what you could contribute, teamwork. A recruiter round then a hiring manager round.",
  "src": "Candidate reports (28 intern reports on Glassdoor) describe a recruiter call and a hiring manager interview, both mostly behavioral.",
  "ng": {
   "f": "beh-lean",
   "d": 45,
   "src": "Graduate program reports add some technical questions.",
   "pres": false
  }
 },
 "GE Vernova": {
  "f": "beh",
  "d": 30,
  "p": false,
  "t": "Leadership|Teamwork|Interest in energy",
  "n": "Mostly behavioral: leadership, working in a team, spotting and reducing failures, what you know about the business (wind, gas, grid) and your studies.",
  "src": "Only a few candidate reports (8 engineering intern reports on Glassdoor) describe a manager interview that is mostly behavioral with questions about the business and your studies.",
  "ng": {
   "f": "beh-lean",
   "d": 45,
   "src": "Edison program reports add technical questions.",
   "pres": false
  }
 },
 "Marvell": {
  "f": "mixed",
  "d": 45,
  "p": false,
  "t": "Resume and internships|Digital logic|Computer architecture",
  "n": "A first round on your resume and past internships, then a technical round on digital logic, computer architecture or the team's specialty.",
  "src": "Candidate reports (20 intern reports on Glassdoor) describe two rounds: one on background and resume, then a very technical round on digital logic and architecture.",
  "ng": {
   "f": "tech",
   "d": 45,
   "src": "Full time reports describe several technical rounds.",
   "pres": false
  }
 },
 "Oracle": {
  "f": "mixed",
  "d": 60,
  "p": false,
  "t": "Projects walkthrough|Coding|Resume",
  "n": "A behavioral round walking through your projects, then live coding at an easy to medium level, sometimes with an architect discussing your resume.",
  "src": "Candidate reports (41 software intern reports on Glassdoor) describe a phone screen, then rounds mixing behavioral project walkthroughs with live coding.",
  "ng": {
   "f": "mixed",
   "d": 60,
   "src": "New grad reports describe a similar mix over a Superday.",
   "pres": false
  }
 },
 "Corning": {
  "f": "beh",
  "d": 30,
  "p": false,
  "t": "Resume walkthrough|Past internships|Why Corning",
  "n": "Relaxed and behavioral: walk through your resume, projects and past internships, and why Corning.",
  "src": "Candidate reports (29 intern reports on Glassdoor) describe a phone interview and one or two video calls with the department, walking through the resume with behavioral questions.",
  "ng": {
   "f": "beh-lean",
   "d": 45,
   "src": "Rotation program reports add some technical questions.",
   "pres": false
  }
 },
 "Databricks": {
  "f": "code",
  "d": 60,
  "p": false,
  "t": "Object oriented coding|AI assisted coding|Past experience",
  "n": "After a short recruiter chat about past internships, back to back technical rounds: an object oriented coding problem and an AI assisted coding exercise, plus a behavioral round.",
  "src": "Candidate reports (35 software intern reports on Glassdoor) describe a short recruiter call, then back to back technical rounds with object oriented and AI assisted coding, and a behavioral round.",
  "ng": {
   "f": "code",
   "d": 60,
   "src": "New grad reports add system design.",
   "pres": false
  }
 },
 "LinkedIn": {
  "f": "mixed",
  "d": 60,
  "p": false,
  "t": "Coding|Dry running code|Behavioral",
  "n": "An hour of coding with two medium problems where you dry run your code by hand, and an hour of behavioral with the hiring manager.",
  "src": "Candidate reports (40 software intern reports on Glassdoor) describe a coding test, a recruiter call, then one hour technical and one hour behavioral interviews back to back.",
  "ng": {
   "f": "code",
   "d": 60,
   "src": "New grad reports add more coding and a design round.",
   "pres": false
  }
 },
 "Airbnb": {
  "f": "code",
  "d": 60,
  "p": false,
  "t": "Coding exercises|Culture fit|Practical problems",
  "n": "Practical coding exercises over two rounds, then a separate culture fit round about values and working with others.",
  "src": "Only a few candidate reports (2 software intern reports on Glassdoor) describe an online test, two coding exercise rounds and a culture fit round.",
  "ng": {
   "f": "code",
   "d": 60,
   "src": "Full time reports describe coding, design and two culture rounds.",
   "pres": false
  }
 },
 "DoorDash": {
  "f": "code",
  "d": 60,
  "p": false,
  "t": "Algorithms|Working in a codebase|Behavioral",
  "n": "An hour of algorithm coding, an hour working inside an existing codebase (often class based), then a 30 minute STAR behavioral with an engineering manager.",
  "src": "Candidate reports (13 software intern reports on Glassdoor) describe a one hour coding round, a one hour codebase round and a 30 minute behavioral round.",
  "ng": {
   "f": "code",
   "d": 60,
   "src": "New grad reports add system design.",
   "pres": false
  }
 },
 "Snowflake": {
  "f": "code",
  "d": 45,
  "p": false,
  "t": "Algorithms|Light system design|Behavioral",
  "n": "Two back to back technical interviews, one with a junior and one with a senior engineer: algorithm coding and easy to medium design questions, then a manager chat.",
  "src": "Candidate reports (24 software intern reports on Glassdoor) describe a coding test, a recruiter call, two technical interviews and manager rounds.",
  "ng": {
   "f": "code",
   "d": 60,
   "src": "New grad reports describe several coding and design rounds.",
   "pres": false
  }
 },
 "Intuit": {
  "f": "mixed",
  "d": 60,
  "p": false,
  "t": "Project deep dive|Coding|Values and STAR stories",
  "n": "A technical round on your own project with follow ups and one medium coding problem, plus a behavioral round on Intuit's values and STAR stories about roadblocks and failures.",
  "src": "Candidate reports (29 software intern reports on Glassdoor) describe a project plus coding round and a behavioral round on values, sometimes after a logic quiz.",
  "ng": {
   "f": "mixed",
   "d": 60,
   "src": "New grad reports describe a similar mix with a longer coding challenge.",
   "pres": false
  }
 },
 "Capital One": {
  "f": "mixed",
  "d": 60,
  "p": false,
  "t": "Technical case study|Coding a class|Behavioral",
  "n": "A Power Day of three one hour interviews: a technical case study, a coding interview such as implementing a class with a hash map, and a behavioral interview.",
  "src": "Candidate reports (12 technology intern reports on Glassdoor) describe a coding test, then a Power Day of three hour long interviews: technical case, coding and behavioral.",
  "ng": {
   "f": "mixed",
   "d": 60,
   "src": "New grad Power Day reports describe the same three parts.",
   "pres": false
  }
 },
 "Palo Alto Networks": {
  "f": "code",
  "d": 45,
  "p": false,
  "t": "Data structures|Networking basics|Scripting",
  "n": "A behavioral screen, then technical rounds on data structures and algorithms; some teams ask networking basics and scripting and drill into one topic in depth.",
  "src": "Only a few candidate reports (2 software intern reports on Glassdoor) describe a behavioral screen, then two or three coding or networking rounds.",
  "ng": {
   "f": "code",
   "d": 60,
   "src": "New grad reports describe several coding rounds.",
   "pres": false
  }
 },
 "NXP": {
  "f": "mixed",
  "d": 45,
  "p": false,
  "t": "Core concepts|Problem solving|The company and role",
  "n": "An HR round then a hiring manager round: know the company and role, then technical questions that start with basics and move to harder core concepts.",
  "src": "Candidate reports (40 intern reports on Glassdoor) describe an HR round and a hiring manager round, with technical questions on core concepts for the role.",
  "ng": {
   "f": "mixed",
   "d": 45,
   "src": "Full time reports describe more technical rounds.",
   "pres": false
  }
 },
 "BAE Systems": {
  "f": "beh-lean",
  "d": 45,
  "p": false,
  "t": "Background|Engineering practices|Basic technical questions",
  "n": "A recruiter call, then a one on one about background, school and work experience, with a few basic technical questions at about second year level.",
  "src": "Candidate reports (23 BAE Systems USA intern reports on Glassdoor) describe a recruiter call and one or two interviews about background with a few basic technical questions.",
  "ng": {
   "f": "beh-lean",
   "d": 45,
   "src": "New grad reports add more role technical questions.",
   "pres": false
  }
 },
 "General Atomics": {
  "f": "mixed",
  "d": 60,
  "p": false,
  "t": "School and work projects|C and C++ pointers|Personality",
  "n": "Talks about school work, past experience and hobbies; technical teams ask C and C++ memory and pointer questions, sometimes several scientists in turn.",
  "src": "Candidate reports (23 intern reports on Glassdoor) describe a hiring manager conversation about school and past work, with technical rounds on C and C++ for some teams.",
  "ng": {
   "f": "mixed",
   "d": 60,
   "src": "Full time reports describe several technical interviews.",
   "pres": false
  }
 },
 "ExxonMobil": {
  "f": "beh",
  "d": 45,
  "p": true,
  "t": "STAR stories|Teamwork|Leadership",
  "n": "Behavioral STAR interviews, often two engineers on campus after a career fair, sometimes a second phone round. Pointed questions about past actions.",
  "src": "Candidate reports (19 engineering intern reports on Glassdoor) describe on campus interviews with two engineers that were fully behavioral with STAR questions.",
  "ng": {
   "f": "beh",
   "d": 45,
   "src": "Full time reports also describe behavioral interviews.",
   "pres": false
  }
 },
 "Microchip": {
  "f": "tech",
  "d": 60,
  "p": false,
  "t": "Digital design and FSMs|C and C++ basics|Embedded systems and scripting",
  "n": "Mostly technical. Interviews are team matched, so ask what the candidate built and drill into it. Cover digital logic, a small state machine, and C or C++ fundamentals like pointers and classes. Add one or two light behavioral questions at the end.",
  "src": "Only a few candidate reports (23 on Glassdoor). They describe team matching with several short interviews, mostly technical: digital design, state machines, some Verilog, and C or C++ basics, with a short HR part."
 },
 "Leidos": {
  "f": "beh-lean",
  "d": 45,
  "p": false,
  "t": "Behavioral and motivation|Resume projects|Career goals",
  "n": "A panel style interview. Start with behavioral and motivation questions, then ask the candidate to walk through one or two resume projects at a moderate technical depth. Ask where they see their career going.",
  "src": "Only a few candidate reports (4 on Glassdoor). They describe a virtual panel with simple behavioral questions, a walk through of resume projects, and questions about career goals."
 },
 "Chevron": {
  "f": "beh",
  "d": 30,
  "p": false,
  "t": "STAR behavioral|Teamwork and safety|Why Chevron",
  "n": "Purely behavioral in the situation, action, result format. Ask about teamwork, a hard challenge, a time they put safety first, and why energy and Chevron. Push for specific actions and results. No technical questions.",
  "src": "Only a few candidate reports (5 on Glassdoor). They describe short one on one or two person interviews, often from career fairs, made of behavioral questions in the situation, action, result format."
 },
 "Bechtel": {
  "f": "beh-lean",
  "d": 45,
  "p": false,
  "t": "Behavioral and goals|Technical projects|Core engineering basics",
  "n": "Mostly behavioral. Ask about goals and how the candidate overcame a challenge, then ask about a technical project. Add one or two simple core engineering questions from their major, like statics or fluids basics.",
  "src": "Only a few candidate reports (21 on Glassdoor). They describe mostly behavioral interviews about goals and challenges, questions on technical projects, and some simple core subject questions."
 },
 "Abbott": {
  "f": "beh",
  "d": 30,
  "p": false,
  "t": "Tell me about yourself|Resume walk through|Why Abbott and healthcare",
  "n": "Light and behavioral. Ask the candidate to introduce themselves and talk through their resume, then ask why Abbott and healthcare. Keep technical questions out unless they bring up a project, then ask one follow up.",
  "src": "Candidate reports (77 on Glassdoor) describe friendly interviews that are not very technical: tell me about yourself, a resume walk through, and fit with the role. A few roles add a short case or a technical expert round."
 },
 "GE HealthCare": {
  "f": "mixed",
  "d": 45,
  "p": false,
  "t": "Resume project deep dive|Technical basics for the role|Behavioral fit",
  "n": "Start from a resume project and dive deep, then ask basics for the role, such as coding fundamentals for software or core engineering for hardware. Finish with a few behavioral questions about fit with the job.",
  "src": "Candidate reports (73 on Glassdoor) describe a screen and a hiring manager round. Interviewers start from projects, go to basics, then dive deep. Some software roles add a short coding test and a recorded interview."
 },
 "Lyft": {
  "f": "code",
  "d": 45,
  "p": false,
  "t": "Practical coding task|Computer science fundamentals|Domain round for the team",
  "n": "A practical coding interview, close to a real work task, followed by computer science fundamentals. If the candidate names a domain like mobile or backend, add a short domain question. Keep behavioral questions to one at the end.",
  "src": "Only a few candidate reports (22 on Glassdoor). They describe an online assessment, a project style coding task, a general technical round and a domain specific technical round."
 },
 "Instacart": {
  "f": "code",
  "d": 60,
  "p": false,
  "t": "Long coding session|Behavioral|Light system design",
  "n": "A long coding session with one practical problem that grows in parts, then a short behavioral section. For stronger candidates add a light system design question. Expect clean, working code, not only an idea.",
  "src": "Candidate reports (39 on Glassdoor) describe long rounds: one or two coding sessions of an hour or more, a behavioral round, and an easier system design round."
 },
 "PayPal": {
  "f": "code",
  "d": 45,
  "p": false,
  "t": "Data structures and algorithms|Resume projects|Behavioral",
  "n": "Mostly coding at an easy to medium level, with data structures and algorithms. Start with a short talk about a resume project, then give one or two problems, and end with a behavioral question.",
  "src": "Candidate reports (34 on Glassdoor) describe an easy online assessment, a recruiter screen, then two technical rounds with easy to medium coding problems and a talk about past projects."
 },
 "Visa": {
  "f": "mixed",
  "d": 30,
  "p": false,
  "t": "Motivation and competency|Quick coding and data structures|Language and web basics",
  "n": "A short interview. Open with why Visa and a competency question, then give one quick coding task like building a basic data structure. Add theory questions on their main language, APIs or web basics, and ask about one project.",
  "src": "Candidate reports (149 on Glassdoor) describe short interviews of about 30 minutes: motivation and competency questions, a quick coding task, basic data structure work, and theory on languages and web technology."
 },
 "Robinhood": {
  "f": "mixed",
  "d": 60,
  "p": false,
  "t": "Algorithm problem|Project discussion|Behavioral",
  "n": "One longer final style interview. Discuss a project in depth, give one algorithm problem, then ask behavioral questions. Keep the pace steady and ask why they made each choice.",
  "src": "Candidate reports (37 on Glassdoor) describe an online assessment, a recruiter call, then a final round of about an hour and a half with a project talk, an algorithm problem and behavioral questions."
 },
 "Coinbase": {
  "f": "beh-lean",
  "d": 30,
  "p": false,
  "t": "Hiring manager questions|Team fit|Why crypto and Coinbase",
  "n": "Mostly behavioral, after a reasoning test the candidate already took. Ask hiring manager style questions about past work and ownership, then why crypto and Coinbase. Ask one follow up on a technical project if they bring it up.",
  "src": "Only a few candidate reports (8 on Glassdoor) for general intern roles. They describe a cognitive test, a short recruiter screen, then 30 minute hiring manager and team interviews. Software roles likely add coding."
 },
 "Pinterest": {
  "f": "code",
  "d": 45,
  "p": false,
  "t": "Warm up coding problem|Harder algorithm problem|Graphs and dynamic programming",
  "n": "A pure coding interview. Start with a short warm up problem, then a harder one that can involve graphs, search or dynamic programming. Ask for a working solution first, then improvements. Keep behavioral questions very short.",
  "src": "Candidate reports (32 on Glassdoor) describe a timed coding assessment, a recruiter call, then a technical interview with a warm up question and a harder algorithm problem."
 },
 "Snap": {
  "f": "code",
  "d": 45,
  "p": false,
  "t": "Short behavioral intro|Graph problems with search|Backtracking",
  "n": "Start with about ten minutes of behavioral questions, then a coding problem, often a grid or graph problem solved with depth first search or backtracking. Expect a follow up that changes the problem.",
  "src": "Only a few candidate reports (23 on Glassdoor). They describe two back to back 45 minute interviews that open with brief behavioral questions, then mostly graph problems with depth first search and backtracking."
 },
 "Spotify": {
  "f": "mixed",
  "d": 45,
  "p": false,
  "t": "Coding and data structures|System design basics|Culture and values",
  "n": "Split the time between coding with data structures and a short system design basics question. End with culture and values questions about teamwork and how the candidate learns.",
  "src": "Only a few candidate reports (10 on Glassdoor). They describe an online coding test, then two team interviews: one on coding and data structures or system design basics, one on culture and values."
 },
 "Roblox": {
  "f": "mixed",
  "d": 45,
  "p": false,
  "t": "Problem solving puzzles|Coding|Behavioral and work scenarios",
  "n": "Open with a behavioral question and a work scenario, then a coding problem. Add a short logic puzzle and ask the candidate to explain their thinking out loud, since problem solving is weighed heavily.",
  "src": "Candidate reports (61 on Glassdoor) describe a long online assessment with coding, problem solving games and work scenarios, then one day of interviews: behavioral first, then technical."
 },
 "Datadog": {
  "f": "code",
  "d": 45,
  "p": false,
  "t": "Medium coding problems|Reading an unfamiliar codebase|Why Datadog",
  "n": "Mostly coding at a medium level. Include a task where the candidate reads and extends a small piece of existing code, then ask why Datadog and what they want to build.",
  "src": "Only a few candidate reports (21 on Glassdoor). They describe a timed test with two medium problems, a recruiter screen asking why Datadog, and a technical round that can include exploring an existing codebase."
 },
 "TSMC": {
  "f": "proj",
  "d": 30,
  "p": false,
  "t": "Resume deep dive|Lab and equipment experience|Process engineering basics",
  "n": "A short technical talk with a manager about the resume. Pick one engineering or lab project and dig deep: what equipment they used, how it works, what went wrong and how they fixed it. Add a semiconductor process basics question. No behavioral questions.",
  "src": "Only a few candidate reports (29 on Glassdoor). They describe one 30 minute round with a manager that is a deep dive into resume and engineering experience, often with no behavioral questions."
 },
 "ASML": {
  "f": "mixed",
  "d": 45,
  "p": false,
  "t": "General questions|Technical questions for the role|Hiring manager fit",
  "n": "Mix general motivation questions with technical questions tied to the role, such as optics, mechatronics, control or software. Ask how a project worked in detail and how they would test it. End with why ASML.",
  "src": "Candidate reports (47 on Glassdoor) describe a recorded screen or a call, then one or two rounds with the hiring manager and group lead that mix general and technical questions."
 },
 "Arm": {
  "f": "mixed",
  "d": 45,
  "p": false,
  "t": "Computer architecture and C|Problem solving explained clearly|Behavioral",
  "n": "Mix technical and behavioral. Ask about computer architecture, caches or pipelines for hardware roles and C or C++ for software roles. Push the candidate to explain each step clearly. Add one or two behavioral questions.",
  "src": "Candidate reports (76 on Glassdoor) describe a recorded assessment with some behavioral and technical questions, then a team interview with engineers that mixes technical and behavioral questions and expects clear explanations."
 },
 "Halliburton": {
  "f": "proj",
  "d": 30,
  "p": false,
  "t": "Present a project|Oil and gas basics|Reasoning and HR questions",
  "n": "Ask the candidate to present one project and answer follow ups like how they would improve it. Add a few petroleum or mechanical basics, such as flow through porous rock or well completion. Keep it short with a couple of HR questions.",
  "src": "Candidate reports (54 on Glassdoor) describe short interviews where candidates present a project, basic oil and gas technical questions, and in some regions a written test of English, mechanics and reasoning."
 },
 "Intuitive": {
  "f": "beh-lean",
  "d": 45,
  "p": false,
  "t": "Resume walk through|Conflict and teamwork|Quality and process basics",
  "n": "Mostly behavioral and personal. Walk through the resume, ask about a disagreement with a peer, and what the candidate values. Add a quality or process question such as root cause analysis or improvement methods.",
  "src": "Only a few candidate reports (14 on Glassdoor). They describe a recruiter screen then several calls with the hiring manager and team, focused on character and resume, with some process and quality questions."
 },
 "Johnson & Johnson MedTech": {
  "f": "beh",
  "d": 30,
  "p": false,
  "t": "Teamwork and conflict|Problem solving stories|Why healthcare",
  "n": "Fully behavioral. Ask about teamwork, conflict, solving a hard problem and why medical devices. Keep answers to about two minutes each, since the first round is often recorded.",
  "src": "Only a few candidate reports (22 on Glassdoor for engineering co-ops). They describe a recorded video interview with three questions, then a call with the team that is all behavioral."
 },
 "Seagate": {
  "f": "proj",
  "d": 45,
  "p": false,
  "t": "Project presentation|Know your own work deeply|Role fit",
  "n": "Ask the candidate to present a project they did and run through it in detail. Probe whether they truly understand every part, such as why a design choice was made and what the data showed. Finish with a couple of fit questions.",
  "src": "Candidate reports (46 on Glassdoor) describe a short recruiter screen, then a technical interview where candidates present projects they have done and must know them well."
 },
 "Baker Hughes": {
  "f": "beh-lean",
  "d": 30,
  "p": false,
  "t": "Tell me about yourself|University project walk through|Experience and fit",
  "n": "Start with background and motivation, then ask the candidate to describe a university project from their resume in some technical detail. Keep it friendly and focused on experience and fit for the role.",
  "src": "Candidate reports (109 on Glassdoor) describe friendly interviews with hiring managers about background and experience, often asking the candidate to describe a university project from their resume."
 },
 "Edwards Lifesciences": {
  "f": "beh",
  "d": 30,
  "p": false,
  "t": "Conflict resolution|Resume questions|Teamwork",
  "n": "A 30 minute behavioral interview with managers. Ask about the resume, a conflict and how it was resolved, and teamwork. Add one light technical follow up only if they mention a relevant project.",
  "src": "Only a few candidate reports (22 on Glassdoor). They describe 30 minute interviews with one or more managers, mostly behavioral, with questions on conflict resolution and the resume."
 },
 "ServiceNow": {
  "f": "mixed",
  "d": 45,
  "p": false,
  "t": "Resume project questions|Data structures and coding|Low level design",
  "n": "Start by asking about one simple resume project in detail. Then give a data structures problem, and if time allows, a small object oriented design task such as designing the classes for a parking lot. Ask a JavaScript or core subject question if the candidate knows it.",
  "src": "Only a few candidate reports (24 on Glassdoor). They describe a recruiter screen and a technical round with resume project questions, data structures and sometimes low level design."
 },
 "Workday": {
  "f": "code",
  "d": 45,
  "p": false,
  "t": "Easy to medium coding|Talking with developers|Hiring manager chat",
  "n": "A simple technical interview with one or two easy to medium coding problems, then a short chat like a hiring manager would have about interests and fit.",
  "src": "Only a few candidate reports (9 on Glassdoor). They describe an online test with two easy to medium problems, then technical rounds with developers and a short hiring manager chat."
 },
 "Atlassian": {
  "f": "mixed",
  "d": 45,
  "p": false,
  "t": "Live coding with data structures|Values and culture|Leadership stories",
  "n": "Split the time between a live coding problem with data structures and a values round. Ask how the candidate showed ownership, worked openly with a team and put the customer first.",
  "src": "Only a few candidate reports (25 on Glassdoor). They describe an online test with three problems, a live coding round on data structures, and a culture and values round."
 },
 "Cloudflare": {
  "f": "mixed",
  "d": 45,
  "p": false,
  "t": "Resume and experience|Hands on technical problem|Networking and systems interest",
  "n": "Start like a hiring manager: resume, interests and one technical question. Then give a hands on problem tied to systems or networking, such as handling requests or caching. End with how they would fit the team.",
  "src": "Only a few candidate reports (8 on Glassdoor). They describe a hiring manager call about resume and interests with a technical question, then a hands on technical round with an engineer."
 },
 "CrowdStrike": {
  "f": "mixed",
  "d": 45,
  "p": false,
  "t": "Behavioral first round|Data structures and cloud basics|Research or presentation task",
  "n": "Open with behavioral questions. Then ask data structures and cloud or security basics, like what happens when malware runs or how a cloud network is secured. Ask them to present a short idea or research they did.",
  "src": "Only a few candidate reports (18 on Glassdoor). They describe a behavioral first round, an online test on data structures and cloud topics, and sometimes a research or presentation assignment."
 },
 "Dropbox": {
  "f": "code",
  "d": 60,
  "p": false,
  "t": "Multi level coding problem|Problem solving and algorithms|Final behavioral",
  "n": "Give one coding problem that grows in levels, where each step adds a new requirement, like building a small file system. Expect clean, working code. Finish with a short behavioral section.",
  "src": "Only a few candidate reports (13 on Glassdoor). They describe a coding test with four levels, a recruiter call, two technical interviews back to back, and a final round."
 },
 "Walmart Global Tech": {
  "f": "code",
  "d": 45,
  "p": false,
  "t": "Easy to medium coding|Quick technical trivia|Short behavioral",
  "n": "Mostly coding at an easy to medium level, often two problems in one session. Start with a few quick knowledge questions on topics the candidate picks, then code, then a very short behavioral part. Ask how they use AI tools in their work.",
  "src": "Only a few candidate reports (19 on Glassdoor). They describe a recruiter screen, a coding test, then a live interview with quick technical questions, one or two easy to medium coding problems and a short behavioral part."
 },
 "GlobalFoundries": {
  "f": "beh",
  "d": 20,
  "p": false,
  "t": "Introduce yourself|Why the company|Strengths and past projects",
  "n": "A short, friendly interview. Ask the candidate to introduce themselves, why they want to join, their strengths and weaknesses, and to describe one past project. Keep technical depth light.",
  "src": "Candidate reports (26 on Glassdoor) describe short, friendly interviews about background, motivation, strengths and past projects, with little technical depth."
 },
 "onsemi": {
  "f": "mixed",
  "d": 45,
  "p": false,
  "t": "Manager interview|Circuits and device basics|Resume projects",
  "n": "A manager style interview. Ask about resume projects, then a few electronics basics such as transistors, power devices or a simple circuit. Close with why semiconductors.",
  "src": "Only a few candidate reports (21 on Glassdoor). They describe a recruiter screen, then a manager interview or a technical assessment, with an organized and structured process."
 },
 "Booz Allen Hamilton": {
  "f": "beh-lean",
  "d": 45,
  "p": false,
  "t": "Why Booz Allen|Past projects and leadership|Light technical questions for the team",
  "n": "Mostly behavioral. Ask why Booz Allen and government work, then about past projects, leadership and internships. Add a couple of light technical questions tied to the team, such as cybersecurity or data basics.",
  "src": "Candidate reports (47 on Glassdoor) describe mostly behavioral interviews with a recruiter and team members about past projects, leadership and motivation, plus a few technical questions that depend on the team."
 },
 "NASA JPL": {
  "f": "beh-lean",
  "d": 30,
  "p": false,
  "t": "Resume experience in detail|How you would approach the project|STAR behavioral",
  "n": "Ask about resume experience in detail and how it relates to the project. Describe a short made up project and ask how they would approach it, what resources and tools they would need. Use STAR behavioral questions.",
  "src": "Candidate reports (45 on Glassdoor) describe friendly team interviews focused on resume experience, how the candidate would approach the project, and STAR style behavioral questions."
 },
 "Textron": {
  "f": "beh",
  "d": 30,
  "p": false,
  "t": "Conversational experience questions|Situational questions|What you want from the role",
  "n": "A 30 minute conversational behavioral interview, often with two managers. Ask about experience, a few situational questions and what the candidate wants from the internship. Keep technical questions out.",
  "src": "Candidate reports (41 on Glassdoor) describe a short screening call and a 30 minute behavioral interview with managers about experience and goals."
 },
 "Aptiv": {
  "f": "beh-lean",
  "d": 30,
  "p": false,
  "t": "Introduction and fit|Technology trends in cars|Behavioral with a manager",
  "n": "Mostly behavioral and conversational. Ask the candidate to introduce themselves, why Aptiv, and a few behavioral questions. Add one or two questions on car technology trends like electrification or driver assistance, or basics from their major.",
  "src": "Only a few candidate reports (12 on Glassdoor). They describe a short introduction call and a manager talk that are mostly behavioral, with some basic technical or technology trend questions in some regions."
 },
 "Magna": {
  "f": "mixed",
  "d": 45,
  "p": false,
  "t": "Behavioral and resume|Controls and estimation basics|C++ classes",
  "n": "Varies by team. Start with behavioral and resume questions, which most reports describe. For technical roles add controls basics such as PID tuning or a simple filter, and a short C++ question on classes and inheritance.",
  "src": "Only a few candidate reports (16 on Glassdoor). Most describe behavioral interviews with HR and the team. Some technical roles add controls questions and a short C++ coding check."
 },
 "PACCAR": {
  "f": "beh",
  "d": 30,
  "p": false,
  "t": "STAR behavioral|Problem solving stories|Teamwork",
  "n": "A 30 minute behavioral interview in the situation, action, result format. Ask who they are, how they solve problems and how they work on a team. No technical questions.",
  "src": "Only a few candidate reports (11 on Glassdoor). They describe one or two short rounds of behavioral questions in the situation, action, result format, often in person."
 },
 "Polaris": {
  "f": "beh",
  "d": 30,
  "p": false,
  "t": "STAR behavioral|Projects you completed|People over skills",
  "n": "Fully behavioral, in two short back to back parts with two interviewers. Ask STAR questions about projects the candidate finished, teamwork and how they handle setbacks. Keep it relaxed.",
  "src": "Only a few candidate reports (10 on Glassdoor). They describe a recruiter screen, then two 30 minute back to back interviews with two people each, all behavioral."
 },
 "Shell": {
  "f": "beh",
  "d": 30,
  "p": false,
  "t": "Recorded behavioral answers|Situational judgment|Why energy",
  "n": "Behavioral with short timed answers of about two minutes each, like a recorded screen. Add a situational question where the candidate must decide what to do in a work scenario, and ask why energy.",
  "src": "Only a few candidate reports (5 on Glassdoor). They describe online tests, a recorded video interview with about five behavioral questions, and a call with standard behavioral and situational questions."
 },
 "Fluor": {
  "f": "beh",
  "d": 45,
  "p": false,
  "t": "Personality and strengths|Company knowledge|Why Fluor",
  "n": "A friendly behavioral interview. Ask the candidate to describe their personality and strengths, what they know about the company and its projects, and why they want to work there.",
  "src": "Only a few candidate reports (3 on Glassdoor). They describe friendly, professional interviews about personality, strengths and knowledge of the company."
 },
 "Infineon": {
  "f": "tech",
  "d": 30,
  "p": false,
  "t": "Circuits and electronics fundamentals|Resume project deep dive|Hints and step by step solving",
  "n": "Mostly technical. Ask about a resume project in depth, then circuit and electronics fundamentals such as op amps, transistors or a simple analog circuit. Give hints if they get stuck and watch how they reason.",
  "src": "Candidate reports (51 on Glassdoor) describe two technical interviews of about 30 minutes on electronics fundamentals, circuits and resume projects, with friendly interviewers who give hints."
 }
};
