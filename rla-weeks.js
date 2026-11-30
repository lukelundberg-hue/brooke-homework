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
