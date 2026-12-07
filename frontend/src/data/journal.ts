import type { Entry, Photo } from "../types/journal.ts";

export const blogName = "The Journey Blog";

export const student = {
  name: "Michael L. Rizaldo",
  school: "AISAT College Dasmariñas",
  email: "rizaldomichael@gmail.com",
  socials: { facebook: "Aorinzu", github: "aorinzu" },
  bio: "This blog is where I share my journey through college and on-the-job training: the projects I worked on, the challenges I faced, and what I learned along the way.\n\nI’m interested in cybersecurity and hope to build a career in the field after college.",
  quote: "In a world without love, death means nothing",
};

export const heroPhoto = {
  src: "photos/profile-portrait.webp",
  alt: "A portrait of the blog author looking to the right",
  caption: "Fragments Of My College Journey",
  width: 1000,
  height: 1000,
} satisfies Photo & { width: number; height: number };

const section = (heading: string, prompt: string, text = "") => ({ heading, prompt, text });

export const entries: Entry[] = [
  {
    slug: "first-year",
    category: "College Years",
    label: "1st Year",
    title: "Where It All Began",
    summary:
      "New friends, a course that surprised me, and the start of my Computer Science journey.",
    sections: [
      {
        heading: "From classmates to friends",
        prompt: "Who did you meet in your first year?",
        text: "When I started college, I was still getting used to a new place and a room full of people I didn’t know. Little by little, I got to know my classmates, and some of them became my friends. Back then, I had no idea those same friends would still be by my side in fourth year. Looking at this photo now, I’m glad we’ve shared so much of college together, and I hope we get to share graduation day, too.",
        photos: [
          {
            src: "photos/first-year-friends.webp",
            alt: "A group of college friends posing together for a mirror selfie",
            caption: "With the friends I met in first year.",
            width: 810,
            height: 1440,
          },
        ],
      },
      section(
        "What I expected",
        "What did you expect when you started Computer Science?",
        "At the time, I only knew a little about computers. I thought studying Computer Science would be as simple as clicking around and pressing a few buttons. Once I started the course, I realized there was much more to it than I had expected.",
      ),
      section(
        "Why I kept going",
        "What made you want to keep studying Computer Science?",
        "That made me curious about what Computer Science was really about. It was harder than I had imagined, but I still wanted to understand it. So I decided to stick with the course and keep learning.",
      ),
    ],
  },
  {
    slug: "second-year",
    category: "College Years",
    label: "2nd Year",
    title: "Our Recycled Motherboard Prototype",
    summary:
      "My group went from planning what we could reuse to building a model of a motherboard.",
    sections: [
      {
        heading: "Starting with a plan",
        prompt: "How did your group plan the project?",
        text: "In my first year, I was still discovering what Computer Science was about. In my second year, I got to explore the hardware side of it through a hands-on project: my classmates and I built a motherboard prototype using recycled materials.\n\nBefore we built anything, we sat down and talked about what the model should look like. The tricky part was deciding which materials we could reuse to represent each component. We had to work with what we had and still make the layout easy to understand.",
        photos: [
          {
            src: "photos/second-year-motherboard-planning.webp",
            alt: "Classmates gathered around a desk with notes as they plan the prototype",
            caption: "Planning the layout and deciding what materials to reuse.",
            width: 1280,
            height: 960,
          },
        ],
      },
      {
        heading: "Seeing the idea come together",
        prompt: "What did the finished prototype look like?",
        text: "Once we had a plan, we turned those materials into a model with labeled parts, including the CPU socket and the input/output ports. When we took the second photo, we finally had something we could hold up and show. It was satisfying to see how far we’d come from that first conversation about what materials to use.",
        photos: [
          {
            src: "photos/second-year-motherboard-prototype.webp",
            alt: "Four classmates pose together, with one holding up their motherboard model",
            caption: "Our group with the finished motherboard prototype.",
            width: 1280,
            height: 960,
          },
        ],
      },
      section(
        "What I took away",
        "What did you learn from building the prototype?",
        "The project taught me that a lot of the work happens before you start building. Talking through the layout as a group helped us figure out what each piece needed to show. I also learned that you don’t need fancy materials to make an idea easier to understand.",
      ),
    ],
  },
  {
    slug: "third-year",
    category: "College Years",
    label: "3rd Year",
    title: "A Day in Intramuros",
    summary:
      "My classmates and I went to Intramuros to film a role-play about Dr. José Rizal’s family.",
    sections: [
      section(
        "A project I didn’t expect",
        "What made this project different from your other classes?",
        "I used to think that studying Computer Science meant I’d spend most of my time learning about computers and software. So when our group was assigned to portray Dr. José Rizal’s family in third year, it wasn’t the kind of project I’d pictured myself doing. We went to Intramuros to film our role-play, and for once, our group project had more to do with acting than sitting in front of a computer.",
      ),
      {
        heading: "Filming and exploring with my classmates",
        prompt: "What do you remember most about the day in Intramuros?",
        text: "The filming is only part of why I remember that day. We also got to walk around Intramuros and take pictures together in costume. Looking at our group photo now, I remember how much fun we had doing something different from our usual schoolwork.",
        photos: [
          {
            src: "photos/third-year-intramuros.webp",
            alt: "The group poses in costume in front of wooden windows in Intramuros",
            caption: "Our group in costume for the Rizal role-play in Intramuros.",
            width: 720,
            height: 540,
          },
        ],
      },
      section(
        "What stayed with me",
        "What did the role-play teach you?",
        "Portraying Rizal’s family made me pay more attention to the people who were part of his life. It reminded me that even if I chose a course focused on technology, learning about the life of a national hero still matters. I’m glad we got to do that together, because it turned a school requirement into a day I still remember.",
      ),
    ],
  },
  {
    slug: "fourth-year",
    category: "College Years",
    label: "4th Year",
    title: "The Last Stretch",
    summary: "My group and I are developing our capstone system as we look ahead to graduation.",
    sections: [
      {
        heading: "Working on our capstone",
        prompt: "What are you developing for your capstone project?",
        text: "I am currently in my fourth year of Computer Science, and my group and I are working on our capstone thesis. Our project involves developing a system that aims to make everyday tasks easier for the people who will use it. This photo shows one of our work sessions while we were developing the system and working on the thesis.",
        photos: [
          {
            src: "photos/fourth-year-capstone.webp",
            alt: "Group members work on their capstone project around a table with two laptops",
            caption: "Working on our capstone thesis and system with my group.",
            width: 1280,
            height: 720,
          },
        ],
      },
      section(
        "A project still in progress",
        "What are you keeping in mind as you develop the system?",
        "Both the system and the thesis are still in progress. As we continue developing the system, I want to keep its purpose in mind: making someone’s work easier. That means thinking not only about what the system can do, but also about whether it will be practical for the people who need it.",
      ),
      section(
        "Looking ahead to graduation",
        "What are you hoping for as you finish your final year?",
        "I hope my classmates and I will all be able to graduate together next year. We have come this far together, and I hope we can continue to support one another through the remaining requirements so that no one is left behind.",
      ),
    ],
  },
  {
    slug: "ojt-first-days",
    category: "OJT",
    label: "OJT · Entry 01",
    title: "Starting My OJT at DLSMHSI",
    summary: "My first experience with IT technical support in a professional workplace.",
    sections: [
      {
        heading: "From the classroom to the workplace",
        prompt: "Where did you do your on-the-job training, and what did you learn?",
        text: "For my on-the-job training, I joined De La Salle Medical and Health Sciences Institute (DLSMHSI) as an IT technical support intern. It was an opportunity to step outside the classroom and see what IT support looks like in a professional setting.\n\nThis photo was taken on the DLSMHSI grounds. When I look at it, I think about how much I learned there, both about IT support and about handling the responsibilities that come with working in a real workplace. It was a different kind of learning from what I was used to in class, and it gave me experience I could carry beyond college.",
        photos: [
          {
            src: "photos/ojt-dlsmhsi.webp",
            alt: "The intern stands in front of the DLSMHSI sign on the institute grounds",
            caption: "On the grounds of DLSMHSI during my OJT.",
            width: 960,
            height: 1280,
          },
        ],
      },
    ],
  },
  {
    slug: "ojt-making-things-work",
    category: "OJT",
    label: "OJT · Entry 02",
    title: "Learning by Doing",
    summary: "Tracing a network cable, helping an end user, and checking a UPS at DLSMHSI.",
    sections: [
      {
        heading: "Tracing a network cable",
        prompt: "What tool did you use to troubleshoot the connection?",
        text: "During my OJT at DLSMHSI, I gained hands-on experience troubleshooting a network connection. In the first photo, I am using a LAN cable tracer to identify which line I needed to check for a fault. With several cables in the rack, the tracer helped me narrow down where to look instead of guessing which cable was causing the problem.",
        photos: [
          {
            src: "photos/ojt-lan-tracing.webp",
            alt: "The intern holds a yellow LAN cable tracer next to a network rack",
            caption: "Using a LAN cable tracer to investigate a network issue.",
            width: 960,
            height: 1280,
          },
        ],
      },
      {
        heading: "Helping an end user",
        prompt: "What did you learn from helping someone with a computer problem?",
        text: "In the second photo, I am helping an end user with a computer problem. I worked through the issue with them and explained what I was checking. This was one of the moments when I felt like I was doing the work of an IT support technician, not just practicing for class. I learned that staying patient and explaining things clearly mattered as much as finding a solution.",
        photos: [
          {
            src: "photos/ojt-end-user-support.webp",
            alt: "The intern assists an end user at a desktop computer",
            caption: "Helping an end user troubleshoot a computer problem.",
            width: 1280,
            height: 960,
          },
        ],
      },
      {
        heading: "Checking a UPS and recommending a replacement",
        prompt: "How did your team decide what to recommend to the end user?",
        text: "The third photo shows me inspecting an uninterruptible power supply (UPS). I checked whether the battery needed replacing or whether the problem might be with the unit’s main circuit board. After the inspection, we recommended replacing the UPS and advised the end user to submit a job order so the supplier could provide a new unit.\n\nThat experience taught me that technical support does not always end with a repair. Sometimes the most useful thing I can do is explain what we checked and help the user understand what needs to happen next.",
        photos: [
          {
            src: "photos/ojt-ups-inspection.webp",
            alt: "The intern inspects the inside of an uninterruptible power supply",
            caption: "Inspecting the UPS before recommending a replacement.",
            width: 960,
            height: 1280,
          },
        ],
      },
    ],
  },
  {
    slug: "ojt-working-with-a-team",
    category: "OJT",
    label: "OJT · Entry 03",
    title: "Saying Thank You and Goodbye",
    summary:
      "A farewell with the Technical Support team, our certificates, and what I took away from DLSMHSI.",
    sections: [
      {
        heading: "A farewell with the Technical Support team",
        prompt: "Who did you celebrate with at the end of your OJT?",
        text: "The first photo is from our farewell celebration with the Technical Support team at DLSMHSI. It was a chance to thank the people I had worked with and everyone who took the time to teach me. I arrived as a Computer Science student looking for hands-on experience. By the time I was saying goodbye, I had a clearer picture of what it means to work in IT and support people who rely on technology every day.",
        photos: [
          {
            src: "photos/ojt-farewell-celebration.webp",
            alt: "DLSMHSI Technical Support team members and interns gather around a cake",
            caption: "Our farewell celebration with the Technical Support team at DLSMHSI.",
            width: 1280,
            height: 960,
          },
        ],
      },
      {
        heading: "Receiving our Certificates of Completion",
        prompt: "How did you mark the end of your internship?",
        text: "Receiving our Certificates of Completion made it official: our on-the-job training had come to an end. We took this photo with our supervisor as we said goodbye. I’m grateful for the time our supervisor spent guiding us, teaching us, and sharing lessons from their own experience. I appreciated hearing those lessons while I was getting a chance to apply what I learned on the job.",
        photos: [
          {
            src: "photos/ojt-completion-certificates.webp",
            alt: "The interns pose with their supervisor and hold their Certificates of Completion",
            caption: "With our supervisor after receiving our Certificates of Completion.",
            width: 1280,
            height: 960,
          },
        ],
      },
      section(
        "What I’m taking with me",
        "What lessons will you carry into your future work?",
        "I’m thankful to DLSMHSI for welcoming us as interns and to everyone who shared what they knew. Before my OJT, I thought of troubleshooting mostly as finding a technical fix. Now I also think about the person waiting for help and how important it is to explain what happens next. That’s a lesson I want to carry with me into my future work in IT.",
      ),
    ],
  },
  {
    slug: "final-reflection",
    category: "Reflection",
    label: "Final Reflection",
    title: "A Note to My First-Year Self",
    summary:
      "What college has taught me so far about solving problems, making mistakes, and starting again.",
    sections: [
      section(
        "From my first year to where I am now",
        "How has your perspective changed since first year?",
        "If I could talk to my first-year self, I’d say that Computer Science is nothing like what I imagined. I used to think it was just about clicking around on a computer. Now I’m in my fourth year, working on a capstone with my classmates and thinking about how our system could make someone’s job easier. I haven’t graduated yet, but I can already see how much I’ve learned since I first walked into class.",
      ),
      section(
        "What college taught me outside the classroom",
        "What did you learn from the good days and the difficult ones?",
        "Some of my favorite memories are the ordinary ones: meeting the friends I still have today, sitting together to plan our recycled motherboard project, and taking pictures during our trip to Intramuros. There were hard days, too, and not every problem I faced had to do with school. I enjoyed college, but that doesn’t mean every day was easy.\n\nCollege gave me a chance to see how I handle things when they don’t go the way I expect. My OJT at DLSMHSI taught me that solving a problem can mean slowing down, figuring out what went wrong, and explaining the next step to someone clearly. I’m learning to give myself the same patience when I make a mistake.",
      ),
      section(
        "Staying curious about what comes next",
        "How do you want to keep learning after college?",
        "What excites me about Computer Science is how much room there is to imagine what software could do. Even a simple question like “How could we make this task easier?” can inspire something worth building. AI is already changing how people work and develop software, so I want to learn how to use it thoughtfully while still understanding what I build and why it matters.\n\nMy fourth year is still ongoing, and there’s more work to do before graduation. But looking back at these photos, I’m glad I kept going even when the course turned out to be harder than I’d expected. I’ll remember the people I met, the work we did together, and the simple fact that I genuinely enjoyed learning here.",
      ),
    ],
  },
];
