/* Case study text. Each key matches a project's "id" in content.js. */
window.CASES = {
  "deexen-ai": {
    facts: [["Role", "Founder"], ["Age", "19"], ["Team", "12 people across India"], ["When", "Jan to Jun 2026"], ["Built with", "Next.js, React, TypeScript, Node.js"]],
    sections: [
      ["The idea", "Developers jump between an editor, an AI assistant, documentation, a debugger and a deploy tool. Deexen brought those into one place, and aimed to make people better developers while they built."],
      ["What it did", ["Wrote, explained and refactored code from plain-language prompts", "Read errors and stack traces, then suggested a fix and explained it", "Imported GitHub repositories and mapped how a project fits together", "Tracked progress with activity insights, milestones and badges"]],
      ["What I did", "I set the product vision and technical direction, oversaw the interface and AI features, and led a team of 12 while studying. Deexen was incubated at the Atal Incubation Centre, SMIT."],
      ["How it ended", "We applied to Y Combinator and weren't selected. When it became clear the direction wasn't right, I chose to close it instead of carrying on out of habit."],
      ["What I learned", "Something can be technically impressive and still not be something people need. That lesson shaped how I started Nagi and Teoor."],
    ],
  },
  "teoor": {
    facts: [["Role", "Founder & CEO"], ["Team", "Seven people, India and Indonesia"], ["When", "Oct 2026 to now"], ["Status", "Free 30-day pilots"], ["For", "Chartered accountant firms"]],
    sections: [
      ["The problem", "Each month, GST purchase data arrives on the 14th and returns are due by the 20th. In between, a CA firm has to match every client's purchase register, find what doesn't match and chase the suppliers. Most of that lives in spreadsheets, chats and someone's memory."],
      ["The approach", "Fixed rules do the matching first. AI only helps where rules can't decide. The CA approves every step, and nothing is sent on its own."],
      ["What it does", ["Takes Excel or CSV registers as they are and suggests how the columns map", "Sorts each invoice as matched, suggested, mismatched or missing on one side", "Shows both records side by side, with the amount at risk and the likely cause", "Drafts the supplier follow-up by email or WhatsApp for the CA to check and send", "Puts every client on one screen, with an audit trail"]],
      ["Where it stands", "V S Charan & Co joined the pilot program, and Teoor is part of Microsoft for Startups. It was also selected for the LvlUp Labs Flagship Program, which I turned down to stay bootstrapped."],
    ],
  },
  "nagi": {
    facts: [["Role", "Founder, built solo"], ["When", "Jun 2026 to now"], ["Status", "Piloting at SMIT"], ["Built with", "Next.js, React, D3.js, OpenAlex"]],
    sections: [
      ["The problem", "Finding papers is easy now. Understanding fifty of them is not. Which ones matter, which disagree, and what has nobody studied yet? I ran into this in my own research-heavy projects."],
      ["The idea", "Search gives you documents. Nagi helps you see how they connect. It is a workspace for building an understanding of a field, not another chat box on top of a search bar."],
      ["What it does", ["Finds the most relevant papers across a catalogue of more than 250 million works", "Lays them out on an infinite canvas where you can group and connect ideas", "Compares methods side by side", "Points out gaps that haven't been explored", "Drafts a literature review from the papers you've gathered"]],
      ["What changed along the way", "I first planned research as a straight line: discover, understand, synthesise, find gaps, write. Using Nagi myself showed me it's a loop, so the product now lets you move back and forth between stages."],
      ["Recognition", "Nagi was accepted into Claude for Startups, and Business of India interviewed me about building it from Darjeeling."],
    ],
    links: [["Read the interview", "https://www.businessofindia.io/p/creating-a-pathway-towards-research-os-with-ai"]],
  },
  "sign-language": {
    facts: [["Role", "Designer and developer"], ["When", "Aug 2025 to now"], ["Built with", "Python, MediaPipe, TensorFlow, FastAPI, React"], ["Vocabulary", "12 trained signs"]],
    sections: [
      ["The problem", "Most people don't know sign language, so everyday conversations can stall. I wanted a translator that needs nothing more than a webcam."],
      ["How it works", ["The browser streams webcam frames to a Python server", "MediaPipe finds the hands and body and turns them into 258 measurements per frame", "A neural network trained on movement recognises the sign from a short sequence", "The word appears as a live subtitle over the video"]],
      ["Making it reliable", "Measurements are taken relative to the wrist and hand size, so it works whether you sit close or far away. A short buffer covers moments when the camera loses a hand, which stops the subtitles from flickering."],
      ["Where it stands", "It recognises 12 American Sign Language words, including hello, help, please and thanks, in about a third of a second. Another 12 are planned."],
    ],
  },
  "medi-os": {
    facts: [["Type", "Team project"], ["When", "2026"], ["Result", "Ranked 22nd of 69 teams"], ["Built with", "Next.js, React, TypeScript, Framer Motion"]],
    sections: [
      ["The problem", "In a busy Indian hospital, the doctor often starts from nothing. Patients repeat their history at every step, and time goes into forms instead of care."],
      ["The idea", "A kiosk that asks a few calm questions before the consultation. Patients can speak, tap or do both, at their own pace."],
      ["The flow", ["Choose a language and give consent", "Check in with an ABHA health ID, or as a new patient", "Describe the problem by voice", "Point to where it hurts on a body map", "Scan earlier prescriptions and reports", "Review everything before it goes to the doctor"]],
      ["The result", "MEDI-OS cleared our internal selection for Smart India Hackathon, ranked 22nd of 69 teams."],
      ["Where it stands", "It's a working prototype that uses demo data. The hospital name in it is a sample."],
    ],
  },
};
