[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/EvxoT0RF)
[![Open in Codespaces](https://classroom.github.com/assets/launch-codespace-2972f46106e565e64193e422d61a12cf1da4916b45550586e14ef0a7c637dd04.svg)](https://classroom.github.com/open-in-codespaces?assignment_repo_id=21280645)

# Waveform 
Authors: [Sangeet Barkataki](https://github.com/SangeetBarkataki10), [Lance Allen Paquia](https://github.com/lncpqia-gh), [Ray Gahler](https://github.com/RayGahler), [Nico Martinez Pont](https://github.com/sanchopancho011)

## Project Description

Waveform is a web app that visualizes music using Python and C++ to analyze audio files and JavaScript libraries for visually representing a song based on key audiometrics.

We enjoy engaging visuals with our music, from YouTube visualizers to Spotify canvases, especially in party settings. On a more technical side though, integrating Python and C++ together piques our interest and is directly relevant to us, as it gives us insight into how several companies use C++ to help Python apps run faster in performance-dependent contexts while introducing languages very commonly used in big tech corporations like the MAANG+ companies. Similarly, an overwhelming majority of apps are deployed as websites, so developing a web app will give us industry-relevant experience.

For this app, our backend will make strong use of Python and both already-available and custom-made C++ wrappers like librosa for the most complex audio analysis, libsndfile for low-level audio I/O analysis and pybind11 to help fully wrap the custom wrappers to integrate and interact with our Python. For the front end we'll be using TailwindCSS and React as the base of our UI and integrate D3.js and other relevant JavaScript libraries to render and display our audio visualizers. Essentially, this app will take audio files as input and output animations that visually represent key features of the audio (i.e. volume, spectral gain, EQ).

To execute this, the app's features will be displayed on a deployed web app. The web app itself will consist of two pages, the upload page and the visualize page. On the upload page, there will be a brief description of what Waveform does along with an upload box where acceptable audio files can be uploaded through. From there, our backend will take in the audio file as its input and the Python and C++ wrappers will run basia analysis and spectral analysis on the given audio file, looking for metrics like LF volume and EQ, and will generate output files that D3.js can take in to render a live animated visualizer on the visualize page.

 > ## Phase II
 > In addition to completing the "User Interface Specification" and "Class Diagram" sections below, you will need to:
 > * Create an "Epic" (note) for each feature. Place these epics in the `Product Backlog` column
 > * Complete your first *sprint planning* meeting to plan out the next 7 days of work.``
 >   * Break down the "Epics" into smaller actionable user stories. Convert them into issues and assign them to team members. Place these in the `Sprint Backlog` column.
 >   * These cards should represent roughly 7 days worth of development time for your team. Then, once the sprint is over you should be repeating these steps to plan a new sprint, taking you until your second scrum meeting with the reader in phase III.
 > * Each team member needs to submit the Peer Evaluation Form on Canvas for this phase. In this form, you need to fill in the names of all team members, the percentage of work contributed by each member for phase  II, and a description of their contributions. Remember that each team member should submit the form individually.
 > * Schedule two check-ins using Calendly. Both time slots should be during your lab on week 6. Your entire team must be present for both check-ins.
 >   * The first check-in needs to be scheduled with your lab TA. During that meeting, you will discuss your project design/class diagram from phase II.
 >   * The second check-in should be scheduled with a reader. During that meeting you will discuss:
 >     * The tasks you are planning for the first sprint
 >     * How work will be divided between the team members
## User Interface Specification
 > Include a navigation diagram for your screens and the layout of each of those screens as desribed below. For all the layouts/diagrams, you can use any tool such as PowerPoint or a drawing program. (Specification requirement is adapted from the User Interface Design Document Template of CMSC 345 at the University of Maryland Global Campus)

### Navigation Diagram
[Waveform Nav Diagram (LucidChart)](https://lucid.app/lucidchart/a964d539-d76e-471f-b29e-9d097bf4b974/edit?invitationId=inv_1fb1f032-a300-4910-9054-4448158102b7&page=0_0#)
> Draw a diagram illustrating how the user can navigate from one screen to another. Here is an [example](https://creately.com/diagram/example/ikfqudv82/user-navigation-diagram-classic?r=v). Nodes represent the different screens in your program and arrows represent the way to navigate from one screen to another. It can be useful to label each symbol that represents a screen so that you can reference the screens in the next section or the rest of the document if necessary. Give a brief description of what the diagram represents.

### Screen Layouts
[Waveform Screen Layout (Figma)](https://www.figma.com/design/xnYYNS2fljc9DG2gnuztQB/Waveform-UI--CS100?t=xeIFNvRT6gUrFGpP-1)
> Include the layout of each of your screens. The layout should describe the screen’s major components such as menus and prompts for user inputs and expected output, or any graphical user interface components if applicable (e.g. buttons, text boxes, etc). Explain what is on the layout, and the purpose of each menu item, button, etc. If many screens share the same layout, start by describing the general layout and then list the screens that will be using that layout and the differences between each of them.

## Class Diagram
[Waveform UML (LucidChart)](https://lucid.app/lucidchart/ac018018-2964-4fc7-8294-9f719fe396bd/edit?view_items=5if4HCROuQ4q%2C5if4Dl9sKnQ9%2C5if4W~7.JVb8%2C5if4YGjlYFtW%2C5if4xlPuTF7T%2C5if4St38v7UW%2C5if4uJ2UMa~I%2C5if427BAXIo5%2C5if4iFVRtA2b%2C5if4R1wWoOmL%2C5if490tXIJhc%2C5if4Yj4uezT7%2C5if4qseplPJu%2C5if4QrxwGB9y%2C5if4WUlidc7B%2C5if4k1JPTX6J%2C5if45Cf-tHV8%2C5if4gjZ~drnn%2C5if4_CCB7Nlq%2C5if4i~PXaiWC%2C5if4Vqnr~lCr%2C5if4BGvrV9Fk%2C5if4kcP5iIFc&page=0_0&invitationId=inv_8e35afcb-c8af-4ef1-88a7-7987e9e5464a)
 > Include a **class diagram(s)** for your project and a **description** of the diagram(s). Your class diagram(s) should include all the main classes you plan for the project. This should be in sufficient detail that another group could pick up the project this point and successfully complete it. Use proper UML notation (as discussed in the course slides).
 
 > ## Phase III
 > You will need to schedule a check-in for the second scrum meeting with the same reader you had your first scrum meeting with (using Calendly). Your entire team must be present. This meeting will occur on week 8 during lab time.
 
 > BEFORE the meeting you should do the following:
 > * Update your class diagram from Phase II to include any feedback you received from your TA/grader.
 > * Considering the SOLID design principles, reflect back on your class diagram and think about how you can use the SOLID principles to improve your design. You should then update the README.md file by adding the following:
 >   * A new class diagram incorporating your changes after considering the SOLID principles.
 >   * For each update in your class diagram, you must explain in 3-4 sentences:
 >     * What SOLID principle(s) did you apply?
 >     * How did you apply it? i.e. describe the change.
 >     * How did this change help you write better code?
 > * Perform a new sprint plan like you did in Phase II.
 > * Make sure that your README file (and Project board) are up-to-date reflecting the current status of your project and the most recent class diagram. Previous versions of the README file should still be visible through your commit history.
>  * Each team member should also submit the Peer Evaluation Form on Canvas for phase III. In this form, you need to fill in the names of all team members, the percentage of work contributed by each member for phase III, and a description of their contributions. Remember that each team member should submit the form individually.
 
> During the meeting with your reader you will discuss: 
 > * How effective your last sprint was (each member should talk about what they did)
 > * Any tasks that did not get completed last sprint, and how you took them into consideration for this sprint
 > * Any bugs you've identified and created issues for during the sprint. Do you plan on fixing them in the next sprint or are they lower priority?
 > * What tasks you are planning for this next sprint.

 
 > ## Final deliverable
 > All group members will give a demo to the reader during lab time. ou should schedule your demo on Calendly with the same reader who took your second scrum meeting. The reader will check the demo and the project GitHub repository and ask a few questions to all the team members. 
 > Before the demo, you should do the following:
 > * Complete the sections below (i.e. Screenshots, Installation/Usage, Testing)
 > * Plan one more sprint (that you will not necessarily complete before the end of the quarter). Your In-progress and In-testing columns should be empty (you are not doing more work currently) but your TODO column should have a full sprint plan in it as you have done before. This should include any known bugs (there should be some) or new features you would like to add. These should appear as issues/cards on your Project board.
 > * Make sure your README file and Project board are up-to-date reflecting the current status of your project (e.g. any changes that you have made during the project such as changes to your class diagram). Previous versions should still be visible through your commit history.
>  * Each team member should also submit the Peer Evaluation Form on Canvas for this final phase. In this form, you need to fill in the names of all team members, the percentage of work contributed by each member for the final phase, and a description of their contributions. Remember that each team member should submit the form individually.
 
 ## Screenshots
 > Screenshots of the input/output after running your application
 ## Installation/Usage
 > Instructions on installing and running your application
 ## Testing
 > How was your project tested/validated? If you used CI, you should have a "build passing" badge in this README.
 
