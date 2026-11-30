// Weekly quizzes for 6th grade Advanced RLA.
// Add a week by appending one object to this array. The page sorts by date
// and lists the newest week first, so order in this file does not matter.
//
// id: the practice id. Lowercase letters, numbers, and hyphens, 1 to 40
//   characters. Scores sync at /hub/v1/items/<id>.
// date: YYYY-MM-DD. Use the Monday of the week, or the later Monday if one
//   quiz covers more than one week.
// week: label shown on the card.
// title: slide deck title, or the shared quiz title.
// links: each opens in a new tab. kind is "slides" or "doc".
// questions: choices are shuffled on the page. answer is the choice id.
//   hint explains how to work the question and does not state the answer.
//   solution is shown only after a second miss.
window.RLA_WEEKS = [
  {
    id: 'rla-2026-10-05',
    date: '2026-10-05',
    week: 'Week of Oct 5',
    title: '10/5 Unit 2a Test, Poetry Introduction, and Haiku',
    blurb: 'Poetry vocabulary, "Still Here," and what makes a haiku.',
    links: [
      {
        kind: 'slides',
        title: '10/5 Unit 2a Test, Poetry Introduction, and Haiku',
        href: 'https://docs.google.com/presentation/d/1eIMupaCUzQInoXugWuwbk-vGrqA0IiHE39-LwqDNgeo/edit'
      }
    ],
    questions: [
      {
        prompt: 'In this week\'s vocabulary, a line is',
        choices: [
          { id: 'a', text: 'a single row of words in a poem' },
          { id: 'b', text: 'a set group of lines' },
          { id: 'c', text: 'the feeling a writer creates' },
          { id: 'd', text: 'one beat or sound inside a word' }
        ],
        answer: 'a',
        hint: 'The vocabulary list gives a different word for a group of lines, for a feeling, and for a single beat. Which definition is only about one row?',
        solution: 'A line is a single row of words in a poem. A set group of lines is a stanza. The feeling is mood. One beat in a word is a syllable.'
      },
      {
        prompt: 'Which statement matches the notes\' definition of a syllable?',
        choices: [
          { id: 'a', text: 'It is a whole stanza that must rhyme.' },
          { id: 'b', text: 'It is a single beat or sound in a word, and it always contains a vowel.' },
          { id: 'c', text: 'It is the title of a haiku.' },
          { id: 'd', text: 'It is the emotion the audience is supposed to feel.' }
        ],
        answer: 'b',
        hint: 'Find the vocabulary card for the smallest sound unit. The notes say that unit always includes one kind of letter.',
        solution: 'A syllable is a single beat or sound in a word, and it always contains a vowel. Mood is the feeling. A stanza is a group of lines, not a syllable.'
      },
      {
        prompt: 'A stanza is best described as',
        choices: [
          { id: 'a', text: 'the mood of the last line' },
          { id: 'b', text: 'a poem that is always 17 syllables' },
          { id: 'c', text: 'a set group of lines' },
          { id: 'd', text: 'a vowel inside one word' }
        ],
        answer: 'c',
        hint: 'After line and syllable, the notes name the chunk that holds several rows together. It is larger than one row and larger than one beat.',
        solution: 'A stanza is a set group of lines. A haiku is the 17-syllable form. A vowel can sit inside a syllable, but that is not a stanza.'
      },
      {
        prompt: 'Mood, as this week defines it, is',
        choices: [
          { id: 'a', text: 'the number of stanzas in a poem' },
          { id: 'b', text: 'the feeling created by a writer in a text' },
          { id: 'c', text: 'a rhyme at the end of two words' },
          { id: 'd', text: 'the 5-7-5 pattern' }
        ],
        answer: 'b',
        hint: 'Three of the choices describe how a poem is built. One describes what the poem does to the reader. The vocabulary card for mood is about that effect.',
        solution: 'Mood is the feeling created by a writer in a text. Line counts, rhyme, and the 5-7-5 pattern are parts of form, not the definition of mood.'
      },
      {
        prompt: 'In "Still Here" by Langston Hughes, snow has frozen the speaker and the sun has baked them. The poem ends, "But I don\'t care! I\'m still here!" What do those ending lines show?',
        choices: [
          { id: 'a', text: 'The speaker is giving up because the weather has won.' },
          { id: 'b', text: 'The speaker is teaching the rules of a haiku.' },
          { id: 'c', text: 'The speaker has been hurt, but refuses to stop living.' },
          { id: 'd', text: 'The speaker is grateful that the snow and the sun are gentle.' }
        ],
        answer: 'c',
        hint: 'Read the ending against the earlier lines about being scared, battered, frozen, and baked. Ask what the speaker refuses to stop doing.',
        solution: 'The speaker has been scared, battered, frozen, and baked, and something has tried to stop the laughing, loving, and living. "But I don\'t care! I\'m still here!" shows that the speaker refuses to quit. The mood is defiant, not thankful for easy weather, and the poem is not a lesson about haiku rules.'
      },
      {
        prompt: 'A haiku, as these slides describe it, has',
        choices: [
          { id: 'a', text: 'three unrhymed lines in a 5-7-5 pattern, 17 syllables in all' },
          { id: 'b', text: 'fourteen lines and a couplet at the end' },
          { id: 'c', text: 'one stanza that must rhyme every line' },
          { id: 'd', text: 'dialogue and stage directions' }
        ],
        answer: 'a',
        hint: 'The notes list three key parts of the form and say the whole world can fit in a certain number of syllables. Check the sample that begins "Composing a piece" and see whether it rhymes.',
        solution: 'A haiku has 3 lines, is unrhymed, and follows 5-7-5. That is 17 syllables. Fourteen lines and a couplet describe a sonnet, which is a later week. Haiku are not written as play scripts.'
      },
      {
        prompt: 'The sample haiku says, "For natural flow, / your poem needs no rhyme scheme / Don\'t fret about it." What are those lines teaching?',
        choices: [
          { id: 'a', text: 'A haiku should rhyme the first and last lines so it sounds finished.' },
          { id: 'b', text: 'A haiku leaves rhyme out so the poem can sound natural.' },
          { id: 'c', text: 'Rhyme is allowed only if the poem has more than three lines.' },
          { id: 'd', text: 'A rhyme scheme is the same thing as a syllable.' }
        ],
        answer: 'b',
        hint: 'This sample talks to the poet about the form. Notice the phrase "needs no rhyme scheme" and the reason given in the first line.',
        solution: 'The sample says a poem needs no rhyme scheme "for natural flow," and tells the poet not to fret about rhyme. That matches the key part "unrhymed." A syllable is a beat in a word, not a rhyme scheme.'
      },
      {
        prompt: 'Count the sample that the slides mark as 5, then 7, then 5: "Composing a piece / Requires certain limits / This means just three lines." What does that count show?',
        choices: [
          { id: 'a', text: 'Each line can be any length as long as the poem rhymes.' },
          { id: 'b', text: 'The first and third lines are longer than the middle line.' },
          { id: 'c', text: 'The form limits the poet: 5 syllables, then 7, then 5.' },
          { id: 'd', text: 'A haiku is one sentence with 17 lines.' }
        ],
        answer: 'c',
        hint: 'The slides print a 1-through-5 count, then a 1-through-7 count, then a 1-through-5 count under a three-line poem. Match those counts to the lines from top to bottom.',
        solution: 'The marked sample is 5 syllables, then 7, then 5. The middle line is the long one. The limits are the point of the poem: "Requires certain limits / This means just three lines."'
      },
      {
        excerpt: 'On a withered branch\nA crow has alighted:\nNightfall in autumn.\n— Matsuo Bashō\n\nThe sun pours herself\ninto the sea and the world\noverflows with light\n— Peter Galen Massey',
        prompt: 'Both poems are haiku about a moment outside. How do their moods differ?',
        choices: [
          { id: 'a', text: 'Both feel like a noisy celebration.' },
          { id: 'b', text: 'The crow poem feels quiet and dark, like an ending. The sun poem feels bright and overflowing.' },
          { id: 'c', text: 'The crow poem is hopeful about a harvest. The sun poem is about a storm at sea.' },
          { id: 'd', text: 'They have the same mood because both mention a living thing.' }
        ],
        answer: 'b',
        hint: 'Picture each image before you name the feeling. A withered branch, a crow, and nightfall pull one way. A sun pouring light into the sea pulls another.',
        solution: 'Bashō\'s crow on a withered branch at autumn nightfall feels quiet, spare, and like something ending. Massey\'s sun pours herself into the sea until the world overflows with light, which feels bright and full. The form is the same. The mood is not.'
      },
      {
        excerpt: 'The sun pours herself\ninto the sea and the world\noverflows with light',
        prompt: 'What is Massey doing with the sun in this haiku?',
        choices: [
          { id: 'a', text: 'Describing the sun as a person who gives the world light.' },
          { id: 'b', text: 'Reporting a science fact about how many syllables are in "sun."' },
          { id: 'c', text: 'Telling a crow where to land.' },
          { id: 'd', text: 'Giving an actor a stage direction.' }
        ],
        answer: 'a',
        hint: 'Look at the pronoun "herself" and the verb "pours." Ask what kind of thing usually gets "herself," then ask what fills the world in the last line.',
        solution: '"Herself" and "pours" treat the sun as a person. She pours into the sea, and the world overflows with light. The poem is an image, not a syllable count, a crow poem, or a stage direction.'
      }
    ]
  },
  {
    id: 'rla-2026-10-12',
    date: '2026-10-12',
    week: 'Week of Oct 12',
    title: '10/12 Free Verse and Sonnets',
    blurb: 'Sonnet vocabulary, Sonnet 18, and "The Drought" by Amy Helfrich.',
    links: [
      {
        kind: 'slides',
        title: '10/12 Free Verse and Sonnets',
        href: 'https://docs.google.com/presentation/d/1qToF6aIMB5Ombazh4RGc2B6h_BPXHsJeer1PwVZ8mHg/edit'
      }
    ],
    questions: [
      {
        prompt: 'This week\'s vocabulary says a sonnet is',
        choices: [
          { id: 'a', text: 'any three-line poem about nature' },
          { id: 'b', text: 'a poetic form with three distinct parts and a couplet at the end' },
          { id: 'c', text: 'a poem that is not allowed to rhyme' },
          { id: 'd', text: 'a list of research links' }
        ],
        answer: 'b',
        hint: 'The vocabulary card names the form, then says how many large parts it has and what kind of pair finishes it.',
        solution: 'A sonnet is a poetic form with three distinct parts and a couplet at the end. Three unrhymed lines would describe a haiku. The research links are a separate task about drought, not the definition of the form.'
      },
      {
        prompt: 'Rhythm, in these notes, means',
        choices: [
          { id: 'a', text: 'the repetition of sounds at the ends of words' },
          { id: 'b', text: 'the emotions a writer wants the audience to feel' },
          { id: 'c', text: 'a flow or beat created by stressed and unstressed syllables' },
          { id: 'd', text: 'a mood word written in the margin' }
        ],
        answer: 'c',
        hint: 'The list defines rhyme, sonnet, rhythm, and mood separately. Rhythm is about the beat inside the line, not the matching end sounds and not the feeling.',
        solution: 'Rhythm is a flow or beat created by stressed and unstressed syllables. Rhyme is the repeated end sound. Mood is the emotion the writer wants the audience to feel.'
      },
      {
        prompt: 'Rhyme is',
        choices: [
          { id: 'a', text: 'the repetition of sounds at the end of two or more words' },
          { id: 'b', text: 'a couplet that never shares a sound' },
          { id: 'c', text: 'the name of the speaker in Sonnet 18' },
          { id: 'd', text: 'a note that explains a drawing' }
        ],
        answer: 'a',
        hint: 'Cover the word and use only the definition. Which choice is about sound coming back at the ends of words?',
        solution: 'Rhyme is the repetition of sounds at the end of two or more words. A couplet can use rhyme, but rhyme is the sound pattern, not the speaker\'s name.'
      },
      {
        prompt: 'The annotation checklist says that to work on mood you should',
        choices: [
          { id: 'a', text: 'number the lines, then stop' },
          { id: 'b', text: 'circle words that suggest emotion, write a mood word, and explain how a detail supports it' },
          { id: 'c', text: 'replace the poem with a research paragraph' },
          { id: 'd', text: 'mark only the words you already know' }
        ],
        answer: 'b',
        hint: 'The checklist has jobs for the shape of the poem and jobs for the feeling. The feeling jobs mention emotion words, a mood word, and a detail that supports it.',
        solution: 'For mood, the checklist says to circle words or phrases that suggest emotion, write a mood word, and explain how a detail in the poem supports that word. Numbering lines and bracketing stanzas are earlier steps, not the whole mood task.'
      },
      {
        excerpt: 'Shall I compare thee to a summer\'s day?\nThou art more lovely and more temperate:',
        prompt: 'At the start of Sonnet 18, what does the speaker decide about the comparison?',
        choices: [
          { id: 'a', text: 'The beloved is less lovely than a summer day.' },
          { id: 'b', text: 'The beloved and a summer day are exactly the same.' },
          { id: 'c', text: 'The beloved is more lovely and more temperate than a summer\'s day.' },
          { id: 'd', text: 'The beloved should be compared to a drought instead.' }
        ],
        answer: 'c',
        hint: 'The first line asks whether the comparison should be made. The second line answers it. Watch the words "more lovely" and "more temperate."',
        solution: 'The speaker asks, "Shall I compare thee to a summer\'s day?" and answers, "Thou art more lovely and more temperate." The beloved comes out ahead of summer. Drought is the subject of the other poem this week.'
      },
      {
        prompt: 'Why is a summer\'s day an imperfect comparison in Sonnet 18?',
        choices: [
          { id: 'a', text: 'Summer never changes, so it is already eternal.' },
          { id: 'b', text: 'Summer can be too windy, too short, or too hot, and natural beauty fades.' },
          { id: 'c', text: 'Summer is too cold to stand for a person.' },
          { id: 'd', text: 'The speaker says poetry cannot last through any season.' }
        ],
        answer: 'b',
        hint: 'List the complaints that come before the turn at "But." Rough winds, a short lease, a sun that is sometimes too strong, and beauty that declines all belong on that list.',
        solution: 'Summer\'s lease is too short. Rough winds shake the buds of May. The sun is sometimes too hot and sometimes dim. "Every fair from fair sometime declines." Natural beauty fades, so summer is not as steady as the beloved. The poem later says the opposite about poetry: it can last.'
      },
      {
        excerpt: 'So long as men can breathe or eyes can see,\nSo long lives this, and this gives life to thee.',
        prompt: 'What do the last two lines of Sonnet 18 claim?',
        choices: [
          { id: 'a', text: 'The beloved will live only while summer lasts.' },
          { id: 'b', text: 'Death erases the person because the poem is short.' },
          { id: 'c', text: 'As long as people can read it, the poem keeps the beloved alive.' },
          { id: 'd', text: 'The farmer will save the wheat if the rain returns.' }
        ],
        answer: 'c',
        hint: '"This" points back to the poem. Ask what has to keep happening for "this" to live, and what "this" then does for "thee."',
        solution: 'As long as people breathe and eyes can see, the poem lives, and the poem gives life to the beloved. That is the couplet\'s claim: poetry can outlast a summer. The farmer and the wheat belong to "The Drought," not to these two lines.'
      },
      {
        excerpt: 'At dusk, he moves among the dying plains\nof winter wheat and walks a sharpened pace\n...\nand see what he can salvage from the dust',
        prompt: 'In "The Drought" by Amy Helfrich, why is the farmer still walking the field?',
        choices: [
          { id: 'a', text: 'He is celebrating a full harvest of winter wheat.' },
          { id: 'b', text: 'He is trying to salvage what he can from the dust.' },
          { id: 'c', text: 'He is comparing a friend to a summer day.' },
          { id: 'd', text: 'He has already left the farm and does not look back.' }
        ],
        answer: 'b',
        hint: 'Follow the verbs in the opening: moves, walks, salvage. The plains are dying, so ask what he is still hoping to find there.',
        solution: 'He moves among the dying plains of winter wheat "to stretch the life" in him and "see what he can salvage from the dust." The season has starved the grain. He is not celebrating a harvest, and he has not walked away for good.'
      },
      {
        excerpt: 'and left the soil with nothing but a trust\nthat time will make a friend out of the rain.',
        prompt: 'What does "time will make a friend out of the rain" suggest?',
        choices: [
          { id: 'a', text: 'The soil has too much water already.' },
          { id: 'b', text: 'Rain is treated as an enemy that will never return.' },
          { id: 'c', text: 'The land is trusting that rain will come back and help.' },
          { id: 'd', text: 'The line is about the sun in a haiku, not about this field.' }
        ],
        answer: 'c',
        hint: 'A friend is someone who helps. Notice who is doing the trusting, and whether the help is happening now or later.',
        solution: 'The soil has "nothing but a trust" that time will turn the rain into a friend. The land is waiting on rain to help, not drowning in it. The speaker does not call the rain a permanent enemy.'
      },
      {
        excerpt: 'he stops to sift the dusty earth in hands\nthat look for breath inside the broken lands.',
        prompt: 'The closing couplet of "The Drought" shows the farmer',
        choices: [
          { id: 'a', text: 'certain that nothing in the field can be saved' },
          { id: 'b', text: 'still searching the damaged earth for a sign of life' },
          { id: 'c', text: 'writing a poem so a person will live forever' },
          { id: 'd', text: 'leaving the twenty acres without touching the soil' }
        ],
        answer: 'b',
        hint: 'The couplet is the last two lines. Watch the verbs "sift" and "look for," and notice what the hands are trying to find in "broken lands."',
        solution: 'He stops to sift the dust, and his hands "look for breath inside the broken lands." Earlier he says he has learned there is often something left to save. The field can look like a grave, but the ending keeps him searching. Sonnet 18 is the poem that talks about verse giving a person life.'
      },
      {
        prompt: 'Sonnet 18 and "The Drought" both deal with nature and time. How do the endings differ?',
        choices: [
          { id: 'a', text: 'Sonnet 18 says the poem can make beauty last. "The Drought" stays with a farmer still searching ruined land.' },
          { id: 'b', text: 'Both endings say the speaker should give up.' },
          { id: 'c', text: 'Sonnet 18 ends in dust, and "The Drought" ends by praising summer.' },
          { id: 'd', text: 'Both endings promise that rain will come tomorrow morning.' }
        ],
        answer: 'a',
        hint: 'Read the last two lines of each poem side by side. One talks about the poem giving life. The other talks about hands searching broken land.',
        solution: 'Sonnet 18 ends by saying that as long as people can read, the poem gives life to the beloved. "The Drought" ends with the farmer sifting dusty earth for breath. One ending trusts art to preserve beauty. The other stays inside a season that has failed, with a person who has not stopped looking.'
      }
    ]
  },
  {
    id: 'rla-2026-10-19',
    date: '2026-10-19',
    week: 'Week of Oct 19',
    title: '10/19 Poetry Comparison and Drama Introduction',
    blurb: 'Sound devices, two quest poems, and the first drama terms.',
    links: [
      {
        kind: 'slides',
        title: '10/19 Poetry Comparison and Drama Introduction',
        href: 'https://docs.google.com/presentation/d/1pAW70W-aBVUKpOy4GkqntPlH1XOs8Ics3YhG1Vd06NE/edit'
      }
    ],
    questions: [
      {
        prompt: 'Alliteration is',
        choices: [
          { id: 'a', text: 'repetition of beginning consonant sounds' },
          { id: 'b', text: 'repetition of vowel sounds in words that do not rhyme' },
          { id: 'c', text: 'repetition of consonant sounds at the ends of words' },
          { id: 'd', text: 'lines spoken between characters' }
        ],
        answer: 'a',
        hint: 'The sound-device list separates a repeated sound at the start of words, a repeated vowel, and a repeated consonant at the end. Beginning consonants have their own name.',
        solution: 'Alliteration is the repetition of beginning consonant sounds. Assonance is repeated vowel sounds in non-rhyming words. Consonance is repeated consonant sounds at the ends of words. Dialogue is spoken lines, not a sound device.'
      },
      {
        prompt: 'Which term means "repetition of vowel sounds in non-rhyming words"?',
        choices: [
          { id: 'a', text: 'Consonance' },
          { id: 'b', text: 'Assonance' },
          { id: 'c', text: 'Repetition' },
          { id: 'd', text: 'Inference' }
        ],
        answer: 'b',
        hint: 'Check two details in the definition: the sound is a vowel, and the words do not rhyme. The term for restating whole words is a different card.',
        solution: 'Assonance is the repetition of vowel sounds in non-rhyming words. Consonance uses consonant sounds at the ends of words. Repetition restates words, phrases, or structures. An inference is an educated guess.'
      },
      {
        prompt: 'Consonance is',
        choices: [
          { id: 'a', text: 'restating the same phrase again and again' },
          { id: 'b', text: 'an educated guess drawn from evidence' },
          { id: 'c', text: 'repetition of consonant sounds at the end of words' },
          { id: 'd', text: 'a description of where an actor should stand' }
        ],
        answer: 'c',
        hint: 'Stay inside the sound-device list. This one is about consonants, and the notes say where in the word those sounds sit.',
        solution: 'Consonance is the repetition of consonant sounds at the end of words. Restating a phrase is repetition. A guess from evidence is an inference. Instructions for an actor are stage directions.'
      },
      {
        prompt: 'In this week\'s notes, repetition means',
        choices: [
          { id: 'a', text: 'restating the same words, phrases, or grammatical structures' },
          { id: 'b', text: 'only the sounds at the ends of lines' },
          { id: 'c', text: 'highlighting a script in one color' },
          { id: 'd', text: 'a vowel sound that appears once' }
        ],
        answer: 'a',
        hint: 'The card is broader than rhyme. It includes words, phrases, and even the shape of a sentence, not a single vowel.',
        solution: 'Repetition means restating the same words, phrases, or grammatical structures. Rhyme is specifically end sound. A color on a script is an annotation method, not the definition.'
      },
      {
        prompt: 'The slides say paired words such as "cold / ice cream" and "hot / ice cream" change meaning, and that rhymed words such as "dreary / weary" are no different. What point is that making?',
        choices: [
          { id: 'a', text: 'Rhyme is only decoration and does not connect ideas.' },
          { id: 'b', text: 'Rhymed words can link ideas, the way two words change when they are paired.' },
          { id: 'c', text: 'A poem cannot be compared with another poem unless every line rhymes.' },
          { id: 'd', text: 'Rhyme tells an actor when to enter the stage.' }
        ],
        answer: 'b',
        hint: 'Start with the ice-cream pairs. The second word stays the same, but the pair means something new. Then ask why the slides say rhymed words work like that.',
        solution: 'The slides use word pairs to show that words gain meaning together. They then say rhymed words are no different: sounds such as dreary/weary and more/roar tie words together. Rhyme is not a stage direction, and the slides do not say every line must rhyme before two poems can be compared.'
      },
      {
        excerpt: 'And when white moths were on the wing,\nAnd moth-like stars were flickering out,\nI dropped the berry in a stream\nAnd caught a little silver trout.\n\nWhen I had laid it on the floor\nI went to blow the fire a-flame,\nBut something rustled on the floor,\nAnd someone called me by my name:\nIt had become a glimmering girl\nWith apple blossom in her hair',
        prompt: 'In "The Song of Wandering Aengus," what happens to the silver trout?',
        choices: [
          { id: 'a', text: 'It stays a fish, and the speaker cooks it over the fire.' },
          { id: 'b', text: 'It leads the speaker straight to a land called Eldorado.' },
          { id: 'c', text: 'It becomes a glimmering girl with apple blossom in her hair and calls his name.' },
          { id: 'd', text: 'It tells him to ride over the Mountains of the Moon.' }
        ],
        answer: 'c',
        hint: 'Read past the catch. The next stanza starts when he lays the trout on the floor. Track what "it" becomes and what that person does.',
        solution: 'He catches a little silver trout, lays it on the floor, and it becomes a glimmering girl with apple blossom in her hair who calls him by his name and runs. Eldorado and the Mountains of the Moon belong to the other poem.'
      },
      {
        excerpt: 'Though I am old with wandering\nThrough hollow lands and hilly lands,\nI will find out where she has gone,\n...\nThe silver apples of the moon,\nThe golden apples of the sun.',
        prompt: 'By the end of "The Song of Wandering Aengus," the speaker',
        choices: [
          { id: 'a', text: 'has forgotten the girl and gone back to the hazel wood for good' },
          { id: 'b', text: 'is old from wandering and still intends to find her' },
          { id: 'c', text: 'decides the quest was a dream and stops searching' },
          { id: 'd', text: 'becomes the knight who gives up on Eldorado' }
        ],
        answer: 'b',
        hint: 'The last stanza opens with "Though I am old." The word "though" signals that age does not cancel the plan. Read the "I will" lines.',
        solution: 'He is old with wandering through hollow lands and hilly lands, but he will find where she has gone, kiss her lips, take her hands, and pluck the silver apples of the moon and the golden apples of the sun. The search is not over. He does not turn into the knight from "Eldorado."'
      },
      {
        excerpt: 'But he grew old—\nThis knight so bold—\nAnd o\'er his heart a shadow—\nFell as he found\nNo spot of ground\nThat looked like Eldorado.',
        prompt: 'In "Eldorado," what is true of the knight\'s search?',
        choices: [
          { id: 'a', text: 'He finds the land in the first stanza and stays there.' },
          { id: 'b', text: 'He grows old without finding a place that looks like Eldorado.' },
          { id: 'c', text: 'He catches a silver trout and ends the journey.' },
          { id: 'd', text: 'A pilgrim tells him the land is only a rhyme.' }
        ],
        answer: 'b',
        hint: 'The poem repeats the name of the place. In this stanza, look at what he actually finds: "No spot of ground / That looked like Eldorado."',
        solution: 'The knight grows old, a shadow falls over his heart, and he finds no spot of ground that looks like Eldorado. He does not reach it in the first stanza. The silver trout is from the other poem. The shade later tells him to ride on, not that the land is only a rhyme.'
      },
      {
        excerpt: '\'Over the Mountains\nOf the Moon,\nDown the Valley of the Shadow,\nRide, boldly ride,\'\nThe shade replied,—',
        prompt: 'When the knight asks where Eldorado can be, the shade\'s answer means the quest',
        choices: [
          { id: 'a', text: 'is finished, because the shade gives him a map home' },
          { id: 'b', text: 'was never serious, so the knight should stop singing' },
          { id: 'c', text: 'continues: he is told to ride boldly through places that sound hard to reach' },
          { id: 'd', text: 'ends when the trout becomes a girl' }
        ],
        answer: 'c',
        hint: 'A direction that says "ride" is not the same as "you have arrived." Notice the kinds of places named and the word "boldly."',
        solution: 'The shade tells him to ride boldly over the Mountains of the Moon and down the Valley of the Shadow if he still seeks Eldorado. The land has not been found. The answer sends him onward. The glimmering girl is the other poem\'s turning point.'
      },
      {
        prompt: 'What do the speaker in "The Song of Wandering Aengus" and the knight in "Eldorado" have in common?',
        choices: [
          { id: 'a', text: 'Both find what they want in the middle of the poem and go home.' },
          { id: 'b', text: 'Both grow older while a search they have not finished continues.' },
          { id: 'c', text: 'Both poems are haiku about rain and dust.' },
          { id: 'd', text: 'Both speakers refuse to speak to anyone they meet.' }
        ],
        answer: 'b',
        hint: 'Compare the age of each traveler and whether the last lines finish the search or keep it going. One meets a girl who runs. One meets a shade who says to ride on.',
        solution: 'Aengus is "old with wandering" and will still look for the girl. The knight grows old, finds no ground that looks like Eldorado, and is told to ride boldly on. Both searches outlast youth. The knight does ask the shade a question, so it is not true that neither speaker talks to anyone.'
      },
      {
        prompt: 'Dialogue and stage directions do different jobs in a play. Which statement matches the notes?',
        choices: [
          { id: 'a', text: 'Dialogue is spoken between characters. Stage directions describe characters, setting, and actions without being the spoken lines.' },
          { id: 'b', text: 'Dialogue and stage directions are two names for the same spoken line.' },
          { id: 'c', text: 'Stage directions are the rhyme scheme of the play.' },
          { id: 'd', text: 'Dialogue is an educated guess, and stage directions are a mood word.' }
        ],
        answer: 'a',
        hint: 'Use the two vocabulary cards side by side. One is about lines characters say. The other is about instructions that give information around those lines.',
        solution: 'Dialogue is the lines spoken between characters. Stage directions are descriptions or instructions about characters, dialogue, setting, and actions. They are not the same thing, and neither one is a rhyme scheme or a mood word. An educated guess is an inference.'
      },
      {
        prompt: 'An inference is',
        choices: [
          { id: 'a', text: 'a line an actor must say word for word' },
          { id: 'b', text: 'an educated guess drawn from evidence' },
          { id: 'c', text: 'the repetition of a beginning consonant' },
          { id: 'd', text: 'the process of revealing a character\'s emotions, with no guessing' }
        ],
        answer: 'b',
        hint: 'The drama vocabulary has a card for a conclusion you build. It says the guess has to come from evidence, not from nowhere.',
        solution: 'An inference is an educated guess drawn from evidence. A line said word for word is dialogue. A beginning consonant pattern is alliteration. Revealing personality and emotions is characterization, which is a related skill but not this definition.'
      }
    ]
  },
  {
    id: 'rla-2026-10-26',
    date: '2026-10-26',
    week: 'Week of Oct 26',
    title: '10/26 Frankenstein Drama and Poetry Review',
    blurb: 'Frankenstein\'s themes, plus how to read a scene for performance.',
    links: [
      {
        kind: 'slides',
        title: '10/26 Frankenstein Drama and Poetry Review',
        href: 'https://docs.google.com/presentation/d/1c9dV6pwUyoNCdmG8YnbX3hIPky-LWEFOwmUdHCfwOCU/edit'
      }
    ],
    questions: [
      {
        prompt: 'The notes connect Mary Shelley\'s Frankenstein to 1816 by calling that year',
        choices: [
          { id: 'a', text: '"The Year Without Summer," the year she wrote the story' },
          { id: 'b', text: 'the year haiku was invented' },
          { id: 'c', text: 'the year the class poetry stations were assigned' },
          { id: 'd', text: 'another name for the Dust Bowl' }
        ],
        answer: 'a',
        hint: 'The Frankenstein slide pairs a year with a nickname about the weather. It is the year the story was written, not a name for a later poem unit.',
        solution: 'Shelley wrote the story in 1816, also called "The Year Without Summer." That nickname is not the Dust Bowl, and it is not a label for the poetry review stations.'
      },
      {
        prompt: 'The slides correct a common mix-up about the name Frankenstein. The name refers to',
        choices: [
          { id: 'a', text: 'the creature only' },
          { id: 'b', text: 'the scientist, rather than the creature' },
          { id: 'c', text: 'the theater where the class performs' },
          { id: 'd', text: 'the poem reviewed in the stations' }
        ],
        answer: 'b',
        hint: 'Ask who made the being, and who the being is. The notes say the famous name belongs to one of those two, and they say which one people usually get wrong.',
        solution: 'Frankenstein is the scientist, not the creature. The notes say the name "actually refers to the scientist rather than the creature."'
      },
      {
        prompt: 'The notes say the creation was not evil at first. What changed him?',
        choices: [
          { id: 'a', text: 'He was born hateful and stayed that way.' },
          { id: 'b', text: 'A summer without sun made him calm.' },
          { id: 'c', text: 'He grew angry and hateful after people treated him like a monster.' },
          { id: 'd', text: 'He became the scientist and forgot the people around him.' }
        ],
        answer: 'c',
        hint: 'The sentence has two time words: "at first" and "after." Track how other people treated him, then track the feeling that followed.',
        solution: 'He was not evil at first. He grew angry and hateful after being treated like a monster by multiple people. The notes do not say the Year Without Summer calmed him, and he does not become the scientist. That role is already Frankenstein\'s.'
      },
      {
        prompt: 'Which themes do the notes say this story is meant to teach?',
        choices: [
          { id: 'a', text: 'How to count syllables in a haiku' },
          { id: 'b', text: 'Empathy, responsibility, and the consequences of one\'s actions' },
          { id: 'c', text: 'How to tell a .com site from a .gov site' },
          { id: 'd', text: 'How to build a five-paragraph research essay' }
        ],
        answer: 'b',
        hint: 'Stay on the Frankenstein slide. It ends by naming what the story is meant to teach about the way people treat one another and what follows from what they do.',
        solution: 'The story is meant to teach empathy, responsibility, and the consequences of one\'s actions. Syllable counting, website endings, and the research essay belong to other weeks.'
      },
      {
        prompt: 'Characterization means',
        choices: [
          { id: 'a', text: 'the lines characters speak to each other' },
          { id: 'b', text: 'instructions about the set and the movement' },
          { id: 'c', text: 'the process of revealing a character\'s personality and emotions' },
          { id: 'd', text: 'a guess made with no evidence from the script' }
        ],
        answer: 'c',
        hint: 'The drama review defines four words again. One is about what is said, one about instructions, one about a guess, and one about how a character\'s inner life gets shown.',
        solution: 'Characterization is the process of revealing the personality and emotions of a character. Dialogue is the spoken lines. Stage directions are the instructions. An inference is an educated guess from evidence, so it is not a guess with no evidence.'
      },
      {
        prompt: 'Which question from the notes would help you find characterization in a line?',
        choices: [
          { id: 'a', text: 'How many syllables are in the line?' },
          { id: 'b', text: 'What does this line reveal about the character?' },
          { id: 'c', text: 'Is this source a .gov site?' },
          { id: 'd', text: 'Does the line rhyme with the title?' }
        ],
        answer: 'b',
        hint: 'The "Finding Characterization" box lists questions about personality, how a line should be read, and what the character does to the next event. Pick the question about what is inside the character.',
        solution: 'The notes ask, "What does this line reveal about the character?" They also ask how a stage direction should change the reading, what performance choice would help the audience, and how the character affects the next event. Syllables, website endings, and rhyme are not those questions.'
      },
      {
        prompt: 'Why do the notes say to study the stage directions while you prepare a scene?',
        choices: [
          { id: 'a', text: 'They replace the dialogue, so the spoken lines can be skipped.' },
          { id: 'b', text: 'They are the poem the class reviews in the poetry stations.' },
          { id: 'c', text: 'They give a clearer picture of what is happening and can change how a line should be said.' },
          { id: 'd', text: 'They are the score the audience writes down.' }
        ],
        answer: 'c',
        hint: 'One note says stage directions give you a better image. Another asks how a stage direction should affect the way you read the line. Put those two ideas together.',
        solution: 'The notes say to circle stage directions because they give a better image of what is happening, and to decide how to say your lines from them. A preparation question is, "How does the stage direction affect how I should read this line?" They do not replace dialogue, and they are not the audience\'s grade.'
      },
      {
        prompt: 'The drama preparation checklist tells a group to',
        choices: [
          { id: 'a', text: 'perform the scene once, in silence, with no practice' },
          { id: 'b', text: 'figure out who says which lines, use the stage directions to decide how to say them, and practice at least twice' },
          { id: 'c', text: 'write a haiku instead of rehearsing' },
          { id: 'd', text: 'grade the teacher before reading the scene' }
        ],
        answer: 'b',
        hint: 'The checklist is a sequence: mark the scene, sort the speakers, check the directions, then rehearse. Notice how many times the group is told to practice.',
        solution: 'The group circles the assigned scenes, figures out who says what, searches the lines for stage directions, decides how to say the lines, and practices the scene at least two times. The checklist does not say to skip rehearsal or to replace the scene with a haiku.'
      },
      {
        prompt: 'The performance grade in these notes includes',
        choices: [
          { id: 'a', text: 'only how loud you speak' },
          { id: 'b', text: 'your analysis, your performance, your behavior as an audience member, and your peers\' assessment' },
          { id: 'c', text: 'only whether the poetry software was opened' },
          { id: 'd', text: 'a quiz on a different subject' }
        ],
        answer: 'b',
        hint: 'The grade list has four parts. Two are about your work on the scene. Two are about how you take part when you are watching and when classmates respond.',
        solution: 'You are graded on your analysis, your performance, your behavior as an audience member, and your peers\' assessment. Volume alone is not the list, and opening a poetry assignment is a separate station, not this grade.'
      },
      {
        prompt: 'A useful inference during this drama work would be',
        choices: [
          { id: 'a', text: 'a wild guess that ignores the line and the stage direction' },
          { id: 'b', text: 'an educated guess about the character, drawn from the line and the stage direction' },
          { id: 'c', text: 'a copied definition with no connection to the scene' },
          { id: 'd', text: 'the scientist\'s name used as a mood word' }
        ],
        answer: 'b',
        hint: 'The vocabulary card says an inference is a guess, and it says what that guess has to be drawn from. Tie that card to the questions about what a line reveals.',
        solution: 'An inference is an educated guess drawn from evidence. In this week\'s work, the evidence is the line and the stage direction: what they reveal, how the line should be read, and how the character affects the next event. A guess that ignores the script is not that skill.'
      }
    ]
  },
  {
    id: 'rla-2026-11-09',
    date: '2026-11-09',
    week: 'Week of Nov 9',
    title: '11/9 Informational Text Introduction',
    blurb: 'Author\'s purpose, summary versus paraphrase, text features, and the CRAAP test.',
    links: [
      {
        kind: 'slides',
        title: '11/9 Informational Text Introduction',
        href: 'https://docs.google.com/presentation/d/15H7UaQ0tJBcptLQit5MOwN5FbJOmTJjDr_UBNDqK8LI/edit'
      },
      {
        kind: 'doc',
        title: '11/9 Summary VS Paraphrase',
        href: 'https://docs.google.com/document/d/1DveStPUcbVeUQBX-BAfB8MzrdFg85QlQveFNvmUo-qE/edit'
      }
    ],
    questions: [
      {
        excerpt: 'Poem by David Welch: "Storm-tossed tempest, foaming waves" ... "Poseidon laughs from his sea-cave."\n\nMassachusetts Emergency Management Agency: "Avoid driving or going outdoors during a storm." "Do not walk through flowing water. Six inches of swiftly moving water can knock you off of your feet."',
        prompt: 'If you needed to stay safe during a storm, which text matches that job, and why?',
        choices: [
          { id: 'a', text: 'The poem, because rhyme makes safety instructions easier to follow.' },
          { id: 'b', text: 'The emergency text, because it informs the reader what to do and what not to do.' },
          { id: 'c', text: 'Neither one, because both texts are stories about a Greek god.' },
          { id: 'd', text: 'The poem, because it tells you how deep the water can be before it knocks you down.' }
        ],
        answer: 'b',
        hint: 'Author\'s purpose is the reason for writing. One text stacks images. The other gives commands. Ask which reason is "so the reader will know how to act."',
        solution: 'The emergency text is written to inform: avoid driving, do not walk through flowing water, and six inches of swift water can knock you down. Welch\'s poem creates a picture of a storm, including Poseidon. The safety facts are in the informational text, not in the rhyme.'
      },
      {
        prompt: 'This week\'s vocabulary says author\'s purpose includes writing',
        choices: [
          { id: 'a', text: 'to inform and to persuade' },
          { id: 'b', text: 'to rhyme and to count syllables' },
          { id: 'c', text: 'to write stage directions only' },
          { id: 'd', text: 'to hide the main idea' }
        ],
        answer: 'a',
        hint: 'The vocabulary card gives two reasons an author might write. They are about what the author wants the piece to do for a reader, not about poem form.',
        solution: 'Author\'s purpose is why the author is writing. The notes name two purposes: to inform and to persuade. Rhyme, syllable counts, and stage directions are not this definition.'
      },
      {
        prompt: 'Main idea, also called the thesis in these notes, means',
        choices: [
          { id: 'a', text: 'the intended group of readers' },
          { id: 'b', text: 'a caption under a photograph' },
          { id: 'c', text: 'the main point the author is trying to make' },
          { id: 'd', text: 'a yes-or-no research question' }
        ],
        answer: 'c',
        hint: 'Audience is a different card. Main idea is about the point of the text, not about who receives it.',
        solution: 'The main idea, or thesis, is the main point the author is trying to make. The intended group is the audience. A caption and a research question are not this definition.'
      },
      {
        prompt: 'Audience means',
        choices: [
          { id: 'a', text: 'the author\'s reason for writing' },
          { id: 'b', text: 'the intended group for a message or information' },
          { id: 'c', text: 'a chart of numbers' },
          { id: 'd', text: 'a quote copied from the passage' }
        ],
        answer: 'b',
        hint: 'Purpose answers "why." This card answers "who is supposed to receive it."',
        solution: 'Audience is the intended group for a message or information. Author\'s purpose is the reason for writing. A chart is a text feature, and a copied quote is closer to one way of summarizing.'
      },
      {
        prompt: 'According to the summary and paraphrase notes, a summary',
        choices: [
          { id: 'a', text: 'explains the main idea entirely in new words' },
          { id: 'b', text: 'keeps the author\'s wording where it can and includes only the essential points' },
          { id: 'c', text: 'copies the whole passage, including every example' },
          { id: 'd', text: 'adds your opinion about whether you liked the source' }
        ],
        answer: 'b',
        hint: 'The class doc draws a line between "keep the author\'s wording" and "your own words." Essential points belong with one of those. The slides also describe a summary as quotes that keep only what is essential.',
        solution: 'A summary keeps the author\'s wording where possible and includes only the essential details. The slides describe it as quotes that show the most essential details. A paraphrase is the version in your own words. A summary is not the whole passage and not your opinion of it.'
      },
      {
        prompt: 'A paraphrase',
        choices: [
          { id: 'a', text: 'is a list of copied sentences with no changes' },
          { id: 'b', text: 'must use the author\'s exact phrases' },
          { id: 'c', text: 'explains the main idea in your own words' },
          { id: 'd', text: 'is another name for the title' }
        ],
        answer: 'c',
        hint: 'The slides and the class doc agree on this one. Look for the phrase "your own words" and ask which term it defines.',
        solution: 'To paraphrase is to explain the main idea in your own words. A summary is the one that stays closer to the author\'s wording. The title is a text feature, not a paraphrase.'
      },
      {
        excerpt: '1. Animals are experts at watching, listening, and prying into the lives of other animals. Eavesdropping can help them find food or a mate and get early warning of a predator.\n\n2. Some creatures secretly monitor other animals\' signals to locate a meal or choose a partner, while others may detect danger by listening in.',
        prompt: 'Using the class doc\'s rule, statement 1 is a summary and statement 2 is a paraphrase because',
        choices: [
          { id: 'a', text: 'statement 1 stays close to the author\'s wording, and statement 2 explains the same idea in different words' },
          { id: 'b', text: 'statement 1 is longer, and length is the only difference that matters' },
          { id: 'c', text: 'statement 2 copies the example summary word for word' },
          { id: 'd', text: 'both are paraphrases, because both mention animals' }
        ],
        answer: 'a',
        hint: 'The example summary on the handout talks about creatures watching, listening, and prying, and about food, a mate, and a predator. Compare statement 1 with that wording, then notice how statement 2 says meal, partner, and danger instead.',
        solution: 'Statement 1 keeps the author\'s essential wording: experts at watching, listening, and prying, plus food, a mate, and early warning of a predator. That is a summary. Statement 2 recasts those ideas as secretly monitoring signals, a meal, a partner, and danger. That is a paraphrase. Length alone does not decide it.'
      },
      {
        prompt: 'The notes say students dissect an informational text in order to',
        choices: [
          { id: 'a', text: 'turn the article into a haiku' },
          { id: 'b', text: 'save time, judge whether it is trustworthy, check its logic, and use it in research' },
          { id: 'c', text: 'memorize the author\'s life story and skip the claims' },
          { id: 'd', text: 'remove every heading so the page looks simpler' }
        ],
        answer: 'b',
        hint: 'The slide asks "Why do we do it?" and then "What will we do with this information?" Combine those two answers. One of them mentions time. The others mention trust, logic, and your own research.',
        solution: 'Informational texts can be dense, so looking at key details saves time and energy. The class then uses that look to show whether a text is trustworthy, to decide whether its logic is good or bad, and to bring the information into research.'
      },
      {
        prompt: 'The notes describe "a visual representation of data or numbers (like a bar graph or pie chart)." What is that feature for?',
        choices: [
          { id: 'a', text: 'To name the whole book or article' },
          { id: 'b', text: 'To give an actor a stage direction' },
          { id: 'c', text: 'To help a reader compare information quickly' },
          { id: 'd', text: 'To prove that every number in the text is current' }
        ],
        answer: 'c',
        hint: 'Read the description that mentions a bar graph or pie chart all the way to the end. It says what the visual helps a reader do.',
        solution: 'A chart or graph is a visual of data or numbers, such as a bar graph or pie chart, used to help compare information quickly. The name of the whole text is the title. A chart does not, by itself, prove the numbers are up to date. Currency is a separate test.'
      },
      {
        prompt: 'On the CRAAP test, Currency asks you to check',
        choices: [
          { id: 'a', text: 'whether the author is qualified and what the URL ending suggests' },
          { id: 'b', text: 'whether the source is timely for your topic' },
          { id: 'c', text: 'whether the information can be fact-checked in other sources' },
          { id: 'd', text: 'whether the piece is fact, opinion, or propaganda' }
        ],
        answer: 'b',
        hint: 'Each letter has its own question. This letter is about time: when the source was published, whether it is updated, and whether your topic needs recent information.',
        solution: 'Currency is the timeliness of the source. Authority asks who created it and what a URL such as .gov suggests. Accuracy asks whether the information can be checked. Purpose asks whether it is fact, opinion, or propaganda.'
      },
      {
        prompt: 'The Authority notes match URL endings to kinds of sources. A .gov address points to',
        choices: [
          { id: 'a', text: 'a commercial site' },
          { id: 'b', text: 'an educational institution' },
          { id: 'c', text: 'a government source' },
          { id: 'd', text: 'a non-profit organization' }
        ],
        answer: 'c',
        hint: 'The slide gives four endings and four kinds of organizations. Match the ending letter by letter. One ending is the abbreviation people use for government.',
        solution: 'The notes say .com is commercial, .edu is an educational institution, .gov is government, and .org is a non-profit. A .gov address is the government one. The ending is a clue about authority, not a full CRAAP decision by itself.'
      },
      {
        prompt: 'The Wikipedia trick says a site may not tell you it is unreliable. For the two pediatrics groups, what are you supposed to find out?',
        choices: [
          { id: 'a', text: 'Only which group has the longer name' },
          { id: 'b', text: 'When it was founded, how many members it has, what its budget is, and what its mission is' },
          { id: 'c', text: 'Whether the page uses bold words' },
          { id: 'd', text: 'Which group would make a better haiku' }
        ],
        answer: 'b',
        hint: 'The slide says you sometimes have to look beyond the source. It then lists the questions to ask about each organization. Those questions are about history, size, money, and purpose.',
        solution: 'The Wikipedia trick is a way to look past the site itself. For the American College of Pediatricians and the American Academy of Pediatrics, the notes ask when the organization was founded, how many members it has, what its annual budget is, and what its focus or mission is. The name length and the font do not answer whether it is a credible source for children\'s medicine.'
      }
    ]
  },
  {
    id: 'rla-research-project',
    date: '2026-11-30',
    week: 'Weeks of Nov 16 and Nov 30',
    title: 'Research Project',
    blurb: 'One quiz for the research weeks: refine the question, then plan the research, the essay, and the presentation.',
    links: [
      {
        kind: 'slides',
        title: '11/16 Research Question Refinement',
        href: 'https://docs.google.com/presentation/d/1MApceOORwZ86T0r9l8dglfzyOPJ7iHOpb8s90gIPhFY/edit'
      },
      {
        kind: 'slides',
        title: '11/30 Research Assignment Instruction Slides',
        href: 'https://docs.google.com/presentation/d/1jtkUTI4wI6NZpgfjuT7iLrErOunwvRgXcIX1w4WO-nM/edit'
      },
      {
        kind: 'doc',
        title: 'Research Project Instructions',
        href: 'https://docs.google.com/document/d/1Dyol1uWck6pRUOQ_e8Jum9QyhVGOR34UIs8JA5r9w1U/edit'
      }
    ],
    questions: [
      {
        prompt: 'The vocabulary word chutzpah means',
        choices: [
          { id: 'a', text: 'a question that can be answered yes or no' },
          { id: 'b', text: 'supreme confidence and motivation' },
          { id: 'c', text: 'a supporting fact under a main idea' },
          { id: 'd', text: 'a slide filled with a long block of text' }
        ],
        answer: 'b',
        hint: 'This week\'s vocabulary card is a single definition about the attitude you bring to the work. It is not a part of the essay and not a test you apply to a question.',
        solution: 'Chutzpah means supreme confidence and motivation. A yes-or-no question is something the research-question checklist says to fix. Supporting facts and crowded slides come from the later assignment notes, not from this definition.'
      },
      {
        prompt: 'A research question passes the checklist when it',
        choices: [
          { id: 'a', text: 'can be answered yes or no in one word' },
          { id: 'b', text: 'covers as many topics as possible and does not need sources' },
          { id: 'c', text: 'focuses on one topic, can be answered in about 2–3 weeks, is not a yes-or-no question, and has sources that can answer it' },
          { id: 'd', text: 'is a fact copied from a word web, with no question mark' }
        ],
        answer: 'c',
        hint: 'The checklist has four tests. One of them is a warning: if the question can be answered yes or no, it needs to be fixed. Another test gives the project a time limit of a few weeks.',
        solution: 'The question should focus on one topic, be answerable within the 2–3 week timeline, and have sources that can answer it. If it can be answered yes or no, the notes say to fix it. A bare fact is not yet a question, and a question with no sources fails the last test.'
      },
      {
        excerpt: 'Otter facts from the word web:\nBiggest otters in the world\nComplex social sounds\nHunt in large packs to herd fish into shallows',
        prompt: 'Which question best uses those facts and the question frames from the slides?',
        choices: [
          { id: 'a', text: 'Are otters big?' },
          { id: 'b', text: 'How does hunting in packs help otters survive in their habitat?' },
          { id: 'c', text: 'Otters hunt in large packs to herd fish into shallows.' },
          { id: 'd', text: 'What is an otter, and also what is a falcon, and also what is a toucan?' }
        ],
        answer: 'b',
        hint: 'The frames start with "How" or "Why" and connect one fact to survival, food, or protection. A statement of a fact is not yet a question. A yes-or-no question is one the checklist says to fix.',
        solution: '"How does hunting in packs help otters survive in their habitat?" uses one otter fact and a frame from the slides: "How does ___ help the ___ survive in its habitat?" "Are otters big?" can be answered yes or no. The middle choice is still a fact, not a question. The last choice splits into several topics.'
      },
      {
        prompt: 'After you put an animal in the center of the word web and record at least five facts, the next step is to',
        choices: [
          { id: 'a', text: 'turn one fact into a research question' },
          { id: 'b', text: 'copy one fact as the last paragraph of the essay' },
          { id: 'c', text: 'answer the fact with yes or no' },
          { id: 'd', text: 'use the fact as a slide that has no point' }
        ],
        answer: 'a',
        hint: 'The word-web directions tell you to collect characteristics or facts first. Then they tell you to change the job of one of those facts. Check what that new job is.',
        solution: 'You pick one fact and turn it into a question, using the frames on the slides if you need help. The essay and the slides come later. A yes-or-no answer is the kind of question the checklist says to repair.'
      },
      {
        prompt: 'The research assignment is graded on three parts. They are',
        choices: [
          { id: 'a', text: 'the haiku, the sonnet, and the drama scene' },
          { id: 'b', text: 'the daily prompt, the poem stations, and the audience' },
          { id: 'c', text: 'the research, the essay, and the presentation' },
          { id: 'd', text: 'the title, the caption, and the chart' }
        ],
        answer: 'c',
        hint: 'The instruction doc says there are three distinct parts. The biggest one is collecting information. The other two turn that information into writing and then into something people can watch.',
        solution: 'The three graded parts are the research, the essay, and the presentation. Poem forms and text-feature names belong to earlier weeks. The slides also name these three parts: finding reliable sources, organizing an essay, and presenting the research.'
      },
      {
        prompt: 'For each source, the graphic organizer asks you to record',
        choices: [
          { id: 'a', text: 'the title, the author, the main idea, and statistics' },
          { id: 'b', text: 'only the color of the website' },
          { id: 'c', text: 'the rhyme scheme of the article' },
          { id: 'd', text: 'your opinion in place of the author\'s point' }
        ],
        answer: 'a',
        hint: 'The research section lists the fields in the packet. One field is the name of the source, one is who wrote it, one is the point, and one is a number-based kind of detail.',
        solution: 'The organizer includes the title, the author, the main idea, and statistics. Recording those for each source is how the notes say to earn the research points. The color of a site and a rhyme scheme are not the required fields.'
      },
      {
        prompt: 'In the source notes, supporting details are',
        choices: [
          { id: 'a', text: 'the same thing as the main idea' },
          { id: 'b', text: 'facts the author uses to support the main idea' },
          { id: 'c', text: 'the introduction slide of your presentation' },
          { id: 'd', text: 'questions that can be answered yes or no' }
        ],
        answer: 'b',
        hint: 'The slides split a source into two parts. One is what the source is about or the position it argues. The other is the evidence underneath that point.',
        solution: 'The main idea is the main thing the source is talking about. Supporting details are the facts the author uses to support that idea. They are not the introduction slide, and they are not yes-or-no questions.'
      },
      {
        excerpt: 'Example from the instructions:\nIntroductory paragraph: Topic = falcons\nParagraph 1: Where do falcons live?\nParagraph 2: How do falcons hunt for their food?\nParagraph 3: Why do falcons have such big eyes?\nConclusion: Falcons are pretty cool.',
        prompt: 'What does that falcon plan show about the essay?',
        choices: [
          { id: 'a', text: 'Every paragraph should introduce a brand-new animal.' },
          { id: 'b', text: 'The introduction sets up one topic, the middle paragraphs answer specific questions, and the conclusion wraps the essay up.' },
          { id: 'c', text: 'The conclusion should ask a yes-or-no question.' },
          { id: 'd', text: 'The essay should be a poem with one line per fact.' }
        ],
        answer: 'b',
        hint: 'Read the jobs from top to bottom. The first piece names the topic. Each middle piece is a question about that same animal. The last piece closes. The slides describe the same shape: introduce, answer the research questions, then summarize.',
        solution: 'The introduction presents the topic. The body paragraphs each take one research question, such as where falcons live or how they hunt. The conclusion sums up. The slides say the same thing with "at least 5 paragraphs": the first introduces, the middle ones answer the questions, and the last summarizes. More paragraphs are allowed if the research needs them.'
      },
      {
        prompt: 'Your purpose as the author of this essay is',
        choices: [
          { id: 'a', text: 'to inform the reader about one topic' },
          { id: 'b', text: 'to persuade the reader to ban something at school' },
          { id: 'c', text: 'to perform a scene for an audience grade' },
          { id: 'd', text: 'to rhyme the research questions' }
        ],
        answer: 'a',
        hint: 'The instruction doc says what you are supposed to do for the reader, and it says each paragraph should highlight a specific part of one topic. It also says to focus on the ideas you are presenting.',
        solution: 'The purpose is to inform the reader about the topic. Interesting facts focused on one topic are what the notes say will earn a good grade. Grammar and organization count too, but the purpose is not a persuasive campaign, a drama performance, or a poem.'
      },
      {
        excerpt: 'Paragraph A: Toucans have large beaks that help them reach food and control their body temperature. The beak reaches fruit on thin branches. Blood flowing through the beak releases body heat, which helps the bird cool down.\n\nParagraph B: Toucans have big beaks that release body heat, and fruit grows on trees, which can have lots of leaves. Their feathers are interesting, and forests have many other birds, too.',
        prompt: 'Which paragraph is clearer, and why?',
        choices: [
          { id: 'a', text: 'Paragraph B, because a clear paragraph should jump to feathers, leaves, and other birds.' },
          { id: 'b', text: 'They are equal, because both mention beaks and fruit.' },
          { id: 'c', text: 'Paragraph A, because every sentence stays on how the beak helps the toucan reach food and cool its body.' },
          { id: 'd', text: 'Paragraph B, because it has more topics, and more topics always make a clearer main idea.' }
        ],
        answer: 'c',
        hint: 'A clear paragraph has one main idea, and the details support that idea. Cross out any sentence that leaves the beak. See which paragraph still holds together.',
        solution: 'Paragraph A keeps one main idea: the large beak helps the toucan reach food and control body temperature. The thin branches and the blood releasing heat are supporting details. Paragraph B wanders to leaves, feathers, and other birds, so the point is harder to follow. Mentioning fruit in both paragraphs does not make them equal.'
      },
      {
        prompt: 'The presentation instructions say your slideshow should',
        choices: [
          { id: 'a', text: 'paste the whole essay onto one slide' },
          { id: 'b', text: 'have at least four slides, use pictures, and avoid big blocks of text' },
          { id: 'c', text: 'use a title slide only, with no talk about the research' },
          { id: 'd', text: 'replace the essay, so the writing does not have to be done' }
        ],
        answer: 'b',
        hint: 'The doc gives a minimum number of slides and says what the audience should not have to read as a giant paragraph. One slide introduces. The others follow the essay. Pictures and a clear explanation do the rest of the job.',
        solution: 'The presentation needs at least four slides: one introduction and one slide for each essay paragraph. It should be colorful, with pictures, and it should not put big blocks of text on the screen. The essay still has to be written. The slides show the information in a way that is interesting to look at and listen to. A group is allowed only when the topics are similar and the teacher approves it.'
      }
    ]
  }
];
