export default function About() {
    const skills = [
      'HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Tailwind CSS',
      'Responsive Design', 'Git', 'Framer Motion', 'Vite'
    ];
  
    return (
      <div className="px-6 md:px-12 py-20 max-w-6xl mx-auto">
        <h2 className="text-5xl font-bold mb-12">
          <span className="text-gray-400">01.</span> About
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <p className="text-gray-300 leading-relaxed whitespace-pre-line">
  {`Hey, I'm Victor—a self-taught front-end developer who built my entire skillset from nothing, and now I'm building my own web business to help people like you finally feel proud of their online presence.
  
  Picture this: A couple of years ago, I stared at a blank screen, heart pounding with that mix of excitement and terror. I had zero experience—no mentors, no fancy courses, no safety net. Just a burning need to create something real. Late nights blurred into early mornings as I devoured YouTube tutorials, wrestled with freeCodeCamp challenges, and rebuilt the same landing page a dozen times because it still didn't *feel* right.
  
  I felt the frustration you probably know too well—the sinking disappointment when code breaks for the hundredth time, the quiet doubt whispering 'Maybe this isn't for me,' the loneliness of figuring it out alone. But every time I pushed through, fixed the bug, saw the design snap into place on mobile and desktop... something shifted. That tiny win lit a fire. Day after day, project after project, I kept showing up. Not because it was easy—because I refused to let my ideas stay trapped inside me.
  
  That same fire is why I'm here now.
  
  I know what it's like when your business dreams feel stuck behind a website that doesn't do you justice. The embarrassment of sending a clunky link to a potential customer. The fear that your vision looks amateur when you know the heart behind it is anything but. The regret of pouring money into something that doesn't convert, doesn't connect, doesn't move people the way you dreamed it would.
  
  I've lived versions of that pain. And I've fought my way out.
  
  When I take on your project, it's never just another gig. It's personal. I pour that same stubborn determination into your site—crafting clean, responsive front-end magic with HTML, CSS, JavaScript, React, Tailwind, whatever it takes—so your business finally looks and feels as powerful as you know it is. I listen hard to your story, your fears, your hopes. I communicate openly (no ghosting, no jargon walls). I iterate until you get that rush of 'This is *me*—this is what I've been trying to say.'
  
  I'm not promising perfection overnight. I'm promising you'll never feel alone in this again. You'll have someone who treats your dream with the same care I gave my own when no one was watching.
  
  If you're tired of settling, if you're ready to stop hiding your potential behind a mediocre site, if you want a partner who'll fight for your vision like it's his own... reach out.
  
  Let's turn that quiet frustration into quiet pride. One beautiful, working pixel at a time.
  
  I'm ready when you are. 🚀`}
            </p>
          </div>
          <div>
            <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 sticky top-24">
              <h3 className="text-xl font-bold mb-4">Technologies</h3>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="bg-gray-800 text-gray-300 px-4 py-2 rounded text-sm font-mono"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }