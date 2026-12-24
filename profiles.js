// Interview formats built from candidate reports (Glassdoor, Reddit) and the founder's own interviews. Questions are written in our own words.
window.SP_PROFILES = {
 "SpaceX": {
  "f": "tech",
  "d": 45,
  "p": false,
  "t": "Statics|Beam|Stress|Heat|Thermo|Fluids|Materials|Failure|Manufacturing",
  "n": "Straight technical from the first minute, no behavioral or HR questions. Start with a hard deep dive into one of their projects (design choices, materials, manufacturing, scaling up), then rapid-fire fundamentals and open design problems with follow-ups on every answer.",
  "src": "Candidates, including a Shearpoint user, describe a straight technical call of 30 to 45 minutes with an engineer: no behavioral questions, a hard deep dive into your projects, then rapid-fire fundamentals and open design problems (intern reports on Glassdoor).",
  "q": [
   "Steel or aluminum for the same part: how do they differ, and when would you pick each?",
   "A water tank sits on the roof of an apartment building. Which floor gets the strongest shower, and why?",
   "A part fails in testing. Walk me through, step by step, how you would isolate the cause.",
   "Pick one project on your resume and explain every design choice and number in it.",
   "If you were launch director and could send any 110-ton cargo, what would it be?",
   "How would you make a cantilever beam deflect less, and how would you raise its buckling load?|Mechanical engineering interns",
   "Rapid-fire computer science questions, then a hard coding problem you run with your own test cases.|Software engineers",
   "A beam is welded to the middle of a flat plate that must mount to a wall. How would you attach it, and what loads does the joint see?|Full-time roles"
  ],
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
    "src": "A small number of candidate reports on Glassdoor for propulsion interns. They describe two 30 minute technical interviews with propulsion engineers: a project deep dive, then fluids and thermodynamics questions, with no behavioral questions."
   }
  }
 },
 "Samsung Electronics": {
  "f": "mixed",
  "d": 30,
  "src": "Glassdoor reports for software roles describe an online coding test, then data structures and algorithms interviews (graphs, dynamic programming) plus operating system, SQL and project questions. A Shearpoint user's own interview was behavioral only.",
  "q": [
   "Tell me about yourself, your studies and your experience.",
   "Tell me about a time you faced a hard problem and how you solved it.",
   "How do you manage your time when deadlines are tight?",
   "What is the most impactful project you have worked on?",
   "What are eigenvectors?",
   "A LeetCode-medium style problem, such as scheduling meetings into the fewest rooms.|Software interns"
  ],
  "n": "Mostly technical: one data structures and algorithms problem, a few operating system or SQL questions, and a deep dive into one project. Keep a short behavioral part on background, motivation and teamwork."
 },
 "Samsung Semiconductor": {
  "f": "beh-lean",
  "d": 30,
  "p": true,
  "t": "Memory|C|Digital|Circuits",
  "src": "A Shearpoint user's Samsung interview was behavioral only. Glassdoor reports for US internships vary by team: some had only HR and manager rounds, others added resume deep dives and basics like C memory and digital logic.",
  "q": [
   "What is the difference between a struct and a union in C?",
   "Why Samsung over other companies?",
   "Describe a conflict on a team and how you resolved it.",
   "Walk me through a project on your resume.",
   "Basic electrical engineering and digital electronics questions."
  ],
  "n": "Mostly behavioral, with resume deep dives; some teams add C and digital logic basics."
 },
 "Samsung SDI": {
  "f": "beh",
  "d": 30,
  "src": "Based on a Shearpoint user's behavioral-only Samsung interview; few public reports for Samsung SDI's US roles.",
  "q": [
   "Tell me about your research.",
   "What did you get out of your previous internships?",
   "Walk me through a job or project from college in detail.|Full-time roles"
  ],
  "n": "Behavioral only."
 },
 "Lockheed Martin": {
  "f": "beh",
  "d": 30,
  "p": true,
  "src": "Candidate reports (on Glassdoor) describe behavioral questions about past experience and teamwork, sometimes situational ones, and almost no technical questions beyond which software you've used.",
  "q": [
   "Tell me about a time you disagreed with a teammate and how you handled it.",
   "Tell me about a complex problem and how you worked out a solution.",
   "Tell us about a project: what was the deliverable, and how did you get it done?",
   "Why do you want to work in defense?",
   "Tell me about a time you had to balance several commitments at once.",
   "Tell me about a time you changed your working style to fit your team.",
   "What CAD software have you used, and for what?|Mechanical engineers",
   "Tell me about a time your attention to detail solved a problem.|Mechanical engineers",
   "Questions on the specific languages and tools the team uses.|Software interns"
  ],
  "n": "Behavioral and situational questions about teamwork and past experience; maybe which software tools they've used.",
  "roles": {
   "software": {
    "label": "Software engineering interns",
    "f": "beh",
    "d": 60,
    "p": true,
    "t": "Background and experience|Teamwork and leadership|Light questions on past code",
    "n": "A relaxed hour with two interviewers who take turns, one often the manager. Ask mostly about background, school projects and teamwork. Keep technical depth light, only follow ups on code they wrote.",
    "src": "A small number of candidate reports on Glassdoor for software interns. They describe one behavioral interview of about an hour, often with the manager, about background and experience, and not very technical."
   },
   "aero": {
    "label": "Systems engineering interns",
    "f": "beh",
    "d": 30,
    "p": true,
    "t": "STAR behavioral|Situational questions|Past work experience",
    "n": "A 30 minute panel with two or three engineers. Use STAR behavioral and situational questions about past work, teamwork and handling ambiguity. Let the candidate ask about daily work at the end.",
    "src": "A small number of candidate reports on Glassdoor for systems engineering interns. They describe a virtual panel of two or three engineers asking mainly behavioral and situational questions in STAR format."
   }
  }
 },
 "Boeing": {
  "f": "beh-lean",
  "d": 30,
  "p": true,
  "src": "Candidate reports (on Glassdoor) describe mostly behavioral STAR questions with a hiring manager, plus a walk-through of your resume and college projects.",
  "q": [
   "Describe a technical project and how you approached the problem.",
   "Why do you want to work at Boeing?",
   "Tell me about a time you had to change your method partway through a project.",
   "Have you collected data for a project? Walk me through how you did it.|Engineering interns",
   "Which class was your favorite and how have you used it in practice? Which was hardest?|Systems engineering interns",
   "Reverse a string and check whether it is a palindrome.|Software interns",
   "How would you code two robots so they never collide on the way to their targets?|Software interns",
   "Why did you choose that programming language for your project?|Software interns"
  ],
  "n": "STAR behavioral questions and a resume project walk-through; know your own projects well. Expect technical follow-up questions on the project they describe.",
  "roles": {
   "mech": {
    "label": "Engineering interns",
    "f": "beh",
    "d": 30,
    "t": "STAR behavioral|Teamwork stories|Why Boeing",
    "n": "Behavioral, often after a short campus screen. Use simple STAR questions about teamwork, challenges and why Boeing. At most one light technical question on their field.",
    "src": "Candidate reports on Glassdoor for engineering interns describe campus screens and behavioral interviews with managers, mostly STAR questions and rarely technical."
   },
   "software": {
    "label": "Software engineering interns",
    "f": "beh",
    "d": 20,
    "t": "Why computer science|Most technical project|Leadership and group work",
    "n": "A short behavioral screen. Ask why computer science, the most technically difficult project they did and how they worked in a group. No coding.",
    "src": "A small number of candidate reports on Glassdoor for software interns. They describe a short phone or campus interview with STAR questions about projects, leadership and group work, and no technical questions."
   }
  }
 },
 "Northrop Grumman": {
  "f": "beh-lean",
  "d": 30,
  "p": true,
  "src": "Candidate reports (on Glassdoor) describe 30 minute calls with a hiring manager, mainly behavioral STAR questions about past experience, with a couple of simple technical questions about your projects or tools.",
  "q": [
   "Tell me about a time your ethics or integrity were challenged and what you did.",
   "Why Northrop Grumman, and why a defense contractor?",
   "Tell me about a time a teammate wasn't pulling their weight.",
   "What makes you stand out as a candidate?",
   "Fabrication processes and the lab tools you have used.|Microelectronics interns",
   "Tell me about a time you got critical feedback and how you responded.|Full-time roles"
  ],
  "n": "Mostly behavioral STAR questions about past experience with a hiring manager, plus one or two simple technical questions about a project the candidate did."
 },
 "Apple": {
  "f": "tech",
  "d": 30,
  "t": "Circuits|Analog|PCB|Signals|Protocols|Digital|Materials|Beam|Thermal|Tolerancing",
  "src": "Candidate reports describe a resume review, then 30 minute one-on-ones with several team members, each testing a different area, such as circuits, filters and signals, PCB design and serial buses like I2C, or mechanical design for product roles.",
  "q": [
   "Implement k-means from scratch and explain why it converges.|Machine learning engineers",
   "Find the median of two sorted arrays in log time.|Machine learning engineers",
   "Build a cost model in Excel from given data, then handle a capacity ramp scenario.|Supply chain roles",
   "A short applied mechanics word problem.|Mechanical engineering interns",
   "How would you manufacture the outer ring of a phone's housing?|Mechanical engineering interns",
   "Explain stress-strain curves and yield strength.|Mechanical engineers",
   "Describe five high-volume manufacturing processes.|Mechanical engineers",
   "Beam stiffness, and stress in bending and torsion.|Mechanical engineers",
   "How would you handle a design change late in a project?|Mechanical engineers",
   "Walk through projects on your resume and how they relate to the role.|Full-time roles",
   "Tell me about a time you and a colleague disagreed and how you handled it.|Full-time roles"
  ],
  "n": "Each interviewer tests one area hard after a quick resume look; ask why, not just what, and expect follow-ups until they hit the limit of what they know.",
  "roles": {
   "elec": {
    "label": "Hardware engineering interns",
    "f": "tech",
    "d": 30,
    "t": "Signals and filters|Resume deep dive|Circuit questions",
    "n": "Grill the resume first, then technical questions such as what a filter does to a step input. Several short 30 minute calls with the manager and team members.",
    "src": "A small number of candidate reports on Glassdoor for hardware interns. They describe several 30 minute calls with the manager and team: resume deep dive, then technical questions like signals and filters."
   },
   "mech": {
    "label": "Mechanical engineering interns",
    "f": "tech",
    "d": 30,
    "t": "Mechanical design questions|Past experience|Technical questions from several engineers",
    "n": "Technical, in short 30 minute talks with several engineers. Ask about previous experience, then mechanical design questions. It is fine to say you don't know, then reason it out.",
    "src": "A small number of candidate reports on Glassdoor for mechanical interns. They describe rounds of six people at 30 minutes each, mostly technical questions about design and past experience."
   },
   "software": {
    "label": "Software engineering interns",
    "f": "mixed",
    "d": 45,
    "t": "Medium coding problems|Resume and projects|System design or debugging",
    "n": "Varies by team. Ask about resume projects in detail, then a medium coding problem written for the interview. For some teams add a debugging or system design question.",
    "src": "Candidate reports on Glassdoor for software interns describe non standard interviews by team: two rounds of medium coding problems, deep resume talks, and sometimes system design or debugging."
   }
  }
 },
 "Intel": {
  "f": "mixed",
  "d": 60,
  "p": true,
  "t": "Digital|FIFO|Verilog|Computer|Memory|C",
  "src": "Candidate reports describe technical questions on digital design, Verilog, computer architecture and C, plus a walk-through of resume projects and a friendly 'why Intel' talk. One loop ran about 70 minutes.",
  "q": [
   "What would you do if your manager asked for something impossible?",
   "Tell me about yourself and why you want to work at Intel.",
   "Explain your resume and answer questions from your domain.",
   "Detect a bit pattern, including overlapping matches, in an N-bit unsigned integer.|Hardware and software interns",
   "Draw the implementation of a 4-bit shift adder.|Software interns",
   "Linux basics (grep, ps), Git merge conflicts, SQL queries and Python OOP.|Software interns",
   "A string coding problem, then how you would make it faster.|Software interns"
  ],
  "n": "Digital design, HDL and architecture questions, plus resume projects."
 },
 "Tesla": {
  "f": "proj",
  "d": 30,
  "p": false,
  "t": "Failure|Tolerancing|Manufacturing|Materials|Statics",
  "src": "Candidate reports (on Glassdoor) describe about 30 minute one-on-ones that are mostly about your past projects and internships, the hard parts and your decisions, plus a few technical questions such as spotting risks on an engineering drawing.",
  "q": [
   "Tell me about a project and the technical problems you solved in it.",
   "Why Tesla, and why this internship?",
   "Buckling of a beam: the equation and what changes the critical load.|Mechanical interns",
   "How would you spec a bolt that joins two metal panels?|Mechanical interns",
   "A product runs at the same conditions for a long time. How would you predict what fails and what would you do about it?|Mechanical interns",
   "Explain the trade-offs behind design choices in one of your projects.|Software interns",
   "A medium-to-hard LeetCode problem, for example one about buffers.|Software interns"
  ],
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
    "src": "Candidate reports on Glassdoor for mechanical interns describe two rigorous technical rounds on engineering fundamentals like stress, strain and beams, plus an open ended problem that tests first principles thinking."
   },
   "software": {
    "label": "Software engineering interns",
    "f": "mixed",
    "d": 60,
    "t": "Resume deep dive|Coding|Computer science theory",
    "n": "Start with a resume deep dive, then a coding problem, then theory questions about the languages and systems the candidate used. Keep behavioral questions short.",
    "src": "A small number of candidate reports on Glassdoor for software interns. They describe a recruiter screen, a hiring manager call, then technical rounds with a resume deep dive, coding and theory questions."
   }
  }
 },
 "Nvidia": {
  "f": "mixed",
  "d": 45,
  "p": false,
  "t": "Digital|Computer|Circuits|Memory|Concurrency|C|Systems",
  "n": "Questions tied closely to the team's work, from hardware fundamentals to coding, with a deep dive into one project. Interviewers care about reasoning more than memorized answers and may give hints.",
  "src": "Candidate reports (on Glassdoor) describe a recruiter or manager screen, then about two technical interviews tied to the team: hardware fundamentals or coding, a project deep dive and practical problems. Some teams add a take-home.",
  "q": [
   "Bit manipulation problems, such as ones using XOR.",
   "Explain out-of-order execution and superscalar processors.|Architecture interns",
   "Describe a 5-stage pipeline.|Architecture interns",
   "How do a divide-by-zero exception and a page fault differ, and how is each handled?|Architecture interns",
   "What is the difference between a mutex and a semaphore? Implement a semaphore.|Software interns",
   "Valid parentheses, and checking a linked list is a palindrome in O(1) space.|Software interns",
   "Draw and implement a sequence detector for the pattern 11001.|Hardware interns",
   "SRAM, boolean and digital logic, and layout basics.|Hardware interns"
  ],
  "roles": {
   "elec": {
    "label": "Hardware engineering interns",
    "f": "tech",
    "d": 45,
    "t": "Digital design basics|Setup and hold timing|Resume projects",
    "n": "Technical. Ask about resume projects, then digital design basics like adders, flip flops, setup and hold time and a small logic design problem. Interviewers are often the future mentor and manager.",
    "src": "A small number of candidate reports on Glassdoor for hardware interns. They describe an online test and interviews with the mentor and manager on digital design fundamentals and resume projects."
   },
   "software": {
    "label": "Software interns",
    "f": "tech",
    "d": 45,
    "t": "Operating systems and memory|Caches and latency|One coding problem",
    "n": "Spend about half the time on operating system concepts like page tables, memory, caches and the kernel, then one coding problem. Expect questions beyond class material.",
    "src": "Candidate reports on Glassdoor for software interns describe several technical interviews, often half operating systems questions on memory, caches and kernels and half a coding problem."
   },
   "data": {
    "label": "Deep learning interns",
    "f": "proj",
    "d": 45,
    "t": "Deep dive on an ML project|How the model works|Short Python coding",
    "n": "Deep dive on one machine learning project: how the model works, why each choice, how training was tuned. Then a short practical Python coding task.",
    "src": "A small number of candidate reports on Glassdoor for deep learning interns. They describe a resume and project deep dive on how models work, plus short Python coding."
   }
  }
 },
 "AECOM": {
  "f": "beh",
  "d": 30,
  "p": true,
  "src": "Candidate reports (on Glassdoor) describe relaxed 30 minute calls with a hiring manager and a project manager about your experience, projects and fit, with a few technical questions in some roles.",
  "q": [
   "Tell us about yourself and walk us through your portfolio.",
   "Why this internship, and what do you want to get out of it?",
   "Tell me about a time a plan changed direction and how you managed your time.",
   "Describe past internship or other experience that fits this role."
  ],
  "n": "Relaxed conversation about experience, school projects and fit, with two interviewers."
 },
 "Google": {
  "f": "code",
  "d": 45,
  "p": false,
  "src": "Candidate reports (on Glassdoor) describe an online coding test, then two back-to-back 45 minute coding interviews on data structures and algorithms, usually medium problems with a twist added once you solve it, then team matching.",
  "q": [
   "A data structures and algorithms problem solved live in a shared doc, then its time and space complexity.|Software interns",
   "Given chat logs with a user and word count per message, return the top N users by total words.|Software engineers",
   "Count the distinct shapes in a binary image grid.|Software engineers",
   "How do you handle feedback, and what is your biggest weakness?|Software interns",
   "Which machine learning models overfit more easily, and why?|Research interns",
   "Walk us through your research project.|Research interns"
  ],
  "n": "Pure coding: one problem, then a harder variation once they solve it."
 },
 "Meta": {
  "f": "code",
  "d": 45,
  "p": false,
  "t": "Arrays and strings|Hash maps|Trees and graphs",
  "n": "Usually two coding problems in one round, easy to medium. Push the candidate to explain data structure tradeoffs and time and space complexity out loud.",
  "src": "Candidate reports (intern reports on Glassdoor) describe an online assessment, then coding rounds with two problems each and a lot of talking through tradeoffs.",
  "q": [
   "Why Meta, and tell me about a time your team solved a hard problem.",
   "Two LeetCode-style problems in one round, often medium plus easy.|Software interns",
   "Design an LRU cache.|Software interns",
   "Merge three sorted arrays, then generalize to k sorted arrays.|Software interns",
   "Compare BFS and DFS, both iterative and recursive.|Software interns",
   "Longest palindromic substring.|Software interns",
   "Vertical order traversal of a binary tree, and merging k sorted linked lists.|Software engineers"
  ],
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
  "q": [
   "Tell me about a time you worked with a difficult coworker.",
   "Tell me about a challenging situation and how you handled it.",
   "Implement an LRU cache.|Software interns",
   "Best time to buy and sell a stock.|Software interns",
   "Rank options for caching or storing data (database, hashing, cache) and explain the trade-offs.|Software interns",
   "How do you use generative AI in your work?|Software interns"
  ],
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
  "src": "Candidate reports (intern reports on Glassdoor) describe an online assessment, then two back to back technical rounds of data structures with some class design.",
  "q": [
   "Sort the words in a sentence by length.|Software interns",
   "In one of your finished projects, what would you change, and what would you add?|Software interns",
   "Matrix problems and an LRU cache.|Software interns",
   "A data structures and algorithms problem on HackerRank.|Software interns"
  ],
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
  "src": "Candidate reports (intern reports on Glassdoor) describe technical interviews on C, memory and role topics, often with no behavioral questions.",
  "q": [
   "Explain your previous internship project in depth.",
   "Swap two variables, then do it with bit operations.|Software interns",
   "How does backpropagation work, and how is it different from the forward pass?|Software interns",
   "What is the difference between static and dynamic power?|Hardware interns",
   "Finite state machines and how well you know Verilog, after resume questions.|Hardware interns",
   "Build a NAND gate from a 2:1 mux; D and T flip-flop questions.|Hardware engineers",
   "What are S-parameters, what is the P1dB point, and what noise shows up in an RF system?|RF and test engineers"
  ],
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
  "src": "Candidate reports (intern reports on Glassdoor) describe an hour split between fit questions and technical basics, sometimes after a recorded video screen.",
  "q": [
   "How do TTL and CMOS chips differ?",
   "Talk through your projects, then pick analog or digital for the technical part.",
   "An RC circuit gets a step input: sketch the output and give the time constant.|Analog interns",
   "Find the op amp's input polarity from its feedback network.|Analog interns",
   "What do poles and zeros mean, and how do you spot them in a circuit by intuition?|Analog interns",
   "MOSFET and CMOS inverter basics.|Analog interns",
   "Combine 2:1 muxes to build a larger mux or a given logic function.|Digital interns",
   "How would you speed up an etch step?|Process interns"
  ],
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
  "src": "Candidate reports (intern reports on Glassdoor) describe a recruiter call, then a panel with a 15 to 30 minute project presentation and questions, plus coding for software roles.",
  "q": [
   "Tell me about experiences on your resume and what interests you in your major.",
   "LeetCode medium problems plus common questions about your experience and fit.|Software interns",
   "How does the CAN protocol work?|Software interns",
   "How would you design a user interface? Describe one project of yours in detail.|Software interns",
   "Two systems-style coding questions in C++ rather than LeetCode puzzles.|Software interns",
   "Explain how Docker containers work.|Software interns"
  ],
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
  "t": "Fluids",
  "n": "Starts with a short presentation on the candidate's projects, then a panel asks detailed follow ups and core aerospace and mechanical questions (fluids and heat transfer), plus a few behavioral ones.",
  "src": "Candidate reports (intern reports on Glassdoor) describe a 20 minute project presentation to a panel, followed by technical fundamentals and some behavioral questions.",
  "q": [
   "Why do golf balls have dimples?",
   "How would you scale production of a valve from 4 a month to 40?",
   "Why Blue Origin? Tell me about a time you had to pivot on a project and how you adapted.",
   "Tell me about a time you were in an uncomfortable work situation and how you resolved it.",
   "What are the modes of heat transfer?",
   "How many steps would it take to walk across the US?"
  ],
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
  "src": "Only a few candidate reports (intern reports on Glassdoor, more for full time) describe a phone screen, then a hard technical interview on resume projects and design tradeoffs, with coding for software.",
  "q": [
   "Name ways to make a hole in sheet metal, and how you would make a part at low versus high volume.",
   "Datums and GD&T basics.",
   "Where is the maximum stress in a cantilever beam with a tip load, and how would you raise its load capacity?|Mechanical engineers",
   "Design a sealed box that protects critical parts in extreme weather but can still be serviced.|Mechanical engineering interns",
   "As back pressure on a nozzle rises, what happens to mass flow?|Mechanical engineers",
   "Sketch a stress-strain curve, explain how you use it in design, and how it changes when the material is hot.|Mechanical engineers",
   "To keep your coffee hottest, do you add the room-temperature creamer now or right before drinking?|Mechanical engineers",
   "How would you model a custom screw in CAD?|Mechanical engineering interns",
   "A recursion problem in LeetCode style.|Software interns",
   "Why do you align with Anduril's mission?|Software interns",
   "What is an eigenvalue, and what is the difference between lvalue and rvalue references in C++?|Software engineers"
  ],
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
  "src": "Candidate reports (intern reports on Glassdoor) describe relaxed conversations about projects, sometimes with a short coding or technical test for software roles.",
  "q": [
   "Introduce yourself and your projects.",
   "Where do you see yourself in five years, and what do you want from this internship?",
   "How would you reduce the moment on this piston?|Engineering interns",
   "A string coding problem such as anagrams or permutations, with its time and space cost.|Software interns",
   "Do you know our products? How do you manage your schedule when time is very tight?|Full-time roles"
  ],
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
  "src": "A small number of candidate reports on Glassdoor describe an hour with one engineer, mostly behavioral with engineering questions about projects.",
  "q": [
   "Explain the technology you used in a resume project and what made it hard.",
   "Why Ford? How do you handle pressure and tight deadlines?",
   "Tell me about a time something didn't go as planned and how you fixed it.|Software interns",
   "Tell me about a project where you built or used a REST API, and one where you worked with another team.|Software engineers"
  ],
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
  "src": "Candidate reports (intern reports on Glassdoor) describe a 30 to 45 minute video interview, often with two interviewers, focused on background and resume projects with some basic technical questions.",
  "q": [
   "How would plasma change if you changed the bias? What mask did you use?",
   "What would you do differently on a project from your CV?",
   "How would you improve a testing process?",
   "Why Micron? Tell me more about your project.",
   "How is a DRAM cell different from an SRAM cell?|Design engineers",
   "Build a circuit from flip-flops and logic that steps 0000 to 1111 one bit per clock.|Design engineers"
  ],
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
  "src": "Candidate reports (intern reports on Glassdoor) describe mostly behavioral calls about the resume and past projects, sometimes with an engineer panel and a few light technical questions.",
  "q": [
   "Rank safety, cost, timeline and quality in order of importance.",
   "Explain the experiences on your resume and your role in each project.",
   "Tell me about a group member who fell behind and what you did.",
   "What are your favorite and least favorite classes?",
   "What would you do if a manager asked you not to report bad test results?|RF engineers",
   "Explain constructive interference and inter-symbol interference.|RF engineers",
   "Describe a process improvement project you worked on.|Manufacturing engineers"
  ],
  "ng": {
   "f": "beh-lean",
   "d": 45,
   "src": "New grad interviews add more role questions and sometimes a short project presentation.",
   "pres": false
  }
 },
 "General Motors": {
  "f": "beh-lean",
  "d": 30,
  "p": true,
  "t": "Teamwork|Resume|Why GM",
  "n": "Almost all behavioral, often with two or three managers on the call. Ask STAR-style questions about teamwork, challenges and the resume.",
  "src": "Candidate reports (engineering intern reports on Glassdoor) describe a recruiter screen, sometimes a recorded video round, then one interview with managers that was nearly all behavioral. Software roles add an online coding test and an easy to medium coding interview.",
  "q": [
   "Tell me about a time you made a decision without much information.",
   "What's your favorite GM vehicle, and why?",
   "How did you handle a big mistake in a past job?",
   "Tell us about a time you had to convince someone to believe in you.",
   "Where do you see yourself in five years?",
   "Shortest path and a concurrency problem in C++, then trace and debug existing code.|Software engineers"
  ],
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
  "q": [
   "What did you do in your previous internship?",
   "Do you know basic statistical methods?",
   "Describe a project and what the hardest part was.|Software interns",
   "Describe this project and what the hardest part was.|Software interns",
   "Where do a program's requirements come from?|Full-time roles"
  ],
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
  "src": "Candidate reports (intern reports on Glassdoor) describe an HR call, then a panel or a senior engineer asking mostly behavioral and project questions plus some basic technical ones.",
  "q": [
   "Tell me about a time you faced a challenge.",
   "Which classes you have taken relate to this role?",
   "What are the four pillars of object-oriented programming?|Software interns",
   "How did you use abstraction in a personal project?|Software interns",
   "Name three software design patterns and describe them.|Software interns",
   "How do you see yourself contributing to L3Harris's mission?|Software interns",
   "How do you go about a root cause analysis?|Full-time roles"
  ],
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
  "src": "Candidate reports (intern reports on Glassdoor) describe a recorded video screen, then a conversational, mostly behavioral interview about experience and academics.",
  "q": [
   "Why did you choose one material over another for a part, and how did you decide?",
   "Tell me about a time you made a mistake.",
   "Tell me about a time you disagreed with your boss or with teammates about your ideas.",
   "Tell me about a time instructions were confusing and how you got past it.",
   "Tell me about a time your priorities changed.",
   "What was your biggest challenge on a project?",
   "Tell me about your greatest technical achievement and your CAD experience.|Mechanical engineers"
  ],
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
  "src": "Candidate reports (intern reports on Glassdoor) describe one round mostly about resume projects in detail, sometimes after a test with C or C++ coding.",
  "q": [
   "What does this C code print? (macro and pointer tracing)",
   "Pick a line on your resume and answer technical questions about it.",
   "Static 0 and static 1 hazards, and static timing analysis.|Hardware interns",
   "Move zeros, group anagrams, reverse a queue, find a cycle in a linked list.|Software interns",
   "Tell me about a time code broke and how you fixed it.|Software interns",
   "Course-level analog and mixed-signal circuit questions.|Analog interns"
  ],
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
  "src": "Candidate reports (engineering intern reports on Glassdoor) describe two behavioral interviews where every answer is expected in STAR format.",
  "q": [
   "Tell me about a conflict on a team and how you addressed it.",
   "Tell me about a challenge you faced and how you got past it.",
   "Talk us through your past projects and why you made the choices you did.",
   "How did you decide which college to attend?"
  ],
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
  "src": "Candidate reports (engineering intern reports on Glassdoor) describe a recorded video screen, then behavioral and team interviews with no technical questions.",
  "q": [
   "Why Medtronic, and why medical devices?",
   "Tell me about a time you worked with a difficult team member.",
   "Describe your research experience at university.",
   "How do you balance work and school?",
   "Tell me about a time you had conflicting priorities.|Full-time roles"
  ],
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
  "t": "Estimation|Resume projects|Coding|Behavioral",
  "n": "A panel of about three people mixing technical and behavioral questions. Expect an estimation question, a walk through of resume projects, and C++ or data structures basics; chip roles get questions on tools such as LVS and DRC.",
  "src": "Candidate reports (intern reports on Glassdoor) describe a recorded screen or test, then one panel interview mixing technical basics and behavioral questions.",
  "q": [
   "Estimate how many piano tuners work in your city, and how you'd gather the data.",
   "How will AI and automation change this industry in five years?",
   "Tell us about a project and the problems you ran into.",
   "Which data structure would you use for a real-time problem, and why?|Software interns",
   "Explain inheritance in C++ with an example, and the diamond problem.|Software interns",
   "Measure 5 liters using only a 3-liter and a 7-liter jug.|Software interns",
   "What files do you need for LVS and DRC checks?|Chip design interns"
  ],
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
  "src": "Candidate reports (engineering intern reports on Glassdoor) describe STAR behavioral interviews with two interviewers, about an hour, focused on projects and experience.",
  "q": [
   "Why John Deere, and what do you know about the company?",
   "Tell me about a challenge on a team project and how you handled it.",
   "How did working on a diverse team help the result?",
   "Sensors and basic electronics questions from your resume.",
   "Check if a string is a palindrome when one character may be removed.|Software interns",
   "How can a hash map solve this in linear time?|Software interns"
  ],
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
  "src": "Candidate reports (engineering intern reports on Glassdoor) describe a short behavioral and situational screen, sometimes after a recorded video round, with STAR-style questions.",
  "q": [
   "What are your strengths and weaknesses?",
   "What do you want to get out of this internship?",
   "Tell me about a problem that had no clean solution and how you handled it.",
   "Give an example of when you used your engineering experience.",
   "Are you willing to relocate and travel?"
  ],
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
  "src": "Candidate reports (trading intern reports on Glassdoor) describe several rounds that are nearly all technical: probability, math problems with sub-parts and brainteasers.",
  "q": [
   "Two players take turns picking numbers from 2 to 30; each pick must share no factor with earlier picks. Who wins, and how?|Trading interns",
   "A dice game where players pay into or take from a pot: what is it worth, and how would you bet?|Trading interns",
   "What is the chance an amoeba population eventually dies out?|Trading interns",
   "Compute hashes over a parent-child tree of objects with DFS.|Software interns",
   "Tell me about past experience and the most interesting classes you have taken.|Trading interns"
  ],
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
  "src": "Candidate reports (business analyst intern reports on Glassdoor) describe an online problem solving game, then rounds of interviews that each pair a 40 to 45 minute case with a 15 to 20 minute fit story.",
  "q": [
   "Tell me about a time you led a team through a hard project with a tight deadline.",
   "Tell me about a time you convinced someone who disagreed with you.",
   "Why McKinsey?",
   "Tell me about a time you worked with people from different backgrounds toward one goal.|Full-time roles",
   "Cases that go beyond the standard profitability or market-entry type, with harder exhibits.|Full-time roles"
  ],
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
  "src": "Candidate reports (summer associate reports on Glassdoor) describe three rounds, each a short behavioral part then a longer case, sometimes after a timed online case.",
  "q": [
   "Market sizing, such as the total market for second-hand bags in Europe.",
   "A profitability case.",
   "What recent project or accomplishment are you proud of?",
   "Why BCG, and why this office?",
   "Give the CEO a one-minute recommendation based on the case.|Full-time roles"
  ],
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
  "src": "Candidate reports (associate consultant intern reports on Glassdoor) describe a first round of two cases with different consultants, then a final round of about 45 minute cases with very few behavioral questions.",
  "q": [
   "Cases on growth, profitability, M&A and market entry, plus why Bain and why this office.",
   "Estimates such as daily flights at a major airport or the number of salons in a city.",
   "Tell me about a time you got feedback.",
   "What is COGS and what is it used for?"
  ],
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
  "src": "Candidate reports (summer analyst reports on Glassdoor) describe a recorded video round of mostly behavioral questions, then a Superday of short interviews that stay mostly behavioral with a markets question.",
  "q": [
   "Why JPMorgan, and why this program?",
   "A HackerRank assessment, for example a sliding window problem.|Software interns",
   "Filter a string of API queries by given rules.|Software interns",
   "How would you handle a colleague who isn't cooperating?|Software interns",
   "Tell us about a news story you are following and why it matters to this team.|Analyst interns"
  ],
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
  "src": "Candidate reports (investment banking summer analyst reports on Glassdoor) describe a first round, then a Superday of quick back to back interviews mixing behavioral and technical finance questions.",
  "q": [
   "Two bullets sit next to each other in a six-chamber revolver. After one empty pull, should you spin again before the next?",
   "Explain the projects on your resume.",
   "How do you use AI?",
   "Kth largest element in a stream, removing the nth node of a linked list, and the birthday problem.|Software interns",
   "Roll a red and a green die: what is the chance the red one is higher?|Full-time roles"
  ],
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
  "src": "Candidate reports (summer analyst reports on Glassdoor) describe online tests and a recorded video round, then a video interview and a Superday that are mostly behavioral with some market questions.",
  "q": [
   "Reverse a linked list.",
   "Why Morgan Stanley, and why this team?",
   "What do you make of the markets right now?",
   "Explain how database query optimization works.|Technology interns",
   "Pitch one stock you would invest in.|Wealth management interns"
  ],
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
  "src": "Candidate reports (trading intern reports on Glassdoor) describe timed online math and estimation games, a behavioral HR call, then technical rounds on market making, expected value and mental math.",
  "q": [
   "A live trading game against bots on the sum of hidden cards; explain why you hit the bid or lifted the offer.|Trading interns",
   "Three cards are drawn from a deck. What is the chance they come out in non-decreasing order?|Trading interns",
   "Dice and coin probability problems, and whether you would take a given bet or pass.|Trading interns",
   "An online test of probability, logic, mental math and reaction-time trading games.|Trading interns",
   "A 90-minute coding problem, plus a close check of your resume.|Software interns"
  ],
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
  "src": "Candidate reports (consulting intern reports on Glassdoor) describe back to back 30 minute interviews, one case, one behavioral and sometimes a technical case.",
  "q": [
   "Why Deloitte over its competitors, and why this department and office?",
   "What role do you usually play on a team?",
   "Tell me about a disagreement and how you resolved it.",
   "What does consulting mean to you?"
  ],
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
  "src": "Candidate reports (quant trading intern reports on Glassdoor) describe a timed probability test, sometimes a coding test, a phone screen, then interviews mixing expected value problems with a few behavioral questions.",
  "q": [
   "Flip fair coins repeatedly: what is the chance HTT shows up before HTH?|Quant interns",
   "Design a grocery checkout that prints a receipt, or a movie search by genre and year.|Software interns",
   "What's the hardest thing you have worked on, and why SIG?|Software interns",
   "A C++ engineering question, a simple probability question and pandas data cleaning.|Trading interns"
  ],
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
  "src": "Candidate reports (summer analyst reports on Glassdoor) describe game assessments and a recorded video, then an interview mostly on background with a couple of technical questions; the final Superday is more technical.",
  "q": [
   "Why Blackstone, and why this team?",
   "What recent deal caught your attention?",
   "Mental math such as 52 times 23.",
   "Why do valuation multiples differ between the US and Europe?",
   "What is your greatest strength and how would it help you here?"
  ],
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
  "src": "A small number of candidate reports on Glassdoor describe two rounds of case interviews with a resume or behavioral interview, the final round with several cases back to back.",
  "q": [
   "Size a market, such as electric scooters in Australia.",
   "Estimate passengers through a major airport during a big event.",
   "One case interview and one behavioral interview per round.",
   "Tell me about a time you reached a goal working on a team.",
   "Why Oliver Wyman?"
  ],
  "ng": {
   "f": "mixed",
   "d": 60,
   "src": "Full time reports describe the same case plus resume structure.",
   "pres": false
  }
 },
 "Pratt & Whitney": {
  "f": "beh-lean",
  "d": 30,
  "p": false,
  "t": "Why Pratt & Whitney|Past projects|Teamwork",
  "n": "Short, friendly and mostly behavioral: why Pratt & Whitney, teamwork, and a walk through past technical projects. Occasionally a larger panel.",
  "src": "Candidate reports (intern reports on Glassdoor) describe one or two relaxed 30 minute interviews, mostly behavioral with some questions on past projects.",
  "q": [
   "How does a jet engine work?",
   "Tell me about a time you faced an ethical issue at work or school.",
   "Tell me about a time you showed leadership.",
   "Name two weaknesses and how you are fixing them.",
   "Tell me about a conflict at work.",
   "Are you familiar with GD&T?|Engineering interns",
   "Tell me about a time you had to decide without enough information.|Engineering interns"
  ],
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
  "src": "Candidate reports (intern reports on Glassdoor) describe a phone screen, then back to back hour long behavioral interviews with team members; software roles add some data structure questions.",
  "q": [
   "STAR questions about group projects and times of high pressure.",
   "Why would you be a good fit for this job?",
   "Describe the projects on your resume.",
   "How do you fix overfitting?|Data interns"
  ],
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
  "src": "A small number of candidate reports on Glassdoor describe a 45 minute call with general questions, two technical questions focused on approach, and a behavioral question, sometimes with short presentations.",
  "q": [
   "Explain a project and your exact part in it.",
   "Scenario questions based on your past jobs.",
   "Put these tasks in priority order and explain why.",
   "Why Cummins?"
  ],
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
  "src": "Candidate reports (Toyota North America intern reports on Glassdoor) describe panel and one on one interviews that are mostly STAR behavioral questions about projects and teamwork.",
  "q": [
   "How would you approach a problem you have never dealt with before?",
   "Tell me about a time you failed and how you got past it.",
   "Why Toyota, and how would you improve a process on a manufacturing floor?",
   "Tell me about a time you used data to persuade someone.",
   "Tell me about a time you built agreement between groups with conflicting goals.",
   "What do you like about Toyota's culture?"
  ],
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
  "src": "A small number of candidate reports on Glassdoor describe an online test, hour long coding rounds, a system design round and a hiring manager chat about past projects.",
  "q": [
   "LeetCode medium coding questions, plus some system design.",
   "Live coding where you explain the reasoning behind your implementation.|Software engineers",
   "Design a distributed system that ingests content from social media sources.|Software engineers",
   "Design an A/B test for a new homepage row-ordering model, and pick the success metrics.|Data scientists",
   "Design an A/B test for a new personalized row-ordering model on the homepage.|Data scientists"
  ],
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
  "src": "A small number of candidate reports on Glassdoor describe short behavioral interviews, sometimes a 20 minute panel, about teamwork and resume skills.",
  "q": [
   "Tell me about a part of a project you found difficult.",
   "Have you ever delivered work late? How did you handle it?",
   "How do you split your time when working under pressure?",
   "What are your strengths and weaknesses?",
   "Where do you see yourself in five years?"
  ],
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
  "src": "Candidate reports (intern reports on Glassdoor) describe panel or one on one interviews that are mostly behavioral about projects and teamwork.",
  "q": [
   "Tell me about a time you changed a process.",
   "What is the difference between a compiled and a scripted language?|Software interns",
   "Tell me about a time you worked with people who didn't carry their share.|Engineering interns",
   "Tell me about a time you and a peer disagreed and how you resolved it.|Co-ops",
   "Why engineering? Do you prefer working in teams or alone?|Software interns",
   "What are your plans after graduation?|Engineering interns"
  ],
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
  "src": "Candidate reports (intern reports on Glassdoor) describe a phone call then a panel of engineers or team members, about an hour, with behavioral questions and no technical problems.",
  "q": [
   "Why aerospace, and why Gulfstream?",
   "What three adjectives describe you, and why?",
   "Where do you see yourself in 15 or 20 years?",
   "Tell me about a time something went wrong on a team.|Engineering interns",
   "Describe your design team experience, such as Formula SAE.|Engineering interns",
   "Tell me about a time you had competing priorities.|Full-time roles"
  ],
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
  "src": "Candidate reports (intern reports on Glassdoor) describe a recruiter screen, then one or two rounds with the hiring manager and team, mostly behavioral with project deep dives.",
  "q": [
   "A resume deep dive into your projects and past experience.",
   "How could you help us with this specific problem?",
   "Write a class that stores data.",
   "Write a class that saves data.",
   "What is Hooke's law?|Engineers",
   "Detailed questions on mechanics and material properties.|Engineers"
  ],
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
  "src": "A small number of candidate reports on Glassdoor describe a very technical interview with a project presentation, technical questions and brain teasers.",
  "q": [
   "To read a pressure sensor on a distant tank, would you send its signal as a voltage or a current, and why?",
   "Go through your resume and explain why you made each decision.",
   "Why Rocket Lab?",
   "Statics and mechanics of materials questions.|Manufacturing engineering interns",
   "What is different about Neutron compared with other rockets?|Manufacturing engineering interns"
  ],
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
  "src": "Candidate reports (engineering intern reports on Glassdoor) describe one mostly behavioral interview, sometimes with a six person panel, about projects and teamwork.",
  "q": [
   "Tell me about a time you worked to a tight deadline.",
   "Have you used Autodesk or other CAD tools?",
   "Describe your work on a project and what you contributed overall.|Engineering interns",
   "Which school project did you dislike most, and why?|Engineering interns",
   "Tell me about a challenge you faced and how you overcame it.|Engineering interns",
   "How would you handle a difficult coworker?|Full-time roles"
  ],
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
  "src": "Candidate reports (software intern reports on Glassdoor) describe a coding test, an HR round on background and fit, and a technical round on programming basics, testing and debugging.",
  "q": [
   "Why did you build your projects the way you did? An in-depth project discussion.",
   "Why Cisco, and what can you contribute?",
   "A data structures problem such as detecting a cycle in a linked list, plus OS, database and networking basics.|Software interns",
   "Design an LRU cache in C++, detect endianness, and explain threads, processes and scheduling.|Software engineers"
  ],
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
  "src": "Candidate reports (intern reports on Glassdoor) describe short interviews mixing behavioral questions with technical questions on resume projects, circuit design choices and coursework.",
  "q": [
   "How did you choose the resistor and capacitor values in your circuit?",
   "Your automated test gives unexpected results. What would you check and change?",
   "What do your best and worst work environments look like?",
   "Public, private and protected members in a C++ class.",
   "Clock skew in circuit design, and HDL code questions.|Digital interns",
   "Clock domain crossing techniques in scenario questions.|Verification engineers"
  ],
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
  "src": "A small number of candidate reports on Glassdoor describe a 40 minute video interview with two engineers, mostly STAR behavioral with some general engineering questions.",
  "q": [
   "Tell me about a challenging situation and how you overcame it.",
   "What have you done that shows you mastered a topic?",
   "What experience do you have in a fast-paced problem-solving setting?",
   "Tell me about a time you worked well with a team.|Full-time roles"
  ],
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
  "src": "Candidate reports (engineering intern reports on Glassdoor) describe a 35 to 45 minute behavioral screen, then a round with engineers that stays mostly behavioral.",
  "q": [
   "Explain how a real part in front of you is made and read its technical drawing.",
   "What is lean engineering, and what is GD&T?",
   "Go deep on the tools you list on your resume.",
   "A team exercise, such as building something from Lego.",
   "Why Whirlpool? Tell me about a team conflict and a time something didn't go to plan.",
   "What is the difference between C and C++?"
  ],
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
  "src": "Candidate reports (software developer intern reports on Glassdoor) describe online tests with logic, math and coding, then a day of about six back to back video sessions with coding and software questions.",
  "q": [
   "Design an algorithm that outputs random phone numbers under some constraints.",
   "Several dynamic programming questions.",
   "Why Epic, and how do you see yourself contributing to healthcare technology?",
   "A word-problem logic puzzle about a customer buying something at a hardware store.|Software engineers",
   "Describe a project and what you would add to it now.|Software developers",
   "Describe the technology used in one of your projects.|Software engineers"
  ],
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
  "src": "Candidate reports (intern reports on Glassdoor) describe a short phone screen, then one or two 30 to 60 minute interviews with managers or panels, mostly behavioral.",
  "q": [
   "Tell me about a time you were seriously challenged and how you got through it.",
   "How would you find up-to-date information about a company?",
   "Tell me about a time you failed.",
   "Why Rockwell Automation?",
   "What are your best strengths, and what is your biggest fear?"
  ],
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
  "src": "Candidate reports (intern reports on Glassdoor) describe up to three behavioral rounds and sometimes an aptitude test.",
  "q": [
   "Why Emerson? Tell me about a time you had to convince someone.",
   "Tell me about a challenge and what you did to overcome it.",
   "Tell us about your educational background.",
   "Trace pointer code and predict its output, write a swap by reference, and show polymorphism.|Software engineers"
  ],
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
  "src": "Candidate reports (software intern reports on Glassdoor) describe a coding test, then a 45 minute coding interview and a 30 to 45 minute behavioral and resume interview.",
  "q": [
   "A LeetCode-style problem with a follow-up, such as three sum.|Software interns",
   "A close grilling on every line of your resume, including how you used AI in past internships.|Software interns",
   "How would you design a URL shortener like TinyURL?|Software interns",
   "Design an elevator class and its scheduler.|Software interns",
   "Check whether a set of nodes is in a binary search tree, then write a SQL join.|Software interns"
  ],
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
  "src": "Candidate reports (software intern reports on Glassdoor) describe AI assisted live coding rounds on a codebase with a spec and tests, then system design and a manager round.",
  "q": [
   "Why Bloomberg, and tell me about a hard decision you made.",
   "Design a feature that always shows the top-k most viewed news articles over the last 8 hours.|Software interns",
   "LeetCode-style problems similar to ones tagged for Bloomberg.|Software interns",
   "Find the first non-repeating element in an array.|Software interns",
   "Check if a string of brackets is balanced.|Software interns",
   "Convert currencies through a graph of exchange rates.|Software engineers"
  ],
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
  "src": "Candidate reports (intern reports on Glassdoor) describe a single friendly interview with a hiring manager about experience, skills and goals.",
  "q": [
   "What do you know about 3M and this program?",
   "Tell me about a time you worked across functions on a project.",
   "What is your greatest weakness, and where will you be in five years?",
   "Briefly present your portfolio. Are you familiar with plastics manufacturing?",
   "How do you manage your time?",
   "Past projects and AI and machine learning fundamentals.|AI scientists"
  ],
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
  "src": "Candidate reports (software intern reports on Glassdoor) describe an online test, then two coding interviews with data structure and object oriented design problems.",
  "q": [
   "Graph problems and a dynamic programming problem at medium to hard level.|Software interns",
   "A shortest-cost path problem with a twist, like teleport moves.|Software interns",
   "Build a system that stores and counts timestamps.|Software interns",
   "After solving, explain the time complexity and how you would optimize it.|Software interns",
   "A low-level design round plus standard behavioral questions.|Software interns",
   "Assign meetings to the fewest rooms; build a thread-safe rate limiter.|Software engineers"
  ],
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
  "src": "A small number of candidate reports on Glassdoor describe a video interview with two people asking STAR behavioral questions.",
  "q": [
   "Walk through your resume line by line and explain each technical concept that comes up.",
   "Why Stellantis, and how would your friends describe you?",
   "What is 10% of 3,000,000?",
   "Describe a problem you faced and how you solved it, in STAR format.|Engineering interns",
   "Tell me about a setback on a project and how you got past it.|Engineering interns"
  ],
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
  "src": "A small number of candidate reports on Glassdoor describe a 30 minute interview with a team member, a coding test, and questions on software concepts and the resume.",
  "q": [
   "A HackerRank coding test.",
   "Resume, experience, a behavioral case, and challenges you faced.",
   "Design a class in C++.",
   "Basic machine learning methods such as PCA and kernel methods.",
   "Reverse a linked list, or clone one.|Software interns"
  ],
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
  "src": "Candidate reports (software intern reports on Glassdoor) describe an online coding test, then one interview of about 45 minutes mixing coding basics with resume and behavioral questions.",
  "q": [
   "What are a mutex and a semaphore?",
   "Object-oriented programming questions in a group panel, plus a LeetCode-style HackerRank problem.",
   "Where do you see yourself in five years?",
   "How have you resolved a conflict with a coworker? What is the benefit of test-driven development?|Software placements",
   "An online test with an easy two-pointer problem in Python and an easy SQL join.|Data engineers"
  ],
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
  "src": "A small number of candidate reports on Glassdoor describe an HR screen, then team interviews digging into projects with some technical questions, sometimes a large panel.",
  "q": [
   "How much heat moves between two bodies that are not in equilibrium?",
   "Your projects in detail, and why Joby?",
   "Would the aircraft stay stable in attitude if one rotor pod failed?|Flight test interns",
   "Why can't helicopters cruise fast?|Flight test interns",
   "What is blade loading on a propeller?|Flight test interns",
   "Compare Joby's aircraft with another VTOL design.|Flight test interns"
  ],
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
  "src": "A small number of candidate reports on Glassdoor describe phone screens, a project presentation and technical rounds with different teams.",
  "q": [
   "Build a flight management system in code.|Software interns",
   "Python decorators, mutable vs immutable objects, and polymorphism.|Software interns",
   "A system design question, a classical ML question, and a deep learning setup for a toy driving problem.|Software interns",
   "A 90-minute test with one medium and one hard programming problem.|Perception interns",
   "How would you approach a perception problem?|Perception interns"
  ],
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
  "src": "Candidate reports (intern reports on Glassdoor) describe a phone screen and a 30 to 45 minute manager interview with behavioral and situational questions.",
  "q": [
   "Tell me about a team that didn't reach its goal.",
   "What is your favorite school project?",
   "Why Otis, and why this position?",
   "Tell me about a time you led a team."
  ],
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
  "src": "Candidate reports (engineering intern reports on Glassdoor) describe one to three mostly behavioral rounds, sometimes ending with a team panel, and no technical questions.",
  "q": [
   "Tell us about a time you worked with a difficult team member.",
   "How would you handle a disagreement at work?",
   "Estimate the US market for commercial HVAC.",
   "Why Trane, and what do you know about it?",
   "Give an example of a challenging situation and how you overcame it.|Engineering interns",
   "How would you check that a hole's center is in the right place on a drawing?|Engineering interns"
  ],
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
  "src": "Candidate reports (intern reports on Glassdoor) describe two to four rounds, mostly technical on data structures, language basics and the resume, plus an HR screen.",
  "q": [
   "Linked list problems, merge sort, and finding the max of an array.",
   "C basics: storage classes, memory management, malloc vs calloc.",
   "25 cars, 5 lanes: the fewest races to find the fastest 5.",
   "Build AND, OR and XOR gates and latches from 2:1 muxes.|Hardware interns",
   "What PMOS to NMOS ratio gives equal rise and fall times in a CMOS inverter?|Hardware interns"
  ],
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
  "src": "Candidate reports (intern reports on Glassdoor) describe a phone screen and a one on one interview mixing project questions, technical basics and logic puzzles.",
  "q": [
   "Why did you choose that method in your project, and why was it needed?",
   "Basics such as trees and parent and child nodes, reversing a linked list, and eigenvalues.",
   "A 4-month project looks like it won't finish on time. What do you do?",
   "What was the hardest problem you faced on a project?",
   "Tell me about yourself beyond what is on your resume.",
   "Describe a project you managed on your own from start to finish.|Software interns"
  ],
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
  "src": "A small number of candidate reports on Glassdoor describe approachable interviews focused on personality, with one team asking many technical questions for about an hour.",
  "q": [
   "Tell me about your favorite leadership experience and what you learned.",
   "Tell me about a time you worked with someone difficult.",
   "Draw a stress-strain diagram and explain it.|Graduate engineers",
   "What is the K factor for distribution transformers?|Engineers",
   "Why did you apply for this position?|Full-time roles"
  ],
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
  "t": "Beam bending|Gears and torque",
  "n": "Mechanical fundamentals and project work: beam stresses under load, gear ratios with speed and torque, load sharing in composite parts. A short intro, then mostly technical.",
  "src": "A small number of candidate reports on Glassdoor describe two rounds focused on mechanical fundamentals like beam bending and on past projects, after a short intro.",
  "q": [
   "Show me your projects and explain why you designed them that way.",
   "Explain how a transformer works.",
   "To raise an I-beam's load capacity, would you switch aluminum to steel or make it bigger?|Mechanical engineering interns",
   "A gearbox takes 1000 rpm in and gives 100 rpm out. What can you say about it?|Mechanical engineering interns",
   "What stresses does a beam see when supported at both ends and loaded in the middle, or laid across a canyon?|Mechanical engineering interns",
   "Why do icebergs float?|Mechanical engineering interns",
   "Your SolidWorks experience and personal technical projects.|Mechanical engineering interns"
  ],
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
  "src": "Candidate reports (software intern reports on Glassdoor) describe a coding test, one technical interview and a behavioral panel interview.",
  "q": [
   "Tell me about a time you juggled several priorities.",
   "Review this code snippet and find the problems.|Software interns",
   "Explain how you solved the online assessment problems.|Software interns",
   "Present recent work you are proud of, and what project you would want here.|Research interns",
   "Batch norm vs layer norm, precision and recall, and handling class imbalance.|Machine learning engineers"
  ],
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
  "src": "Candidate reports (intern reports on Glassdoor) describe a short HR screen and a 30 minute interview, mostly behavioral with resume and domain questions.",
  "q": [
   "Have you held a leadership role, and how did you do?",
   "Tell me about a time you had to work on your own.",
   "Write a linked list.",
   "Which pandas method joins two tables?|Data science interns"
  ],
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
  "src": "Candidate reports (intern reports on Glassdoor) describe an HR screen and one main team interview, mostly behavioral with discussion of past work.",
  "q": [
   "Explain a few basic circuit laws and circuits.",
   "What AI project have you done?",
   "What did you learn in a given course, and how would you handle this situation?",
   "Why this position and this team?"
  ],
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
  "src": "Candidate reports (intern reports on Glassdoor) describe an HR screen with some resume questions, then a technical round on projects, C and C++, Linux and digital logic.",
  "q": [
   "Write a state machine in Verilog from a given graph.",
   "Blocking vs non-blocking assignments, static timing analysis, and building a function from muxes.",
   "Synchronous vs asynchronous design.",
   "Linux commands, such as what grep does.",
   "Draw a CMOS inverter; NMOS vs PMOS trade-offs in an LDO.|Analog interns",
   "Where does malloc get memory from? A C++ quiz with time complexity questions.|Software interns",
   "Modules vs packages, versioning, and the SOLID principles.|Software interns"
  ],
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
  "src": "A small number of candidate reports on Glassdoor describe a 30 minute call with an engineer and a 30 minute call with the manager, mixing behavioral questions with team specific technical ones.",
  "q": [
   "Where is this structure most likely to fail?",
   "Describe the vibration modes of two plates floating in space.",
   "Given a simple structure, find the forces, moments and internal loads.|Engineering interns",
   "How do you set up connections between parts in an FEA model?|Test engineering interns",
   "Analyze a simple hardware system for drain rate and heat exchange.|Test engineering interns",
   "Design a clothes dryer from scratch.|Test engineering interns",
   "Why did you choose this for your project, and how do first principles back it up?|Test engineering interns",
   "What is the relationship between stress, strain and force?|Test engineering interns"
  ],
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
  "src": "Candidate reports (software intern reports on Glassdoor) describe a recruiter screen, a coding test, a 45 minute coding interview, then problem breakdown and learning rounds.",
  "q": [
   "A decomposition round: break an open design problem into parts with the interviewer.|Software interns",
   "A learning round: use an unfamiliar API and debug its code.|Software interns",
   "Array manipulation for a stock portfolio, or a matching app for employees.|Software interns",
   "Hash map matching, then stacking with edge cases, then optimizing under constraints.|Forward deployed interns",
   "Tell me about a time you really struggled with something technical.|Forward deployed interns",
   "Why Palantir, and how do you use AI day to day?|Software interns"
  ],
  "ng": {
   "f": "code",
   "d": 60,
   "src": "New grad reports describe the same coding plus problem breakdown rounds.",
   "pres": false
  }
 },
 "Lam Research": {
  "f": "beh",
  "d": 60,
  "p": false,
  "t": "Internship project|Your experience|Questions for them",
  "n": "Conversational, often an hour with the hiring manager: company overview, the internship project, your experience, then your questions. Little technical testing.",
  "src": "Candidate reports (intern reports on Glassdoor) describe one conversational interview with the hiring manager about the project and your experience.",
  "q": [
   "How would you recommend a new material for use in hardware manufacturing?",
   "Tell me about a time you dealt with a difficult teammate.",
   "Describe your role in your previous internship.",
   "A multi-station chamber averages out film variation, but what hardware inside it could still cause non-uniformity?|Mechatronics engineers",
   "Failure modes in semiconductor processes and material characterization methods.|Engineers"
  ],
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
  "src": "A small number of candidate reports on Glassdoor describe a coding test and up to three rounds mixing coding, machine learning and project questions.",
  "q": [
   "ML fundamentals, dynamic programming, and implementing attention with a KV cache.",
   "Sort a list of XY points around you and filter out corrupted data.",
   "Matrix questions in the technical round.",
   "Introduce your projects."
  ],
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
  "src": "Candidate reports (software intern reports on Glassdoor) describe an online test and 45 minute practical coding rounds, often parsing data, with an integration round.",
  "q": [
   "A three-part practical coding question built on hash maps.|Software interns",
   "Match invoices to payments under rules that get looser in each part.|Software interns",
   "Parse a string input, then add logic on top, sometimes calling an API.|Software interns",
   "Rewrite this code so it is cleaner and parameters can change without edits.|Software interns",
   "Parse a list of flights and costs, then find a route with one connection.|Software engineers"
  ],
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
  "src": "Candidate reports (intern reports on Glassdoor) describe a short screen and one or two technical interviews on digital design or programming, sometimes with a short presentation.",
  "q": [
   "FSMs, digital design and static timing analysis, plus questions on your resume projects.",
   "Medium data structures problems, then designing a system with OOP.",
   "Logic gates and your past experience.",
   "AMBA bus protocols (AHB, APB), linting, blocking vs non-blocking, and verification setups.|Verification interns",
   "Build a browser history class with a size limit, visit, back and forward.|Software interns",
   "Longest common subsequence and best time to buy and sell a stock.|Software interns",
   "An N by N by N cube is built from small cubes. How many small cubes are on the surface?|Software interns",
   "How does an RC circuit's response change when you increase R or C?|Design engineers"
  ],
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
  "src": "Candidate reports (intern reports on Glassdoor) describe a recruiter call and a hiring manager interview, both mostly behavioral.",
  "q": [
   "Digital electronics concepts and number conversions.",
   "Digital and analog circuits and microprocessors.",
   "What do you want to gain from this internship?",
   "Why Johnson Controls, and what are your strengths and weaknesses?",
   "What is the most technical project you have worked on?|Software interns"
  ],
  "ng": {
   "f": "beh-lean",
   "d": 45,
   "src": "Graduate program reports add some technical questions.",
   "pres": false
  }
 },
 "GE Vernova": {
  "f": "beh-lean",
  "d": 30,
  "p": false,
  "t": "Leadership|Teamwork|Interest in energy",
  "n": "Mostly behavioral: leadership, working in a team, spotting and reducing failures, what you know about the business (wind, gas, grid) and your studies. Add one basic technical question tied to the business, such as how a gas turbine works.",
  "src": "A small number of candidate reports on Glassdoor describe a manager interview that is mostly behavioral with questions about the business and your studies.",
  "q": [
   "Are you familiar with the simulation tools on your CV, and how do you use AI?",
   "Tell me about new information that made you change your plan.",
   "How do you respond when a colleague struggles with a task, or won't cooperate?",
   "Boilers and an in-depth look at one of your projects.|Engineering interns",
   "Find the middle of a linked list in one pass.|Engineering interns",
   "Why do you want to intern here?|Engineering interns"
  ],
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
  "src": "Candidate reports (intern reports on Glassdoor) describe two rounds: one on background and resume, then a very technical round on digital logic and architecture.",
  "q": [
   "Explain a mux to a five-year-old.",
   "Basics of digital and analog electronics.",
   "Explain one of your projects.",
   "C++ and OOP concepts.|Software interns"
  ],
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
  "src": "Candidate reports (software intern reports on Glassdoor) describe a phone screen, then rounds mixing behavioral project walkthroughs with live coding.",
  "q": [
   "Swap two numbers without a third variable, and reverse a number.",
   "What would you do if you couldn't finish a project on time?",
   "Two sum, and a substring counting problem like KMP.|Software interns",
   "Data structures problems and low-level design.|Software interns",
   "Implement a queue with two stacks.|Software engineers"
  ],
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
  "src": "Candidate reports (intern reports on Glassdoor) describe a phone interview and one or two video calls with the department, walking through the resume with behavioral questions.",
  "q": [
   "Talk about an engineering challenge you overcame recently.",
   "Why Corning, and why are you a good candidate?",
   "Tell me about a time you worked in a team.",
   "Sum an array in pseudocode, and write a function that swaps two integers.|IT interns",
   "Prepare a 15-minute presentation on a topic you choose.|IT interns"
  ],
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
  "t": "Object oriented coding|Past experience",
  "n": "After a short recruiter chat about past internships, back to back technical rounds: an object oriented coding problem, plus a behavioral round.",
  "src": "Candidate reports (software intern reports on Glassdoor) describe a short recruiter call, then back to back technical rounds with object oriented coding, and a behavioral round.",
  "q": [
   "LeetCode medium to hard: matrices, strings, dynamic programming, greedy.",
   "A sliding window problem with an optimal, low-memory solution.|Software interns",
   "Build a rolling counter.|Software interns",
   "What is the difference between an RDD and a DataFrame in Spark?|Forward deployed engineers"
  ],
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
  "src": "Candidate reports (software intern reports on Glassdoor) describe a coding test, a recruiter call, then one hour technical and one hour behavioral interviews back to back.",
  "q": [
   "Basic stack and linked list questions.",
   "Why LinkedIn?",
   "Lowest common ancestor of a binary tree.|Software interns",
   "Word ladder: shortest transformation between two words.|Software engineers"
  ],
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
  "src": "A small number of candidate reports on Glassdoor describe an online test, two coding exercise rounds and a culture fit round.",
  "q": [
   "Which Airbnb core value do you connect with most, and why?",
   "Is there something you thought you couldn't do but did?",
   "A string manipulation coding problem.|Software interns",
   "Paginate listings by score, n per page.|Software interns",
   "Simulate water poured over terrain and show where it settles.|Software interns"
  ],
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
  "src": "Candidate reports (software intern reports on Glassdoor) describe a one hour coding round, a one hour codebase round and a 30 minute behavioral round.",
  "q": [
   "In your project, did anything not go as planned?|Software engineers",
   "Tell me about a time you learned from others.|Software engineers",
   "What would you do if the scope changed partway through?|Software engineers",
   "In your project, did anything not go as planned?|New grad engineers",
   "Tell me about a time you learned from others.|New grad engineers"
  ],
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
  "src": "Candidate reports (software intern reports on Glassdoor) describe a coding test, a recruiter call, two technical interviews and manager rounds.",
  "q": [
   "Find all entries with a given date, first in an unsorted list, then a sorted one.|Software interns",
   "Which data structure suits concurrent access?|Software interns",
   "Explain multithreading, and which inputs favor one approach over another in time and space.|Software interns",
   "Implementation-focused problems with algorithm parts and follow-ups, such as Huffman encoding.|Software interns",
   "Tell me about a difficult project you took on recently.|Software interns"
  ],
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
  "src": "Candidate reports (software intern reports on Glassdoor) describe a project plus coding round and a behavioral round on values, sometimes after a logic quiz.",
  "q": [
   "How do the vtable and vpointer work in C++?",
   "Describe a project you are proud of.",
   "Present a project, then an easy recursion problem.|Software interns",
   "LeetCode and debugging questions, plus normal behavioral ones.|Software interns",
   "What is the difference between an interface and an abstract class?|Software interns"
  ],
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
  "src": "Candidate reports (technology intern reports on Glassdoor) describe a coding test, then a Power Day of three hour long interviews: technical case, coding and behavioral.",
  "q": [
   "Tell me about a time you challenged the status quo.",
   "Tell me about a time you persuaded someone to see things your way.",
   "Tell me about a time you learned something new for a task.",
   "Tell me about a mistake and what you learned from it.",
   "Case math: profits of an amusement park, or a restaurant coupon program.|Business analyst interns"
  ],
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
  "src": "A small number of candidate reports on Glassdoor describe a behavioral screen, then two or three coding or networking rounds.",
  "q": [
   "Find and fix the bugs in an existing algorithm.|Software interns",
   "Merge two sorted arrays of different lengths.|Software interns",
   "Remove duplicates from a linked list; ACID properties and networking basics.|Software interns",
   "When would you use a linked list over an array? What are constructors and destructors?|Software interns",
   "Explain how malloc works from user space down to hardware.|Software engineers"
  ],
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
  "src": "Candidate reports (intern reports on Glassdoor) describe an HR round and a hiring manager round, with technical questions on core concepts for the role.",
  "q": [
   "Embedded C, microcontrollers and RTOS questions.",
   "Why NXP, and what do you know about the company?",
   "Where in memory are the variables in your code stored?|Software interns",
   "Op amp design and Bode plots.|Analog interns",
   "Explain how a FIFO works, and build an AND gate from a mux in Verilog.|Verification interns"
  ],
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
  "src": "Candidate reports (BAE Systems USA intern reports on Glassdoor) describe a recruiter call and one or two interviews about background with a few basic technical questions.",
  "q": [
   "Arrays vs linked lists and runtime analysis.",
   "How would you prioritize several tasks on a short deadline?",
   "How much Python experience do you have?",
   "Failure theories, stress-strain behavior, material selection and cyclic loading.|Mechanical engineers",
   "The four pillars of OOP, smart pointers and virtual functions.|Software interns",
   "What are big-endian and little-endian?|Software interns"
  ],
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
  "src": "Candidate reports (intern reports on Glassdoor) describe a hiring manager conversation about school and past work, with technical rounds on C and C++ for some teams.",
  "q": [
   "Describe one of your greatest technical achievements.|Engineering interns",
   "Tell me about working with a difficult colleague and still getting the job done.|Engineering interns",
   "Why General Atomics?|Engineering interns",
   "What is inheritance?|Software interns",
   "How does your skill set make you right for this position?|Software interns"
  ],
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
  "src": "Candidate reports (engineering intern reports on Glassdoor) describe on campus interviews with two engineers that were fully behavioral with STAR questions.",
  "q": [
   "Tell me about a difficult problem you solved.",
   "Tell me about a time you had to teach someone.",
   "Are renewables a threat or an opportunity for oil and gas?",
   "Tell me about critical feedback you got and how you handled it.",
   "Why ExxonMobil?",
   "What did you teach yourself recently? What do you think of Java?"
  ],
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
  "src": "A small number of candidate reports on Glassdoor. They describe team matching with several short interviews, mostly technical: digital design, state machines, some Verilog, and C or C++ basics, with a short HR part.",
  "q": [
   "What are setup and hold time?",
   "What have you used an oscilloscope for?",
   "Power electronics components.",
   "Explain polymorphism with an example.",
   "Tell me about a time you saw or did something unsafe.",
   "How would you process this thin film?|Process interns",
   "Project deep dive, then RTOS and C questions.|Firmware engineers"
  ]
 },
 "Leidos": {
  "f": "beh-lean",
  "d": 30,
  "p": true,
  "t": "Behavioral and motivation|Resume projects|Career goals",
  "n": "A panel style interview. Start with behavioral and motivation questions, then ask the candidate to walk through one or two resume projects at a moderate technical depth. Ask where they see their career going.",
  "src": "A small number of candidate reports on Glassdoor. They describe a virtual panel with simple behavioral questions, a walk through of resume projects, and questions about career goals.",
  "q": [
   "Why your major, and why this industry?",
   "What is multithreading, and where have you used it?|Software interns",
   "Deep dive on a resume project: the specific tools, functions and libraries.|Software interns",
   "Can you get a secret-level clearance, and are you fine working on national security systems?|Software interns",
   "Find the maximum value in an array.|Software interns",
   "Process vs thread, smart pointers in C++, and stack vs heap.|Software engineers"
  ]
 },
 "Chevron": {
  "f": "beh-lean",
  "d": 30,
  "p": false,
  "t": "STAR behavioral|Teamwork and safety|Why Chevron",
  "n": "Mostly behavioral in the situation, action, result format. Ask about teamwork, a hard challenge, a time they put safety first, and why energy and Chevron. Push for specific actions and results. Add one technical question from their field or research, such as how to scale up a chemical process.",
  "src": "A small number of candidate reports on Glassdoor. They describe short one on one or two person interviews, often from career fairs, made of behavioral questions in the situation, action, result format, sometimes with questions on your field or research.",
  "q": [
   "Tell me about a conflict at work or school.",
   "How would you scale up a chemical process?",
   "Tell me what you know about LNG.",
   "How well do you know Excel?",
   "Explain inheritance in object-oriented programming.|Software interns",
   "Tell me about an issue with a supervisor or colleague and how you resolved it.|Software interns"
  ]
 },
 "Bechtel": {
  "f": "beh-lean",
  "d": 45,
  "p": false,
  "t": "Behavioral and goals|Technical projects|Core engineering basics",
  "n": "Mostly behavioral. Ask about goals and how the candidate overcame a challenge, then ask about a technical project. Add one or two simple core engineering questions from their major, like statics or fluids basics.",
  "src": "A small number of candidate reports on Glassdoor. They describe mostly behavioral interviews about goals and challenges, questions on technical projects, and some simple core subject questions.",
  "q": [
   "Describe the characteristic curves of a centrifugal pump.",
   "What are Newtonian and non-Newtonian fluids? Give examples.",
   "Compare conduction, convection and radiation.",
   "Tell me about an idea you put in place that didn't work.",
   "Tell me about dealing with a difficult person on a team.",
   "Why Bechtel, and how do you take on a challenge?",
   "Basics of electrical machines and power systems.|Electrical interns"
  ]
 },
 "Abbott": {
  "f": "beh",
  "d": 30,
  "p": false,
  "t": "Tell me about yourself|Resume walk through|Why Abbott and healthcare",
  "n": "Light and behavioral. Ask the candidate to introduce themselves and talk through their resume, then ask why Abbott and healthcare. Keep technical questions out unless they bring up a project, then ask one follow up.",
  "src": "Candidate reports (on Glassdoor) describe friendly interviews that are not very technical: tell me about yourself, a resume walk through, and fit with the role. A few roles add a short case or a technical expert round.",
  "q": [
   "A device has a known problem. Walk me through how you would design a test to find the root cause.",
   "Tell me about this project and your role in it.",
   "What was your favorite class, and what coding experience do you have?",
   "Why Abbott?",
   "A pricing case with data analysis in Excel.|Business interns"
  ]
 },
 "GE HealthCare": {
  "f": "mixed",
  "d": 45,
  "p": false,
  "t": "Resume project deep dive|Technical basics for the role|Behavioral fit",
  "n": "Start from a resume project and dive deep, then ask basics for the role, such as coding fundamentals for software or core engineering for hardware. Finish with a few behavioral questions about fit with the job.",
  "src": "Candidate reports (on Glassdoor) describe a screen and a hiring manager round. Interviewers start from projects, go to basics, then dive deep. Some software roles add a short coding test and a recorded interview.",
  "q": [
   "Projects, OOP concepts, basic data structures, C and C++, and embedded coding.",
   "Tell me about a time things were hard but you didn't give up.",
   "Why this field of engineering, and why GE HealthCare?",
   "What do you know about GE HealthCare?",
   "Introduce yourself and discuss projects you have worked on.|Systems engineering interns"
  ]
 },
 "Lyft": {
  "f": "code",
  "d": 45,
  "p": false,
  "t": "Practical coding task|Computer science fundamentals|Domain round for the team",
  "n": "A practical coding interview, close to a real work task, followed by computer science fundamentals. If the candidate names a domain like mobile or backend, add a short domain question. Keep behavioral questions to one at the end.",
  "src": "A small number of candidate reports on Glassdoor. They describe an online assessment, a project style coding task, a general technical round and a domain specific technical round.",
  "q": [
   "Tell me about a time you had to think on your feet.",
   "A Byteboard interview mixing frontend and backend work in a real codebase.|Software interns",
   "LeetCode problems focused on dynamic programming and queues.|Software interns",
   "Tell me about your experience with ML or generative AI.|Software interns",
   "Build a binary heap and add and delete a node; merge two sorted arrays.|Software engineering interns",
   "Find the smallest window in a string that contains all the target characters.|Software engineers"
  ]
 },
 "Instacart": {
  "f": "code",
  "d": 60,
  "p": false,
  "t": "Long coding session|Behavioral|Light system design",
  "n": "A long coding session with one practical problem that grows in parts, then a short behavioral section. For stronger candidates add a light system design question. Expect clean, working code, not only an idea.",
  "src": "Candidate reports (on Glassdoor) describe long rounds: one or two coding sessions of an hour or more, a behavioral round, and an easier system design round.",
  "q": [
   "A queueing or dynamic programming problem, then a case study tied to Instacart's modeling work.",
   "Design an ETA prediction model for grocery delivery, with features and metrics.|Machine learning engineers",
   "How would you handle severe class imbalance in a fraud model?|Machine learning engineers",
   "One shopper has several orders with different start times and durations. Find the average wait time.|Software engineers"
  ]
 },
 "PayPal": {
  "f": "code",
  "d": 45,
  "p": false,
  "t": "Data structures and algorithms|Resume projects|Behavioral",
  "n": "Mostly coding at an easy to medium level, with data structures and algorithms. Start with a short talk about a resume project, then give one or two problems, and end with a behavioral question.",
  "src": "Candidate reports (on Glassdoor) describe an easy online assessment, a recruiter screen, then two technical rounds with easy to medium coding problems and a talk about past projects.",
  "q": [
   "A simple SQL question.",
   "Describe a project you were most passionate about, and why.",
   "Two medium data structures and algorithms problems.|Software interns",
   "Write a Fibonacci class that returns the next number each call.|Software interns",
   "A disjoint set union (union-find) problem.|Software interns"
  ]
 },
 "Visa": {
  "f": "mixed",
  "d": 30,
  "p": false,
  "t": "Motivation and competency|Quick coding and data structures|Language and web basics",
  "n": "A short interview. Open with why Visa and a competency question, then give one quick coding task like building a basic data structure. Add theory questions on their main language, APIs or web basics, and ask about one project.",
  "src": "Candidate reports (on Glassdoor) describe short interviews of about 30 minutes: motivation and competency questions, a quick coding task, basic data structure work, and theory on languages and web technology.",
  "q": [
   "What do you know about Visa Direct, and where are payments heading?",
   "An online test of four HackerRank problems, two easy-medium and two medium-hard.|Software interns",
   "Build a string with exactly a copies of 'a' and b copies of 'b' under a given rule.|Software interns",
   "What visibility keywords does Java have, and what is the default?|Software interns",
   "Walk through your projects and tech stack, plus common behavioral questions.|Software interns"
  ]
 },
 "Robinhood": {
  "f": "mixed",
  "d": 60,
  "p": false,
  "t": "Algorithm problem|Project discussion|Behavioral",
  "n": "One longer final style interview. Discuss a project in depth, give one algorithm problem, then ask behavioral questions. Keep the pace steady and ask why they made each choice.",
  "src": "Candidate reports (on Glassdoor) describe an online assessment, a recruiter call, then a final round of about an hour and a half with a project talk, an algorithm problem and behavioral questions.",
  "q": [
   "Why Robinhood, and what do you know about investing?",
   "Name three things you look for in a company.",
   "LeetCode medium to hard problems, often in two parts.|Software interns",
   "A simple DFS graph problem plus STAR behavioral questions.|Software interns",
   "Tell me about a disagreement with a teammate and how you handled it.|Software interns"
  ]
 },
 "Coinbase": {
  "f": "beh-lean",
  "d": 30,
  "p": false,
  "t": "Hiring manager questions|Team fit|Why crypto and Coinbase",
  "n": "Mostly behavioral, after a reasoning test the candidate already took. Ask hiring manager style questions about past work and ownership, then why crypto and Coinbase. Ask one follow up on a technical project if they bring it up.",
  "src": "A small number of candidate reports on Glassdoor for general intern roles. They describe a cognitive test, a short recruiter screen, then 30 minute hiring manager and team interviews. Software roles likely add coding.",
  "q": [
   "Build a simple bank payment system.",
   "What do you know about crypto, and what is staking?",
   "Which part of Coinbase's mission excites you most?",
   "Two sum, then a behavioral question about building a team.|Software interns",
   "A class design question rather than pure LeetCode.|Software interns",
   "Think out loud as you code so they can follow your reasoning.|Software interns"
  ]
 },
 "Pinterest": {
  "f": "code",
  "d": 45,
  "p": false,
  "t": "Warm up coding problem|Harder algorithm problem|Graphs and dynamic programming",
  "n": "A pure coding interview. Start with a short warm up problem, then a harder one that can involve graphs, search or dynamic programming. Ask for a working solution first, then improvements. Keep behavioral questions very short.",
  "src": "Candidate reports (on Glassdoor) describe a timed coding assessment, a recruiter call, then a technical interview with a warm up question and a harder algorithm problem.",
  "q": [
   "When did you take the lead on a project?",
   "A hash map array question and a backtracking graph question.|Software interns",
   "Two coding questions: a minimum element problem and a graph traversal.|Software interns",
   "A hashing problem with close attention to time and space complexity.|Software interns",
   "Why Pinterest, which area do you want to work in, and tell me about a project.|Software interns"
  ]
 },
 "Snap": {
  "f": "code",
  "d": 45,
  "p": false,
  "t": "Short behavioral intro|Graph problems with search|Backtracking",
  "n": "Start with about ten minutes of behavioral questions, then a coding problem, often a grid or graph problem solved with depth first search or backtracking. Expect a follow up that changes the problem.",
  "src": "A small number of candidate reports on Glassdoor. They describe two back to back 45 minute interviews that open with brief behavioral questions, then mostly graph problems with depth first search and backtracking.",
  "q": [
   "Tell me about a time you dropped the ball.",
   "Top k frequent elements and a simple hash map problem.|Software interns",
   "Course Schedule I and II, or ordering package downloads by their dependencies.|Software interns",
   "How do you balance getting work done with learning new skills?|Software interns",
   "How would you analyze data from an experiment testing for eye strain?|Research interns"
  ]
 },
 "Spotify": {
  "f": "mixed",
  "d": 45,
  "p": false,
  "t": "Coding and data structures|System design basics|Culture and values",
  "n": "Split the time between coding with data structures and a short system design basics question. End with culture and values questions about teamwork and how the candidate learns.",
  "src": "A small number of candidate reports on Glassdoor. They describe an online coding test, then two team interviews: one on coding and data structures or system design basics, one on culture and values.",
  "q": [
   "How do you approach collaboration?",
   "Describe the tech stack you use.",
   "Why did you apply here?",
   "What does data science mean to you?|Data interns"
  ]
 },
 "Roblox": {
  "f": "mixed",
  "d": 45,
  "p": false,
  "t": "Problem solving puzzles|Coding|Behavioral and work scenarios",
  "n": "Open with a behavioral question and a work scenario, then a coding problem. Add a short logic puzzle and ask the candidate to explain their thinking out loud, since problem solving is weighed heavily.",
  "src": "Candidate reports (on Glassdoor) describe a long online assessment with coding, problem solving games and work scenarios, then one day of interviews: behavioral first, then technical.",
  "q": [
   "An online test of game-like puzzles: block coding, building a car for different terrains, optimizing a factory's profit.|Software interns",
   "Sliding window and BFS/DFS problems, then how to optimize.|Software interns",
   "Implement a trie and a topological sort.|Software interns",
   "Tell me about a time you missed a goal and had to tell your manager.|Software interns",
   "Tell me about explaining something technical to non-technical people.|Software interns"
  ]
 },
 "Datadog": {
  "f": "code",
  "d": 45,
  "p": false,
  "t": "Medium coding problems|Reading an unfamiliar codebase|Why Datadog",
  "n": "Mostly coding at a medium level. Include a task where the candidate reads and extends a small piece of existing code, then ask why Datadog and what they want to build.",
  "src": "A small number of candidate reports on Glassdoor. They describe a timed test with two medium problems, a recruiter screen asking why Datadog, and a technical round that can include exploring an existing codebase.",
  "q": [
   "Count pairs of indices whose values differ by more than a threshold.|Software interns",
   "Why Datadog? Walk through a past project, ideally from an internship.|Software interns",
   "A variant of product of array except self.|Software engineers",
   "A coin knapsack problem solved with dynamic programming.|Software engineers"
  ]
 },
 "TSMC": {
  "f": "proj",
  "d": 30,
  "p": false,
  "t": "Resume deep dive|Lab and equipment experience|Process engineering basics",
  "n": "A short technical talk with a manager about the resume. Pick one engineering or lab project and dig deep: what equipment they used, how it works, what went wrong and how they fixed it. Add a semiconductor process basics question. No behavioral questions.",
  "src": "A small number of candidate reports on Glassdoor. They describe one 30 minute round with a manager that is a deep dive into resume and engineering experience, often with no behavioral questions.",
  "q": [
   "Why TSMC over other companies?",
   "Describe a technical challenge you faced.",
   "Semiconductor device physics and your research experience.",
   "What setbacks have you had?",
   "Tell me about your AI and machine learning experience."
  ]
 },
 "ASML": {
  "f": "mixed",
  "d": 45,
  "p": false,
  "t": "General questions|Technical questions for the role|Hiring manager fit",
  "n": "Mix general motivation questions with technical questions tied to the role, such as optics, mechatronics, control or software. Ask how a project worked in detail and how they would test it. End with why ASML.",
  "src": "Candidate reports (on Glassdoor) describe a recorded screen or a call, then one or two rounds with the hiring manager and group lead that mix general and technical questions.",
  "q": [
   "How would you approach the internship's project problem, and what workflow would you follow?",
   "Why ASML, and why are you a good fit?",
   "What was your favorite class or project, and your toughest challenge?",
   "Walk through all the projects on your CV."
  ]
 },
 "Arm": {
  "f": "mixed",
  "d": 45,
  "p": false,
  "t": "Computer architecture and C|Problem solving explained clearly|Behavioral",
  "n": "Mix technical and behavioral. Ask about computer architecture, caches or pipelines for hardware roles and C or C++ for software roles. Push the candidate to explain each step clearly. Add one or two behavioral questions.",
  "src": "Candidate reports (on Glassdoor) describe a recorded assessment with some behavioral and technical questions, then a team interview with engineers that mixes technical and behavioral questions and expects clear explanations.",
  "q": [
   "What was the hardest challenge in your project, and what would you improve now?",
   "What is the difference between a process and a thread?|Software interns",
   "What role do you usually take in a group?|Software interns",
   "What interests you about Arm?|Software interns",
   "Detailed C++ questions; know your language well.|Software engineers"
  ]
 },
 "Halliburton": {
  "f": "proj",
  "d": 30,
  "p": false,
  "t": "Present a project|Oil and gas basics|Reasoning and HR questions",
  "n": "Ask the candidate to present one project and answer follow ups like how they would improve it. Add a few petroleum or mechanical basics, such as flow through porous rock or well completion. Keep it short with a couple of HR questions.",
  "src": "Candidate reports (on Glassdoor) describe short interviews where candidates present a project, basic oil and gas technical questions, and in some regions a written test of English, mechanics and reasoning.",
  "q": [
   "What is a well completion, what is skin, and what is Darcy's law?",
   "What do you know about Halliburton's product lines, such as cementing and Baroid?",
   "Describe projects you have worked on.",
   "Are you open to traveling for work?",
   "How many basketballs would fill this room?|Full-time roles"
  ]
 },
 "Intuitive": {
  "f": "beh-lean",
  "d": 45,
  "p": false,
  "t": "Resume walk through|Conflict and teamwork|Quality and process basics",
  "n": "Mostly behavioral and personal. Walk through the resume, ask about a disagreement with a peer, and what the candidate values. Add a quality or process question such as root cause analysis or improvement methods.",
  "src": "A small number of candidate reports on Glassdoor. They describe a recruiter screen then several calls with the hiring manager and team, focused on character and resume, with some process and quality questions.",
  "q": [
   "Describe a medical robotics project you worked on.",
   "How do you learn a new technology?",
   "Tell me about a time you overcame failure.",
   "Why Intuitive, and why this internship?",
   "Stress-strain curves and I-beams.|Engineering interns"
  ]
 },
 "Johnson & Johnson MedTech": {
  "f": "beh",
  "d": 30,
  "p": false,
  "t": "Teamwork and conflict|Problem solving stories|Why healthcare",
  "n": "Fully behavioral. Ask about teamwork, conflict, solving a hard problem and why medical devices. Keep answers to about two minutes each, since the first round is often recorded.",
  "src": "A small number of candidate reports on Glassdoor for engineering co-ops. They describe a recorded video interview with three questions, then a call with the team that is all behavioral.",
  "q": [
   "What challenges came up in your project, and how did you resolve them?",
   "Tell me about a time you worked on a team.",
   "Give an example of an ethical dilemma and how you would respond.|Process engineers",
   "Tell us about a mistake you made and how you followed up on it.|Process engineers",
   "How do you approach a hard problem with no clear answer?|Process engineers"
  ]
 },
 "Seagate": {
  "f": "proj",
  "d": 45,
  "p": false,
  "t": "Project presentation|Know your own work deeply|Role fit",
  "n": "Ask the candidate to present a project they did and run through it in detail. Probe whether they truly understand every part, such as why a design choice was made and what the data showed. Finish with a couple of fit questions.",
  "src": "Candidate reports (on Glassdoor) describe a short recruiter screen, then a technical interview where candidates present projects they have done and must know them well.",
  "q": [
   "What was the hardest part of your project, and why?",
   "Tell me more about your project.",
   "What is one thing you would like to learn here?",
   "Which optical setups have you built yourself, and how?|Optical engineers"
  ]
 },
 "Baker Hughes": {
  "f": "beh-lean",
  "d": 30,
  "p": false,
  "t": "Tell me about yourself|University project walk through|Experience and fit",
  "n": "Start with background and motivation, then ask the candidate to describe a university project from their resume in some technical detail. Keep it friendly and focused on experience and fit for the role.",
  "src": "Candidate reports (on Glassdoor) describe friendly interviews with hiring managers about background and experience, often asking the candidate to describe a university project from their resume.",
  "q": [
   "Name the main parts of a motor.",
   "What happens to an airfoil in a flow?",
   "Tell me about a time you saw a weakness in yourself and what you did about it.",
   "Tell me about a conflict and how you resolved it, and a challenging project and its outcome.",
   "Why Baker Hughes, and why this degree?",
   "Tell me about working with someone whose personality differs from yours.|Engineering interns"
  ]
 },
 "Edwards Lifesciences": {
  "f": "beh",
  "d": 30,
  "p": false,
  "t": "Conflict resolution|Resume questions|Teamwork",
  "n": "A 30 minute behavioral interview with managers. Ask about the resume, a conflict and how it was resolved, and teamwork. Add one light technical follow up only if they mention a relevant project.",
  "src": "A small number of candidate reports on Glassdoor. They describe 30 minute interviews with one or more managers, mostly behavioral, with questions on conflict resolution and the resume.",
  "q": [
   "Present projects you finished using the skills this internship needs.",
   "What technical skills do you have?",
   "Do you know what our company does?",
   "Where do you see yourself in five years?",
   "Tell me about your past internship."
  ]
 },
 "ServiceNow": {
  "f": "mixed",
  "d": 45,
  "p": false,
  "t": "Resume project questions|Data structures and coding|Low level design",
  "n": "Start by asking about one simple resume project in detail. Then give a data structures problem, and if time allows, a small object oriented design task such as designing the classes for a parking lot. Ask a JavaScript or core subject question if the candidate knows it.",
  "src": "A small number of candidate reports on Glassdoor. They describe a recruiter screen and a technical round with resume project questions, data structures and sometimes low level design.",
  "q": [
   "Find the length of the longest consecutive sequence in an array.|Software interns",
   "How would you design a vending machine?|Software interns",
   "Explain a project's technical parts and its impact.|Software interns",
   "Data structure problems in Java and questions on prompt engineering.|Software interns",
   "Why ServiceNow?|Software interns"
  ]
 },
 "Workday": {
  "f": "code",
  "d": 45,
  "p": false,
  "t": "Easy to medium coding|Talking with developers|Hiring manager chat",
  "n": "A simple technical interview with one or two easy to medium coding problems, then a short chat like a hiring manager would have about interests and fit.",
  "src": "A small number of candidate reports on Glassdoor. They describe an online test with two easy to medium problems, then technical rounds with developers and a short hiring manager chat.",
  "q": [
   "Write a function that computes x to the power y.",
   "How do you handle running into errors?",
   "Two medium LeetCode problems in about an hour.|Software interns",
   "Explain REST APIs, and how you would call an LLM API and store the output in a database.|Software interns",
   "What are the four principles of OOP?|Software interns"
  ]
 },
 "Atlassian": {
  "f": "mixed",
  "d": 45,
  "p": false,
  "t": "Live coding with data structures|Values and culture|Leadership stories",
  "n": "Split the time between a live coding problem with data structures and a values round. Ask how the candidate showed ownership, worked openly with a team and put the customer first.",
  "src": "A small number of candidate reports on Glassdoor. They describe an online test with three problems, a live coding round on data structures, and a culture and values round.",
  "q": [
   "Tell me about a time you got constructive feedback, with questions tied to Atlassian's values.",
   "Group anagrams, then cut the space used.|Software interns",
   "Problems on arrays, heaps and binary search, and a graph problem.|Software interns",
   "Why validate input on both the frontend and the backend?|Software interns",
   "What trade-off did you deal with at your last internship?|Software interns"
  ]
 },
 "Cloudflare": {
  "f": "mixed",
  "d": 45,
  "p": false,
  "t": "Resume and experience|Hands on technical problem|Networking and systems interest",
  "n": "Start like a hiring manager: resume, interests and one technical question. Then give a hands on problem tied to systems or networking, such as handling requests or caching. End with how they would fit the team.",
  "src": "A small number of candidate reports on Glassdoor. They describe a hiring manager call about resume and interests with a technical question, then a hands on technical round with an engineer.",
  "q": [
   "A medium LeetCode problem using a hash map.|Software interns",
   "Tell me about a time you debugged code.|Software interns",
   "Your past experience and why Cloudflare.|Software interns",
   "How would you troubleshoot a user who can't reach a website, end to end?|Software engineers",
   "Why Cloudflare, and what are your past experiences?|Software engineering interns"
  ]
 },
 "CrowdStrike": {
  "f": "mixed",
  "d": 45,
  "p": false,
  "t": "Behavioral first round|Data structures and cloud basics|Research or presentation task",
  "n": "Open with behavioral questions. Then ask data structures and cloud or security basics, like what happens when malware runs or how a cloud network is secured. Ask them to present a short idea or research they did.",
  "src": "A small number of candidate reports on Glassdoor. They describe a behavioral first round, an online test on data structures and cloud topics, and sometimes a research or presentation assignment.",
  "q": [
   "Describe how you solve a problem, with an example.",
   "What recent cybersecurity news caught your eye, and what do you think of it?",
   "A hard online coding assessment.|Software interns",
   "Why do you want to join this team?|Software interns"
  ]
 },
 "Dropbox": {
  "f": "code",
  "d": 60,
  "p": false,
  "t": "Multi level coding problem|Problem solving and algorithms|Final behavioral",
  "n": "Give one coding problem that grows in levels, where each step adds a new requirement, like building a small file system. Expect clean, working code. Finish with a short behavioral section.",
  "src": "A small number of candidate reports on Glassdoor. They describe a coding test with four levels, a recruiter call, two technical interviews back to back, and a final round.",
  "q": [
   "Implement file system functions in a timed CodeSignal test.|Software interns",
   "Scan a file system and count the unique files.|Software interns",
   "Review this code and give feedback.|Software interns",
   "A graph problem such as counting islands.|Software interns",
   "Why Dropbox, and which of our products do you use?|Software interns"
  ]
 },
 "Walmart Global Tech": {
  "f": "code",
  "d": 45,
  "p": false,
  "t": "Easy to medium coding|Quick technical trivia|Short behavioral",
  "n": "Mostly coding at an easy to medium level, often two problems in one session. Start with a few quick knowledge questions on topics the candidate picks, then code, then a very short behavioral part. Ask how they use AI tools in their work.",
  "src": "A small number of candidate reports on Glassdoor. They describe a recruiter screen, a coding test, then a live interview with quick technical questions, one or two easy to medium coding problems and a short behavioral part.",
  "q": [
   "Tell me about a project where you ran into problems.|Software interns",
   "Walk me through how you debug.|Software interns",
   "How do you keep code to team standards: code review, branching and reuse?|Software interns",
   "Give an example of functional testing and a time you used unit tests.|Software interns",
   "Tell me about a disagreement on a team and how you dealt with it.|Software interns"
  ]
 },
 "GlobalFoundries": {
  "f": "beh",
  "d": 20,
  "p": false,
  "t": "Introduce yourself|Why the company|Strengths and past projects",
  "n": "A short, friendly interview. Ask the candidate to introduce themselves, why they want to join, their strengths and weaknesses, and to describe one past project. Keep technical depth light.",
  "src": "Candidate reports (on Glassdoor) describe short, friendly interviews about background, motivation, strengths and past projects, with little technical depth.",
  "q": [
   "Why did you apply, and what interests you about this project?",
   "Tell me about your GPA and your path between schools.",
   "A programming round first.",
   "Have you studied microelectronics?|Technology development interns",
   "What is virtual memory?|Embedded software engineers"
  ]
 },
 "onsemi": {
  "f": "mixed",
  "d": 45,
  "p": true,
  "t": "Manager interview|Circuits and device basics|Resume projects",
  "n": "A manager style interview. Ask about resume projects, then a few electronics basics such as transistors, power devices or a simple circuit. Close with why semiconductors.",
  "src": "A small number of candidate reports on Glassdoor. They describe a recruiter screen, then a manager interview or a technical assessment, with an organized and structured process.",
  "q": [
   "Given a filter, draw its Bode plot and output waveforms; what does dB stand for?",
   "Draw a switching power supply topology and explain how it works.",
   "Plot a diode's I-V curve and answer basic MOSFET questions.",
   "Have you used ANSYS?",
   "Why onsemi, and what are your strengths and weaknesses?",
   "Tell us about an outside change that affected your project and how you handled it."
  ]
 },
 "Booz Allen Hamilton": {
  "f": "beh-lean",
  "d": 45,
  "p": false,
  "t": "Why Booz Allen|Past projects and leadership|Light technical questions for the team",
  "n": "Mostly behavioral. Ask why Booz Allen and government work, then about past projects, leadership and internships. Add a couple of light technical questions tied to the team, such as cybersecurity or data basics.",
  "src": "Candidate reports (on Glassdoor) describe mostly behavioral interviews with a recruiter and team members about past projects, leadership and motivation, plus a few technical questions that depend on the team.",
  "q": [
   "Why Booz Allen, and why this location?",
   "What was your role in solving a problem?",
   "Tell a story of your biggest success and your biggest failure.",
   "Describe one technical project in 90 seconds.|Full-time roles",
   "Describe a time you managed conflict between teammates.|Full-time roles"
  ]
 },
 "NASA JPL": {
  "f": "beh-lean",
  "d": 30,
  "p": false,
  "t": "Resume experience in detail|How you would approach the project|STAR behavioral",
  "n": "Ask about resume experience in detail and how it relates to the project. Describe a short made up project and ask how they would approach it, what resources and tools they would need. Use STAR behavioral questions.",
  "src": "Candidate reports (on Glassdoor) describe friendly team interviews focused on resume experience, how the candidate would approach the project, and STAR style behavioral questions.",
  "q": [
   "Why do you want this job, and how does your experience relate to it?",
   "Tell us about the project you are most proud of.|Software interns",
   "Do you have experience with SQL and Python?|Software interns",
   "Write a recursive function.|Software interns",
   "What one thing would you change about the C language?|Software interns"
  ]
 },
 "Textron": {
  "f": "beh",
  "d": 30,
  "p": false,
  "t": "Conversational experience questions|Situational questions|What you want from the role",
  "n": "A 30 minute conversational behavioral interview, often with two managers. Ask about experience, a few situational questions and what the candidate wants from the internship. Keep technical questions out.",
  "src": "Candidate reports (on Glassdoor) describe a short screening call and a 30 minute behavioral interview with managers about experience and goals.",
  "q": [
   "Describe the problem your last project solved.",
   "How does your past experience relate to this position?",
   "Why are you interested in this position?",
   "Draw the shear force and bending moment diagrams for a simply supported beam with two point loads.|Engineering interns"
  ]
 },
 "Aptiv": {
  "f": "beh-lean",
  "d": 30,
  "p": false,
  "t": "Introduction and fit|Technology trends in cars|Behavioral with a manager",
  "n": "Mostly behavioral and conversational. Ask the candidate to introduce themselves, why Aptiv, and a few behavioral questions. Add one or two questions on car technology trends like electrification or driver assistance, or basics from their major.",
  "src": "A small number of candidate reports on Glassdoor. They describe a short introduction call and a manager talk that are mostly behavioral, with some basic technical or technology trend questions in some regions.",
  "q": [
   "Deep questions on each topic in your resume.",
   "Current technology trends in cars and the technology Aptiv uses.",
   "Tell me about a time you were proactive on a project.",
   "UART, I2C and SPI protocols, C concepts with code snippets, and the hard parts of your projects.|Embedded interns",
   "Fibonacci, embedded system basics and your projects.|Embedded interns"
  ]
 },
 "Magna": {
  "f": "mixed",
  "d": 45,
  "p": false,
  "t": "Behavioral and resume|Controls and estimation basics|C++ classes",
  "n": "Varies by team. Start with behavioral and resume questions, which most reports describe. For technical roles add controls basics such as PID tuning or a simple filter, and a short C++ question on classes and inheritance.",
  "src": "A small number of candidate reports on Glassdoor. Most describe behavioral interviews with HR and the team. Some technical roles add controls questions and a short C++ coding check.",
  "q": [
   "Explain what a PID controller does.",
   "Tell me about a personal project.",
   "Your engineering experience in college, skills and work habits.",
   "What do you know about agile software practices?|Software interns",
   "Tell me about a time your team hit a roadblock and what you did.|Full-time roles"
  ]
 },
 "PACCAR": {
  "f": "beh-lean",
  "d": 30,
  "p": true,
  "t": "STAR behavioral|Problem solving stories|Teamwork",
  "n": "A 30 minute behavioral interview in the situation, action, result format. Ask who they are, how they solve problems and how they work on a team. Add a few technical questions about their background and projects.",
  "src": "Candidate reports on Glassdoor describe one or two rounds of behavioral questions in the situation, action, result format, often in person and sometimes with a panel of engineers, plus some technical questions about your background.",
  "q": [
   "What do you know about PACCAR, and why do you want to work here?",
   "Tell me about a time you worked in a team and dealt with conflict.",
   "Where do you see yourself in five years?",
   "What would your superpower be? Name two weaknesses.|Design engineers"
  ]
 },
 "Polaris": {
  "f": "beh",
  "d": 30,
  "p": false,
  "t": "STAR behavioral|Projects you completed|People over skills",
  "n": "Fully behavioral, in two short back to back parts with two interviewers. Ask STAR questions about projects the candidate finished, teamwork and how they handle setbacks. Keep it relaxed.",
  "src": "A small number of candidate reports on Glassdoor. They describe a recruiter screen, then two 30 minute back to back interviews with two people each, all behavioral.",
  "q": [
   "Why Polaris, and which product would you want to work on?",
   "Tell me about a difficult team collaboration.",
   "Tell me about a time you took initiative.",
   "Describe a time you got an unreasonable request."
  ]
 },
 "Shell": {
  "f": "beh",
  "d": 30,
  "p": false,
  "t": "Recorded behavioral answers|Situational judgment|Why energy",
  "n": "Behavioral with short timed answers of about two minutes each, like a recorded screen. Add a situational question where the candidate must decide what to do in a work scenario, and ask why energy.",
  "src": "A small number of candidate reports on Glassdoor. They describe online tests, a recorded video interview with about five behavioral questions, and a call with standard behavioral and situational questions.",
  "q": [
   "Why Shell, and why this role?",
   "Tell us about a time you disagreed with a coworker.",
   "Tell me about a time you were in a difficult position and how you overcame it.",
   "Tell us about a time you had to manage several opinions on one task.",
   "Technical questions from your field applied to a case study.",
   "Tell me about a time you had to ask for feedback.|Full-time roles"
  ]
 },
 "Fluor": {
  "f": "beh-lean",
  "d": 45,
  "p": false,
  "t": "Personality and strengths|Company knowledge|Why Fluor",
  "n": "A technical interview on the candidate's field and past projects, then friendly behavioral questions about strengths, what they know about Fluor and why they want to work there.",
  "src": "Candidate reports on Glassdoor describe a technical interview on your field and past projects followed by an HR interview. Software roles get a LeetCode-style coding round.",
  "q": [
   "Which classes did you like most?",
   "Are you willing to work on site?",
   "Technical questions for your discipline, such as whether you know how corbels work.",
   "How do you handle pressure?",
   "What are your strengths and weaknesses?"
  ]
 },
 "Infineon": {
  "f": "tech",
  "d": 30,
  "p": false,
  "t": "Circuits and electronics fundamentals|Resume project deep dive|Hints and step by step solving",
  "n": "Mostly technical. Ask about a resume project in depth, then circuit and electronics fundamentals such as op amps, transistors or a simple analog circuit. Give hints if they get stuck and watch how they reason.",
  "src": "Candidate reports (on Glassdoor) describe two technical interviews of about 30 minutes on electronics fundamentals, circuits and resume projects, with friendly interviewers who give hints.",
  "q": [
   "If you were asked to do market research, what would you do first?",
   "Python basics, embedded systems and bit manipulation.",
   "Explain one resume project and your own contribution to it."
  ]
 },
 "OpenAI": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Design an asynchronous text-to-video generation service.|Machine learning engineers",
   "Vectorize one-nearest-neighbor and write it as a neural network forward pass.|Machine learning engineers",
   "Build a simple key-value store with insert, select and delete, structured like an LSM tree with a memtable and tombstones.|Software engineers",
   "How does liquid cooling affect AI racks, and how does power flow from the utility to the rack?|Data center roles"
  ]
 },
 "Scale AI": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "A LeetCode medium in 30 minutes, solved three different ways.|Software engineers",
   "Design a distributed task queue for millions of data labeling jobs.|Software engineers",
   "Find the top k most frequent items in a stream of events.|Software engineers",
   "Tell me about a time you used data to make a decision.|Program managers"
  ]
 },
 "Figma": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "LeetCode-medium style problems on graphs, trees and hash maps, often with a Figma twist and tricky follow-ups.|Software interns",
   "Implement functions inside a class structure they give you.|Software interns",
   "Design a solution to a made-up product scenario, then build part of it.|Software interns",
   "Tell us about the project that best shows your programming: goal, your role and the key technology.|Software interns",
   "Why Figma, and which team do you see yourself on?|Software interns"
  ]
 },
 "SK hynix": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "What was your most valuable experience at university?",
   "Which courses did you take, and have you taken a verification course?|Verification interns",
   "Which verification courses did you take, and why do you like verification?|Design verification interns"
  ]
 },
 "Western Digital": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Tell me about yourself, your experience and your projects.",
   "How do you find the voltage across a resistor in series?",
   "BFS and DFS on a tree.",
   "How does a hard drive work, and how does a PVD system work?|Engineers",
   "C and C++ questions on pointers.|Engineers"
  ]
 },
 "Cerebras": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Tell me about a time you worked as part of a team and what your part was.|Hardware interns",
   "What problem did your project solve, and why did it matter to users?|Software engineers",
   "Multithreading questions.|Kernel engineers",
   "Multithreading questions; the process differs by team.|Kernel engineers"
  ]
 },
 "Bell Textron": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Why Bell, and why do you want to join us?",
   "Tell me about your last internship and the projects you worked on.",
   "Across your aerospace experiences, what problem kept coming up and how would you improve it?|Aerospace engineering interns",
   "What leadership roles have you held, and what did you own in them?|Mechanical engineering interns",
   "How would you analyze a composite structure?|Structural engineers"
  ]
 },
 "Shield AI": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "What is a deadlock, what commonly causes it, and how do you fix it?|Software interns",
   "Why do you want to intern at Shield AI?|Software interns",
   "Expect a strong focus on teamwork and values, then a conversational technical talk about past projects.|Engineers"
  ]
 },
 "Saronic": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Walk through your resume, then build a distributed key-value store or a battleship simulator in Rust.|Software engineers",
   "What are the key parts of an autonomous system?|Mission operations engineers",
   "Design a system to clear mines from a waterway and weigh the options.|Forward deployed engineers",
   "Build a distributed key-value store or a battleship simulator in Rust.|Software engineers",
   "What are the key parts of an autonomous system?|Mission operations engineers",
   "Design a system for clearing mines from water and weigh the tradeoffs of different sensors.|Forward deployed engineers"
  ]
 },
 "Firefly Aerospace": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "What is choked flow?",
   "Give a mechanical analogy for how an accelerometer works.",
   "How did you make the parts in your portfolio? Do you have GD&T experience?",
   "Why Firefly Aerospace?",
   "In-depth questions on your past experience.|Propulsion interns"
  ]
 },
 "Sierra Space": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Tell me about a time you had to change strategy or push back on stakeholders.|Software engineers",
   "Briefly introduce yourself.|Test engineers",
   "Describe presenting possible solutions to an executive leadership team in a hard situation.|Engineers"
  ]
 },
 "Axiom Space": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Describe a project on your resume.",
   "What do you know about Axiom, and what interests you about it?",
   "What interests you about Axiom? Walk me through your resume.",
   "Tell me about a time things didn't go to plan and you had to adapt.|Systems engineers",
   "Describe a time things weren't going to plan and you had to adapt.|Systems engineers"
  ]
 },
 "Varda Space": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "How do you implement a stack and a queue? Thread vs process.|Flight software interns",
   "Why did you choose Varda?|Software engineers",
   "How do you implement a stack and a queue? What is the difference between a thread and a process?|Flight software interns"
  ]
 },
 "Astranis": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "How would you lower the natural frequency of a cantilevered bracket, or raise a beam's second moment of inertia?|Mechanical engineering interns",
   "Design a mount for an antenna on a satellite, sketch it and defend your choices.|Mechanical engineering interns",
   "At what natural frequency could a bar mounted on a satellite fail?|Mechanical engineering interns",
   "Draw the shear and moment diagram for a supported beam with a load.|Mechanical engineering interns",
   "Find the moments and stresses in a wrench under an applied torque.|Mechanical engineering interns",
   "What happens if you sample a 100 kHz square wave at 5 MHz?|Electrical engineering interns",
   "What is the standard impedance used in RF?|RF interns"
  ]
 },
 "Archer Aviation": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "What power electronics work did you do at your last company?",
   "What did you do with power electronics at your past company?",
   "Describe an electrochemical-thermal battery life model from its governing equations.|Battery engineers",
   "Describe an electrochemical-thermal-life model from its governing equations.|Battery engineers"
  ]
 },
 "Boom Supersonic": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Describe a stress-strain curve.",
   "Describe a stress-strain curve.",
   "What is the hardest technical problem you've solved, and how?|Engineers"
  ]
 },
 "Airbus": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "What materials make up a plane?",
   "Write a factorial program in Python.",
   "Which of our values fits you best, and describe a project you are proud of.",
   "What processes are applied to the metal in an airliner's landing gear?|Graduate engineers",
   "How did you think you did in the group exercise? What are your strengths and weaknesses?|Graduate engineers"
  ]
 },
 "BMW": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "How would you bring circular economy ideas into future vehicle design?",
   "Explain your project experience and the algorithms you used.",
   "Why BMW?",
   "If you joined the team, what AI feature would you add to the car?|Data science interns"
  ]
 },
 "Mercedes-Benz": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Operating system questions: caches and algorithms.",
   "Tell me about a conflict with a coworker or teammate.",
   "How would you handle a coworker who disagrees with you?",
   "Why Mercedes-Benz, and why did you choose your major?",
   "A graph search on template code, like counting islands.|Software engineers"
  ]
 },
 "BorgWarner": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Walk through a project you have worked on.",
   "What inspired you to go into engineering?",
   "Your experience and coursework for the role.|Electrical engineering interns",
   "Core embedded questions and writing C code.|Embedded engineers"
  ]
 },
 "Harley-Davidson": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Walk us through your resume.",
   "Why do you want this internship with Harley-Davidson?",
   "What ideas do you have for a project the team is working on?",
   "Are you familiar with laboratory testing standards?|Engineers",
   "What is your experience talking with people who work on the shop floor?|Engineers"
  ]
 },
 "Siemens Energy": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Why Siemens Energy, and how do you like to work?",
   "What are the biggest challenges and benefits in building out clean energy?"
  ]
 },
 "NextEra Energy": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Describe a project you completed and its results.",
   "What is the difference between AC and DC, and how do voltage, current and resistance relate?",
   "Tell us about a time you were challenged on a team.",
   "What makes you different from other applicants?",
   "What got you interested in renewable energy?"
  ]
 },
 "Duke Energy": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Tell us about an issue in the energy industry.",
   "Describe a time you led a team.",
   "How do you handle team conflicts?",
   "Tell me about a time you went against what a colleague wanted. Was it the right call?",
   "Which class do you enjoy most, and why?"
  ]
 },
 "Southern Company": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Tell me about a mistake you made and how you handled it.",
   "Why Southern Company?",
   "Tell me about a conflict and how you handled it.",
   "How do you take input from people with different backgrounds?",
   "Why did you choose your field, such as nuclear engineering?",
   "What technical skills will help you in this role?|Technology interns"
  ]
 },
 "ConocoPhillips": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Tell me about explaining a technical issue to your team.",
   "Tell me about a time you had to learn a new skill.",
   "Why oil and gas, and what are your career interests?|Engineering interns",
   "What project did you complete on your own?|Engineering interns",
   "Describe a time you went above and beyond.|IT interns"
  ]
 },
 "SLB": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "A low-level system design question.",
   "Find a cycle in a linked list.|Software engineering interns",
   "Tell me about a conflict in your team on a project.|Software engineering interns",
   "What do you know about SLB?|Software engineering interns",
   "Introduce yourself, then a group discussion with other candidates.|Software engineering interns"
  ]
 },
 "Westinghouse": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Why are you interested in working in nuclear energy?",
   "Which tools have you used, such as SolidWorks or MATLAB?",
   "Tell me about a disagreement with a teammate and how you resolved it.|Mechanical engineering interns",
   "Describe a challenge you ran into and how you got past it.|Electrical engineering interns",
   "What were your favorite classes in school?|Mechanical engineering interns"
  ]
 },
 "TerraPower": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Why do you want to work at TerraPower?",
   "Tell me about managing a complex, cross-functional program under tight constraints.|Project managers"
  ]
 },
 "Commonwealth Fusion Systems": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Walk through your design process on a past project.",
   "How would you approach a computational physics problem, and what software would you use for electromagnetics?|Electrical engineers"
  ]
 },
 "Helion": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Describe a time you acted as a leader.",
   "Thermal intuition: what happens when hot coffee meets cold milk?|Mechanical engineers",
   "How does a spring's constant change with its length?|Mechanical engineers",
   "Where is the maximum stress and moment in a cantilever beam?|Mechanical engineers",
   "Expect heavy focus on mechanical fundamentals and how you approach projects.|Entry-level mechanical engineers"
  ]
 },
 "Fervo Energy": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "What are your strengths and weaknesses?",
   "How would you perform the role you applied for?"
  ]
 },
 "First Solar": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Why First Solar?",
   "Describe a hard decision where you had to weigh a tradeoff.",
   "How did you take on a challenging task and get it done?",
   "Why did you apply for the R&D development engineer role?|Process development engineers"
  ]
 },
 "Enphase": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "A dynamic programming question.",
   "Describe a conflict you faced in your current role.|Thermal engineers"
  ]
 },
 "Form Energy": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Walk through your previous work and the projects you worked on.|Equipment engineers",
   "Prepare a technical presentation.|Engineers"
  ]
 },
 "QuantumScape": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Have you used data to improve yield and throughput? What data, and how?|Manufacturing engineers",
   "Tell me about a conflict with a coworker.|Metrology engineers",
   "How do you explain a technical idea to a non-technical audience?|Data engineers",
   "Why are you interested in solid-state battery technology?|Engineers"
  ]
 },
 "Redwood Materials": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "What interests you about Redwood?",
   "Talk me through your best project.|Mechanical engineering interns",
   "Why did you choose mechanical engineering?|Mechanical engineering interns",
   "Do you have experience with lithium-ion batteries?|Engineers"
  ]
 },
 "Boston Dynamics": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "How do you handle a stakeholder who disagrees with the project's direction?|Project managers"
  ]
 },
 "Aurora": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Programming exercises in C++.",
   "LeetCode medium problems on stacks, DFS and BFS.|Software engineers",
   "Design a music streaming service like Spotify, then a couple of LeetCode mediums.|Software engineers",
   "Easy to medium coding questions in the first round; later rounds are technical and math-heavy.|Software engineering interns"
  ]
 },
 "Nuro": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Design questions tied to what the team builds, plus C++ questions.|Software engineers",
   "Draw a CAN circuit; questions on functional safety and testing.|Engineers",
   "Data structures coding and dynamic programming.|Engineers"
  ]
 },
 "Figure": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "How would you design a bracket or mount for a camera? (open-ended)|Mechanical engineers",
   "Share a time you showed technical depth to your team.|Deployment engineers",
   "Questions about humanoid robots.|Software engineers"
  ]
 },
 "Agility Robotics": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "How would you increase a beam's area moment of inertia?",
   "Explain whole-body control for humanoid robots.|Software engineers"
  ]
 },
 "Apptronik": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "LeetCode and system design questions.|Software engineers",
   "What is the moment of inertia?|Engineers",
   "Walk through past projects, teamwork and the challenges involved.|Full-time roles"
  ]
 },
 "1X": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "How would you troubleshoot hardware in these hypothetical scenarios?|Technicians",
   "Tell me about a quality issue you ran into and how you handled it.|Technicians"
  ]
 },
 "Amazon Robotics": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Behavioral questions built around Amazon's Leadership Principles.",
   "Have you improved a product by changing the original design to raise its quality?",
   "A LeetCode-style problem about fitting packages into spaces.|Software engineering interns",
   "Describe a time you disagreed with a teammate and how you resolved it.|Robotics engineers",
   "How would you apply your research on multi-robot coordination here?|Applied scientist interns",
   "Explain GPT vs BERT style models and why sinusoidal positional encodings are used.|Applied scientist interns"
  ]
 },
 "Symbotic": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Write a program for an elevator and explain how you would test it.|Software engineering interns",
   "How would you optimize a game-state checker for a snake game?|Software engineering interns",
   "How would you improve the design of one of your previous projects?|Software engineering interns",
   "Why Symbotic?|New grad engineers"
  ]
 },
 "Skydio": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Where would you mount a camera on a drone, and what would concern you?|Engineers",
   "Merge any number of sorted lists.|Engineers"
  ]
 },
 "Zipline": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Why Zipline and this specific role?",
   "Does a rope's natural frequency go up or down as you make it longer?|Controls engineering interns",
   "How would this circuit work, what could go wrong, and how would you debug it?|Electrical engineering interns",
   "Which resistor parameters do you need to know?|Electrical engineering interns"
  ]
 },
 "iRobot": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "You're in a canoe in a pool holding a bowling ball. Drop it in the water: what happens to the pool's level?",
   "Describe one project from start to finish and the problems you hit.",
   "Why iRobot? Describe a time you dealt with critical feedback.",
   "A live programming question, not very hard.",
   "Walk through the steps you follow to test a new product.|Test engineers"
  ]
 },
 "Path Robotics": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Present projects from your CV, with in-depth questions on related ML concepts.",
   "What about Path Robotics interests you?",
   "Code an advanced machine learning topic from scratch.|Robotics engineers"
  ]
 },
 "Gecko Robotics": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Which point on a cantilevered beam sees the most stress?|Mechanical engineering interns",
   "What project got you excited and kept you passionate?|Mechanical engineering interns",
   "A probability question about picking the matching sock from a group.|Software engineers",
   "Describe a project you worked on with a tight deadline.|New grad engineers"
  ]
 },
 "Honeywell": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "What do you need to consider when designing a system that runs at cryogenic temperatures?",
   "Describe the McCabe-Thiele method.",
   "Explain a project you worked on, your role and the tools you used.",
   "Why do you want to intern at Honeywell?",
   "Basics of C and embedded systems.",
   "OOP and C++ along with data structures and algorithms.|Software engineering interns",
   "Tell me about a time you went above and beyond.|Software engineering interns"
  ],
  "d": 60,
  "p": true
 },
 "ABB": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Given a situation and some data, find industrial engineering numbers such as the bottleneck and defect rate (ppm).",
   "How would you present a topic to users who know nothing about it versus users who already do?",
   "What would you do if you got into a conflict? Tell me about working under pressure.",
   "Algorithms and computation time, and terms like overfitting.",
   "What do you know about ABB?|R&D interns"
  ]
 },
 "Schneider Electric": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "How is the shift to renewables affecting the grid?",
   "What is the difference between analog and digital?",
   "Why do you want to work at Schneider Electric?",
   "Explain your past internship experience.|Electronics engineering interns"
  ]
 },
 "Illinois Tool Works": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Tell me about a time you showed leadership.",
   "Tell me about working with others and what you learned.",
   "How do you organize your time?",
   "How do you make a big decision?|Manufacturing engineers"
  ]
 },
 "Procter & Gamble": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Expect about seven behavioral \"tell me about a time\" questions per interview.",
   "Tell me about a time you were open to feedback.",
   "Tell me about a project you led and are proud of, and a time something went wrong.",
   "A manufacturing delay hits, but a big retail customer expects the order on time. How do you handle it?|Sales interns",
   "Questions built on P&G's success factors, plus situational questions.|R&D interns"
  ],
  "d": 60
 },
 "DuPont": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "What's an engineering problem you overcame, and how?",
   "Tell me about a challenge on a project. Answer in the STAR format.",
   "How do you work under pressure?",
   "How do you prioritize tasks?|Engineers"
  ]
 },
 "Burns & McDonnell": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Tell me about the most challenging engineering project you've worked on.|Engineering interns",
   "Why Burns & McDonnell, and what makes you better than other candidates?|Engineering interns",
   "Why are you interested in this group, such as the Federal group?|Electrical engineering interns",
   "How can you contribute to the team?|Engineering interns"
  ]
 },
 "Black & Veatch": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Describe a time two projects were due around the same time and how you managed them.",
   "Describe a time you had conflicting ideas with someone and how you resolved it.",
   "Tell me about a time you procrastinated and how it turned out.",
   "Describe responding quickly to a client request while working with other disciplines.|Full-time roles"
  ]
 },
 "HDR": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "How would your experience on an FSAE car carry over to a building's electrical wiring?",
   "What steps do you take to solve a problem?",
   "Which classes have you taken that relate to your field?",
   "What experience do you have with data centers?|Mechanical engineers"
  ]
 },
 "WSP": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Tell me about projects you've worked on and your role. Why WSP?",
   "Tell us about your leadership experience and a difficult situation you handled.",
   "Describe a time you handled conflict in a team.",
   "What structural engineering classes have you taken so far?|Structural engineering interns"
  ],
  "d": 60
 },
 "Stantec": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "How would you route power?",
   "Tell me about a time you faced ambiguity on a project.",
   "How would you prioritize different tasks?",
   "Why Stantec, and why this role?"
  ]
 },
 "Kimley-Horn": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "What technical skills do you bring from previous experience?|Civil engineering interns",
   "What software are you familiar with?|Engineering interns",
   "Tell me about a project and how you worked with teammates.|Civil engineering interns",
   "How would you balance school and work?|Civil engineering interns",
   "Why Kimley-Horn?|Engineering interns"
  ]
 },
 "Turner Construction": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Tell me about a mistake and what you learned from it.",
   "What kind of people do you find hardest to work with, and why?",
   "Why Turner, and why the construction industry?|Engineering interns",
   "Do you prefer working on your own or on a team, and why?|Engineering interns"
  ]
 },
 "Skanska USA": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "What do you want to get out of an internship with Skanska?",
   "Do you want to be a field engineer or a project engineer?",
   "Why did you choose civil engineering, and what was your favorite course?",
   "Tell me about a conflict on a team project and how you handled it."
  ]
 },
 "Clark Construction": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Describe a time you took a leadership role in a group project.",
   "Tell me about a time you worked on a team and got past the problems you hit.",
   "Why construction, and why Clark?",
   "Tell us about a time you failed."
  ]
 },
 "Mortenson": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Describe a problem you hit on a technical project and how you solved it.|Electrical engineering interns",
   "Tell me about working on a team: your role and the outcome.|Electrical engineering interns",
   "Why Mortenson? Describe a time you had conflicting due dates.|Field engineering interns",
   "What's one mistake you made and how did you learn from it?|Engineering interns"
  ]
 },
 "Whiting-Turner": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Why are you interested in project management?|Engineering interns",
   "Tell me about a conflict with someone and how you resolved it.|Field engineering interns",
   "What did you learn from your construction background?|Engineering interns",
   "What interests you about working in construction?|Project engineers"
  ]
 },
 "Gilbane": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "What was a problem you faced on a project, and how did you solve it?",
   "Do you follow the rules or are you willing to take risks?",
   "How do you see project management in your future?",
   "Give an example of how you have led in the past."
  ]
 },
 "Thornton Tomasetti": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Explain the structural layout of a building.|Engineering interns",
   "What do you know about forensic engineering? How do you feel about site visits?|Engineering interns",
   "Which engineering design classes have you taken, and which do you plan to take?|Structural engineering interns",
   "Tell us about a serious struggle and how you got through it.|Engineering interns"
  ]
 },
 "Walter P Moore": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Draw shear force and bending moment diagrams, with design code and load questions.",
   "How do structural members behave under different loading conditions?",
   "Which seismic design categories have you worked in?|Structural engineers",
   "How have you handled a difficult situation under pressure?|Design engineers"
  ]
 },
 "Siemens Healthineers": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "What were the biggest challenges in your previous jobs?",
   "Tell me about times you worked in a team.",
   "How would you handle stressful situations?",
   "Find the largest connected run of 1s in a 2D binary matrix.|Graduate apprentices"
  ]
 },
 "Philips": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Describe a time your plan suddenly changed. What did you do and learn?",
   "A leadership question with one minute to prepare and two minutes to answer.",
   "What was your biggest achievement?",
   "What is the difference between a struct in C and in C++? Write a C++ class using OOP ideas.|Software engineering interns",
   "What is tunneling in networking?|Software engineering interns"
  ]
 },
 "BD": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "How would you finish a project under pressure?",
   "What's your favorite project you've worked on?",
   "Tell me about yourself and why you want to work at BD.",
   "Can you explain what flow cytometry is?|Engineers"
  ]
 },
 "Zimmer Biomet": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Describe how your past experience fits this job.",
   "What are you hoping to learn from this internship?",
   "How much do you know about risk assessment?",
   "What makes you interested in this industry?"
  ]
 },
 "Baxter": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "How would you troubleshoot a machine that stopped working?",
   "Describe an experience that shows your analysis skills.",
   "Questions on time management and problem solving.",
   "Why did you want to work at Baxter?"
  ]
 },
 "Dexcom": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Why Dexcom?",
   "What are your strengths and weaknesses, and how do you handle tough situations?",
   "Tell me about a conflict with a teammate on one of your projects.|Process engineering interns",
   "Describe a complex project you did on your own from start to finish.|Full-time roles"
  ],
  "p": true
 },
 "Insulet": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Tell me about a time you had to manage multiple tasks.|Engineering co-ops",
   "Tell me about a difficult teammate and how you handled it.|Engineers",
   "How do you manage different priorities, and why Insulet?|Full-time roles"
  ]
 },
 "Danaher": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Tell me about a time you had to change course.",
   "Have you ever not been the leader in a project group?",
   "Tell us about working with a team on something.",
   "How do you manage multiple priorities?|Scientists"
  ]
 },
 "Accenture": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Walk through the projects on your resume.",
   "What would you like to work on during the internship?",
   "Why Accenture, what keeps you motivated, and what are you passionate about?|Consulting roles",
   "A coding question on Java streams.|Software engineers"
  ]
 },
 "Kearney": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Why Kearney, and why consulting?",
   "Tell me about a big challenge, and a failure you faced.",
   "A case interview, often market sizing in the first round.|Business analyst interns",
   "How did you deal with a team member who wouldn't do the work?|Business analyst interns"
  ]
 },
 "EY-Parthenon": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Market sizing, such as cosmetics in a given country.",
   "Describe a time you faced conflict.",
   "Why do you want to work in consulting?",
   "Give an overview of the Medicare industry.|Strategy consulting interns"
  ]
 },
 "PwC Strategy&": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Tell me about a time you handled conflict.",
   "How do you keep up with the news?",
   "How many tennis balls fit in a bus?|Consultants",
   "Describe a time you showed you could adapt.|Full-time roles"
  ],
  "p": true
 },
 "L.E.K. Consulting": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Market sizing: how many drinking glasses are bought in the UK each year?",
   "Estimate the market for alcoholic drinks served on airplanes.",
   "A case study on baby sleeping bags, plus market sizing.",
   "Your background: why L.E.K. and why consulting?"
  ]
 },
 "ZS Associates": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Tell me about a data project you worked on.",
   "Tell me about a time you had several things going on at once.",
   "Solve a business case using a slide deck they prepared.|Consulting interns",
   "A typical case interview plus behavioral questions.|Consulting interns",
   "A guesstimate, plus data structures and SQL questions.|Consultants"
  ]
 },
 "Alvarez & Marsal": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Valuation methods, and how to value a business's potential and actual losses.",
   "A basic case study on financials.",
   "What is the difference between Chapter 11 and Chapter 7 bankruptcy?|Restructuring interns",
   "How does depreciation affect the three financial statements?|Restructuring interns",
   "What is your interest in restructuring?|Restructuring interns"
  ]
 },
 "Roland Berger": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Estimate the number of hobby planes in the US.",
   "How would you measure the height of a TV tower without a ruler?|Consulting co-ops",
   "Tell me about a time your team went through a crisis.|Consulting interns",
   "Why consulting, and why Roland Berger?|Consulting interns"
  ]
 },
 "Guidehouse": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "What does consulting mean to you?",
   "Why this role, and why Guidehouse?",
   "A case about a transportation system.|Consulting interns",
   "How would you structure a solution for a company launching, and what regulatory issues would you consider?|Associate consultants"
  ]
 },
 "Simon-Kucher": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Mostly pricing and profitability cases, with some quick math.",
   "What pricing strategies do you know? What feedback did you get in past internships?",
   "Why Simon-Kucher, and why consulting?",
   "A 30-minute case on credit card pricing.|Consulting interns"
  ]
 },
 "Slalom": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Tell me about a time you solved a challenge creatively.",
   "Describe the Agile workflow.",
   "How do vector embeddings get generated and used?|AI/ML roles",
   "Tell me about competing priorities. What are your views on AI?|Consultants"
  ]
 },
 "Bank of America": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Tell me about something in geopolitics and how it affects markets.",
   "Lots of mental math questions.",
   "Tell me about a time you solved a problem before you were asked.",
   "Name a current event that would affect you as an analyst at BofA.|Analyst interns",
   "Valuation basics such as multiples and DCF, plus a brain teaser.|Analyst interns"
  ]
 },
 "Citi": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Breadth-first and depth-first traversal of a binary tree.",
   "Motivation questions plus questions on different types of derivatives.",
   "Explain ACID, and why isolation matters for concurrent financial transactions.|Software engineers",
   "Why Citi, and why investment banking?|Investment banking interns"
  ]
 },
 "Wells Fargo": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "How are the three financial statements linked?",
   "What is a municipal bond?",
   "Tell me about a time you had to work with limited information.",
   "A sliding window coding problem at LeetCode medium level.|Engineers",
   "What is CI/CD and how have you used it? Describe a full stack app you built.|Software engineering interns"
  ]
 },
 "Barclays": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Explain a resume project in detail: your role, the tools, the challenges and the result.",
   "Core C and C++ questions with project experience.",
   "What is your view on a region's macro outlook, such as Japan?",
   "Why did you pick this framework over another?|Technology interns"
  ]
 },
 "UBS": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "What is put-call parity?",
   "How do low interest rates affect UBS?",
   "Tell me about a recent development in financial markets, such as a deal UBS led.",
   "Why UBS, why this role, and tell me about a mistake.",
   "Pitch a stock as buy, hold or sell.|Global markets interns"
  ]
 },
 "RBC Capital Markets": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Compare an established industrial company with a newer tech company using the ratios given.",
   "Why RBC Capital Markets and why this business area?",
   "Tell me about yourself and tie it to the role.",
   "Typical banking technicals, plus talk about a recent transaction.|Analysts"
  ]
 },
 "Jefferies": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "What do you know about Jefferies and its risk team?",
   "Tell me about an interesting financial topic and your takeaway.",
   "What project are you most proud of?",
   "Teamwork, your biggest challenges and the work setting you prefer."
  ]
 },
 "Evercore": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "A business scenario with follow-up questions on working capital.",
   "Tell me about three recent M&A deals.",
   "Why investment banking, and why Evercore?",
   "Walk me through an LBO.|Analysts",
   "Given P/E, EV/EBITDA, interest, market cap and depreciation, work out the tax rate.|Analysts"
  ]
 },
 "Lazard": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "What recent deals has Lazard worked on? Give several examples.",
   "Why do financial and strategic buyers value a company differently? Walk through the LBO process.|M&A interns",
   "What drives the M&A market outlook for the coming year?|M&A interns",
   "What do you understand about Lazard's restructuring business?|Spring week",
   "How would you describe Lazard to someone who knows nothing about investment banking?|Spring week"
  ]
 },
 "Centerview Partners": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "What are some ways to value a company?",
   "Brain teasers and math questions; one report had a full hour of brain teasers.",
   "What do you think of the efficient market hypothesis?",
   "Why Centerview, and what sets it apart?"
  ]
 },
 "PJT Partners": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "If a company issues a dividend, what happens to equity value? How do you adjust for investments in associates in the EV bridge?",
   "How would you value a company like Tesla?",
   "Walk me through a DCF, with LBO questions using the numbers they give.",
   "Tell me about a time you faced an ethical dilemma.",
   "Walk me through how $10 of depreciation flows through the financial statements.|Analysts"
  ]
 },
 "Moelis": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "What is the difference between enterprise value and equity value?",
   "Which gives a higher valuation on average, a DCF or an LBO, and why?",
   "Walk me through a DCF.",
   "Walk through $10 of depreciation on the three statements.",
   "Why Moelis, and why investment banking?"
  ]
 },
 "Houlihan Lokey": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "What is EBITDA, how do you calculate it, and why? How do you account for accrued expenses?",
   "What would you look at before lending to a company?",
   "Name five things you'd want to know about a distressed company.",
   "Give examples of companies with negative betas.",
   "Why Houlihan Lokey, and why M&A?"
  ]
 },
 "Guggenheim": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "How do the financial statements relate to each other?",
   "Time value of money and a lot of accounting.",
   "DCF and LBO questions.",
   "How do you get from EBITDA to unlevered free cash flow?|Analysts"
  ]
 },
 "KKR": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "What discount rate would you use for the present value of future cash flows?",
   "What is the value creation plan for this company?",
   "Pitch a stock from an industry you are interested in.",
   "Walk me through how the financial statements connect.",
   "Several coding questions on stacks, binary trees and dynamic programming.|Software engineering interns"
  ]
 },
 "Apollo": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Two easy to medium coding questions on stacks and arrays, and a LinkedList vs ArrayList comparison.",
   "Have you taken any courses that link to financial modeling?",
   "Why does investor relations interest you?",
   "How are the three financial statements linked, and what do you look for in credit analysis?|Analysts"
  ]
 },
 "Carlyle": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "A paper LBO, plus questions on the real estate market.",
   "Why do you want to work at Carlyle?",
   "What project are you most proud of?|Engineers",
   "Walk me through levered free cash flow, and discuss leverage and coverage.|Credit associates"
  ]
 },
 "BlackRock": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "SQL indexes and logistic regression.",
   "Why BlackRock, and what recent BlackRock news caught your attention?",
   "Check whether the parentheses in a string are valid.|Software engineering interns",
   "Count the vowels in a string.|Software engineering interns",
   "Typical DP, graph or sliding window questions.|Software engineering interns"
  ]
 },
 "Fidelity": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "A Two Sum variation and a simple debugging question.",
   "How do you run multiple threads in Python?",
   "Network security questions, such as how TLS works.",
   "LeetCode medium coding and SQL, plus resume and project questions.",
   "How did you handle an ambiguous task?"
  ]
 },
 "Vanguard": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "What is the difference between a stack and a queue?",
   "What are the three main financial statements?",
   "What is the Vanguard 500 index fund?",
   "How do you handle a difficult manager? Why finance?",
   "Formal, structured STAR-style questions."
  ]
 },
 "Bridgewater": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "If you could save only 1,000 people in a city, how would you choose?",
   "If you could stop aging, would you?|Investment engineering interns",
   "If you could press a button to freeze technology where it is today, would you? Why or why not?|Investment associates",
   "How would you give direct, possibly negative feedback to a department head?|Full-time roles"
  ]
 },
 "Point72": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "How many diapers are sold in the UK each year?",
   "Pitch a stock you would buy, and be ready for a thorough stock pitch.",
   "A long/short case study with a peak sales estimate.",
   "How would you design an algorithm to generate a maze?",
   "An easy coding question made harder by requiring linear time."
  ]
 },
 "Millennium": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "What is the difference between a list and a set?",
   "Pitch a stock.|Analysts",
   "Have you used NumPy and pandas, and what are LangChain and LangGraph?|Software engineers"
  ]
 },
 "Citadel": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Design a data structure that converts between two currencies given a set of exchange rates.|Software engineering interns",
   "Design an override system for a trading system. What do you need to consider?|Software engineering interns",
   "Build a class that finds items with values between a low and a high bound.|Software engineering interns",
   "What is the overhead of using a map and a string?|Software engineering interns",
   "System design: a trader downloads a large amount of trading data every day.|Software engineering interns",
   "Design a thread-safe shared counter that scales under heavy concurrent access.|Software engineers"
  ]
 },
 "Citadel Securities": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Which is more likely: 40 to 60 heads in 100 flips, or 400 to 600 heads in 1,000 flips?|Quant trading interns",
   "A group market-making game with expected value and different information for each player.|Quant trading interns",
   "Price an option based on a geometric distribution.|Quant research interns",
   "What models would you use to fit prices of financial instruments?|Quant research interns",
   "Why Citadel, and why quant trading?|Quant trading interns"
  ]
 },
 "Two Sigma": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Find the shortest path from (0, 0) to (x, y) in a grid with obstacles.|Software engineering interns",
   "Implement your own hash map.|Software engineering interns",
   "LeetCode's Word Search II.|Software engineering interns",
   "Predict house or rental prices starting from a given dataset.|Quant research interns",
   "Describe how you resolved a disagreement with your manager.|Software engineering interns"
  ]
 },
 "D. E. Shaw": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "How would you find where two linked lists intersect?|Software engineering interns",
   "A backtracking problem followed by a dynamic programming one.|Software engineering interns",
   "Design a system that hands out task IDs, scaling up to a distributed system.|Systems engineering interns",
   "What is the total weight of all mammals on Earth?|Generalist interns",
   "How would you spend $100,000? Or invest $10,000 in a past project and say how you'd measure the return.|Generalist interns"
  ]
 },
 "Hudson River Trading": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Implement a pool allocator in C++.|Software engineering interns",
   "Depth-first search of an n-ary tree.|Algo developer interns",
   "Statistics questions, then code up a simulation.|Algo developer interns",
   "Build a game like Dots and Boxes.|Software engineering interns",
   "Abstract system design: given an API, how would you implement the system behind it?|Software engineering interns"
  ]
 },
 "Jump Trading": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Merge two time series given as lists of tuples into one.|Software engineering interns",
   "Expected value of the maximum of n dice rolls.|Quant research interns",
   "Expected time for a random walk on a circle to visit every point.|Quant research interns",
   "Implement a decorator in Python.|Software engineering interns",
   "Does swapping the loop order over a 2D array change performance?|Software engineering interns"
  ]
 },
 "IMC Trading": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "True or false: binary search on a linked list runs in O(log n).|Software engineering interns",
   "Finish a half-completed class in an OOP exercise.|Software engineering interns",
   "Dice and expected-value problems, including the best strategy in a turn-based game.|Quant trading interns",
   "Game theory questions about equilibria.|Quant trading interns",
   "Why IMC, and why quant?|Quant trading interns"
  ]
 },
 "DRW": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "What is the PDF of the normal distribution?",
   "How is a vector implemented in C++? What is an iterator?|Software engineering interns",
   "How does a separate-chaining hash map handle collisions?|Software engineering interns",
   "A market-making game on a country's population.|Quant trading interns",
   "Expected value questions using confidence intervals and the variance formula.|Quant trading interns"
  ]
 },
 "Akuna Capital": {
  "src": "Questions below come from candidate reports on Glassdoor (read Dec 2026). Few reports describe the interview format, so the length and style are estimated from similar companies.",
  "q": [
   "Sum the numbers from 1 to 100 that contain no 7 or 8.",
   "Write a class with methods that handles streaming trades.",
   "How does Python do garbage collection? What is the difference between is and ==?|Software engineering interns",
   "What are Python decorators?|Software engineering interns",
   "Merge three sorted lists into one sorted list.|Software engineering interns",
   "Make a market on the weather in Chicago.|Quant traders"
  ]
 }
};
