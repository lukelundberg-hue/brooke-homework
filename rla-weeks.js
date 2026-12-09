// Weekly lessons and quizzes for 6th grade Advanced RLA.
// Put the newest week at the top of this array. The page lists weeks in this
// order and builds a lesson page plus a quiz for each object.
//
// id: the quiz id. Lowercase letters, numbers, and hyphens, 1 to 40
//   characters. Scores sync at /hub/v1/items/<id>.
// lessonId: the lesson page id. Same character rules. It is not a score.
// date: YYYY-MM-DD, the Monday of the week.
// slides: the lesson, in order. Each slide has a kicker, a title, and blocks.
//   Block types: list, callout, cards, steps, pair, reveal, note.
// project: optional class-doc panel and checklist, shown after the slides.
// questions: choices are shuffled. answer is the choice id.
//   hint explains how to work the question and does not state the answer.
//   solution is shown only after a second miss.
window.RLA_WEEKS = [
  {
    id: 'rla-2026-12-07-quiz',
    lessonId: 'rla-2026-12-07',
    date: '2026-12-07',
    week: 'Week of Dec 7',
    title: 'Body paragraphs, the conclusion, and the presentation',
    blurb: 'A topic sentence, evidence, and an explanation, then the conclusion and the slides.',
    slidesHref: 'https://docs.google.com/presentation/d/12cI1hSeEL5aDlFANIqSogyzkhl5891UwbrjW4MYvOM4/edit',
    slidesTitle: '12/7 Body Paragraph, Conclusion, and Presentation Slides',
    slides: [
      {
        kicker: 'Slide 1',
        title: 'Welcome in!',
        blocks: [
          { type: 'list', title: 'You will need', items: ['Chromebook'] },
          { type: 'callout', text: 'This week we are: Defining and working on the research assignment. The work is the body paragraphs, the conclusion, and the presentation.' }
        ]
      },
      {
        kicker: 'Slide 2',
        title: 'Daily Prompt #55',
        blocks: [
          { type: 'callout', title: 'NoRedInk quick write', text: 'Log in through Clever and open NoRedInk. The quick write is "Is Anybody Out There?" Then start the body paragraphs.' }
        ]
      },
      {
        kicker: 'Slide 3',
        title: 'Paragraph parts',
        blocks: [
          { type: 'note', text: 'Every body paragraph has three parts.' },
          {
            type: 'cards',
            items: [
              { title: 'Topic sentence', text: 'Covers everything in the paragraph.' },
              { title: 'Evidence', text: 'Facts from your sources.' },
              { title: 'Explanation', text: 'A sentence that links the evidence to the topic sentence. Use the "So what?" test.' }
            ]
          }
        ]
      },
      {
        kicker: 'Slide 4',
        title: 'Important dates',
        blocks: [
          {
            type: 'steps',
            items: [
              'Friday, Dec 11: essays are officially due.',
              'Monday and Tuesday, Dec 14 and 15: presentations start, and the research notes (the papers) are due.',
              'Wednesday, Dec 16: the Research Essay assignment in Classroom is due. Wednesday and Thursday, Dec 16 and 17, are the last days to turn the essay in, with a 10-point penalty.',
              'Wednesday and Thursday, Dec 16 and 17: DMAC testing, with a review beforehand.'
            ]
          }
        ]
      },
      {
        kicker: 'Slide 5',
        title: 'Body paragraph 1: How does your animal live?',
        blocks: [
          {
            type: 'list',
            title: 'Include',
            items: [
              'Where it lives',
              'Whether it lives alone or in a group'
            ]
          },
          { type: 'callout', title: 'Topic sentence stem', text: 'The [animal] is interesting because it [one important fact about how it lives, eats, or is affected by people].' }
        ]
      },
      {
        kicker: 'Slide 6',
        title: 'Body paragraph 2: How does your animal find food?',
        blocks: [
          {
            type: 'list',
            title: 'Include',
            items: [
              'What it eats',
              'What eats it'
            ]
          },
          { type: 'callout', title: 'Same topic sentence stem', text: 'The [animal] is interesting because it [one important fact about how it lives, eats, or is affected by people].' }
        ]
      },
      {
        kicker: 'Slide 7',
        title: 'Body paragraph 3: How do humans affect the animal?',
        blocks: [
          {
            type: 'list',
            title: 'Include',
            items: [
              'Whether it is endangered',
              'Whether it hurts humans'
            ]
          },
          { type: 'callout', title: 'Same topic sentence stem', text: 'The [animal] is interesting because it [one important fact about how it lives, eats, or is affected by people].' }
        ]
      },
      {
        kicker: 'Slide 8',
        title: 'Writing a conclusion',
        blocks: [
          { type: 'note', text: 'The conclusion is three sentences. Do not add new information.' },
          {
            type: 'steps',
            items: [
              'Restate the topic.',
              'Summarize the body paragraphs.',
              'Leave a final thought for the reader.'
            ]
          }
        ]
      },
      {
        kicker: 'Slide 9',
        title: 'Research animal presentation',
        blocks: [
          {
            type: 'steps',
            items: [
              'Title slide that introduces the animal.',
              'At least 4 pictures of the animal.',
              'Two slides with two facts.',
              'One slide with a question you still have.',
              'Present clearly to the class. The limit is 3 minutes.'
            ]
          },
          { type: 'callout', text: 'Use the Animal Presentation Rubric as the checklist for the talk.' }
        ]
      },
      {
        kicker: 'Slide 10',
        title: 'Research Presentation Example',
        blocks: [
          { type: 'note', text: 'The class example is a toucan presentation. It shows a title, facts, and a question you still have.' },
          {
            type: 'cards',
            items: [
              { title: 'Meet the toucan', text: 'Toucans are brightly colored tropical birds of the Americas.' },
              { title: 'The beak', text: 'The beak is light. It is made of keratin, with air pockets.' },
              { title: 'The nest', text: 'Toucans nest in tree holes, such as old woodpecker holes or natural cavities. They do not dig their own.' },
              { title: 'A question still open', text: 'Why do toucan beaks come in so many colors?' }
            ]
          }
        ]
      },
      {
        kicker: 'Slide 11',
        title: 'Which paragraph is clearer?',
        blocks: [
          {
            type: 'pair',
            leftTitle: 'Paragraph A',
            left: 'The toucan is interesting because it lives in the tropical Americas and nests in a hole it does not dig. Toucans are tropical birds of the Americas. They nest in tree holes, including old woodpecker holes and natural cavities, and they do not dig their own. So a hole that is already there is part of how a toucan lives.',
            rightTitle: 'Paragraph B',
            right: 'The toucan is interesting because it nests in tree holes. The beak is light and made of keratin with air pockets, and the essay is due on Friday. Why do toucan beaks come in so many colors? People may affect the animal, and the presentation has a 3-minute limit.'
          },
          {
            type: 'reveal',
            button: 'Show which one is clearer',
            hide: 'Hide the answer',
            text: 'A is clearer. The topic sentence is about how the toucan lives, and the other sentences stay there: it lives in the tropical Americas, it nests in tree holes it does not dig, and the explanation says why that hole matters. B leaves the topic. The light beak, the Friday due date, the color question, people, and the time limit do not fit under a sentence about the nest.'
          }
        ]
      }
    ],
    project: {
      title: 'Essay and presentation',
      until: 'Essays are officially due Friday, Dec 11. The Research Essay assignment in Classroom is due Wednesday, Dec 16.',
      docHref: 'https://docs.google.com/document/d/1twxqrG2Cg_ZmPhuaER9bY88SKxFFUgE_gzMHlKX54N4/edit',
      docLabel: 'Informational Essay Rubric and Peer Check',
      intro: 'Finish the three body paragraphs and the conclusion, then build the slides. Presentations start Monday and Tuesday, Dec 14 and 15, and the research notes (the papers) are due then. Dec 16 and 17 are the last days to turn the essay in, with a 10-point penalty, and those days are also DMAC testing, with a review beforehand.',
      parts: [
        {
          title: 'The body',
          note: 'Three paragraphs.',
          text: 'Each body paragraph has a topic sentence that covers the whole paragraph, evidence (facts from sources), and an explanation that links the evidence to the topic sentence. Use the "So what?" test. Paragraph 1 is how the animal lives: where it lives, and whether it lives alone or in a group. Paragraph 2 is how it finds food: what it eats, and what eats it. Paragraph 3 is how humans affect it: whether it is endangered, and whether it hurts humans. Stem: "The [animal] is interesting because it [one important fact about how it lives, eats, or is affected by people]."'
        },
        {
          title: 'The conclusion',
          note: 'Three sentences. No new information.',
          text: 'Restate the topic, summarize the body paragraphs, and leave a final thought for the reader. Do not add new information. The Informational Essay Rubric and Peer Check is the guide for the writing.'
        },
        {
          title: 'The presentation',
          note: '3 minutes, said clearly.',
          text: 'Use a title slide that introduces the animal, at least 4 pictures of the animal, two slides with two facts, and one slide with a question you still have. The Animal Presentation Rubric is the checklist. The Research Presentation Example uses a toucan: brightly colored tropical birds of the Americas, a light beak made of keratin with air pockets, nests in tree holes they do not dig, and the question of why the beaks come in so many colors.'
        }
      ],
      checks: [
        'Three body paragraphs, each with a topic sentence, evidence, and an explanation',
        'Conclusion: restate the topic, summarize the body, and a final thought, with no new information',
        'Slides ready for Dec 14 and 15, and research notes ready to turn in'
      ]
    },
    questions: [
      {
        prompt: 'A body paragraph for this essay has three parts. Which list matches this week?',
        choices: [
          { id: 'a', text: 'A title, a picture, and a question you still have' },
          { id: 'b', text: 'A topic sentence, evidence, and an explanation' },
          { id: 'c', text: 'A daily prompt, a due date, and a penalty' },
          { id: 'd', text: 'A hook, a poem, and a citation' }
        ],
        answer: 'b',
        hint: 'The paragraph-parts slide gives every sentence in the body a job. One sentence says what the whole paragraph is about. One brings in information from your sources. One connects that information back to the first sentence.',
        solution: 'The three parts are the topic sentence, the evidence, and the explanation. The topic sentence covers everything in the paragraph. Evidence is facts from sources. The explanation links those facts to the topic sentence.'
      },
      {
        excerpt: 'Paragraph A: The toucan is interesting because it lives in the tropical Americas and nests in a hole it does not dig. Toucans are tropical birds of the Americas. They nest in tree holes, including old woodpecker holes and natural cavities, and they do not dig their own. So a hole that is already there is part of how a toucan lives.\n\nParagraph B: The toucan is interesting because it nests in tree holes. The beak is light and made of keratin with air pockets, and the essay is due on Friday. Why do toucan beaks come in so many colors? People may affect the animal, and the presentation has a 3-minute limit.',
        prompt: 'Which paragraph is clearer, and why?',
        choices: [
          { id: 'a', text: 'Paragraph B, because a stronger paragraph adds the due date, the beak, and a leftover question' },
          { id: 'b', text: 'They are equal, because both paragraphs mention tree holes and a toucan' },
          { id: 'c', text: 'Paragraph A, because the topic sentence covers the paragraph, and the other sentences stay on how the toucan lives' },
          { id: 'd', text: 'Paragraph B, because extra topics mean the topic sentence does not have to cover them' }
        ],
        answer: 'c',
        hint: 'A clear paragraph has one main idea. The topic sentence has to cover every other sentence. Cross out any sentence that leaves that idea, then see which paragraph still holds together.',
        solution: 'Paragraph A is clearer. The topic sentence is about how the toucan lives, and the other sentences stay on that idea: the tropical Americas, tree holes it does not dig, and an explanation of why that hole matters. Paragraph B leaves the topic. The light beak, the Friday due date, the color question, people, and the time limit do not fit under a sentence about the nest.'
      },
      {
        prompt: 'Evidence in a body paragraph is',
        choices: [
          { id: 'a', text: 'Facts from your sources' },
          { id: 'b', text: 'Your opinion written in place of the source' },
          { id: 'c', text: 'A question you still have about the animal' },
          { id: 'd', text: 'The topic sentence copied again in the same words' }
        ],
        answer: 'a',
        hint: 'This is the middle part of the body paragraph. It is not the sentence that states the point, and it is not the sentence that links the point to the fact. The slides say what kind of information it is, and where you get it.',
        solution: 'Evidence is facts from your sources. It is not your opinion in place of the source, a question you still have, or a copy of the topic sentence.'
      },
      {
        prompt: 'The explanation sentence should',
        choices: [
          { id: 'a', text: 'Add a new fact that the topic sentence never covers' },
          { id: 'b', text: 'Link the evidence to the topic sentence, using the "So what?" test' },
          { id: 'c', text: 'Save the new information for the conclusion instead' },
          { id: 'd', text: 'Replace the source fact with a question the paragraph does not answer' }
        ],
        answer: 'b',
        hint: 'You already have a point and a fact. This sentence has to connect them. The slides name a short test you can ask about that fact.',
        solution: 'The explanation links the evidence to the topic sentence. Use the "So what?" test: say why the fact matters to the point of the paragraph. A new fact the topic sentence never covers, new information saved for the conclusion, or an unanswered question is not the explanation.'
      },
      {
        prompt: 'Body paragraph 1 asks, "How does your animal live?" What belongs in it?',
        choices: [
          { id: 'a', text: 'What it eats, and what eats it' },
          { id: 'b', text: 'Whether it is endangered, and whether it hurts humans' },
          { id: 'c', text: 'Where it lives, and whether it lives alone or in a group' },
          { id: 'd', text: 'A title slide and at least 4 pictures of the animal' }
        ],
        answer: 'c',
        hint: 'Each body paragraph has its own question. This one is about the animal\'s life, not its food and not people. Two details belong under that question.',
        solution: 'Body paragraph 1 is about how the animal lives: where it lives, and whether it lives alone or in a group. What it eats belongs in paragraph 2. Endangered status and harm to humans belong in paragraph 3. Pictures belong on the presentation.'
      },
      {
        prompt: 'Which pair matches body paragraphs 2 and 3?',
        choices: [
          { id: 'a', text: 'Paragraph 2 is how the animal finds food: what it eats and what eats it. Paragraph 3 is how humans affect it: whether it is endangered and whether it hurts humans.' },
          { id: 'b', text: 'Paragraph 2 is where it lives and whether it lives alone or in a group. Paragraph 3 repeats that same fact in new words.' },
          { id: 'c', text: 'Paragraph 2 is whether it is endangered and whether it hurts humans. Paragraph 3 is what it eats and what eats it.' },
          { id: 'd', text: 'Paragraph 2 restates the topic and summarizes the body. Paragraph 3 is the NoRedInk quick write.' }
        ],
        answer: 'a',
        hint: 'Read the question in each paragraph\'s title. Paragraph 1 was about how the animal lives. Paragraph 2 and paragraph 3 are different questions. Match the details to the question, and do not swap them.',
        solution: 'Body paragraph 2 answers "How does your animal find food?" with what it eats and what eats it. Body paragraph 3 answers "How do humans affect the animal?" with whether it is endangered and whether it hurts humans.'
      },
      {
        prompt: 'The topic sentence stem for a body paragraph asks you to name',
        choices: [
          { id: 'a', text: 'Every source title, and no fact about how the animal lives, eats, or is affected by people' },
          { id: 'b', text: 'A question you still have about the animal, in place of one important fact' },
          { id: 'c', text: 'One fact that the rest of the paragraph is not going to mention' },
          { id: 'd', text: 'The animal and one important fact about how it lives, how it eats, or how people affect it' }
        ],
        answer: 'd',
        hint: 'The stem is the same shape for every body paragraph. It names the animal, then one fact. That fact has to be the kind of fact the paragraph is about.',
        solution: 'The stem is: "The [animal] is interesting because it [one important fact about how it lives, eats, or is affected by people]." The fact should be the point the rest of the paragraph covers. The same stem works for all three body paragraphs.'
      },
      {
        prompt: 'The conclusion is three sentences. Those sentences should',
        choices: [
          { id: 'a', text: 'Introduce three new facts that did not fit in the body paragraphs' },
          { id: 'b', text: 'Restate the topic, summarize the body paragraphs, and leave a final thought, with no new information' },
          { id: 'c', text: 'Repeat the daily prompt, then skip the body paragraphs entirely' },
          { id: 'd', text: 'Copy the title slide, then ask the class a question you still have' }
        ],
        answer: 'b',
        hint: 'Count three sentences, and give each one a job. One looks back at the topic. One looks back at the middle of the essay. One is for the reader at the end. The slides also name a kind of information this paragraph must not add.',
        solution: 'Write three sentences: restate the topic, summarize the body paragraphs, and leave a final thought for the reader. Do not add new information.'
      },
      {
        prompt: 'Which timeline matches the due dates?',
        choices: [
          { id: 'a', text: 'Presentations and the research notes are due Friday, Dec 11. The essay is officially due Thursday, Dec 17, with no penalty. The Classroom assignment has no due date. DMAC testing is Monday and Tuesday, Dec 14 and 15, and it takes the place of the essay.' },
          { id: 'b', text: 'The essay is officially due Wednesday, Dec 16, for full points. Presentations and the research notes were due Friday, Dec 11. DMAC testing is Dec 14 and 15. A late essay has no penalty, and Thursday, Dec 17, is only a review.' },
          { id: 'c', text: 'The essay is officially due Friday, Dec 11. Presentations start Monday and Tuesday, Dec 14 and 15, and the research notes are due then. The Research Essay in Classroom is due Dec 16. Dec 16 and 17 are the last days to turn the essay in, with a 10-point penalty, and those days are also DMAC testing with a review beforehand.' },
          { id: 'd', text: 'The essay, the notes, and the presentation are all due Thursday, Dec 17. Friday, Dec 11, is only the daily prompt. The Classroom due date is Monday, Dec 14. There is no 10-point penalty, and DMAC testing is the week after the presentations.' }
        ],
        answer: 'c',
        hint: 'Sort the days by job. Find the official essay deadline first. Then find the two days for speaking and for turning in the papers. The last chance to hand the essay in comes after that, and those days are not full credit.',
        solution: 'Essays are officially due Friday, Dec 11. Presentations start Monday and Tuesday, Dec 14 and 15, and the research notes (the papers) are due then. The Research Essay assignment in Classroom is due Wednesday, Dec 16. Wednesday and Thursday, Dec 16 and 17, are the last days to turn the essay in, with a 10-point penalty. Those two days are also DMAC testing, with a review beforehand.'
      },
      {
        prompt: 'The research animal presentation should include',
        choices: [
          { id: 'a', text: 'One slide with the whole essay pasted on it, no pictures of the animal, and no time limit' },
          { id: 'b', text: 'A title slide that introduces the animal, at least 4 pictures, two slides with two facts, one question you still have, and a 3-minute limit' },
          { id: 'c', text: 'A title slide only, four questions, no facts, and as much speaking time as you want' },
          { id: 'd', text: 'At least 4 pictures of a different animal, new facts added in the conclusion, and no speaking' }
        ],
        answer: 'b',
        hint: 'Count the pieces the slides ask for. There is an opening slide, a minimum number of pictures of this animal, slides that carry facts, one slide that is still a question, and a time limit for how you speak.',
        solution: 'Use a title slide that introduces the animal, at least 4 pictures of the animal, two slides with two facts, and one slide with a question you still have. Present clearly to the class, with a 3-minute limit.'
      }
    ]
  },
  {
    id: 'rla-2026-11-30-quiz',
    lessonId: 'rla-2026-11-30',
    date: '2026-11-30',
    week: 'Week of Nov 30',
    title: 'Defining and working on the research assignment',
    blurb: 'Three parts: the research, the essay, and the presentation.',
    slidesHref: 'https://docs.google.com/presentation/d/1jtkUTI4wI6NZpgfjuT7iLrErOunwvRgXcIX1w4WO-nM/edit',
    slidesTitle: '11/30 Research Assignment Instruction Slides',
    slides: [
      {
        kicker: 'Slide 1',
        title: 'Welcome in!',
        blocks: [
          { type: 'list', title: 'You will need', items: ['Pencil', 'Journal', 'Chromebook'] },
          { type: 'callout', text: 'This week we are: Defining and working on the research assignment.' }
        ]
      },
      {
        kicker: 'Slide 2',
        title: 'Daily Prompt #49',
        blocks: [
          { type: 'callout', title: 'Write this in your journal', text: 'Write about three different things you did over the Thanksgiving break. Remember to use complete sentences.' }
        ]
      },
      {
        kicker: 'Slide 3',
        title: 'Research Assignment',
        blocks: [
          { type: 'note', text: 'The assignment has three parts. Each part asks you a question.' },
          {
            type: 'cards',
            items: [
              { title: 'The Research', text: 'Can you find reliable sources and collect information from them?' },
              { title: 'The Essay', text: 'Can you organize your information into an organized essay?' },
              { title: 'The Presentation', text: 'Can you present your research in a creative way that makes sense?' }
            ]
          }
        ]
      },
      {
        kicker: 'Slide 4',
        title: 'Each source has two parts',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'The Main Idea', text: 'This is the main thing the source is talking about. It can be a topic the author wants to tell us about, or a position they want to convince us of.' },
              { title: 'Supporting Details', text: 'These are any facts the author uses to support the main idea. These details can look very different, so ask me if you\'re unsure.' }
            ]
          }
        ]
      },
      {
        kicker: 'Slide 5',
        title: 'How should my essay be set up?',
        blocks: [
          { type: 'note', text: 'Your essay should have at least 5 paragraphs.' },
          {
            type: 'steps',
            items: [
              'The first paragraph introduces your topic.',
              'Paragraphs 2–4 answer your specific research questions about your topic.',
              'The last paragraph summarizes everything you talked about.'
            ]
          },
          { type: 'callout', text: 'You may need more paragraphs depending on how much research you do. Essays with more information can earn higher grades.' }
        ]
      },
      {
        kicker: 'Slide 6',
        title: 'Which paragraph is clearer?',
        blocks: [
          {
            type: 'pair',
            leftTitle: 'Paragraph A',
            left: 'Toucans have large beaks that help them reach food and control their body temperature in their warm forest habitats. Their long beaks allow them to reach fruit on thin branches that cannot support the weight of their bodies. In addition, blood flowing through the beak releases body heat into the surrounding air, helping the bird cool down.',
            rightTitle: 'Paragraph B',
            right: 'Toucans have big beaks that release body heat, and fruit grows on trees, which can have lots of leaves. Their feathers are interesting, and their long beaks reach fruit on thin branches, but forests have many other birds, too. Back to their beaks: blood carries heat into them, and trees are also places where birds can sit.'
          },
          {
            type: 'reveal',
            button: 'Show which one is clearer',
            hide: 'Hide the answer',
            text: 'A is clearer. It sticks to one main idea, and the other sentences are supporting details: the beak helps the toucan reach food and cool its body. B wanders off topic, into leaves, feathers, other birds, and trees as places to sit.'
          }
        ]
      },
      {
        kicker: 'Slide 7',
        title: 'Weekly Vocabulary',
        blocks: [
          {
            type: 'steps',
            items: [
              'Write two sentences. Use one vocabulary word in each sentence.',
              'The class will decide which two words are used.',
              'There is a vocab quiz every two lists, so get familiar with the words.',
              'Try to use the words while you write.'
            ]
          },
          { type: 'callout', title: 'This week\'s words', text: 'See this week\'s list in class or in the slides.' }
        ]
      }
    ],
    project: {
      title: 'Project details',
      until: 'This project runs until Christmas break.',
      docHref: 'https://docs.google.com/document/d/1Dyol1uWck6pRUOQ_e8Jum9QyhVGOR34UIs8JA5r9w1U/edit',
      docLabel: 'Research Project Instructions',
      intro: 'You are graded on three distinct parts.',
      parts: [
        {
          title: 'The Research',
          note: 'This is the biggest part.',
          text: 'Collect good information from credible sources. You will get a packet of graphic organizers. For each source, record the Title, Author, Main Idea, and Statistics. Filling these in for every source is the best way to get full points.'
        },
        {
          title: 'The Essay',
          note: 'One informational essay.',
          text: 'Put all of the research into one essay. Your purpose is only to inform. Each paragraph covers one specific part of the topic. For example, if the topic is falcons: where they live, how they hunt, why they have big eyes, then a conclusion. You are graded mainly on your ideas, plus grammar and organization.'
        },
        {
          title: 'The Presentation',
          note: 'A slideshow people can follow.',
          text: 'Make a colorful slideshow with lots of pictures. Use at least 4 slides: 1 introduction plus 1 slide for each essay paragraph. Do not put big blocks of text on the slides. You may work in a group if a classmate has a similar topic, but ask Mr. Frazier first.'
        }
      ],
      checks: [
        'Organizers filled in for each source (title, author, main idea, and statistics)',
        'Essay draft: introduction, 3 body paragraphs, and a conclusion',
        'Slides: an introduction plus one slide for each body paragraph'
      ]
    },
    questions: [
      {
        prompt: 'The research assignment is graded on three parts. Which list matches this week?',
        choices: [
          { id: 'a', text: 'A poem, a play, and a test' },
          { id: 'b', text: 'The research, the essay, and the presentation' },
          { id: 'c', text: 'A title, a caption, and a chart' },
          { id: 'd', text: 'The daily prompt, a vocabulary list, and a picture' }
        ],
        answer: 'b',
        hint: 'The assignment slide asks three questions. One is about finding sources. One is about organizing writing. One is about showing the work in a creative way. Each question names a part.',
        solution: 'The three graded parts are the research, the essay, and the presentation. The project details say the grade is split across those three parts.'
      },
      {
        prompt: 'The main idea of a source is',
        choices: [
          { id: 'a', text: 'Every fact in the source, including facts that leave the topic' },
          { id: 'b', text: 'The title of your slideshow' },
          { id: 'c', text: 'The main thing the source is talking about. It can be a topic, or a position the author wants you to believe.' },
          { id: 'd', text: 'A statistic written with no explanation' }
        ],
        answer: 'c',
        hint: 'The slides split a source into two parts. This part is the big point. It can be something the author wants to tell you about, or a position they want to convince you of.',
        solution: 'The main idea is the main thing the source is talking about. It can be a topic the author wants to explain, or a position they want to convince you of. The facts underneath that point are the supporting details.'
      },
      {
        prompt: 'Supporting details are',
        choices: [
          { id: 'a', text: 'Facts the author uses to support the main idea' },
          { id: 'b', text: 'A new topic in every sentence' },
          { id: 'c', text: 'The introduction of your essay' },
          { id: 'd', text: 'Your opinion written in place of the author\'s facts' }
        ],
        answer: 'a',
        hint: 'Stay on the second part of a source. The slides say these can look very different, and that you can ask if you are unsure. They are still one kind of information, and they sit under the main idea.',
        solution: 'Supporting details are any facts the author uses to support the main idea. They can look different from source to source. If you are unsure which facts count, ask Mr. Frazier. A new topic in every sentence is not a supporting detail.'
      },
      {
        prompt: 'How should the essay be set up?',
        choices: [
          { id: 'a', text: 'One paragraph that mixes every fact together' },
          { id: 'b', text: 'At least five paragraphs: an introduction, body paragraphs that answer your research questions, and a conclusion that summarizes' },
          { id: 'c', text: 'Four slides and no writing' },
          { id: 'd', text: 'A list of statistics with no paragraphs' }
        ],
        answer: 'b',
        hint: 'Give each part of the essay a job. The first paragraph has one job. The middle paragraphs answer your research questions. The last paragraph has a different job. The slides also say the minimum can grow if you have more research.',
        solution: 'The essay needs at least 5 paragraphs. The first introduces the topic. Paragraphs 2–4 answer your specific research questions. The last paragraph summarizes what you talked about. You may need more paragraphs if you did more research, and essays with more information can earn higher grades.'
      },
      {
        excerpt: 'Paragraph A: Toucans have large beaks that help them reach food and control their body temperature in their warm forest habitats. Their long beaks allow them to reach fruit on thin branches that cannot support the weight of their bodies. In addition, blood flowing through the beak releases body heat into the surrounding air, helping the bird cool down.\n\nParagraph B: Toucans have big beaks that release body heat, and fruit grows on trees, which can have lots of leaves. Their feathers are interesting, and their long beaks reach fruit on thin branches, but forests have many other birds, too. Back to their beaks: blood carries heat into them, and trees are also places where birds can sit.',
        prompt: 'Which paragraph is clearer, and why?',
        choices: [
          { id: 'a', text: 'B, because a clear paragraph should bring in as many topics as it can' },
          { id: 'b', text: 'They are equal, because both mention beaks and fruit' },
          { id: 'c', text: 'A, because it keeps one main idea and the other sentences support that idea' },
          { id: 'd', text: 'B, because it mentions feathers, leaves, and other birds' }
        ],
        answer: 'c',
        hint: 'A clear paragraph has one main idea. Cross out any sentence that leaves that idea. See which paragraph still holds together.',
        solution: 'A is clearer. It sticks to one main idea: the large beak helps the toucan reach food and control its body temperature. The sentences about thin branches and blood releasing heat are supporting details. B wanders off to leaves, feathers, other birds, and trees as places to sit, so the point is harder to follow.'
      },
      {
        prompt: 'For each source, the graphic organizer asks you to record',
        choices: [
          { id: 'a', text: 'The color of the website and your favorite sentence' },
          { id: 'b', text: 'The title, the author, the main idea, and statistics' },
          { id: 'c', text: 'Only the main idea' },
          { id: 'd', text: 'Your opinion of the author, with the title left blank' }
        ],
        answer: 'b',
        hint: 'The project details name the fields on the organizer. One is the name of the source, one is who wrote it, one is the point, and one is a number-based detail.',
        solution: 'Record the title, the author, the main idea, and statistics for each source. Filling these in for every source is the best way to get full points on the research.'
      },
      {
        prompt: 'Why does the organizer matter for the grade?',
        choices: [
          { id: 'a', text: 'The research is the biggest part, and a filled organizer for every source is the best way to get full points for it' },
          { id: 'b', text: 'The organizer replaces the essay, so the writing is optional' },
          { id: 'c', text: 'You only fill it in for one source' },
          { id: 'd', text: 'Statistics can stay blank, and the grade stays the same' }
        ],
        answer: 'a',
        hint: 'The project details say which of the three parts is the biggest. Then they say what to write down for each source if you want full points on that part.',
        solution: 'The research is the biggest part. You collect good information from credible sources and record the title, author, main idea, and statistics on a graphic organizer. Doing that for every source is how you earn full points for the research.'
      },
      {
        prompt: 'What is your job as the author of this essay?',
        choices: [
          { id: 'a', text: 'To inform the reader about one topic, with each paragraph covering one specific part of it' },
          { id: 'b', text: 'To persuade the reader to change a school rule' },
          { id: 'c', text: 'To copy the toucan paragraphs into your essay' },
          { id: 'd', text: 'To turn the research questions into a poem' }
        ],
        answer: 'a',
        hint: 'The project details name the purpose in a short phrase: only to inform. The falcon example then gives each paragraph its own question about that same topic.',
        solution: 'Your purpose is only to inform. Each paragraph covers one specific part of the topic. In the falcon example, the paragraphs tell where falcons live, how they hunt, and why they have big eyes, and the conclusion wraps it up. You are graded mainly on your ideas, plus grammar and organization.'
      },
      {
        prompt: 'The presentation should',
        choices: [
          { id: 'a', text: 'Paste the whole essay onto one slide' },
          { id: 'b', text: 'Use a title slide only, and skip the body paragraphs' },
          { id: 'c', text: 'Have at least four slides, use pictures, and avoid big blocks of text' },
          { id: 'd', text: 'Replace the essay, so the writing does not have to be done' }
        ],
        answer: 'c',
        hint: 'Count the minimum. One slide introduces the topic. The others follow the essay paragraphs. The notes also say what the audience should see a lot of, and what they should not have to read as a giant block.',
        solution: 'Make a colorful slideshow with lots of pictures. Use at least 4 slides: 1 introduction plus 1 slide for each essay paragraph. Do not put big blocks of text on the slides. The essay is still required. You may work with a classmate who has a similar topic, but ask Mr. Frazier first.'
      },
      {
        prompt: 'When may you build the presentation with a classmate?',
        choices: [
          { id: 'a', text: 'Whenever you want someone else to write the essay' },
          { id: 'b', text: 'When a classmate has a similar topic, and you ask Mr. Frazier first' },
          { id: 'c', text: 'When your topics have nothing in common' },
          { id: 'd', text: 'Only after you decide to skip the research' }
        ],
        answer: 'b',
        hint: 'The project details allow a group, with two conditions. One is about how the topics compare. The other is a conversation with the teacher before you start.',
        solution: 'You may work in a group if a classmate has a similar topic, but ask Mr. Frazier first. The group is for the presentation. You still do the research and the essay.'
      }
    ]
  }
];
