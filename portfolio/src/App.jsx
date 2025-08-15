import Taskbar from "./components/Taskbar"


function App() {

  return (
    <>
      <div className="h-svh">
        <div className="window active glass max-w-3xl">
          {/* TITLE BAR ------------------------------------------- */}
          <div className="title-bar">
            <div className="title-bar-text">Roomi's Portfolio</div>
            <div className="title-bar-controls">
              <button aria-label="Minimize"></button>
              <button aria-label="Maximize" disabled=""></button>
              <button aria-label="Close"></button>
            </div>
          </div>
          {/* WINDOW BODY ------------------------------------------- */}
          <div className="window-body has-space h-188">
            <div className="flex gap-x-2">
              <img src="/pfp.jpg" alt="Profile-Picture" className="w-28 h-50" />
              <div className=" flex flex-col gap-y-2">
                <h4 className="">Hi, I'm roomi</h4>
                <p>I'm a software developer and I enjoy coding creative solutions. In general, all my projects revolve around solutions to problems I've personally faced. </p>
                <hr />
                <h4>Tech Stack</h4>
                <ul className="mb-2">
                  <li> Building Front-end Interfaces with React.js, TailwindCSS</li>
                  <li> Building Back-end services with Node.js, Express</li>
                  <li> Using GraphQL to build APIs</li>
                </ul>
                <hr />
              </div>
            </div>
            <div className="mt-2">
              <h4 className="text-lg">Projects</h4>
              <div className="tree-view has-container mt-1.5">
                <details className="ml-2">
                  <summary>Math.io - Math Practice Platform</summary>
                  <ul>
                    <li><a href="https://mathio3.netlify.app/#/?query=string">Math.io</a></li>
                    <li className="m-1"> <span className="underline">Summary</span>: As part of a team, my role was to build the User Interface for an educational web app, mostly revolving around answering math questions.</li>
                    <li className="m-1"> <span className='underline'>Features</span>: Math question generation, front-end quiz validation, full Arabic and Kurdish translation with RTL</li>
                    <li className="m-1"> <span className='underline'>Tech used:</span> React.js, TailwindCSS, i18Next, React-Router, LaTeX. </li>
                  </ul>
                </details>
                <div className="mt-1.5">
                  <details className="ml-2">
                    <summary>TuGo - Spoken AI To-do Lists</summary>
                    <ul>
                      <li className="m-1"> <span className="underline">Summary</span>: One of my first projects as a front-end developer, I built the web app front-end and brainstormed the idea from scratch</li>
                      <li className="m-1"> <span className="underline">Features</span>: Speaking natural language and utilizing ChatGPT to make usable To-do Lists for you. </li>
                      <li className="m-1"> <span className="underline">Tech used</span>: React.js, TailwindCSS, SupaBase, React-Router. </li>
                    </ul>
                  </details >
                </div >
                <div className="mt-1.5">
                  <details className="ml-2">
                    <summary>Dyno - CLI Music Downloader</summary>
                    <ul>
                      <li><a href="https://github.com/super-roomi/Dyno-Music">Try Dyno here!</a></li>
                      <li className="m-1"> <span className="underline">Summary</span>: A CLI app that allows the batch download music. I encountered PlayWright when I wanted to test my front-end applications and wondered what else could be done with it. </li>
                      <li className="m-1"> <span className="underline">Features</span>: Allows the user to download multiple tracks provided in the form of a list (works on albums too!). </li>
                      <li className="m-1"> <span className="underline">Tech used</span>: Node.js, PlayWright, and FFMPEG. </li>
                    </ul>
                  </details >
                </div >
                <div className="mt-1.5">
                  <details className="ml-2">
                    <summary>What's cooking?</summary>
                    <ul>
                      <li className="m-1"> <span className="underline">Dynosyius - The Dyno Web App!</span> - a full stack application for all your music downloads!</li>
                      <li className="m-1"> <span className="underline">Qsa - Discord for Uni</span> - unifying university communication, because using emails is cringe and giving people your personal socials/number feels too invasive.</li>
                    </ul>
                  </details>
                </div>
              </div >
            </div >
          </div >
        </div >
        <Taskbar />
      </div>

    </>
  )
}

export default App
