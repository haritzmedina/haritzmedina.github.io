---
title: "Harnessing customization in Web Annotation: A Software Product Line approach — PhD Dissertation Slides"
author: "Haritz Medina"
document_type: presentation
language: en
pages: 118
source_pdf: https://haritzmedina.com/assets/PhD_Dissertation_ppt.pdf
canonical_page: https://haritzmedina.com/research/
---

# Harnessing customization in Web Annotation: A Software Product Line approach — PhD Dissertation Slides

## Slide 1
Harnessing customization in Web Annotation: A Software Product Line approach
PhD Candidate: Haritz Medina Supervisors: Prof. Dr. Oscar Díaz & Dr. Maider Azanza
Slides available at: https://rebrand.ly/HaritzPhDppt

## Slide 2
Outline
1. Context
2. Research methodology
3. Web Annotation for data extraction in SLRs
4. Web Annotation for assignment marking
5. Web Annotation for peer review
6. SPLs to harness heterogeneity in web annotation
7. Conclusions

## Slide 3
1. Context
Web annotations and practice heterogeneity

## Slide 4
Traditional annotations

[Slide 4 — visual/diagram slide]

## Slide 5
Web Annotations

[Slide 5 — visual/diagram slide]

## Slide 6
Web Annotations
Anything on the web can be annotated (text excerpts, portions of images,…)

## Slide 7
Web Annotations
Anything on the web can be annotated (text excerpts, portions of images,…)
They are referable web resources

## Slide 8
Web Annotations
Anything on the web can be annotated (text excerpts, portions of images,…)
They are referable web resources
Can be shared and consumed by third parties or apps

## Slide 9
The W3C Web Annotation recommendation
It was published in 2017 to make interoperable, shareable and distributed web annotations
Three recommendations:
- Protocol
- Data Model
- Vocabulary

## Slide 10
Looking for a Research Question
W3C Web Annotation recommendation standardizes how annotations are described and transported…
…but it leaves undefined how are created, rendered or managed

## Slide 11
Looking for a Research Question
Our web annotation tools journey
Investigating a web
annotation use case for data extraction in SLRs
We created Highlight&Go

## Slide 12
Looking for a Research Question
Our web annotation tools journey - Highlight&Go

## Slide 13
Looking for a Research Question
Our web annotation tools journey
Investigating a web
annotation use case for
We realized that web
annotations can be used for assignments marking
data extraction in SLRs
We created Highlight&Go We created Mark&Go
We reused part of Highlight&Go to create Mark&Go

## Slide 14
Looking for a Research Question
Web annotation tools journey: Highlight&Go + Mark&Go

## Slide 15
Looking for a Research Question
Web annotation tools journey: Highlight&Go + Mark&Go
Commonalities

## Slide 16
Looking for a Research Question
Web annotation tools journey: Highlight&Go + Mark&Go
Variabilities

## Slide 17
Looking for a Research Question
Our web annotation tools journey
Investigating a web
annotation use case for
We realized that web
annotations can be used for assignments marking
Our third annotation use case is peer-reviewing for scholarly
data extraction in SLRs
papers in conferences
We created Highlight&Go
We created Mark&Go We created Review&Go
We reused Highlight&Go and Mark&Go to create Review&Go

## Slide 18
Our web annotation tools journey
Highlight&Go + Mark&Go + Review&Go
Commonalities Variabilities

## Slide 19
Looking for a Research Question
Web annotation tools: Highlight&Go + Mark&Go + Review&Go

## Slide 20
Looking for a Research Question
Our family of web annotation tools: Software Product Lines
Aims to support systematic reuse of shared assets through a whole family of products to reduce development cost
Supports the development of a family of software products

## Slide 21
"
How would a platform for a family of web annotation tools look like?

## Slide 22
Our family of web annotation tool
- A family of tools needs to be scoped, as addressing any kind of
annotation is too wide
- Requirements applied to annotation tools in our family:
  - How are they implemented?
  - Which is their context?

## Slide 23
Web annotation tool family
How are implemented?
Desktop application Website Browser extension
Support for web resources
Support for non-web resources
Support for easy extensibility
Implementation as a browser extension

## Slide 24
Web annotation tool family
Which one is our context?
- Annotation tools are used in very varied context
3D models of proteins in biomedicine Text annotation in education
We will focus on review of textual documents

## Slide 25
"
How would a platform for a family of browser extensions for reviewing using web annotation tools looks like?

## Slide 26
This question seems interesting, but is it important?

## Slide 27
Looking for an "important" Research Question
Q1: Is the context (annotation for review) relevant enough?
Q2: Is the goal (reduce development and maintenance) relevant enough?

## Slide 28
Looking for an "important" Research Question Q1: The context: annotation for review
Annotation tools are getting more relevant in the last 20 years in research in annotation tools
Data gathered from dimensions.ai. Search term: "web annotation tool"

## Slide 29
Looking for an "important" Research Question Q2: The goal: development cost
Tool # of SLOC TTM (months) * # contributors # commits
Hypothes.is 81,54K 60,67 7 8995
Recogito2 90,35K 8,57 1 3002
Annotation Press 91,70K 10,3 3 990
WAT-SL 5,82K 16,53 1 20
Annotation Studio 89,4K 6,8 3 2234
@note 154,73K 20,2 2 262
Dokie.li 35,72K 49,87 1 3278
Neonion 127,88K 9,9 6 842
CATMA 116,31K 13,03 3 1866
WebAnno 197,08K 8,93 2 5199
Mean 131,59K 18,7 2,85 2287
* Time to market (TTM): elapsed time to obtain the first stable version (v1.0) or published in stores

## Slide 30
Looking for an "important" Research Question Q2: The goal: maintenance cost
Tool #commits +v1.0 * Last update**
Hypothes.is 7041 Aug 2022
Recogito2 1879 Apr 2022 * Maintenance effort is captured through the number of commits since first stable release (# commits for maintenance)
Annotation Press 475 Mar 2020
WAT-SL 35 Jul 2022
Annotation Studio 1968 Aug 2021 The first stable release is dated from the so-labeled v1.0 release
@note 6 Nov 2014
Dokie.li 1609 Jun 2022
Neonion 2 Feb 2019 ** Checked in August 2022
CATMA 1914 Aug 2022
WebAnno 5298 Jun 2022
Mean 2023

## Slide 31
"
How to design a platform to systematically reuse features
that satisfies heterogeneity and extensibility
so that developers reduce the development and maintenance costs
in the creation of web annotation extensions for reviewing? 31
[Wie14] Roel J. Wieringa. Design science methodology: For information systems and software engineering. Springer, 2014.

## Slide 32
Outline
1. Context
2. Research methodology
3. Web Annotation for data extraction in SLRs
4. Web Annotation for assignment marking
5. Web Annotation for peer review
6. SPLs to harness heterogeneity in web annotation
7. Conclusions

## Slide 33
2. Research methodology
Action Design Research

[Slide 33 — visual/diagram slide]

## Slide 34
Research methodology: Action Design Research
Action Design
Research
Design Science Research
Action
Research

## Slide 35
Research methodology: Action Design Research
Action Design
Research
Design Science Research
Action
Research
Aims to contribute to
practical concerns in an immediate problematic situation by collaborating with practitioners.
[Rap70] Robert N Rapoport. Three dilemmas in action research: with special reference to the tavistock experience. Human relations (1970)

## Slide 36
Research methodology: Action Design Research
Action Design
Research
Design Science Research
Action
Research
Aims to contribute to
practical concerns in an
Scientific study and creation of artifacts to
immediate problematic situation by collaborating
solve practical
problems of general
with practitioners.
interest
[Hev07] Alan R Hevner. A three-cycle view of design science research. Scandinavian journal of information systems (2007)

## Slide 37
Research methodology: Action Design Research
Action Design
Research
Design Science Research
Action
Research
Aims to contribute to
practical concerns in an
Scientific study and creation of artifacts to
Generate prescriptive design knowledge by
building and evaluating IT
immediate problematic situation by collaborating
solve practical
problems of general
artifacts in an
organizational environment
with practitioners.
interest
[SHP+11] Maung K Sein, Ola Henfridsson, Sandeep Purao, Matti Rossi, and Rikard Lindgren. Action design research. MIS quarterly, 2011.

## Slide 38
Action Design Research & frame for the web annotation use cases presented in this thesis
Reflection and Formalization of
Building, Intervention
Problem formulation and Evaluation (BIE) Learning
A problem encountered in practice.
Builds an IT artifact iteratively evaluated by practitioners.
A generalization of the problem, solution and design principles

## Slide 39
Outline
1. Context
2. Research methodology
3. Web Annotation for data extraction in SLRs
4. Web Annotation for assignment marking
5. Web Annotation for peer review
6. SPLs to harness heterogeneity in web annotation
7. Conclusions

## Slide 40
3. Web annotation for data extraction in SLRs
Highlight&Go

## Slide 41
Highlight&Go Problem formulation Building, Intervention & Evaluation Reflection & Learning
Are literature reviews relevant?
Number of literature reviews is increasing over the last 30 years. In the last year more than 100K literature reviews have been published
Data gathered from dimensions.ai. Search term: "literature review"

## Slide 42
Highlight&Go Problem formulation Building, Intervention & Evaluation Reflection & Learning
Practice
Systematic Literature Reviews (SLRs) and Systematic Mapping Studies (SMSs) are used to identify clusters of related studies and research gaps [KBB15]
- Conducted by more than
one researcher
- Hundred of papers should
be analyzed 42
[KBB15] Kitchenham, B. A., Budgen, D., & Brereton, P. (2015). Evidence-based software engineering and systematic reviews. CRC press

## Slide 43
Highlight&Go Problem formulation Practice: Data extraction process
3.Record 4.Validate
1.Read
2.Highlight

## Slide 44
Highlight&Go Problem formulation Practice: Data extraction outcome
Themes
P a p e r s
Code

## Slide 45
Highlight&Go Problem formulation Building, Intervention & Evaluation Reflection & Learning
Exploratory focus group: Results
Efficiency
- Manually record codings in spreadsheets
Identified Problems
- Manually trace codings back to primary studies
- Automation of tasks: no manually record of codes or metadata from papers to the spreadsheet
Proposed Solutions
[THB10] Monica Chiarini Tremblay, Alan R. Hevner, and Donald J Berndt. (2010). Focus Groups for Artifact Refinement and Evaluation in Design Research. Communications of the Association for Information Systems

## Slide 46
Highlight&Go Problem formulation Building, Intervention & Evaluation Reflection & Learning
Exploratory focus group: Results
Effectiveness
- Forget classification criteria (i.e., codebook)
- Lose focus while reading
- Re-coding due to human errors
Identified Problems
- Increase observability of the process status (classified papers, mismatches among extractors,...)
- Make classification decisions traceable: trace back from spreadsheets to reading context
- Make classified data consistent
Proposed Solutions
Web annotation data portability facilitates automation, observability, traceability and consistency

## Slide 47
Highlight&Go Problem formulation Building, Intervention & Evaluation Reflection & Learning
"
How to design a dedicated annotation tool
that satisfies portability
so that researchers conduct data extraction effectively and efficiently
in literature reviews?

## Slide 48
Highlight&Go BIE

[Slide 48 — visual/diagram slide]

## Slide 49
BIE
Highlight&Go
Building Highlight&Go
Writer: Highlighter
Supports annotation based on themes and codes
Filter annotations by extractor
Navigate through annotations

## Slide 50
BIE
Highlight&Go
Building Highlight&Go
Write: Highlighter
Reader: Spreadsheet
Annotated content fills the spreadsheet automatically

## Slide 51
BIE
Highlight&Go
Building Highlight&Go
Write: Highlighter
Reader: Spreadsheet
Clicking on the cell opens the evidence in context

## Slide 52
Problem formulation Building, Intervention & Evaluation Reflection & Learning
Highlight&Go
Intervention & Evaluation: Method
Qualitative evaluation
Quantitative Diary studies
Confirmatory
Evaluation evaluation focus group
Goal: validate Highlight&Go's utility by improving data extraction efficiency and effectiveness

## Slide 53
Highlight&Go Problem formulation Building, Intervention & Evaluation Reflection & Learning
Evaluation main insights
Efficiency
- Quantitative study reveals between 40% and 50% of improvement in efficiency
- Participants valued positively data translation to the spreadsheet
Most positive aspects
- Highlight&Go not very convenient to conduct thematic analysis, no help in the reclassification of annotations
Things to improve

## Slide 54
Highlight&Go Problem formulation Building, Intervention & Evaluation Reflection & Learning
Evaluation main insights
Effectiveness
- Participants highly valued integration between spreadsheet and papers
- Tabular view is familiar and easy to understand and use
- No transcription errors thanks to sidebar annotation
Most positive aspects
Things to
- Papers need to be accessed online, what is not very convenient
improve

## Slide 55
Highlight&Go Problem formulation Building, Intervention & Evaluation Reflection & Learning
Generalization of the problem
- The problem is identified in some studies [HCHAZ16, GF17] ->
Automation is a must to increase efficiency and effectiveness
- Automation and tool support in data extraction is more limited
[AZCHH17]
[HCHAZ16] Hassler, et al. (2016). Identification of SLR tool needs - Results of a community workshop. IST journal [GF17] Garousi et al. (2017). Experience-based guidelines for effective and efficient data extraction in systematic reviews in software engineering. EASE'17 [AZCHH17] Al-Zubidy et al. (2017). Vision for SLR tooling infrastructure: Prioritizing value-added requirements. IST journal

## Slide 56
Highlight&Go Problem formulation Building, Intervention & Evaluation Reflection & Learning
Generalization of the solution
- Web annotation makes data portable, facilitating integration
with spreadsheets
- Highlight&Go might be a solution for efficient and effective data
extraction
- Highlight&Go accounts for +70 users, some of them contacted us
(e.g., Utrecht institute of linguistics)

## Slide 57
Outline
1. Context
2. Research methodology
3. Web Annotation for data extraction in SLRs
4. Web Annotation for assignment marking
5. Web Annotation for peer review
6. SPLs to harness heterogeneity in web annotation
7. Conclusions

## Slide 58
4. Web annotation for assignment marking
Mark&Go

[Slide 58 — visual/diagram slide]

## Slide 59
Mark&Go Problem formulation Building, Intervention & Evaluation Reflection & Learning
Is feedback and continuous assessment relevant?
Number of papers about e-feedback and continuous assessment is increasing over the last 30 years. In the last year more than 250K papers
Data gathered from dimensions.ai. Search term: "continuous assessment" OR "e-feedback"

## Slide 60
Mark&Go Problem formulation Building, Intervention & Evaluation Reflection & Learning
Practice: Setting the marking rubric
Criteria
Levels
Descriptors

## Slide 61
Mark&Go Problem formulation Building, Intervention & Evaluation Reflection & Learning
Practice: Marking assignments along rubric

## Slide 62
Mark&Go Problem formulation Building, Intervention & Evaluation Reflection & Learning
Practice: Publish feedback in a Learning Management Software (LMS)

## Slide 63
Problem formulation
Mark&Go Quality feedback
- Feedback should have quality.
What does it mean? [Nicol10]
  - Specific
  - Contextualized
  - Personal
  - Timely
[Nic10] David Nicol. (2010). From monologue to dialogue: improving written feedback processes in mass higher education. Assessment & Evaluation in Higher Education

## Slide 64
Mark&Go Problem formulation Building, Intervention & Evaluation Reflection & Learning
Problem identification
We conducted a survey with 30 lecturers from the University of the Basque Country to quantify cost to provide feedback
56.7% of lecturers mark 4 assignments
53.3% of lecturers
have 26-50 students
7.8
assignments
in 90 minutes
per course
Between 9h20 and 18h40 per assignment
Recommended timely feedback: 6-10 days

## Slide 65
Mark&Go Problem formulation Building, Intervention & Evaluation Reflection & Learning
"
How to design a dedicated annotation tool
that satisfies seamless integration with LMSs
so that lecturers can increase the feedback quality
in higher education at scale?

## Slide 66
Mark&Go BIE

[Slide 66 — visual/diagram slide]

## Slide 67
BIE
Mark&Go Building Mark&Go Rubric based color highlighter
The highlighter is derived from rubric in Moodle

## Slide 68
BIE
Mark&Go Building Mark&Go Look back commenting
References to previous assignments
Comments reuse

## Slide 69
BIE
Mark&Go Building Mark&Go Grading facilities
Highlighter realm Moodle realm
Annotations, comments and marks are automatically translated to Moodle

## Slide 70
BIE
Mark&Go Building Mark&Go Grading facilities
Student consulting feedback realm Moodle realm
Students can navigate back to see the feedback in context

## Slide 71
Mark&Go Problem formulation Building, Intervention & Evaluation Reflection & Learning
Results of the evaluation using focus group
Positive aspects
- Automatic transcription and comments reuse as most positive
feature, saving a lot of time
- Created feedback report in Moodle with annotated assignments
is appropriate for students
- Polyvalent tool: Possibility to conduct different assessment
strategies
- Time estimations useful to plan correction time before moving
to other activities (e.g. research, classes)

## Slide 72
Mark&Go Problem formulation Building, Intervention & Evaluation Reflection & Learning
Evaluation main insights
Things to improve
- Current functionality does not facilitate spotting mistakes to
decide the final grade: marking annotations as positive or mistakes and filtering by them could help
- Mark&Go doesn't facilitate assessment that involve source code
that should be executed to check if student assignment works or not

## Slide 73
Mark&Go Problem formulation Building, Intervention & Evaluation Reflection & Learning
Generalization of the problem and solution
- Problem of providing quality feedback in higher education is
identified in several studies [RFK19, SM15]
- We propose the use of Web annotations to facilitate feedback
production and students feedback consumption
- Mark&Go might be a solution to have timely feedback while
keeping quality. It has +50 installations in the Chrome Store
[SM15] Elizaveta Sopina and Rob McNeill. Investigating the relationship between quality, format and delivery of feedback for written assignments in higher education. Assessment & Evaluation in Higher Education [RFK19] Tracii Ryan, Sarah French, and Gregor Kennedy. Beyond the Iron Triangle: improving the quality of teaching and learning at scale.

## Slide 74
Outline
1. Context
2. Research methodology
3. Web Annotation for data extraction in SLRs
4. Web Annotation for assignment marking
5. Web Annotation for peer review
6. SPLs to harness heterogeneity in web annotation
7. Conclusions

## Slide 75
5. Web annotation for peer review
Review&Go

[Slide 75 — visual/diagram slide]

## Slide 76
Review&Go Problem formulation Building, Intervention & Evaluation Reflection & Learning
Practice Activities involved in peer review
Number of papers about peer review is increasing over the last 30 years. In the last year more than 12K papers have been published
Data gathered from dimensions.ai research portal. Search term: "peer review"

## Slide 77
Review&Go Problem formulation Building, Intervention & Evaluation Reflection & Learning
Practice Activities involved in peer review
Writing a report
Critical reading
- Assessment of strengths and weaknesses
Critical reading accompanied by note-taking in printed papers or PDF readers
- Provide feedback to authors to improve
- Confidential comments to editors

## Slide 78
Review&Go Problem formulation Building, Intervention & Evaluation Reflection & Learning
Practice and problem Peer review's roles
Quality standard
Gatekeeping
Improving works
Gives a "seal of approval" ensuring trustworthiness of published research [Ware11]
Filtering out research that does not meet quality thresholds [Ware11]
Provides feedback (e.g., comments) that make the published manuscript better [Ware09]
[War09] Mark Ware et al. (2009). The stm report: An overview of scientific and scholarly journals publishing [War11] Mark Ware. (2011) Peer review: Recent experience and future directions

## Slide 79
Review&Go Problem formulation Building, Intervention & Evaluation Reflection & Learning
Problems in peer review
Lack of transparency
Lack of consensus in quality feedback
Impossible to trace discussions or reviewers' decisions [TDG+17]
Each conference, journal and reviewer has its own criteria to evaluate [TDG+17]
Lack of skills and experience
Lack of time
is highly demanding and time consuming (about 8.5 hours) [Cla10]
specially in novice researchers that required training [LRF11]
[TDG+17] J.P. Tennant et al. A multi-disciplinary perspective on emergent and future innovations in peer review. 2017. [LRF11] T. I. Lovejoy et al. Reviewing manuscripts for peer-review journals: A primer for novice and seasoned reviewers. 2011 [Cla10] Maxine Clarke. Reducing the peer-reviewer's burden, 2010.

## Slide 80
Review&Go Problem formulation Building, Intervention & Evaluation Reflection & Learning
"
How to design a dedicated annotation tool
that provides guidance
so that reviewers can increase the feedback quality
in scholarly peer review?

## Slide 81
BIE
Review&Go

[Slide 81 — visual/diagram slide]

## Slide 82
BIE
Review&Go
Building
Review-framework-based color-coding highlighter
Supports import and creation of criteria at any time

## Slide 83
BIE
Review&Go Building
Comments
Gradation of themes
Place comments
Lookup and suggest literature

## Slide 84
BIE
Review&Go Building
Resumption button
Resumption button

## Slide 85
BIE
Review&Go Building
Canvas review summarization
Canvas button
Displays annotated content colored by given gradations

## Slide 86
BIE
Review&Go Building
Head-start template for review writing
Template creation button
Creates a textual report from annotations

## Slide 87
BIE
Review&Go Evaluation Technology acceptance model
- Goal: predict the adoption of Review&Go tool to improve peer-review
- Participants: 6 researchers + 3 PhD students
- Questionnaire: Technology Acceptance Model (TAM)
  - 5 LIKERT scale

## Slide 88
BIE
Review&Go Evaluation Technology acceptance model results

## Slide 89
Review&Go Problem formulation Building, Intervention & Evaluation Reflection & Learning
Generalization of the problem and solution
- Review&Go follows an evolutionary approach, keeping
reviewing practices
- Initial evaluations shows that dedicated web annotation
tool could be adopted as a solution to facilitate and provide higher quality reviews in conference papers
- Review&Go accounts for +20 users in the last two years

## Slide 90
Outline
1. Context
2. Research methodology
3. Web Annotation for data extraction in SLRs
4. Web Annotation for assignment marking
5. Web Annotation for peer review
6. SPLs to harness heterogeneity in web annotation
7. Conclusions

## Slide 91
6. SPLs to harness heterogeneity in web annotations
WACline

## Slide 92
"
How to design a platform to systematically reuse features
that satisfies heterogeneity and extensibility
so that developers reduce the development and maintenance costs
in the creation of web annotation extensions for reviewing?

## Slide 93
WAClineWACline BIE Development of SPL: reactive approach

## Slide 94
WACline BIE
Feature model

[Slide 94 — visual/diagram slide]

## Slide 95
WACline BIE
Highlight&Go

[Slide 95 — visual/diagram slide]

## Slide 96
WACline BIE
Mark&Go

[Slide 96 — visual/diagram slide]

## Slide 97
WACline BIE
Review&Go

[Slide 97 — visual/diagram slide]

## Slide 98
Problem formulation Building, Intervention & Evaluation Reflection & Learning
WACline
Evaluation
Technical Gains in
quantification
feasibility
whether the SPL has enough
measure costs in development and maintenance, and reusability
variability to develop other annotation tools for review
of the source code

## Slide 99
WACline BIE Annotation tools created from WACline
Concept&Go
WACline
Docal
Fival

## Slide 100
WACline BIE Evaluation: technical feasibility Concept&Go
Framed as an MSc, Concept&Go supports creation of concepts maps in CmapCloud by creating and linking annotations from learning materials

## Slide 101
WACline BIE Evaluation: technical feasibility Docal
Framed as a BSc, Docal supports the review of law case documents

## Slide 102
WACline BIE Evaluation: technical feasibility Fival
Framed as a BSc, Fival supports assessment of BSc theses based on standard rubrics to write a final report

## Slide 103
WACline Evaluation: development cost
WACline accounts for 16.179 source lines of code (SLOC)

## Slide 104
WACline Evaluation: maintenance cost # issues
In last 4 years we solved 57 bugs affecting 4011 SLOCs
40%
# SLOCs
51%
9%
23%
1 prod 2 prod 3 prod 5%
72%
1 prod 2 prod 3 prod

## Slide 105
Outline
1. Context
2. Research methodology
3. Web Annotation for data extraction in SLRs
4. Web Annotation for assignment marking
5. Web Annotation for peer review
6. SPLs to harness heterogeneity in web annotation
7. Conclusions

## Slide 106
7. Conclusions

[Slide 106 — visual/diagram slide]

## Slide 107
Research questions solved

[Slide 107 — visual/diagram slide]

## Slide 108
Main Publications
- Díaz, O., Medina, H., & Anfurrutia, F. I. (2019). Coding-Data Portability in
Systematic Literature Reviews: a W3C's Open Annotation Approach.
  - EASE'19. Core A, Class 3.
- Díaz, O., Contell, J. P., & Medina, H. (2019). Performant Peer Review for
Design Science Manuscripts: A Pilot Study on Dedicated Highlighters.
  - DESRIST'19. Core A, Class 3.
- Diaz, O., Medina, H., & Perez Contell, J. (2021). Promoting Design Knowledge
Accumulation Through Systematic Reuse: The Case for Product Line Engineering.
  - HICSS'21. Core A, Class 2. Nominated to best paper award
- Medina H., Diaz O. & Garmendia X. (2022) WACline: A Software Product Line
to harness heterogeneity in Web Annotation.
  - SoftwareX Vol. 18C. JCR Q2.

## Slide 109
Publications and presentations in international Conferences & Workshops
- Medina, H., Díaz, O., & Anfurrutia, F. I. (2018). Highlight&Go: una extensión para
automatizar la extracción de datos en revisiones sistemáticas de la literatura utilizando Google Sheets.
  - JISBD'18
- Medina, H., Diaz, O., Contell, J. P. (2018). The Cold-star Challenge: Introducing
annotation at the University of the Basque Country.
  - IAnnotate'18
- Medina, H., Diaz, O. (2019). Web Annotations for Assignment Marking: Challenges and
opportunities.
  - IAnnotate'19
- Diaz, O., Contell, J. P., & Medina, H. (2020). Software scaffolds for quality feedback in
peer review.
  - PEERE'20
- Garmendia, X., Diaz, O., Medina, H. (2022). Deconstructing Concept Maps: Uncovering
the readings behind the concepts through text annotation.
  - Cmap Conference'22

## Slide 110
Publications under review
- Diaz O., Medina H., Azanza M. Balancing Quality and Timeliness in
Student Feedback at Scale: A Case of Action Design Research.
  - Submitted for review in 2022 to Elsevier
Computers&Education
- Medina, H., Azpeitia, I., Anfurrutia, F. I., Díaz, O. Supporting
efficient and effective data extraction through annotation tooling.
  - Submitted for review in 2022 to Elsevier Information and
Software Technologies

## Slide 111
Impact
This research not only influenced the knowledge base, also the application context communicating results in a effective way to practitioners [GH13b]
[GH13b]. Grandon Gill and Alan R Hevner. (2013) A fitness-utility model for design science research. ACM TMIS

## Slide 112
Practical impact
- 3 annotation tools used available in the Chrome Web Store
* Number of users accumulated by the three tools based on Chrome Web Store

## Slide 113
Practical impact
- A platform for annotation clients reuse (WACline):
  - Source code available and documented
  - 3 additional annotation tools:
- WACline and its products have been involved in 5 BSc and 1 MSc Thesis

## Slide 114
Practical impact

[Slide 114 — visual/diagram slide]

## Slide 115
Future work: Highlight&Go, Mark&Go, Review&Go
- Highlight&Go to support other SLR activities (piloting,
studies selection) or auditability of results by third-party researchers
- Evaluation of quality of feedback by students and generalize
results with no-computer-science lecturers
- Review&Go's annotations to support other stakeholders: editors, authors, readers

## Slide 116
Future work: WACline
- Validate heterogeneity recreating other annotation tools
- Address what users can annotate: W3C not only supports
text annotation
- WACline as a SPL for learning and researching about SPLs
(e.g. [AIMD21, MD22])
- Evaluate Concept&Go, Docal & Fival with real users
[AIMD21] Azanza et al. (2021) Onboarding in software product lines: Concept maps as welcome guides. ICSE'21 [MD22] Medeiros et al. (2022) Assisting mentors in selecting newcomers' next task in SPLs: A recommender system approach. CAISE'22

## Slide 117
This concludes the presentation
Thank you very much for your attention

## Slide 118
Harnessing customization in Web Annotation: A Software Product Line approach
PhD Candidate: Haritz Medina Supervisors: Prof. Dr. Oscar Díaz & Dr. Maider Azanza
Slides available at: https://rebrand.ly/HaritzPhDppt
