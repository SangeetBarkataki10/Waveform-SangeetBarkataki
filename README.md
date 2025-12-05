[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/EvxoT0RF)
[![Open in Codespaces](https://classroom.github.com/assets/launch-codespace-2972f46106e565e64193e422d61a12cf1da4916b45550586e14ef0a7c637dd04.svg)](https://classroom.github.com/open-in-codespaces?assignment_repo_id=21280645)

# Waveform

![Python](https://img.shields.io/badge/Python-3.8+-blue?style=for-the-badge&logo=python&logoColor=yellow) 
![C++](https://img.shields.io/badge/C++-14+-navy?style=for-the-badge&logo=cplusplus&logoColor=navy) 
![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-13%2B-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![JSON](https://img.shields.io/badge/JSON-Data_|_JSON-000?style=for-the-badge&logo=JSON&logoColor=white)

![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)
![NumPy](https://img.shields.io/badge/NumPy-013243?style=for-the-badge&logo=numpy&logoColor=white)

![librosa](https://img.shields.io/badge/librosa-Audio_Analysis_|_Python-blue?style=for-the-badge&logo=music&logoColor=white)
![pybind11](https://img.shields.io/badge/pybind11-Python-blue?style=for-the-badge&logo=python&logoColor=white)
![io](https://img.shields.io/badge/io-Python-blue?style=for-the-badge&logo=python&logoColor=white)
![dataclass](https://img.shields.io/badge/dataclass-Python-blue?style=for-the-badge&logo=python&logoColor=white)
![JSON](https://img.shields.io/badge/JSON-Python-blue?style=for-the-badge&logo=python&logoColor=white)
![asdict](https://img.shields.io/badge/asdict-Python-blue?style=for-the-badge&logo=python&logoColor=white)

![Eigen](https://img.shields.io/badge/Eigen-C%2B%2B-navy?style=for-the-badge&logo=cplusplus&logoColor=white)

![D3.js](https://img.shields.io/badge/D3.js-Data_Visualization_|_7.9.0-F9A03C?style=for-the-badge&logo=D3&logoColor=white)
![WebAudio](https://img.shields.io/badge/WebAudio-MDN_Web_Docs-black?style=for-the-badge&logo=mdnwebdocs&logoColor=black)

Authors: [Sangeet Barkataki](https://github.com/SangeetBarkataki10), [Lance Allen Paquia](https://github.com/lncpqia-gh), [Ray Gahler](https://github.com/RayGahler), [Nico Martinez Pont](https://github.com/sanchopancho011)

## Project Description

Waveform is a web app that visualizes music using Python and C++ to analyze audio files and JavaScript libraries for visually representing a song based on key audiometrics.

We enjoy engaging visuals with our music, from YouTube visualizers to Spotify canvases, especially in party settings. On a more technical side though, integrating Python and C++ together piques our interest and is directly relevant to us, as it gives us insight into how several companies use C++ to help Python apps run faster in performance-dependent contexts while introducing languages very commonly used in big tech corporations like the MAANG+ companies. Similarly, an overwhelming majority of apps are deployed as websites, so developing a web app will give us industry-relevant experience.

For this app, our backend will make strong use of Python and both already-available and custom-made C++ wrappers like librosa for the most complex audio analysis, libsndfile for low-level audio I/O analysis and pybind11 to help fully wrap the custom wrappers to integrate and interact with our Python. For the front end we'll be using TailwindCSS and React as the base of our UI and integrate D3.js and other relevant JavaScript libraries to render and display our audio visualizers. Essentially, this app will take audio files as input and output animations that visually represent key features of the audio (i.e. spectral gain, EQ, etc.).

To execute this, the app's features will be displayed on a deployed web app. The web app itself will consist of two pages, the upload page and the visualize page. On the upload page, there will be a brief description of what Waveform does along with an upload box where acceptable audio files can be uploaded through. From there, our backend will take in the audio file as its input and the Python and C++ wrappers will run basic analysis and spectral analysis on the given audio file, looking for metrics like LUFS (Loudness Units relative to Full Scale) and EQ (equalization), and will generate output files that D3.js can take in to render a live animated visualizer on the visualize page.

## User Interface Specification
### Navigation Diagram
[Waveform Nav Diagram (LucidChart)](https://lucid.app/lucidchart/a964d539-d76e-471f-b29e-9d097bf4b974/edit?viewport_loc=-171%2C-213%2C2139%2C1389%2C0_0&invitationId=inv_1fb1f032-a300-4910-9054-4448158102b7)

![Navigation Diagram](img/NavigationDiagram.png "Waveform Navigation Diagram")

Due to feedback received pertaining to concerns about full transparency and clarity of product on the true navigation diagram, an extended one is provided below.

![Extended Navigation Diagram](img/ExtendedNavDiagram.png "Waveform Extended Navigation Diagram")

### Screen Layouts
[Waveform Screen Layout (Figma)](https://www.figma.com/design/xnYYNS2fljc9DG2gnuztQB/Waveform-UI--CS100?t=xeIFNvRT6gUrFGpP-1)


As our product is a web app, our site pages will follow a typical website layout template. It will contain a header, body, and footer. Due to the small site needs of the app, there will only be three pages as well:

1. Home Page
2. Error Page
3. Visualizer Page

Every page's header will be a black bar at the top with the app name Waveform centered on the page. If someone clicks on the Waveform header text, it will bring them back to the home page. A navigation bar will not be unnecessary since there are so few pages and especially because users should not be able to navigate to any other page except home. 

All pages' bodies will feature the waveform logo at the top center.

<img src="img/Logo.png" alt="Waveform Logo" width="150">

The footer for all pages will also be standardized across them and will have a very basic look. It will also be a simple black bar at the bottom with a centered copyright claim 'Waveform © Nov 2025 Sangeet Barkataki, Lance Allen Paquia, Ray Gahler, Nico Martinez Pont. All rights reserved.'

**Note: We are unsure of the class's IP rights concerning the project, and we would appreciate it if we could discuss such concerns with the correct representative who can give us accurate information.**

#### Home & Error Page

Both the home and error pages have very similar body structures. Both bodies will share a general structure of components as provided:

* Waveform Logo
* Display text
* CTA (Call to Action) section
 * Upload component
 * Highlight Slice form
 * "Waveform it" (render button)

Within the upload component, any .mp3 or .wav files will be accepted. Upon proper upload, the file's name will appear in the bar along with an x on the far right to allow users to clear the component.

The Highlight Slice form will ask users to input a desired time duration $x$ to find the best section of the song with the specified time. Upon live input, it will type-check and fail quick before attempting to render an animation, giving the user immediate feedback on the input's validity. More specifically, any invalid input will trigger a red text warning "Please enter an integer greater than 0".

Upon clicking the render button, users will either be routed to the error page or the visualizer page where whichever page's contents get loaded depending on the backend analysis' success status. If the backend tasks succeed, the user will be directed to the visualizer page, otherwise they'll be taken to the error page from which they can retry to Waveform their song.

The main difference between the home and error page are the texts they display. The home screen will show a brief description of the product for users to read, while the error page displays text informing the user something went wrong and prompting them to try again.

#### Home Page

![Home Page](img/HomePage.png)

#### Error Page

![Error Page](img/ErrorPage.png)

#### Visualizer Page

![Visualizer Page](img/VisualizerPage.png)

The visualizer page's biggest unique points are its animated visualizer and playback feature. The animated visualizer will be rendered with the help of WebAudio along with D3.js for the fastest in-browser rendering possible. Similarly, a playback slider will be made with the help of WebAudio as well, allowing for features like play, pause, and even seek. The playback slider will also feature a highlighted section that is colored differently to indicate it marking the best $x$ seconds of the song as requested for earlier by the user.

There will also be a CTA section on the page, but it is considerably smaller and only contains one component inviting the user to Waveform another song of theirs.

## Class Diagram
[Waveform Class Diagram Link (LucidChart)](https://lucid.app/lucidchart/eee35a9d-af33-41da-9dfb-53646707910f/edit?viewport_loc=-1254%2C-259%2C2196%2C1426%2C0_0&invitationId=inv_1fe04a2d-3d53-4f67-853a-32e1c0168cc5)

![Waveform Class Diagram](img/ClassDiagram.png "Waveform Navigation Diagram")

### Uploader
The Uploader class (first from left) acts as a true Javascript class and runs behind React components that are seen on the [UI](#screen-layouts) in the form of an upload box, typed form, and a CTA button. 

Due to IP right laws, Waveform's Uploader does NOT download the updated file to a backend server, instead keeping a client-side variable that takes in the file's raw bytes. It also stores the specified slice length by reading from the form component and storing the contained integer. As a failsafe, if the form reads a value that can not be parsed into an integer, the page displays a warning 'Please enter an integer greater than zero'.

When the CTA "Waveform it!" button is clicked, it triggers a FastAPI FETCH that sends the data towards the backend for processing and analysis before rendering.

### Processor
Processor is a Python class that receives information from the Uploader class via a FETCH from Uploader about the specified audio file and slice length. In addition, it instantiates a sample rate `int sr`, which is a crucial value to accurately convert a sample index `i` into seconds.

It then uses Librosa, IO, and NumPy to process the audio file's raw bytes into a NumPy array so the song can be analyzed. To maintain readability and modularity of code, it also employs Dataclass to develop a helper class [WrangleResult](#wrangleresult), which `wrangle(blob_bytes)` returns.

After wrangling the incoming data from Uploader, it then runs the analysis by making use of the imported [Analysis class](#analysis). Since the Analysis class is made in C++, Processor uses pybind11 interact with the C++ wrapper and receive the analysis' final output. If received, it then uses the JSON library for Python and asdicts from Dataclasses to render the data into a JSON format that Visualizer can easily use.

If at ANY point in processing or analysis an error occurs, the default JSON output is an empty string.

There may be concerns this violates SRP, but it doesn't since the sole purpose of the processor class is to merely prepare raw data into formats compatible for each part of the pipeline. So while it can be argued this class does multiple data conversions, the data conversions serve the sole purpose and responsibility of compatibility — succinctly put, the sole purpose of processor is data processing/conversion.

#### WrangleResult
WrangleResult is a helper Dataclass class for Processor which stores crucial information for analysis. Among the Processor's initial variables, it also computes two variables frame length `frame_len` and hop size `hop` that control the smoothness and time resolution of our data. These two variables are crucial to analysis, as they determine how accurately we can capture the LUFS and spectral density at one given moment.

Frame length describes how many seconds one frame represents, and its value must be chosen and calculated carefully as it determines what amount of time any corresponding LUFS and EQ data we compute describes. Frame length is selected by use of the following formula for frame duration $s$ :

$$\text{fl} = \text{sr} \cdot s$$

Hop describes the distance in time between the two, or more directly, how much any two succeeding frames overlap with one another. This is a crucial value that determines the smoothness of the data, which is deeply relevant since music, and sound in general, is perceived as temporally smooth. This becomes especially important when we realize sound envelopes — which is broken in four parts: attack, decay, sustain, and release — are almost always non-uniform across different sound sources, and are exaggerated by effects like reverb and delay. Keeping this in mind, we calculate hop using the following formula, provided an overlap ratio $r$ :

$$ \text{hop} = \text{fl} \cdot r$$

Hop is restricted to being an integer though since we are working with discrete audio, so it's calculation is realized as

```
hop = int(frame_len * r)
```

### Analysis
The Analysis class is at the heart of Waveform, and is implemented as a custom C++ wrapper to optimize runtime. Since it is written in C++ and interacts with the Python-written Processor, it makes use of pybind11 to effectively work with the aforementioned class.

Using pybind11, Analysis takes in all the values that are passed in through Processor's `analyze_to_json(WrangleResult, slice_len)` function. Due to the audio being stored as a NumPy array in Python and NumPy's Python-exclusive accessibility, we declare the audio array as being of type `pybind11::array` within the .cpp file. By keeping Analysis fully separate from the Processor class and merely interacting with them, DIP is maintained between the classes as low-level, raw calculations and logic are kept in here and high abstract logic is tucked away in Processor.

Analysis makes use of several computational functions to determine the song's highlight moment of the earlier-provided function, ranging from construction of an array of [frames](#frame) to computing LUFS and frame-to-frame spectral flux (how much the spectral gains change). Since certain computations may be matrix-heavy, we make use of the Eigen library to help us with such calculations.

The most important function to Waveform's entirety lies in the `scoreSlice(i)`, which scores a slice $S$ that contains frames $f$ like so:

$$S(i) = \frac{1}{|S|} \sum_{f \in S}{w_{L} \text{LUFS}_{f} + w_{\phi} E[\phi]^{\frac{1}{2}}}$$

where $E[\phi]$ is the expectation of the spectral flux, which can be written out in full form as 

$$E[\phi] = \frac{\phi_{I} + \phi_{O}}{2}$$

given the provided incoming flux $\phi_{I}$ and outgoing flux $\phi_{O}$.

Notice that the second term is $E[\phi]^{\frac{1}{2}}$ and not simply $E[\phi]$. This is since LUFS is an RMS-based measure, so we apply RMS conversion to the expectation as well to be in RMS units with respect to its raw measure. There are much deeper reasons tied to acoustic physics that formalize this rational, but most are far too complex and beyond the scope of this project.

A brief explanation of the rationale is that we perceive volume via pressure, but many SI units in acoustics are proportional to intensity. By manipulating the wave equation (which we will not get into here), we can observe such a relation between pressure $p$ and intensity $I$

$$I \propto p^2$$

and conversely 

$$p \propto \sqrt{I}$$

Spectral flux is commonly defined as, and is calculated in our program, like so for frequency bin $k$ and the $f$-th frame

$$\sum_{k \in f} {(|X(k,f) - |X(k,f-1)|)^2}$$

Because of this square property, spectral flux $\phi$ measures square units instead of linear units, and we linearize it by taking its square root.

Further note the two weights on both LUFS and $E[\phi]$, $w_{L}$ and $w_{\phi}$ respectively which both can take on a range between 0 and 1. These are both tunable so we can change how important each value is in contributing to a slice's score. Since this project neither aims nor has the resources to truly determine the weights via linear regression, implemented weight values are at the discretion of the developers and may be arbitrary.

It's based on this score we apply a max-finding algorithm on the entire array of frames with the `findBestSlice(array[frame])` function and output the start index, from which we can calculate the true start and end time of the slice.

#### Frame
Frames are derived units of data that succinctly describe an $fl$-sized collection of samples (recall `frame_len` from [Processor](#processor)) with three metrics — LUFS, incoming flux $\phi_{I}$/`flux_i`, and outgoing flux $\phi_{O}$/`flux_o`. Since frames describe many samples at once, we take the RMS of all sample values to describe the frame itself. Despite this, incoming and outgoing flux are undefined for the first and last frames respectively since they have no preceding or succeeding frames. To address this concern, the first and last frames' value of each respective variable is set to 0.

It can be argued to operate on the samples directly instead of computing frames, but we encounter a problem when noting that such a temporal resolution is impractical when describing how humans hear music since our ears cannot perceive sound in such discrete manners. As a result, it is crucial to create frames; while they do lose clarity of data compared to raw samples, they also help us construct units of data time that are closer to our ear's time resolution. That said, there is still a concern of losing too much information from compressing too many samples together. To remediate the tension between information loss and having practical data, we select values describing data smoothness and resolution to properly construct frames and frame arrays [(see more under WrangleResult)](#wrangleresult).

### Visualizer
The Visualizer class (left-most) is a Javascript class and webpage component that displays an animation with the help of D3.js and enables playback using WebAudio API. Visualizer receives a POST from Processor with the JSON data that specifies the start and end time of the song's best part given the specified slice length from earlier with the Uploader. It then highlights the slice segment in the playback bar and animates a canvas element on the page using D3.

If the JSON data provided by the POST request is empty, it instead makes the 'Try Again' page load.

### Unit Tests

The unit test for Wrangle are designed to verify the full behaviorof the audo-processing pipeline without relying on real audio files or the actual librosa library. Each test replaces librosa.load with a controlled mock so the function can be evaluated deterministically.

Key behaviors validated by the tests

 1. Correct handling of raw byte input
    The tests verify that wrangle correclty interprets incoming bytes by wrapping them in a BytesIO object and passing that object to librosa.load. This confirms that the function can accept uploaded file data or in-memory audio content
 2. Audio normalization into a consistent NumPy format
    librosa.load is mocked to return different kinds of audio data, including plain Python list.
    The test confirm that wrangle always converts this input into
     - A 1 dimensional array (mono)
     - A NumPy array
     - dtype = float32
    This ensures that downstream analysis code recieves audio in a predictable and compatible format.
 3. Correct calculation of framing parameters
   The tests explicitly verify the math behind:
    frame_len = int(sr * frame_seconds)
    hop = int(frame_len * overlap_ratio)

   For each case, the expected values are computed independently and compared to what the function returns. This confirms that the method follows the specifications defined in the design.
 4. Proper error handling for invalid inputs
    Two tests ensure that the function raises appropiate ValueErrors when framing cannot be computed correctly:
     -If the sample rate is zero (or extremely small), frame_len becomes 0.
     -If overlap_ratio is zero, then hop becomes zero.
    The tests confirm both errors are raised and contain the correct diagnostic message. This makes failure modes clear and predictable.
 5. Behavior under edge-case parameter settings
    The suite includes scenarios with:
     -Extremely small frame_seconds values
     -Very high overlap_ratio values
    These tests ensure the function still produces valid, positive frame and hop sizes under non-standard but valid configurations.
   
 6. Handling realistic, larger audio signals
    A mock returns a one-second audio singal (44,100 samples)
    The test verifies that:
     -The full array is preserved
     -The dtype and shape remain consistent
     -Frame and hop calculations still match the expected formulas
    This demonstrates that the function works on real-world input sizes and is not limited to small test samples.

### Installation / Usage
 1. Prerequisites
  -Node.js (v18+ recommended)
  -npm (comes with Node)
  -Python 3.8+
  -(Recommended) venv for Python virtual environments
  -Clone repo and open it in your IDE of preference.

3. Frontend (Waveform UI)
 The main web app lives in the waveform/ directory and is built with Next.js and React.

 -Install frontend dependencies
 
 From the project root:
 $ cd waveform
 $ npm install

3.Run the development server
$ npm run dev

By default, the app will be available at:

http://localhost:3000

3. Backend (Python Processor module)

 The backend logic is currently a Python module in:
 backend/processor.py
 It defines:
 -WrangleResult dataclass
 -Processor class, intended to:
 -Load an audio blob from bytes
 -Resample / convert to mono using librosa
 -Compute frame length and hop size for downstream analysis

 Create and activate a virtual environment

From the project root:

python -m venv .venv
Windows PowerShell
.venv\Scripts\Activate.ps1

macOS / Linux
source .venv/bin/activate

Install backend dependencies
Inside the virtual environment:

$ pip install numpy librosa

If you are doing memory profiling or debugging, you may also install:

pip install memory_profiler

Using the Processor in Python
You can import and use the Processor directly in your own script or a REPL:

from backend.processor import Processor

processor = Processor(
    use defaults or your preferred parameters
    e.g. target_sr=44100, frame_seconds=1.0, overlap_ratio=0.5
)

with open("path/to/audio.wav", "rb") as f:
    blob = f.read()

Once Processor is fully implemented, you would typically:
result = processor.wrangle(blob)
 ... further analysis here ...

At this stage, the backend is a work in progress: it is not exposed via an HTTP API (FastAPI) and is not wired to the Next.js frontend.
Note: In the current state of the repository, Processor is a library module, not a full FastAPI service, and it is not yet invoked by the frontend.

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

## References

Giannakopoulos, Theodoros, and Aggelos Pikrakis. “Audio Features.” In Introduction to Audio Analysis, Academic Press, 2014.

“Spectral flux.” Wikipedia. Wikimedia Foundation, 27 January 2022. https://en.wikipedia.org/wiki/Spectral_flux.

## Citations
Bostock, Michael, Vadim Ogievetsky, and Jeffrey Heer. "D3: Data-Driven Documents." IEEE Transactions on Visualization and Computer Graphics (Proc. InfoVis), 2011.

Guennebaud, Gaël, Benoît Jacob, and others. “Eigen v3.” 2010. http://eigen.tuxfamily.org.

Harris, C.R., Millman, K.J., van der Walt, S.J. et al. Array programming with NumPy. Nature 585, 357–362 (2020)

[![DOI](https://img.shields.io/badge/DOI-NumPy-blue?style=for-the-badge&logo=numpy)](https://www.nature.com/articles/s41586-020-2649-2)

Jakob, Wenzel, Jason Rhinelander, and Dean Moldovan. “pybind11 — Seamless Operability between C++11 and Python.” 2016. [https://github.com/pybind/pybind11](https://github.com/pybind/pybind11).

McFee, Brian, Colin Raffel, Dawen Liang, Daniel PW Ellis, Matt McVicar, Eric Battenberg, and Oriol Nieto. “librosa: Audio and music signal analysis in python.” In Proceedings of the 14th python in science conference, pp. 18-25. 2015.

[![DOI](https://img.shields.io/badge/DOI-10.5281/zenodo.15006942-blue?style=for-the-badge&logo=zenodo)](https://zenodo.org/record/3767141)

Ramírez, Sebastián. "FastAPI." FastAPI. Accessed [Date of Access]. [https://fastapi.tiangolo.com](https://fastapi.tiangolo.com).
