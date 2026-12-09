// SAT Daily — Deep Cut prompts: roots, transitions, rhetoric, and math language.
window.SAT_DEEPCUT = (window.SAT_DEEPCUT || []).concat([

  // ───────────── Greek/Latin roots and prefixes ─────────────
  {
    id: 'root-bene',
    skill: 'craft-wic',
    prompt: 'A word built on the root BENE (good)',
    tiers: [
      ['benefit', 'beneficial'],
      ['beneficiary', 'benefactor', 'beneficially'],
      ['benevolent', 'benevolence', 'benign', 'benevolently'],
      ['beneficent', 'beneficence', 'benediction', 'benefaction'],
      ['benison', 'benignity', 'benignant', 'benefice']
    ],
    gloss: {
      beneficent: 'actively doing good; generous',
      beneficence: 'active kindness or charity',
      benediction: 'a spoken blessing',
      benefaction: 'a charitable gift or donation',
      benison: 'a blessing (an old, poetic word)',
      benignity: 'kindness; gentle good nature',
      benignant: 'kind and gracious',
      benefice: 'a church job that comes with income'
    }
  },
  {
    id: 'root-cred',
    skill: 'craft-wic',
    prompt: 'A word built on the root CRED (believe)',
    tiers: [
      ['credit', 'credible', 'incredible'],
      ['credibility', 'credential', 'discredit', 'creditor', 'creed'],
      ['credulous', 'incredulous', 'credence', 'accredit', 'accreditation', 'credo'],
      ['credulity', 'incredulity', 'creditable', 'discreditable'],
      ['miscreant', 'recreant']
    ],
    gloss: {
      credulity: 'a tendency to believe things too easily',
      incredulity: 'inability or unwillingness to believe',
      creditable: 'deserving praise, though not outstanding',
      discreditable: 'shameful; damaging to a reputation',
      miscreant: 'a wrongdoer; originally, an unbeliever',
      recreant: 'cowardly or disloyal; a traitor'
    }
  },
  {
    id: 'root-mal',
    skill: 'craft-wic',
    prompt: 'A word built on the prefix MAL (bad)',
    tiers: [
      ['malfunction', 'malware', 'malnutrition'],
      ['malicious', 'malice', 'malpractice', 'maltreat', 'malnourished', 'malformed', 'malformation'],
      ['malevolent', 'malevolence', 'malady', 'malign', 'malcontent', 'malignant', 'maladjusted', 'malodorous'],
      ['malfeasance', 'maladroit', 'malediction', 'malaise', 'malefactor'],
      ['malapropism', 'malaria', 'maleficent', 'malversation']
    ],
    gloss: {
      malfeasance: 'wrongdoing, especially by a public official',
      maladroit: 'clumsy; lacking skill',
      malediction: 'a curse',
      malaise: 'a vague feeling of unease or illness',
      malefactor: 'a person who commits crimes',
      malapropism: 'comically using the wrong similar-sounding word',
      malaria: 'disease once blamed on "bad air"',
      maleficent: 'causing harm or evil',
      malversation: 'corruption by someone in public office'
    }
  },
  {
    id: 'root-voc',
    skill: 'craft-wic',
    prompt: 'A word built on the root VOC/VOK (voice, call)',
    tiers: [
      ['vocal', 'vocabulary', 'advocate'],
      ['provoke', 'invoke', 'evoke', 'revoke', 'vocation', 'vocational', 'vocalist', 'advocacy', 'vocalize'],
      ['equivocal', 'unequivocal', 'irrevocable', 'vociferous', 'provocative', 'evocative', 'invocation', 'provocation', 'revocation', 'convocation', 'evocation'],
      ['equivocate', 'equivocation', 'vociferate', 'convoke', 'vocative', 'avocation'],
      ['vouch', 'vowel', 'vocable', 'univocal']
    ],
    gloss: {
      equivocate: 'to speak vaguely to avoid committing',
      equivocation: 'deliberately vague or misleading language',
      vociferate: 'to shout loudly; cry out',
      convoke: 'to call people together for a meeting',
      vocative: 'grammar case used to address someone directly',
      avocation: 'a hobby; not your main job',
      vouch: 'to guarantee; to back someone up',
      vowel: 'from Latin vocalis, "a voiced sound"',
      vocable: 'a word considered as a sound',
      univocal: 'having only one possible meaning'
    }
  },
  {
    id: 'root-phil',
    skill: 'craft-wic',
    prompt: 'A word built on the root PHIL (love)',
    tiers: [
      ['philosophy', 'philosopher', 'philanthropy'],
      ['philanthropist', 'bibliophile', 'philharmonic', 'anglophile', 'audiophile', 'francophile'],
      ['philanthropic', 'philosophical', 'cinephile', 'technophile', 'hemophilia'],
      ['philatelist', 'philately', 'philology', 'philander', 'oenophile', 'hydrophilic'],
      ['philter', 'philodendron', 'philomath', 'logophile', 'ailurophile']
    ],
    gloss: {
      philatelist: 'a stamp collector',
      philately: 'collecting and studying postage stamps',
      philology: 'study of language in historical texts',
      philander: 'to have many casual romances',
      oenophile: 'a wine lover or connoisseur',
      hydrophilic: 'attracted to or mixing easily with water',
      philter: 'a magic love potion',
      philodendron: 'houseplant; literally "tree-loving"',
      philomath: 'a lover of learning',
      logophile: 'a lover of words',
      ailurophile: 'a cat lover'
    }
  },
  {
    id: 'root-chron',
    skill: 'craft-wic',
    prompt: 'A word built on the root CHRON (time)',
    tiers: [
      ['chronological', 'chronic'],
      ['synchronize', 'chronicle', 'chronology', 'chronicler'],
      ['anachronism', 'chronometer', 'synchronous', 'asynchronous', 'synchronicity', 'synchrony'],
      ['anachronistic', 'diachronic', 'synchronic', 'chronograph'],
      ['isochronous', 'chronometry', 'diachrony', 'parachronism']
    ],
    gloss: {
      anachronistic: 'out of its proper time period',
      diachronic: 'studying how something changes over time',
      synchronic: 'studying one moment in time',
      chronograph: 'a watch that also works as a stopwatch',
      isochronous: 'happening at equal time intervals',
      chronometry: 'the science of measuring time precisely',
      diachrony: 'change across time, as in language',
      parachronism: 'dating an event later than it happened'
    }
  },
  {
    id: 'root-spec',
    skill: 'craft-wic',
    prompt: 'A word built on the root SPEC/SPIC (look)',
    tiers: [
      ['inspect', 'respect', 'expect', 'spectator', 'suspect', 'special', 'specific', 'spectacular'],
      ['spectacle', 'spectacles', 'prospect', 'perspective', 'inspector', 'inspection', 'specimen', 'species', 'specify', 'speculate', 'retrospect', 'spectrum', 'suspicious', 'suspicion', 'expectation', 'aspect'],
      ['introspection', 'introspective', 'conspicuous', 'circumspect', 'retrospective', 'auspicious', 'speculation', 'despicable', 'prospective'],
      ['specious', 'perspicacious', 'perspicuous', 'specter', 'spectre', 'auspices', 'perspicacity'],
      ['despise', 'frontispiece', 'haruspex', 'conspectus']
    ],
    gloss: {
      specious: 'seems true but is actually false',
      perspicacious: 'sharply perceptive; quick to understand',
      perspicuous: 'clearly expressed; easy to understand',
      specter: 'a ghost; a looming threat',
      spectre: 'a ghost; a looming threat',
      auspices: 'sponsorship, as in "under the auspices of"',
      perspicacity: 'keen insight; sharp understanding',
      despise: 'to look down on',
      frontispiece: "a picture facing a book's title page",
      haruspex: 'Roman priest who read animal entrails',
      conspectus: 'a broad overview or summary'
    }
  },
  {
    id: 'root-dict',
    skill: 'craft-wic',
    prompt: 'A word built on the root DICT (say)',
    tiers: [
      ['dictionary', 'predict', 'dictate', 'contradict'],
      ['dictator', 'dictatorship', 'verdict', 'prediction', 'predictable', 'unpredictable', 'diction', 'contradiction', 'dictation', 'dedicate', 'indicate'],
      ['edict', 'jurisdiction', 'valedictorian', 'indict', 'indictment', 'addict', 'contradictory'],
      ['interdict', 'valediction', 'valedictory', 'dictum', 'benediction', 'malediction', 'abdicate'],
      ['ditto', 'ditty']
    ],
    gloss: {
      interdict: 'an official ban or prohibition',
      valediction: 'a farewell speech or statement',
      valedictory: 'serving as a farewell',
      dictum: 'a formal saying or authoritative statement',
      benediction: 'a blessing; literally "saying well"',
      malediction: 'a curse; literally "saying badly"',
      abdicate: 'to give up a throne or duty',
      ditto: 'the same again; Italian for "said"',
      ditty: 'a short, simple song'
    }
  },
  {
    id: 'root-ambi',
    skill: 'craft-wic',
    prompt: 'A word built on the prefix AMBI (both)',
    tiers: [
      ['ambidextrous', 'ambiguous'],
      ['ambiguity', 'ambivalent', 'ambivalence', 'ambient'],
      ['ambience', 'ambiance', 'ambivert', 'ambidexterity'],
      ['ambit', 'ambition', 'ambitious', 'ambigram'],
      ['ambisinister', 'ambilateral', 'ambages']
    ],
    gloss: {
      ambit: 'the scope or range of something',
      ambition: 'Latin root: going around seeking votes',
      ambitious: 'eager to succeed; root means "going around"',
      ambigram: 'word art readable two ways',
      ambisinister: 'clumsy with both hands',
      ambilateral: 'affecting both sides',
      ambages: 'roundabout, indirect ways of speaking'
    }
  },
  {
    id: 'root-loqu',
    skill: 'craft-wic',
    prompt: 'A word built on the root LOQU (speak)',
    tiers: [
      ['eloquent', 'eloquence'],
      ['colloquial', 'ventriloquist', 'ventriloquism', 'elocution'],
      ['loquacious', 'soliloquy', 'circumlocution', 'interlocutor', 'colloquium', 'colloquialism'],
      ['grandiloquent', 'obloquy', 'magniloquent', 'loquacity', 'colloquy', 'locution'],
      ['somniloquy', 'allocution', 'prolocutor']
    ],
    gloss: {
      grandiloquent: 'pompous or overly grand in speech',
      obloquy: 'harsh public criticism; disgrace',
      magniloquent: 'using lofty, boastful language',
      loquacity: 'talkativeness',
      colloquy: 'a formal conversation or dialogue',
      locution: 'a particular phrase or way of speaking',
      somniloquy: 'talking in your sleep',
      allocution: 'a formal speech, often to a court',
      prolocutor: 'a spokesperson; chair of an assembly'
    }
  },

  // ───────────── Transitions ─────────────
  {
    id: 'trans-contrast',
    skill: 'exp-transitions',
    prompt: 'A transition word or phrase that signals CONTRAST',
    tiers: [
      ['but', 'however', 'though', 'although'],
      ['yet', 'instead', 'on the other hand', 'in contrast', 'still', 'while', 'unlike', 'even though', 'despite', 'despite this', 'in spite of'],
      ['whereas', 'nevertheless', 'nonetheless', 'conversely', 'rather', 'even so', 'on the contrary', 'then again'],
      ['notwithstanding', 'by contrast', 'that said', 'all the same', 'albeit', 'at the same time'],
      ['be that as it may', 'contrariwise', 'per contra']
    ],
    gloss: {
      notwithstanding: 'in spite of that',
      'by contrast': 'showing a clear difference',
      'that said': 'even so; despite what was said',
      'all the same': 'nevertheless; anyway',
      albeit: 'although ("small, albeit powerful")',
      'at the same time': 'yet also; even so',
      'be that as it may': 'even if that is true',
      contrariwise: 'in the opposite way',
      'per contra': 'on the other hand; on the contrary'
    }
  },
  {
    id: 'trans-addition',
    skill: 'exp-transitions',
    prompt: 'A transition word or phrase that signals ADDITION',
    tiers: [
      ['and', 'also', 'plus', 'too'],
      ['in addition', 'additionally', 'furthermore', 'moreover', 'besides', 'as well', 'as well as', 'another', 'along with', "what's more", 'what is more', 'on top of that', 'and also', 'again', 'likewise'],
      ['further', 'not only', 'not only that', 'not to mention', 'together with', 'coupled with', 'in addition to', 'beyond that', 'apart from that'],
      ['to boot', 'over and above', 'equally important', 'then too'],
      ['withal', 'into the bargain']
    ],
    gloss: {
      'to boot': 'as well; in addition',
      'over and above': 'in addition to; beyond',
      'equally important': 'adds a point of equal weight',
      'then too': 'also; in addition',
      withal: 'old word meaning besides; in addition',
      'into the bargain': 'in addition; on top of everything'
    }
  },
  {
    id: 'trans-cause',
    skill: 'exp-transitions',
    prompt: 'A transition word or phrase that signals CAUSE AND EFFECT',
    tiers: [
      ['so', 'because', 'therefore', 'since'],
      ['thus', 'as a result', 'consequently', 'hence', 'for this reason', 'due to', "that's why", 'that is why', 'as a consequence', 'which is why', 'so that', 'because of', 'because of this'],
      ['accordingly', 'for that reason', 'owing to', 'on account of', 'it follows that', 'in consequence', 'given that', 'for'],
      ['ergo', 'thereby', 'by virtue of', 'in light of this', 'inasmuch as'],
      ['whereupon', 'thereupon', 'forasmuch as', 'thence']
    ],
    gloss: {
      ergo: 'therefore (Latin)',
      thereby: 'by that means; as a result',
      'by virtue of': 'because of; by means of',
      'in light of this': 'because of this new information',
      'inasmuch as': 'since; because',
      whereupon: 'immediately after which, and because of it',
      thereupon: 'right after that; as a result',
      'forasmuch as': 'old phrase meaning since or because',
      thence: 'from that; for that reason'
    }
  },
  {
    id: 'trans-example',
    skill: 'exp-transitions',
    prompt: 'A transition word or phrase that introduces an EXAMPLE',
    tiers: [
      ['for example', 'for instance', 'such as', 'like'],
      ['e.g.', 'eg', 'including', 'specifically', 'to illustrate', 'in particular', 'namely', 'as an example', 'especially', 'particularly', 'for one', 'to show'],
      ['to demonstrate', 'as an illustration', 'consider', 'case in point', 'in this case', 'notably', 'take the case of', 'as shown by'],
      ['a case in point', 'to wit', 'by way of example', 'by way of illustration', 'as exemplified by'],
      ['viz.', 'viz', 'exempli gratia', 'inter alia']
    ],
    gloss: {
      'a case in point': 'an example that proves the point',
      'to wit': 'that is to say; namely',
      'by way of example': 'as an example',
      'by way of illustration': 'to show what is meant',
      'as exemplified by': 'as shown by this example',
      'viz.': 'namely (short for Latin videlicet)',
      viz: 'namely (short for Latin videlicet)',
      'exempli gratia': 'Latin for "for example"; shortened to e.g.',
      'inter alia': 'Latin for "among other things"'
    }
  },
  {
    id: 'trans-emphasis',
    skill: 'exp-transitions',
    prompt: 'A transition word or phrase that signals EMPHASIS',
    tiers: [
      ['indeed', 'in fact', 'really', 'especially'],
      ['certainly', 'of course', 'above all', 'clearly', 'obviously', 'definitely', 'surely', 'absolutely', 'truly', 'importantly', 'most importantly', 'particularly', 'undoubtedly', 'naturally'],
      ['in particular', 'without a doubt', 'without question', 'notably', 'significantly', 'more importantly', 'chiefly', 'even more', 'in truth'],
      ['undeniably', 'unquestionably', 'emphatically', 'first and foremost', 'needless to say', 'as a matter of fact', 'to be sure'],
      ['indubitably', 'assuredly', 'it bears repeating']
    ],
    gloss: {
      undeniably: 'in a way no one can deny',
      unquestionably: 'beyond any question',
      emphatically: 'forcefully, with strong emphasis',
      'first and foremost': 'most importantly, before anything else',
      'needless to say': 'obviously; it goes without saying',
      'as a matter of fact': 'actually; in fact',
      'to be sure': 'certainly; admittedly',
      indubitably: 'without any doubt at all',
      assuredly: 'certainly; with confidence',
      'it bears repeating': 'this is worth saying again'
    }
  },
  {
    id: 'trans-concession',
    skill: 'exp-transitions',
    prompt: 'A transition that signals CONCESSION (admitting a point)',
    tiers: [
      ['although', 'though', 'even though', 'despite', 'while', 'but', 'however'],
      ['granted', 'admittedly', 'of course', 'even so', 'in spite of', 'still', 'yet', 'certainly', 'true'],
      ['nevertheless', 'nonetheless', 'regardless', 'even if', 'to be sure', 'it is true that', 'that being said', 'having said that', 'to be fair', 'in fairness'],
      ['notwithstanding', 'that said', 'albeit', 'all the same', 'for all that', 'it must be admitted'],
      ['be that as it may', 'howbeit', 'granting that']
    ],
    gloss: {
      notwithstanding: 'despite that; even so',
      'that said': 'even so; despite what was just said',
      albeit: 'although ("albeit slowly")',
      'all the same': 'nevertheless; even so',
      'for all that': 'in spite of all that',
      'it must be admitted': 'openly granting a point against your side',
      'be that as it may': 'even if that is true',
      howbeit: 'old word meaning nevertheless or although',
      'granting that': 'even assuming that is true'
    }
  },
  {
    id: 'trans-similarity',
    skill: 'exp-transitions',
    prompt: 'A transition word or phrase that signals SIMILARITY or COMPARISON',
    tiers: [
      ['also', 'too', 'like', 'similarly'],
      ['likewise', 'in the same way', 'just as', 'equally', 'as well', 'in a similar way', 'similar to', 'compared to', 'compared with', 'in comparison', 'by comparison'],
      ['in the same manner', 'in the same fashion', 'in a similar fashion', 'correspondingly', 'by the same token', 'comparably', 'along the same lines', 'as with'],
      ['in like manner', 'analogously', 'in the same vein', 'by analogy', 'much as', 'so too'],
      ['mutatis mutandis', 'by parity of reasoning']
    ],
    gloss: {
      'in like manner': 'in the same way',
      analogously: 'in a comparable, parallel way',
      'in the same vein': 'in a similar style or spirit',
      'by analogy': 'by comparing to a similar case',
      'much as': 'in much the same way that',
      'so too': 'in the same way; also',
      'mutatis mutandis': 'Latin: the same, with needed changes made',
      'by parity of reasoning': 'by applying the same logic'
    }
  },
  {
    id: 'trans-sequence',
    skill: 'exp-transitions',
    prompt: 'A transition word or phrase that signals SEQUENCE or TIME',
    tiers: [
      ['first', 'then', 'next', 'after', 'before', 'finally', 'last', 'second', 'third', 'later', 'now'],
      ['afterward', 'afterwards', 'meanwhile', 'eventually', 'previously', 'lastly', 'initially', 'soon', 'at first', 'in the end', 'earlier', 'to begin with', 'at last', 'firstly', 'secondly', 'during', 'until', 'when', 'once', 'by then', 'after that'],
      ['subsequently', 'thereafter', 'simultaneously', 'ultimately', 'in the meantime', 'prior to', 'concurrently', 'beforehand', 'following this', 'to start with', 'at the same time', 'formerly', 'until then'],
      ['hitherto', 'henceforth', 'in the interim', 'forthwith', 'whereupon', 'presently'],
      ['heretofore', 'thenceforth', 'anon', 'ere long']
    ],
    gloss: {
      hitherto: 'until now; up to this point',
      henceforth: 'from now on',
      'in the interim': 'in the meantime',
      forthwith: 'immediately; without delay',
      whereupon: 'immediately after which',
      presently: 'soon; in a short while',
      heretofore: 'before now; until this time',
      thenceforth: 'from that time on',
      anon: 'soon; in a little while',
      'ere long': 'before long; soon'
    }
  },

  // ───────────── Rhetoric and reading ─────────────
  {
    id: 'rhet-claim-verb',
    skill: 'craft-tsp',
    prompt: 'Fill the blank with a verb: "The author ___ the claim."',
    tiers: [
      ['states', 'state', 'says', 'say', 'makes', 'make', 'supports', 'support', 'proves', 'prove', 'explains', 'explain', 'believes', 'believe', 'presents', 'present', 'accepts', 'accept', 'repeats', 'repeat', 'denies', 'deny', 'agrees with', 'agree with'],
      ['argues', 'argue', 'defends', 'defend', 'rejects', 'reject', 'questions', 'question', 'challenges', 'challenge', 'doubts', 'doubt', 'disputes', 'dispute', 'criticizes', 'criticize', 'emphasizes', 'emphasize', 'describes', 'describe', 'mentions', 'mention', 'attacks', 'attack', 'proposes', 'propose', 'clarifies', 'clarify', 'summarizes', 'summarize', 'contends', 'contend', 'asserts', 'assert', 'dismisses', 'dismiss', 'introduces', 'introduce', 'highlights', 'highlight', 'opposes', 'oppose', 'examines', 'examine', 'analyzes', 'analyze', 'evaluates', 'evaluate', 'restates', 'restate', 'cites', 'cite', 'explores', 'explore', 'considers', 'consider', 'disagrees with', 'disagree with'],
      ['qualifies', 'qualify', 'refutes', 'refute', 'concedes', 'concede', 'undermines', 'undermine', 'acknowledges', 'acknowledge', 'endorses', 'endorse', 'reinforces', 'reinforce', 'validates', 'validate', 'contradicts', 'contradict', 'affirms', 'affirm', 'maintains', 'maintain', 'rebuts', 'rebut', 'debunks', 'debunk', 'critiques', 'critique', 'discredits', 'discredit', 'weakens', 'weaken', 'strengthens', 'strengthen', 'justifies', 'justify', 'counters', 'counter', 'scrutinizes', 'scrutinize', 'calls into question', 'call into question', 'complicates', 'complicate', 'echoes', 'echo', 'extends', 'extend'],
      ['posits', 'posit', 'corroborates', 'corroborate', 'substantiates', 'substantiate', 'bolsters', 'bolster', 'repudiates', 'repudiate', 'buttresses', 'buttress', 'vindicates', 'vindicate', 'tempers', 'temper'],
      ['impugns', 'impugn', 'gainsays', 'gainsay', 'avers', 'aver', 'controverts', 'controvert', 'problematizes', 'problematize', 'interrogates', 'interrogate']
    ],
    gloss: {
      posits: 'put forward as a starting assumption',
      posit: 'put forward as a starting assumption',
      corroborates: 'confirm with additional evidence',
      corroborate: 'confirm with additional evidence',
      substantiates: 'back up with proof',
      substantiate: 'back up with proof',
      bolsters: 'support or strengthen',
      bolster: 'support or strengthen',
      repudiates: 'reject as false or unjust',
      repudiate: 'reject as false or unjust',
      buttresses: 'prop up with extra support',
      buttress: 'prop up with extra support',
      vindicates: 'show to be right or justified',
      vindicate: 'show to be right or justified',
      tempers: 'soften or moderate; make less extreme',
      temper: 'soften or moderate; make less extreme',
      impugns: 'attack as false or dishonest',
      impugn: 'attack as false or dishonest',
      gainsays: 'deny or contradict',
      gainsay: 'deny or contradict',
      avers: 'state firmly as true',
      aver: 'state firmly as true',
      controverts: 'argue against; dispute',
      controvert: 'argue against; dispute',
      problematizes: 'show the claim is not so simple',
      problematize: 'show the claim is not so simple',
      interrogates: 'examine critically; question deeply',
      interrogate: 'examine critically; question deeply'
    }
  },
  {
    id: 'rhet-device',
    skill: 'craft-tsp',
    prompt: 'A literary or rhetorical device',
    tiers: [
      ['simile', 'metaphor', 'personification', 'alliteration', 'imagery', 'hyperbole', 'onomatopoeia', 'irony', 'symbolism', 'symbol', 'foreshadowing', 'repetition', 'rhyme', 'flashback'],
      ['allusion', 'oxymoron', 'analogy', 'rhetorical question', 'satire', 'sarcasm', 'paradox', 'assonance', 'consonance', 'understatement', 'pun', 'dramatic irony', 'ethos', 'pathos', 'logos', 'parody', 'euphemism', 'motif', 'allegory', 'anecdote', 'idiom', 'cliffhanger', 'extended metaphor', 'diction', 'dialogue', 'characterization', 'monologue', 'rhyme scheme'],
      ['juxtaposition', 'parallelism', 'anaphora', 'apostrophe', 'antithesis', 'enjambment', 'situational irony', 'verbal irony', 'foil', 'epithet', 'refrain', 'caesura', 'in medias res', 'unreliable narrator', 'soliloquy', 'aside', 'stream of consciousness', 'meter'],
      ['synecdoche', 'metonymy', 'litotes', 'chiasmus', 'zeugma', 'asyndeton', 'polysyndeton', 'epistrophe', 'apophasis', 'hypophora', 'antimetabole', 'bathos', 'pathetic fallacy', 'kenning', 'tricolon', 'conceit'],
      ['aposiopesis', 'anadiplosis', 'epanalepsis', 'hypallage', 'prolepsis', 'catachresis', 'tmesis', 'anacoluthon', 'hendiadys', 'epizeuxis', 'polyptoton']
    ],
    gloss: {
      synecdoche: 'a part stands for the whole ("all hands")',
      metonymy: 'a related thing stands in ("the Crown")',
      litotes: 'understatement by denying the opposite ("not bad")',
      chiasmus: 'reversed parallel structure (ABBA pattern)',
      zeugma: 'one word applied to two things differently',
      asyndeton: 'leaving out conjunctions ("I came, I saw")',
      polysyndeton: 'using many conjunctions in a row',
      epistrophe: 'repeating words at the ends of clauses',
      apophasis: 'mentioning something by saying you will not',
      hypophora: 'asking a question, then answering it',
      antimetabole: 'repeating words in reversed order',
      bathos: 'a sudden comic drop from lofty to trivial',
      'pathetic fallacy': 'giving nature human feelings ("angry sky")',
      kenning: 'compound metaphor, like "whale-road" for sea',
      tricolon: 'three parallel parts ("veni, vidi, vici")',
      conceit: 'an elaborate, surprising extended metaphor',
      aposiopesis: 'breaking off mid-sentence for effect',
      anadiplosis: 'last word of one clause starts the next',
      epanalepsis: 'same word begins and ends a clause',
      hypallage: 'transferring an adjective ("a sleepless night")',
      prolepsis: 'answering an objection before it is raised',
      catachresis: 'a strained or deliberately misused metaphor',
      tmesis: 'splitting a word ("abso-freaking-lutely")',
      anacoluthon: 'a sentence that switches structure midway',
      hendiadys: 'one idea via two nouns joined by "and"',
      epizeuxis: 'rapid repetition ("never, never, never")',
      polyptoton: 'repeating a root in different forms'
    }
  },
  {
    id: 'rhet-structure',
    skill: 'craft-tsp',
    prompt: 'A word or phrase for how a passage is organized',
    tiers: [
      ['chronological', 'chronological order', 'sequence', 'sequence of events', 'sequential', 'compare and contrast', 'cause and effect', 'problem and solution', 'list', 'description', 'narrative', 'timeline', 'step by step', 'time order', 'question and answer'],
      ['problem-solution', 'problem solution', 'problem/solution', 'cause-effect', 'cause/effect', 'compare-contrast', 'compare/contrast', 'chronology', 'order of importance', 'spatial', 'spatial order', 'classification', 'definition', 'argument', 'claim and evidence', 'pros and cons', 'general to specific', 'specific to general', 'main idea and details', 'thesis and support', 'flashback', 'comparison', 'process'],
      ['point-counterpoint', 'deductive', 'inductive', 'nonlinear', 'episodic', 'claim and counterclaim', 'counterargument and rebuttal', 'circular', 'cyclical', 'emphatic order'],
      ['dialectical', 'epistolary', 'in medias res', 'frame narrative', 'frame story', 'inverted pyramid', 'climactic order'],
      ['syllogistic', 'chiastic', 'ring composition', 'rogerian']
    ],
    gloss: {
      dialectical: 'weighs opposing ideas toward a resolution',
      epistolary: 'told through letters or documents',
      'in medias res': 'begins in the middle of the action',
      'frame narrative': 'a story told within another story',
      'frame story': 'a story told within another story',
      'inverted pyramid': 'most important facts first, details after',
      'climactic order': 'builds from least to most important',
      syllogistic: 'premises leading step by step to a conclusion',
      chiastic: 'ideas presented, then revisited in reverse order',
      'ring composition': 'the ending circles back to the opening',
      rogerian: 'finds common ground before making its case'
    }
  },
  {
    id: 'rhet-purpose',
    skill: 'craft-tsp',
    prompt: 'Complete: "The main purpose of the passage is to ___."',
    tiers: [
      ['inform', 'persuade', 'entertain', 'explain', 'describe', 'teach', 'argue', 'convince', 'tell', 'show'],
      ['compare', 'contrast', 'criticize', 'analyze', 'illustrate', 'discuss', 'explore', 'introduce', 'summarize', 'narrate', 'warn', 'inspire', 'defend', 'propose', 'motivate', 'challenge', 'question', 'evaluate', 'clarify', 'demonstrate', 'recount', 'reflect', 'celebrate', 'praise', 'report', 'present', 'examine', 'encourage', 'support', 'prove', 'reveal', 'recommend', 'urge', 'outline'],
      ['critique', 'refute', 'advocate', 'highlight', 'emphasize', 'characterize', 'chronicle', 'speculate', 'rebut', 'caution', 'debunk', 'commemorate', 'satirize', 'assess', 'exemplify', 'contextualize', 'dispute', 'juxtapose', 'underscore', 'mock', 'honor', 'expose', 'condemn', 'trace', 'qualify'],
      ['elucidate', 'lament', 'extol', 'disparage', 'explicate', 'exhort', 'admonish', 'censure', 'lampoon', 'laud', 'expound', 'deride'],
      ['excoriate', 'edify', 'vindicate', 'valorize', 'adumbrate', 'eulogize', 'repudiate']
    ],
    gloss: {
      elucidate: 'to make something clear; explain',
      lament: 'to express sorrow or regret about',
      extol: 'to praise enthusiastically',
      disparage: 'to belittle; treat as unimportant',
      explicate: 'to analyze and explain in detail',
      exhort: 'to strongly urge someone to act',
      admonish: 'to warn or scold firmly',
      censure: 'to formally criticize or condemn',
      lampoon: 'to mock through satire',
      laud: 'to praise highly',
      expound: 'to explain in careful detail',
      deride: 'to mock or ridicule',
      excoriate: 'to criticize very harshly',
      edify: 'to instruct and improve someone',
      vindicate: 'to clear of blame; prove right',
      valorize: 'to give high value or status to',
      adumbrate: 'to outline or hint at',
      eulogize: 'to praise highly, especially the dead',
      repudiate: 'to reject completely'
    }
  },
  {
    id: 'rhet-evidence',
    skill: 'craft-tsp',
    prompt: 'An adjective for the quality of evidence or an argument',
    tiers: [
      ['strong', 'weak', 'good', 'bad', 'solid', 'convincing', 'believable', 'reliable', 'valid', 'logical'],
      ['persuasive', 'credible', 'sound', 'effective', 'flawed', 'unconvincing', 'supported', 'unsupported', 'biased', 'sufficient', 'insufficient', 'limited', 'reasonable', 'plausible', 'powerful', 'inconclusive', 'misleading', 'questionable', 'faulty', 'shaky', 'airtight', 'trustworthy', 'unreliable', 'invalid', 'illogical', 'well-supported', 'well supported', 'one-sided', 'relevant', 'irrelevant', 'thorough', 'adequate', 'inadequate', 'objective', 'subjective'],
      ['compelling', 'dubious', 'implausible', 'conclusive', 'robust', 'rigorous', 'anecdotal', 'circumstantial', 'substantiated', 'unsubstantiated', 'overstated', 'speculative', 'empirical', 'flimsy', 'weighty', 'unfounded', 'baseless', 'definitive', 'oversimplified', 'sweeping', 'verifiable', 'unverified', 'ironclad', 'watertight'],
      ['cogent', 'tenuous', 'specious', 'fallacious', 'irrefutable', 'spurious', 'unassailable', 'tendentious', 'facile'],
      ['incontrovertible', 'indubitable', 'unimpeachable', 'probative', 'sophistical', 'apodictic']
    ],
    gloss: {
      cogent: 'clear, logical, and convincing',
      tenuous: 'very weak or thinly supported',
      specious: 'seems right but is actually wrong',
      fallacious: 'based on faulty reasoning',
      irrefutable: 'impossible to disprove',
      spurious: 'false; not genuine or valid',
      unassailable: 'impossible to attack or question',
      tendentious: 'slanted to promote a particular viewpoint',
      facile: 'too simple; ignores real complexity',
      incontrovertible: 'so certain no one can dispute it',
      indubitable: 'impossible to doubt',
      unimpeachable: 'beyond doubt; completely reliable',
      probative: 'tending to prove something (a legal term)',
      sophistical: 'clever-sounding but deliberately misleading',
      apodictic: 'clearly and necessarily true'
    }
  },

  // ───────────── Grammar (Standard English Conventions) ─────────────
  {
    id: 'gram-subordinating',
    skill: 'sec-boundaries',
    prompt: 'A subordinating conjunction (it starts a dependent clause)',
    tiers: [
      ['because', 'although', 'if', 'when', 'since', 'while', 'though', 'unless', 'after', 'before', 'until'],
      ['even though', 'as', 'once', 'so that', 'whenever', 'wherever', 'where', 'as if', 'even if', 'than', 'that', 'whether', 'whether or not', 'as long as', 'as soon as', 'now that', 'till', 'provided', 'provided that', 'in order that', 'only if'],
      ['whereas', 'as though', 'so long as', 'given that', 'assuming that', 'supposing', 'considering', 'except that', 'in case', 'in the event that'],
      ['lest', 'inasmuch as', 'insofar as', 'albeit', 'in that', 'seeing that', 'whilst'],
      ['ere', 'forasmuch as', 'save that']
    ],
    gloss: {
      lest: 'for fear that ("lest we forget")',
      'inasmuch as': 'since; to the extent that',
      'insofar as': 'to the extent that',
      albeit: 'although ("albeit slowly")',
      'in that': 'for the reason that; because',
      'seeing that': 'since; because',
      whilst: 'British form of "while"',
      ere: 'old word for "before"',
      'forasmuch as': 'old phrase meaning "since" or "because"',
      'save that': 'except that'
    }
  },
  {
    id: 'gram-join-punct',
    skill: 'sec-boundaries',
    prompt: 'Punctuation that can correctly join two complete sentences',
    tiers: [
      ['semicolon', 'semi-colon', 'semi colon', 'period', ';', '.'],
      ['comma and', 'comma but', 'comma or', 'comma so', 'comma yet', 'comma for', 'comma nor', ', and', ', but', 'comma and conjunction', 'comma plus conjunction', 'comma + conjunction', 'comma with conjunction', 'comma and coordinating conjunction', 'comma + coordinating conjunction', 'comma + fanboys', 'comma and fanboys', 'full stop', 'question mark', 'exclamation point', 'exclamation mark', '?', '!'],
      ['semicolon however', 'semicolon + however', 'semicolon and however', '; however', 'semicolon + conjunctive adverb', 'semicolon and conjunctive adverb', 'semicolon + transition', 'semicolon and transition'],
      ['colon', ':'],
      ['dash', 'em dash', 'em-dash', '—']
    ],
    gloss: {
      colon: 'works if the second clause explains the first',
      ':': 'works if the second clause explains the first',
      dash: 'one dash can join clauses, adding emphasis',
      'em dash': 'one dash can join clauses, adding emphasis',
      'em-dash': 'one dash can join clauses, adding emphasis',
      '—': 'one dash can join clauses, adding emphasis'
    }
  },
  {
    id: 'gram-relative',
    skill: 'sec-form',
    prompt: 'A relative pronoun (it introduces a relative clause)',
    tiers: [
      ['who', 'which', 'that', 'whom'],
      ['whose', 'what', 'whoever', 'whomever', 'whichever', 'whatever', 'where', 'when', 'why'],
      ['whosoever', 'whomsoever', 'whatsoever'],
      ['whichsoever', 'whoso'],
      ['as', 'but']
    ],
    gloss: {
      whichsoever: 'old emphatic form of "whichever"',
      whoso: 'archaic "whoever" ("whoso findeth")',
      as: 'relative after "such": "such as wish to come"',
      but: 'means "who not": "none but knows it"'
    }
  },
  {
    id: 'gram-coordinating',
    skill: 'sec-boundaries',
    prompt: 'A coordinating conjunction, or a correlative pair like "x...y"',
    tiers: [
      ['and', 'but', 'or', 'so'],
      ['yet', 'nor', 'either or', 'either...or', 'either/or', 'neither nor', 'neither...nor', 'neither/nor', 'both and', 'both...and', 'both/and'],
      ['for', 'whether or', 'whether...or', 'whether/or', 'not only but also', 'not only...but also', 'not only/but also', 'not only but', 'not only...but'],
      ['rather than', 'rather...than', 'as as', 'as...as', 'not but', 'not...but'],
      ['no sooner than', 'no sooner...than', 'scarcely when', 'scarcely...when', 'hardly when', 'hardly...when', 'just as so', 'just as...so']
    ],
    gloss: {
      'rather than': 'pairs options: "rather walk than drive"',
      'rather...than': 'pairs options: "rather walk than drive"',
      'as as': 'compares equals: "as tall as"',
      'as...as': 'compares equals: "as tall as"',
      'not but': 'corrects: "not red but blue"',
      'not...but': 'corrects: "not red but blue"',
      'no sooner than': '"No sooner had I left than..."',
      'no sooner...than': '"No sooner had I left than..."',
      'scarcely when': '"Scarcely had we begun when..."',
      'scarcely...when': '"Scarcely had we begun when..."',
      'hardly when': '"Hardly had it started when..."',
      'hardly...when': '"Hardly had it started when..."',
      'just as so': '"Just as X, so Y": parallel comparison',
      'just as...so': '"Just as X, so Y": parallel comparison'
    }
  },
  {
    id: 'gram-participle',
    skill: 'sec-form',
    prompt: 'An irregular past participle (fits in "have ___")',
    tiers: [
      ['gone', 'seen', 'done', 'been', 'taken', 'eaten', 'given', 'written', 'known', 'gotten', 'got', 'made', 'said', 'had', 'found', 'brought', 'bought', 'thought', 'taught', 'caught', 'told', 'run', 'come', 'become', 'put', 'felt', 'left', 'kept', 'held', 'heard', 'sent', 'spent', 'lost', 'paid', 'won', 'sat', 'stood', 'understood', 'met', 'built', 'sold', 'cut', 'hit', 'set', 'let', 'read'],
      ['driven', 'ridden', 'broken', 'spoken', 'chosen', 'forgotten', 'fallen', 'grown', 'thrown', 'flown', 'drawn', 'shown', 'worn', 'torn', 'hidden', 'bitten', 'frozen', 'stolen', 'woken', 'beaten', 'blown', 'fed', 'led', 'meant', 'slept', 'fought', 'swept', 'dealt', 'bent', 'lent', 'dug', 'hung', 'stuck', 'struck', 'shot', 'shut', 'spread', 'burst', 'cost', 'hurt', 'quit', 'forgiven', 'mistaken', 'shaken', 'sworn', 'withdrawn', 'lit', 'learnt', 'burnt', 'dreamt', 'spilt', 'spelt', 'sped', 'shone', 'overcome', 'bet', 'broadcast', 'shed', 'split', 'cast'],
      ['begun', 'drunk', 'swum', 'rung', 'sung', 'sprung', 'shrunk', 'sunk', 'stunk', 'sought', 'laid', 'lain', 'risen', 'arisen', 'sewn', 'sown', 'mown', 'proven', 'forbidden', 'overtaken', 'undertaken', 'bled', 'fled', 'clung', 'flung', 'slung', 'spun', 'wrung', 'wept', 'crept', 'knelt', 'dwelt', 'leapt', 'wound', 'ground', 'bound', 'bred', 'slid', 'strung', 'stung', 'swung', 'swollen', 'awoken', 'misled', 'foreseen', 'withheld', 'upheld', 'thrust'],
      ['forsaken', 'stricken', 'trodden', 'woven', 'strewn', 'hewn', 'shorn', 'slain', 'smitten', 'striven', 'bidden', 'beheld', 'forgone', 'borne', 'shaven'],
      ['wrought', 'stridden', 'cloven', 'begotten', 'laden', 'graven', 'besought', 'forborne', 'thriven']
    ],
    gloss: {
      forsaken: 'from "forsake": abandoned',
      stricken: 'old form of "struck": "stricken from records"',
      trodden: 'from "tread": walked on',
      woven: 'from "weave": interlaced',
      strewn: 'from "strew": scattered',
      hewn: 'from "hew": chopped or carved',
      shorn: 'from "shear": clipped, as wool',
      slain: 'from "slay": killed',
      smitten: 'from "smite": struck; also, infatuated',
      striven: 'from "strive": tried hard',
      bidden: 'from "bid": commanded or invited',
      beheld: 'from "behold": seen',
      forgone: 'from "forgo": gone without',
      borne: 'from "bear": carried or endured',
      shaven: 'from "shave": cut close',
      wrought: 'old form from "work": made, shaped',
      stridden: 'from "stride": walked with long steps',
      cloven: 'from "cleave": split apart',
      begotten: 'from "beget": fathered; brought about',
      laden: 'from "lade": loaded down',
      graven: 'from "grave": carved, engraved',
      besought: 'from "beseech": begged urgently',
      forborne: 'from "forbear": held back from',
      thriven: 'from "thrive": flourished'
    }
  },

  // ───────────── Math language ─────────────
  {
    id: 'math-center-spread',
    skill: 'psda-1var',
    prompt: 'A measure of center or spread in statistics',
    tiers: [
      ['mean', 'median', 'mode', 'range', 'average', 'avg'],
      ['standard deviation', 'sd', 'std dev', 'stdev', 'std deviation', 'standard dev', 'interquartile range', 'inter-quartile range', 'iqr', 'arithmetic mean'],
      ['variance', 'midrange', 'mid-range', 'weighted mean', 'weighted average', 'mean absolute deviation', 'mad', 'mean deviation', 'average deviation'],
      ['geometric mean', 'harmonic mean', 'trimmed mean', 'coefficient of variation', 'median absolute deviation', 'quartile deviation', 'semi-interquartile range'],
      ['root mean square', 'quadratic mean', 'trimean', 'winsorized mean', 'interdecile range']
    ],
    gloss: {
      'geometric mean': 'nth root of the product of n values',
      'harmonic mean': 'n divided by the sum of reciprocals',
      'trimmed mean': 'mean after cutting off extreme values',
      'coefficient of variation': 'standard deviation divided by the mean',
      'median absolute deviation': 'median distance of data from the median',
      'quartile deviation': 'half the interquartile range',
      'semi-interquartile range': 'half the interquartile range',
      'root mean square': 'square root of the mean of squares',
      'quadratic mean': 'square root of the mean of squares',
      trimean: 'weighted average of the median and quartiles',
      'winsorized mean': 'mean after capping extreme values',
      'interdecile range': '90th percentile minus 10th percentile'
    }
  },
  {
    id: 'math-function-type',
    skill: 'adv-nonlinfunc',
    prompt: 'A type of function or mathematical model',
    tiers: [
      ['linear', 'quadratic', 'constant'],
      ['exponential', 'polynomial', 'cubic', 'absolute value', 'square root', 'exponential growth', 'exponential decay', 'inverse', 'nonlinear', 'proportional'],
      ['rational', 'piecewise', 'piecewise linear', 'logarithmic', 'radical', 'step', 'power', 'reciprocal', 'trigonometric', 'sine', 'cosine', 'tangent', 'even', 'odd', 'direct variation', 'inverse variation', 'periodic', 'cube root', 'one-to-one'],
      ['sinusoidal', 'logistic', 'quartic', 'quintic', 'greatest integer', 'floor', 'ceiling', 'identity', 'composite', 'monomial'],
      ['transcendental', 'hyperbolic', 'gaussian', 'algebraic']
    ],
    gloss: {
      sinusoidal: 'wave-shaped, like sine or cosine',
      logistic: 'S-shaped growth that levels off',
      quartic: 'a polynomial of degree 4',
      quintic: 'a polynomial of degree 5',
      'greatest integer': 'rounds down to an integer, like ⌊x⌋',
      floor: 'rounds down to the nearest integer',
      ceiling: 'rounds up to the nearest integer',
      identity: 'f(x) = x; output equals input',
      composite: 'one function inside another, f(g(x))',
      monomial: 'a one-term polynomial, like 3x²',
      transcendental: 'not built from polynomials (like eˣ)',
      hyperbolic: 'sinh, cosh, and relatives, built from eˣ',
      gaussian: 'the bell-curve shape, e^(−x²)',
      algebraic: 'built from polynomials and roots'
    }
  },
  {
    id: 'math-triangle',
    skill: 'geo-lines',
    prompt: 'A type of triangle',
    tiers: [
      ['right', 'right-angled', 'right angled', 'equilateral', 'isosceles', 'scalene', 'acute', 'obtuse'],
      ['equiangular', '30-60-90', '30 60 90', '45-45-90', '45 45 90', 'right isosceles', 'isosceles right', 'special right', 'acute isosceles', 'obtuse isosceles', 'acute scalene', 'obtuse scalene', 'right scalene'],
      ['oblique', 'medial', 'degenerate', 'pythagorean'],
      ['heronian', 'golden', 'orthic', 'spherical', 'pedal'],
      ['kepler', 'automedian', 'morley', 'excentral']
    ],
    gloss: {
      heronian: 'integer sides and integer area',
      golden: 'isosceles with 36°, 72°, 72° angles',
      orthic: 'joins the feet of the three altitudes',
      spherical: 'drawn on a sphere; angles exceed 180°',
      pedal: 'feet of perpendiculars from a point',
      kepler: 'right triangle with sides in geometric progression',
      automedian: 'its medians are proportional to its sides',
      morley: 'equilateral triangle formed by angle trisectors',
      excentral: "formed by a triangle's three excenters"
    }
  },
  {
    id: 'math-quadrilateral',
    skill: 'geo-lines',
    prompt: 'A type of quadrilateral',
    tiers: [
      ['square', 'rectangle', 'parallelogram', 'trapezoid', 'rhombus'],
      ['kite', 'trapezium', 'isosceles trapezoid', 'diamond', 'right trapezoid'],
      ['rhomboid', 'cyclic', 'convex', 'concave', 'oblong', 'irregular'],
      ['dart', 'arrowhead', 'deltoid', 'tangential', 'orthodiagonal'],
      ['bicentric', 'equidiagonal', 'antiparallelogram', 'harmonic']
    ],
    gloss: {
      dart: 'a concave kite, shaped like an arrowhead',
      arrowhead: 'a concave kite, shaped like an arrowhead',
      deltoid: 'another name for a kite',
      tangential: 'a circle fits inside, touching all four sides',
      orthodiagonal: 'diagonals meet at right angles',
      bicentric: 'has both an inscribed and circumscribed circle',
      equidiagonal: 'diagonals are equal in length',
      antiparallelogram: 'self-crossing; opposite sides equal in pairs',
      harmonic: 'cyclic, with equal products of opposite sides'
    }
  },
  {
    id: 'math-circle-part',
    skill: 'geo-circles',
    prompt: 'A part of a circle',
    tiers: [
      ['radius', 'diameter', 'center', 'centre', 'circumference'],
      ['arc', 'chord', 'sector', 'semicircle', 'central angle', 'tangent', 'quadrant', 'perimeter'],
      ['secant', 'inscribed angle', 'segment', 'minor arc', 'major arc', 'minor sector', 'major sector', 'tangent line', 'arc length'],
      ['point of tangency', 'intercepted arc', 'circular segment', 'tangent segment', 'secant segment'],
      ['sagitta', 'tangent-chord angle', 'tangent chord angle']
    ],
    gloss: {
      'point of tangency': 'where a tangent line touches the circle',
      'intercepted arc': 'the arc lying inside an angle',
      'circular segment': 'region between a chord and its arc',
      'tangent segment': 'tangent piece from an outside point to circle',
      'secant segment': 'secant piece from an outside point through circle',
      sagitta: "height from a chord's midpoint to the arc",
      'tangent-chord angle': 'angle formed by a tangent and a chord',
      'tangent chord angle': 'angle formed by a tangent and a chord'
    }
  },
  {
    id: 'math-pythagorean',
    skill: 'geo-trig',
    prompt: 'A Pythagorean triple (type three whole numbers: a b c)',
    tiers: [
      ['3 4 5', '30 40 50'],
      ['6 8 10', '9 12 15', '12 16 20', '15 20 25', '18 24 30', '21 28 35', '24 32 40', '27 36 45', '33 44 55', '36 48 60', '39 52 65', '5 12 13', '10 24 26'],
      ['8 15 17', '7 24 25', '15 36 39', '20 48 52', '25 60 65', '16 30 34', '24 45 51', '32 60 68', '14 48 50', '21 72 75', '28 96 100'],
      ['20 21 29', '9 40 41', '40 42 58', '60 63 87', '80 84 116', '18 80 82', '27 120 123', '36 160 164', '24 70 74', '36 105 111', '48 140 148', '56 90 106', '84 135 159', '112 180 212', '22 120 122', '33 180 183', '44 240 244', '32 126 130', '48 189 195', '64 252 260', '66 112 130', '99 168 195', '132 224 260'],
      ['12 35 37', '11 60 61', '28 45 53', '16 63 65', '33 56 65']
    ],
    gloss: {
      '20 21 29': '20² + 21² = 29²',
      '9 40 41': '9² + 40² = 41²',
      '40 42 58': '40² + 42² = 58² (2 × 20-21-29)',
      '60 63 87': '60² + 63² = 87² (3 × 20-21-29)',
      '80 84 116': '80² + 84² = 116² (4 × 20-21-29)',
      '18 80 82': '18² + 80² = 82² (2 × 9-40-41)',
      '27 120 123': '27² + 120² = 123² (3 × 9-40-41)',
      '36 160 164': '36² + 160² = 164² (4 × 9-40-41)',
      '24 70 74': '24² + 70² = 74² (2 × 12-35-37)',
      '36 105 111': '36² + 105² = 111² (3 × 12-35-37)',
      '48 140 148': '48² + 140² = 148² (4 × 12-35-37)',
      '56 90 106': '56² + 90² = 106² (2 × 28-45-53)',
      '84 135 159': '84² + 135² = 159² (3 × 28-45-53)',
      '112 180 212': '112² + 180² = 212² (4 × 28-45-53)',
      '22 120 122': '22² + 120² = 122² (2 × 11-60-61)',
      '33 180 183': '33² + 180² = 183² (3 × 11-60-61)',
      '44 240 244': '44² + 240² = 244² (4 × 11-60-61)',
      '32 126 130': '32² + 126² = 130² (2 × 16-63-65)',
      '48 189 195': '48² + 189² = 195² (3 × 16-63-65)',
      '64 252 260': '64² + 252² = 260² (4 × 16-63-65)',
      '66 112 130': '66² + 112² = 130² (2 × 33-56-65)',
      '99 168 195': '99² + 168² = 195² (3 × 33-56-65)',
      '132 224 260': '132² + 224² = 260² (4 × 33-56-65)',
      '12 35 37': '12² + 35² = 37²',
      '11 60 61': '11² + 60² = 61²',
      '28 45 53': '28² + 45² = 53²',
      '16 63 65': '16² + 63² = 65²',
      '33 56 65': '33² + 56² = 65²'
    }
  },
  {
    id: 'math-slope',
    skill: 'alg-lin2',
    prompt: 'A word describing the slope of a line',
    tiers: [
      ['positive', 'negative', 'zero', 'undefined', 'steep', 'flat', 'increasing', 'decreasing', 'horizontal', 'vertical'],
      ['rate of change', 'constant', 'rise over run', 'rise/run', 'no slope', 'gentle', 'shallow', 'uphill', 'downhill'],
      ['gradient', 'constant rate of change', 'unit rate', 'average rate of change', 'steepness', 'incline', 'grade', 'inclination'],
      ['negative reciprocal', 'opposite reciprocal', 'pitch', 'delta y over delta x', 'change in y over change in x'],
      ['derivative', 'difference quotient', 'dy/dx']
    ],
    gloss: {
      'negative reciprocal': 'perpendicular slope: flip it and change sign',
      'opposite reciprocal': 'perpendicular slope: flip it and change sign',
      pitch: 'slope of a roof, as rise per run',
      'delta y over delta x': 'change in y divided by change in x',
      'change in y over change in x': 'change in y divided by change in x',
      derivative: 'calculus: the slope at any point',
      'difference quotient': '[f(x+h) − f(x)] / h, a slope formula',
      'dy/dx': 'calculus notation for slope'
    }
  },
  {
    id: 'math-system-solutions',
    skill: 'alg-sys',
    prompt: 'A term for the number of solutions a system can have',
    tiers: [
      ['one', 'none', 'zero', 'infinite', 'no solution', 'no solutions', 'one solution', 'infinite solutions', '1', '0'],
      ['infinitely many', 'infinitely many solutions', 'infinite number', 'exactly one', 'unique', 'unique solution', 'two', '2', 'many', 'single', 'infinity', 'no real solutions'],
      ['consistent', 'inconsistent', 'exactly two'],
      ['dependent', 'independent', 'empty set', 'null set', 'coincident'],
      ['singleton', 'uncountably many', 'uncountably infinite']
    ],
    gloss: {
      dependent: 'same line twice: infinitely many solutions',
      independent: 'lines cross once: exactly one solution',
      'empty set': 'no solutions; written ∅',
      'null set': 'no solutions; written ∅',
      coincident: 'lines lie on top of each other',
      singleton: 'a solution set with exactly one element',
      'uncountably many': 'infinitely many, like the points on a line',
      'uncountably infinite': 'infinitely many, like the points on a line'
    }
  },
  {
    id: 'math-probability',
    skill: 'psda-prob',
    prompt: 'A term from probability',
    tiers: [
      ['chance', 'odds', 'likely', 'unlikely', 'random', 'outcome', 'event', 'certain', 'impossible', 'possible', 'fair', 'probable'],
      ['sample space', 'independent', 'dependent', 'experiment', 'trial', 'favorable outcome', 'complement', 'with replacement', 'without replacement', 'tree diagram', 'relative frequency', 'equally likely', 'compound event', 'simulation', 'two-way table', 'frequency', 'venn diagram', 'favorable'],
      ['conditional probability', 'mutually exclusive', 'disjoint', 'expected value', 'permutation', 'combination', 'union', 'intersection', 'theoretical probability', 'experimental probability', 'law of large numbers', 'random variable', 'distribution', 'probability distribution', 'independent events', 'addition rule', 'multiplication rule', 'factorial'],
      ['marginal probability', 'joint probability', 'bayes theorem', "bayes' theorem", 'binomial distribution', 'binomial', 'normal distribution', 'collectively exhaustive', 'bernoulli trial'],
      ['stochastic', "gambler's fallacy", 'gamblers fallacy', 'markov chain', 'monte carlo', 'equiprobable', 'martingale', 'prior probability', 'posterior probability']
    ],
    gloss: {
      'marginal probability': 'chance of one event, ignoring the others',
      'joint probability': 'chance that two events both happen',
      'bayes theorem': 'updates a probability using new evidence',
      "bayes' theorem": 'updates a probability using new evidence',
      'binomial distribution': 'counts successes in repeated yes/no trials',
      binomial: 'about repeated trials with two outcomes',
      'normal distribution': 'symmetric, bell-shaped curve',
      'collectively exhaustive': 'events that together cover every outcome',
      'bernoulli trial': 'one trial with exactly two outcomes',
      stochastic: 'random; governed by probability',
      "gambler's fallacy": 'thinking past results change future odds',
      'gamblers fallacy': 'thinking past results change future odds',
      'markov chain': 'next state depends only on the current one',
      'monte carlo': 'estimating answers with many random simulations',
      equiprobable: 'having equal probability',
      martingale: 'a fair game: expected future equals present',
      'prior probability': 'probability before seeing new evidence',
      'posterior probability': 'probability updated after seeing evidence'
    }
  },
  {
    id: 'math-study-design',
    skill: 'psda-claims',
    prompt: 'A term from study design or sampling',
    tiers: [
      ['survey', 'sample', 'population', 'experiment', 'random', 'bias', 'poll', 'data'],
      ['random sample', 'random sampling', 'random selection', 'random assignment', 'control group', 'treatment group', 'experimental group', 'sample size', 'census', 'observational study', 'margin of error', 'biased', 'placebo', 'representative', 'treatment', 'questionnaire', 'variable', 'control', 'randomized', 'participant', 'sample survey'],
      ['confidence interval', 'confidence level', 'sampling bias', 'selection bias', 'convenience sample', 'voluntary response', 'voluntary response sample', 'voluntary response bias', 'response rate', 'randomized controlled trial', 'rct', 'single-blind', 'parameter', 'statistic', 'simple random sample', 'stratified sample', 'cluster sample', 'systematic sample', 'blinding', 'double-blind', 'double blind', 'confounding variable', 'nonresponse bias', 'response bias', 'undercoverage', 'randomization', 'controlled experiment', 'generalize', 'generalization', 'causation', 'correlation', 'inference', 'statistically significant', 'independent variable', 'dependent variable'],
      ['confounding', 'lurking variable', 'blocking', 'placebo effect', 'replication', 'sampling frame', 'matched pairs', 'statistical significance', 'external validity', 'internal validity', 'stratified random sample'],
      ['hawthorne effect', 'snowball sampling', 'quota sampling', 'randomized block design', 'quasi-experiment', "simpson's paradox", 'simpsons paradox', 'ecological fallacy']
    ],
    gloss: {
      confounding: 'a hidden factor muddles cause and effect',
      'lurking variable': 'hidden factor affecting both studied variables',
      blocking: 'grouping similar subjects before random assignment',
      'placebo effect': 'improvement just from believing you are treated',
      replication: 'repeating a study to confirm results',
      'sampling frame': 'the list a sample is drawn from',
      'matched pairs': 'pairing similar subjects, one per treatment',
      'statistical significance': 'result unlikely to be due to chance',
      'external validity': 'results generalize beyond the study',
      'internal validity': 'design truly supports the cause-and-effect claim',
      'stratified random sample': 'random picks from each subgroup',
      'hawthorne effect': 'people act differently because they are observed',
      'snowball sampling': 'subjects recruit other subjects',
      'quota sampling': 'filling set numbers per group, not randomly',
      'randomized block design': 'random assignment within groups of similar subjects',
      'quasi-experiment': 'comparing groups without random assignment',
      "simpson's paradox": 'a trend reverses when groups are combined',
      'simpsons paradox': 'a trend reverses when groups are combined',
      'ecological fallacy': 'wrongly applying group data to individuals'
    }
  },
  {
    id: 'math-quadratic-graph',
    skill: 'adv-nonlinfunc',
    prompt: 'A part or feature of the graph of a quadratic',
    tiers: [
      ['vertex', 'curve', 'parabola', 'maximum', 'minimum', 'max', 'min'],
      ['axis of symmetry', 'root', 'zero', 'x-intercept', 'x intercept', 'y-intercept', 'y intercept', 'intercept', 'solution', 'turning point', 'line of symmetry', 'symmetry', 'axis', 'opens up', 'opens down', 'domain', 'range'],
      ['concave up', 'concave down', 'end behavior', 'minimum value', 'maximum value', 'minimum point', 'maximum point', 'real root', 'increasing interval', 'decreasing interval'],
      ['focus', 'directrix', 'extremum', 'double root', 'repeated root', 'concavity'],
      ['latus rectum', 'focal length', 'focal chord', 'eccentricity']
    ],
    gloss: {
      focus: 'fixed point that, with the directrix, defines it',
      directrix: 'the fixed line paired with the focus',
      extremum: 'a maximum or minimum point',
      'double root': 'graph just touches the x-axis there',
      'repeated root': 'graph just touches the x-axis there',
      concavity: 'which way it opens: up or down',
      'latus rectum': 'chord through the focus, parallel to directrix',
      'focal length': 'distance from the vertex to the focus',
      'focal chord': 'any chord passing through the focus',
      eccentricity: 'a shape measure; equals 1 for parabolas'
    }
  },
  {
    id: 'math-exponent-radical',
    skill: 'adv-equiv',
    prompt: 'A term used with expressions like x³ or √x',
    tiers: [
      ['power', 'base', 'exponent', 'square root', 'root', 'squared', 'cubed', 'square', 'cube'],
      ['radical', 'coefficient', 'reciprocal', 'cube root', 'product rule', 'quotient rule', 'power rule', 'negative exponent', 'zero exponent', 'perfect square', 'nth root', 'fourth root', 'power of a power', 'power of a product', 'power of a quotient', 'radical sign'],
      ['radicand', 'rational exponent', 'fractional exponent', 'index', 'conjugate', 'rationalize', 'rationalizing the denominator', 'perfect cube', 'like radicals', 'scientific notation', 'exponentiation', 'irrational'],
      ['principal root', 'principal square root', 'extraneous solution', 'extraneous root', 'logarithm', 'simplest radical form'],
      ['surd', 'vinculum']
    ],
    gloss: {
      'principal root': 'the nonnegative root of a number',
      'principal square root': 'nonnegative square root, so √9 = 3',
      'extraneous solution': 'fake answer created by squaring both sides',
      'extraneous root': 'fake answer created by squaring both sides',
      logarithm: 'the exponent needed to reach a number',
      'simplest radical form': 'no perfect-square factors left under the root',
      surd: 'an irrational root, like √2',
      vinculum: "the bar drawn over a radical's contents"
    }
  }
]);
