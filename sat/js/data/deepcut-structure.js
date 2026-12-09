// SAT Daily — Deep Cut prompts: roots, transitions, rhetoric, and math language.
window.SAT_DEEPCUT = (window.SAT_DEEPCUT || []).concat([

  // ───────────── Greek/Latin roots and prefixes ─────────────
  {
    id: 'root-bene',
    skill: 'craft-wic',
    prompt: 'A word built on the root BENE (good)',
    tiers: [
      ['benefit', 'beneficial'],
      ['beneficiary', 'benefactor', 'benefactress'],
      ['benefaction', 'benignity', 'benignant', 'benison', 'benefice'],
      ['benevolent', 'benevolence', 'benign'],
      ['beneficent', 'benediction', 'beneficence']
    ],
    gloss: {
      benevolent: 'kind and well-meaning toward others',
      benevolence: 'kindness; goodwill toward others',
      benign: 'gentle and kindly; harmless',
      beneficent: 'actively doing good; generous',
      benediction: 'a spoken blessing',
      beneficence: 'active kindness or charity'
    }
  },
  {
    id: 'root-cred',
    skill: 'craft-wic',
    prompt: 'A word built on the root CRED (believe)',
    tiers: [
      ['credit', 'credible', 'incredible', 'incredibly'],
      ['credibility', 'credential', 'discredit', 'creditor', 'creed', 'credibly', 'creditworthy'],
      ['accredit', 'accreditation', 'credo', 'discreditable', 'recreant'],
      ['incredulous', 'incredulity', 'creditable', 'miscreant'],
      ['credulous', 'credence', 'credulity']
    ],
    gloss: {
      incredulous: 'unwilling or unable to believe',
      incredulity: 'disbelief; refusal to believe',
      creditable: 'deserving praise, though not outstanding',
      miscreant: 'a wrongdoer; originally, an unbeliever',
      credulous: 'too ready to believe; gullible',
      credence: 'belief or acceptance as true',
      credulity: 'a tendency to believe things too easily'
    }
  },
  {
    id: 'root-mal',
    skill: 'craft-wic',
    prompt: 'A word built on the prefix MAL (bad)',
    tiers: [
      ['malfunction', 'malware', 'malnutrition'],
      ['malicious', 'malice', 'malpractice', 'maltreat', 'maltreatment', 'malnourished', 'malformed', 'malformation'],
      ['malignant', 'malignancy', 'maleficent', 'malaria', 'malodorous', 'maladjusted', 'maladaptive', 'malapropism', 'malversation', 'dismal'],
      ['malady', 'malcontent', 'maladroit', 'malfeasance', 'malefactor', 'malediction'],
      ['malevolent', 'malign', 'malaise', 'malevolence']
    ],
    gloss: {
      malady: 'an illness or ongoing problem',
      malcontent: 'a chronically dissatisfied person',
      maladroit: 'clumsy; lacking skill',
      malfeasance: 'wrongdoing, especially by a public official',
      malefactor: 'a wrongdoer; opposite of benefactor',
      malediction: 'a curse; opposite of benediction',
      malevolent: 'wishing harm to others',
      malign: 'to slander; or, evil and harmful',
      malaise: 'a vague feeling of unease or illness',
      malevolence: 'the wish to harm others'
    }
  },
  {
    id: 'root-voc',
    skill: 'craft-wic',
    prompt: 'A word built on the root VOC/VOK (voice, call)',
    tiers: [
      ['vocal', 'vocabulary', 'vocab', 'advocate'],
      ['provoke', 'invoke', 'evoke', 'revoke', 'vocation', 'vocational', 'vocalist', 'advocacy', 'vocalize', 'vocalization'],
      ['provocative', 'invocation', 'provocation', 'revocation', 'convocation', 'evocation', 'convoke', 'vociferate', 'vocative', 'revocable', 'vouch', 'vowel', 'vocable', 'univocal'],
      ['evocative', 'irrevocable', 'avocation', 'equivocation'],
      ['equivocal', 'vociferous', 'unequivocal', 'equivocate']
    ],
    gloss: {
      evocative: 'bringing strong images or feelings to mind',
      irrevocable: 'impossible to undo or take back',
      avocation: 'a hobby; not your main job',
      equivocation: 'deliberately vague or misleading language',
      equivocal: 'ambiguous; open to more than one meaning',
      vociferous: 'loud and forceful in expressing opinions',
      unequivocal: 'completely clear; leaving no doubt',
      equivocate: 'to speak vaguely to avoid committing'
    }
  },
  {
    id: 'root-phil',
    skill: 'craft-wic',
    prompt: 'A word built on the root PHIL (love)',
    tiers: [
      ['philosophy', 'philosopher', 'philanthropy'],
      ['philanthropist', 'philharmonic', 'philosophize', 'anglophile', 'audiophile', 'francophile', 'philadelphia'],
      ['philanthropic', 'philosophical', 'cinephile', 'technophile', 'hemophilia', 'hemophiliac', 'philatelist', 'philately', 'philology', 'philander', 'oenophile', 'philter', 'philodendron', 'philomath', 'logophile', 'ailurophile'],
      ['bibliophile', 'thermophile'],
      ['hydrophilic', 'extremophile']
    ],
    gloss: {
      bibliophile: 'a lover and collector of books',
      thermophile: 'an organism that thrives in high heat',
      hydrophilic: 'attracted to or mixing easily with water',
      extremophile: 'organism that thrives in extreme environments'
    }
  },
  {
    id: 'root-chron',
    skill: 'craft-wic',
    prompt: 'A word built on the root CHRON (time)',
    tiers: [
      ['chronological', 'chronic'],
      ['synchronize', 'sync', 'synchronization', 'chronicle', 'chronology', 'chronicler'],
      ['chronometer', 'chronograph', 'synchronicity', 'synchrony', 'diachronic', 'synchronic', 'isochronous', 'chronometry', 'diachrony', 'parachronism', 'chronobiology'],
      ['synchronous', 'asynchronous'],
      ['anachronism', 'anachronistic']
    ],
    gloss: {
      synchronous: 'happening at the same time',
      asynchronous: 'not happening at the same time',
      anachronism: 'something placed in the wrong time period',
      anachronistic: 'out of its proper time period'
    }
  },
  {
    id: 'root-spec',
    skill: 'craft-wic',
    prompt: 'A word built on the root SPEC/SPIC (look)',
    tiers: [
      ['inspect', 'respect', 'expect', 'spectator', 'suspect', 'special', 'specific', 'spectacular'],
      ['spectacle', 'spectacles', 'prospect', 'perspective', 'inspector', 'inspection', 'specimen', 'species', 'specify', 'speculate', 'retrospect', 'spectrum', 'suspicious', 'suspicion', 'expectation', 'aspect', 'despise', 'respectful', 'disrespect', 'respective', 'specialist', 'specialize', 'specification', 'spectate', 'specs', 'spectral', 'expectant'],
      ['retrospective', 'speculation', 'speculative', 'despicable', 'prospective', 'irrespective', 'frontispiece', 'haruspex', 'conspectus'],
      ['conspicuous', 'inconspicuous', 'auspicious', 'inauspicious', 'introspection', 'introspective', 'specter', 'spectre', 'auspices'],
      ['perspicacious', 'circumspect', 'specious', 'perspicuous', 'perspicacity', 'circumspection']
    ],
    gloss: {
      conspicuous: 'standing out; easy to notice',
      inconspicuous: 'not easily noticed; blending in',
      auspicious: 'promising; suggesting future success',
      inauspicious: 'unpromising; suggesting a bad outcome',
      introspection: 'examining your own thoughts and feelings',
      introspective: 'inclined to examine your own thoughts',
      specter: 'a ghost; a looming threat',
      spectre: 'a ghost; a looming threat',
      auspices: 'sponsorship, as in "under the auspices of"',
      perspicacious: 'sharply perceptive; quick to understand',
      circumspect: 'cautious; careful to consider consequences',
      specious: 'seems true but is actually false',
      perspicuous: 'clearly expressed; easy to understand',
      perspicacity: 'keen insight; sharp understanding',
      circumspection: 'caution; careful thought about consequences'
    }
  },
  {
    id: 'root-dict',
    skill: 'craft-wic',
    prompt: 'A word built on the root DICT (say)',
    tiers: [
      ['dictionary', 'predict', 'dictate', 'contradict'],
      ['dictator', 'dictatorship', 'verdict', 'prediction', 'predictable', 'unpredictable', 'contradiction', 'dictation', 'dedicate', 'indicate', 'indicator', 'dictaphone', 'ditto', 'ditty'],
      ['jurisdiction', 'valedictorian', 'addict', 'addiction', 'contradictory', 'predicament', 'predicate', 'valedictory', 'interdiction'],
      ['diction', 'indict', 'indictment', 'dictatorial', 'interdict', 'valediction', 'vindicate'],
      ['edict', 'abdicate', 'benediction', 'malediction', 'dictum']
    ],
    gloss: {
      diction: 'word choice; manner of speaking',
      indict: 'to formally charge with a crime',
      indictment: 'a formal charge; a damning criticism',
      dictatorial: 'bossy and domineering',
      interdict: 'to forbid officially; a ban',
      valediction: 'a farewell speech or statement',
      vindicate: 'to clear of blame; prove right',
      edict: 'an official order issued by an authority',
      abdicate: 'to give up a throne or duty',
      benediction: 'a blessing; literally "saying well"',
      malediction: 'a curse; literally "saying badly"',
      dictum: 'a formal, authoritative statement or saying'
    }
  },
  {
    id: 'root-ambi',
    skill: 'craft-wic',
    prompt: 'A word built on the prefix AMBI (both)',
    tiers: [
      ['ambidextrous', 'ambiguous'],
      ['ambiguity', 'ambient', 'ambition', 'ambitious'],
      ['ambience', 'ambiance', 'ambivert', 'ambiversion', 'ambidexterity', 'ambigram', 'ambisinister', 'ambilateral', 'ambages'],
      ['unambiguous', 'disambiguate', 'ambit'],
      ['ambivalent', 'ambivalence']
    ],
    gloss: {
      unambiguous: 'clear; having only one possible meaning',
      disambiguate: 'to remove ambiguity; make the meaning clear',
      ambit: 'the scope or range of something',
      ambivalent: 'having mixed feelings; torn between options',
      ambivalence: 'mixed or conflicting feelings'
    }
  },
  {
    id: 'root-loqu',
    skill: 'craft-wic',
    prompt: 'A word built on the root LOQU (speak)',
    tiers: [
      ['eloquent', 'eloquence'],
      ['colloquial', 'ventriloquist', 'ventriloquism', 'elocution', 'ineloquent'],
      ['colloquialism', 'colloquium', 'colloquy', 'locution', 'magniloquent', 'obloquy', 'somniloquy', 'allocution', 'prolocutor', 'interlocution'],
      ['grandiloquent', 'loquacity', 'soliloquy'],
      ['loquacious', 'circumlocution', 'interlocutor', 'circumlocutory']
    ],
    gloss: {
      grandiloquent: 'pompous or overly grand in speech',
      loquacity: 'talkativeness',
      soliloquy: 'a character speaking thoughts aloud, alone',
      loquacious: 'very talkative',
      circumlocution: 'roundabout, wordy way of saying something',
      interlocutor: 'a person taking part in a conversation',
      circumlocutory: 'roundabout and wordy'
    }
  },

  // ───────────── Transitions ─────────────
  {
    id: 'trans-contrast',
    skill: 'exp-transitions',
    prompt: 'A transition word or phrase that signals CONTRAST',
    tiers: [
      ['but', 'however', 'though', 'although'],
      ['yet', 'instead', 'on the other hand', 'in contrast', 'by contrast', 'still', 'while', 'whilst', 'unlike', 'even though', 'despite', 'despite this', 'in spite of', 'in spite of this', 'and yet', 'rather than', 'alternatively', 'otherwise', 'meanwhile', 'regardless', 'in comparison', 'contrary to', 'on the flip side', 'contrastingly'],
      ['rather', 'then again', 'that said', 'that being said', 'having said that', 'all the same', 'at the same time', 'be that as it may', 'contrariwise', 'per contra'],
      ['nevertheless', 'nonetheless', 'whereas', 'even so', 'notwithstanding', 'albeit'],
      ['conversely', 'on the contrary']
    ],
    gloss: {
      nevertheless: 'in spite of that; even so',
      nonetheless: 'in spite of that; even so',
      whereas: 'while on the other hand',
      'even so': 'despite that; nevertheless',
      notwithstanding: 'in spite of that',
      albeit: 'although ("small, albeit powerful")',
      conversely: 'introduces the reverse of the previous idea',
      'on the contrary': 'rejects the previous statement as untrue'
    }
  },
  {
    id: 'trans-addition',
    skill: 'exp-transitions',
    prompt: 'A transition word or phrase that signals ADDITION',
    tiers: [
      ['and', 'also', 'plus', 'too', 'next', 'then', 'first', 'finally'],
      ['in addition', 'additionally', 'besides', 'as well', 'as well as', 'another', 'along with', 'alongside', 'on top of that', 'and also', 'again', 'likewise', 'similarly', 'equally', 'indeed', 'in fact', 'secondly'],
      ['not only', 'not only that', 'not to mention', 'together with', 'coupled with', 'in addition to', 'beyond that', 'apart from that', 'to boot', 'over and above', 'then too', 'withal', 'into the bargain'],
      ['further', 'equally important', "what's more", 'what is more'],
      ['moreover', 'furthermore']
    ],
    gloss: {
      further: 'in addition; to a greater degree',
      'equally important': 'adds a point of equal weight',
      "what's more": 'adds an even stronger point',
      'what is more': 'adds an even stronger point',
      moreover: 'adds a further, often stronger, point',
      furthermore: 'in addition; adds another supporting point'
    }
  },
  {
    id: 'trans-cause',
    skill: 'exp-transitions',
    prompt: 'A transition word or phrase that signals CAUSE AND EFFECT',
    tiers: [
      ['so', 'because', 'therefore', 'since'],
      ['thus', 'as a result', 'as a result of', 'consequently', 'for this reason', 'due to', "that's why", 'that is why', 'as a consequence', 'which is why', 'which means', 'so that', 'because of', 'because of this', 'leads to', 'results in'],
      ['for that reason', 'owing to', 'on account of', 'in consequence', 'given that', 'for', 'as', 'as such', 'in light of', 'in light of this', 'by virtue of', 'ergo', 'inasmuch as', 'whereupon', 'thereupon', 'forasmuch as', 'thence'],
      ['hence', 'it follows that', 'in turn'],
      ['accordingly', 'thereby']
    ],
    gloss: {
      hence: 'for this reason; as a result',
      'it follows that': 'introduces a logical conclusion',
      'in turn': 'as the next link in a chain',
      accordingly: 'as a result; in a fitting way',
      thereby: 'by that means; as a result'
    }
  },
  {
    id: 'trans-example',
    skill: 'exp-transitions',
    prompt: 'A transition word or phrase that introduces an EXAMPLE',
    tiers: [
      ['for example', 'for instance', 'such as', 'like'],
      ['e.g.', 'eg', 'including', 'to illustrate', 'as an example', 'especially', 'particularly', 'for one', 'to show', 'take', 'in the case of', 'as seen in'],
      ['to demonstrate', 'as demonstrated by', 'as an illustration', 'illustrated by', 'as evidenced by', 'consider', 'in this case', 'take the case of', 'as shown by', 'by way of example', 'by way of illustration', 'as exemplified by', 'to wit', 'viz.', 'viz', 'exempli gratia', 'inter alia'],
      ['in particular', 'notably', 'case in point', 'a case in point'],
      ['specifically', 'namely']
    ],
    gloss: {
      'in particular': 'singles out one especially relevant case',
      notably: 'points to an especially important example',
      'case in point': 'an example that proves the point',
      'a case in point': 'an example that proves the point',
      specifically: 'narrows a general claim to precise details',
      namely: 'names exactly who or what is meant'
    }
  },
  {
    id: 'trans-emphasis',
    skill: 'exp-transitions',
    prompt: 'A transition word or phrase that signals EMPHASIS',
    tiers: [
      ['indeed', 'in fact', 'really', 'especially'],
      ['certainly', 'of course', 'above all', 'clearly', 'obviously', 'definitely', 'surely', 'absolutely', 'truly', 'importantly', 'most importantly', 'particularly', 'undoubtedly', 'naturally', 'actually', 'crucially', 'literally', 'for sure', 'to emphasize', 'again', 'it is important to note', 'most of all', 'positively'],
      ['in particular', 'without a doubt', 'without question', 'significantly', 'more importantly', 'even more', 'in truth', 'to reiterate', 'emphatically', 'indubitably', 'assuredly', 'it bears repeating'],
      ['needless to say', 'as a matter of fact', 'notably', 'first and foremost', 'chiefly'],
      ['to be sure', 'unquestionably', 'undeniably']
    ],
    gloss: {
      'needless to say': 'obviously; it goes without saying',
      'as a matter of fact': 'actually; in fact',
      notably: 'especially; in a way worth noting',
      'first and foremost': 'most importantly, before anything else',
      chiefly: 'mainly; above all',
      'to be sure': 'certainly; often concedes a point first',
      unquestionably: 'beyond any question',
      undeniably: 'in a way no one can deny'
    }
  },
  {
    id: 'trans-concession',
    skill: 'exp-transitions',
    prompt: 'A transition that signals CONCESSION (admitting a point)',
    tiers: [
      ['although', 'though', 'even though', 'despite', 'while', 'but', 'however'],
      ['of course', 'even so', 'in spite of', 'in spite of this', 'despite this', 'still', 'yet', 'certainly', 'true', 'sure', 'fair enough'],
      ['regardless', 'even if', 'it is true that', 'while it is true that', 'that being said', 'having said that', 'that said', 'to be fair', 'in fairness', 'all the same', 'for all that', 'it must be admitted', 'be that as it may', 'howbeit'],
      ['nevertheless', 'nonetheless', 'albeit'],
      ['admittedly', 'to be sure', 'notwithstanding', 'granted', 'granted that', 'granting that']
    ],
    gloss: {
      nevertheless: 'in spite of that; even so',
      nonetheless: 'in spite of that; even so',
      albeit: 'although ("albeit slowly")',
      admittedly: 'grants a point that weakens your side',
      'to be sure': 'admittedly; grants a point before countering',
      notwithstanding: 'in spite of; despite that',
      granted: 'admitting this is true',
      'granted that': 'even admitting that this is true',
      'granting that': 'even admitting that this is true'
    }
  },
  {
    id: 'trans-similarity',
    skill: 'exp-transitions',
    prompt: 'A transition word or phrase that signals SIMILARITY or COMPARISON',
    tiers: [
      ['also', 'too', 'like', 'similarly'],
      ['likewise', 'in the same way', 'just as', 'equally', 'as well', 'in a similar way', 'similar to', 'compared to', 'compared with', 'in comparison', 'by comparison', 'alike', 'much like', 'same as', 'the same as'],
      ['in the same manner', 'in the same fashion', 'in a similar fashion', 'comparably', 'as with', 'akin to', 'in parallel', 'parallel to', 'equivalently', 'in like manner', 'much as', 'so too', 'mutatis mutandis', 'by parity of reasoning'],
      ['correspondingly', 'along the same lines', 'by analogy', 'in the same vein'],
      ['by the same token', 'analogously']
    ],
    gloss: {
      correspondingly: 'in a matching or related way',
      'along the same lines': 'in a similar direction or manner',
      'by analogy': 'by comparing to a similar case',
      'in the same vein': 'in a similar style or spirit',
      'by the same token': 'for the same reason; similarly',
      analogously: 'in a comparable, parallel way'
    }
  },
  {
    id: 'trans-sequence',
    skill: 'exp-transitions',
    prompt: 'A transition word or phrase that signals SEQUENCE or TIME',
    tiers: [
      ['first', 'then', 'next', 'after', 'before', 'finally', 'last', 'second', 'third', 'later', 'now'],
      ['afterward', 'afterwards', 'meanwhile', 'eventually', 'previously', 'lastly', 'initially', 'soon', 'at first', 'in the end', 'earlier', 'to begin with', 'at last', 'firstly', 'secondly', 'thirdly', 'during', 'until', 'when', 'once', 'by then', 'after that', 'before that', 'following', 'suddenly', 'immediately', 'in the beginning'],
      ['ultimately', 'in the meantime', 'prior to', 'beforehand', 'following this', 'to start with', 'at the same time', 'formerly', 'until then', 'from then on', 'forthwith', 'whereupon', 'presently', 'heretofore', 'thenceforth', 'anon', 'ere long'],
      ['subsequently', 'thereafter', 'simultaneously', 'concurrently', 'in the interim'],
      ['hitherto', 'henceforth']
    ],
    gloss: {
      subsequently: 'afterward; later on',
      thereafter: 'after that time',
      simultaneously: 'at the same time',
      concurrently: 'at the same time; running alongside',
      'in the interim': 'in the meantime',
      hitherto: 'until now; up to this point',
      henceforth: 'from now on'
    }
  },

  // ───────────── Rhetoric and reading ─────────────
  {
    id: 'rhet-claim-verb',
    skill: 'craft-tsp',
    prompt: 'Fill the blank with a verb: “The authors ___ the claim.”',
    // Base forms only: the matcher strips -s/-es/-ed/-ing from what is typed,
    // so "qualifies" and "qualified" still match "qualify".
    tiers: [
      ['state', 'say', 'make', 'support', 'prove', 'explain', 'believe', 'present', 'accept', 'repeat', 'deny', 'agree with', 'agrees with', 'back up', 'backs up', 'confirm'],
      ['argue', 'defend', 'reject', 'question', 'challenge', 'doubt', 'dispute', 'criticize', 'criticise', 'emphasize', 'emphasise', 'describe', 'mention', 'attack', 'propose', 'clarify', 'summarize', 'summarise', 'contend', 'assert', 'dismiss', 'introduce', 'highlight', 'oppose', 'examine', 'analyze', 'analyse', 'evaluate', 'restate', 'cite', 'explore', 'consider', 'disagree with', 'disagrees with', 'verify', 'advance', 'put forward', 'puts forward', 'put forth', 'puts forth', 'contest', 'reiterate', 'uphold', 'champion', 'overturn', 'build on', 'builds on', 'elaborate on', 'elaborates on', 'assess', 'address', 'discuss'],
      ['acknowledge', 'endorse', 'reinforce', 'validate', 'invalidate', 'contradict', 'affirm', 'maintain', 'debunk', 'critique', 'discredit', 'weaken', 'strengthen', 'justify', 'counter', 'scrutinize', 'call into question', 'calls into question', 'cast doubt on', 'casts doubt on', 'take issue with', 'takes issue with', 'complicate', 'echo', 'extend', 'negate', 'impugn', 'gainsay', 'aver', 'controvert', 'problematize', 'interrogate'],
      ['refute', 'concede', 'undermine', 'rebut', 'posit', 'bolster', 'buttress', 'undercut', 'temper', 'vindicate', 'lend credence to', 'lends credence to'],
      ['qualify', 'corroborate', 'substantiate', 'repudiate']
    ],
    gloss: {
      refute: 'prove wrong with evidence',
      concede: 'admit it is true, often reluctantly',
      undermine: 'weaken gradually or indirectly',
      rebut: 'argue against with counterevidence',
      posit: 'put forward as a starting assumption',
      bolster: 'support or strengthen',
      buttress: 'prop up with extra support',
      undercut: 'weaken by attacking its basis',
      temper: 'soften or moderate; make less extreme',
      vindicate: 'show to be right or justified',
      'lend credence to': 'make it more believable',
      'lends credence to': 'make it more believable',
      qualify: 'limit it or add conditions to it',
      corroborate: 'confirm with additional evidence',
      substantiate: 'back up with proof',
      repudiate: 'reject as false or unjust'
    }
  },
  {
    id: 'rhet-device',
    skill: 'craft-tsp',
    prompt: 'A literary or rhetorical device',
    tiers: [
      ['simile', 'metaphor', 'personification', 'alliteration', 'imagery', 'hyperbole', 'exaggeration', 'onomatopoeia', 'irony', 'symbolism', 'symbol', 'foreshadowing', 'repetition', 'rhyme', 'flashback', 'tone', 'mood', 'theme', 'setting', 'conflict', 'suspense'],
      ['allusion', 'oxymoron', 'analogy', 'rhetorical question', 'satire', 'sarcasm', 'paradox', 'assonance', 'consonance', 'understatement', 'pun', 'dramatic irony', 'ethos', 'pathos', 'logos', 'parody', 'euphemism', 'motif', 'allegory', 'anecdote', 'idiom', 'cliffhanger', 'plot twist', 'red herring', 'extended metaphor', 'diction', 'dialogue', 'characterization', 'monologue', 'rhyme scheme', 'point of view', 'counterargument', 'rule of three', 'ellipsis'],
      ['apostrophe', 'enjambment', 'situational irony', 'verbal irony', 'foil', 'epithet', 'refrain', 'caesura', 'in medias res', 'unreliable narrator', 'soliloquy', 'aside', 'stream of consciousness', 'meter', 'archetype', 'epiphany', 'deus ex machina', 'chiasmus', 'zeugma', 'asyndeton', 'polysyndeton', 'epistrophe', 'apophasis', 'hypophora', 'antimetabole', 'bathos', 'pathetic fallacy', 'kenning', 'tricolon', 'conceit', 'aposiopesis', 'anadiplosis', 'epanalepsis', 'hypallage', 'prolepsis', 'catachresis', 'tmesis', 'anacoluthon', 'hendiadys', 'epizeuxis', 'polyptoton'],
      ['anaphora', 'synecdoche', 'metonymy', 'litotes'],
      ['juxtaposition', 'parallelism', 'antithesis']
    ],
    gloss: {
      anaphora: 'repeating words at the start of clauses',
      synecdoche: 'a part stands for the whole ("all hands")',
      metonymy: 'a related thing stands in ("the Crown")',
      litotes: 'understatement by denying the opposite ("not bad")',
      juxtaposition: 'placing contrasting things side by side',
      parallelism: 'repeating the same grammatical structure',
      antithesis: 'contrasting ideas in balanced phrases'
    }
  },
  {
    id: 'rhet-structure',
    skill: 'craft-tsp',
    prompt: 'A word or phrase for how a passage is organized',
    tiers: [
      ['chronological', 'chronological order', 'sequence', 'sequence of events', 'sequential', 'compare and contrast', 'cause and effect', 'problem and solution', 'list', 'description', 'descriptive', 'narrative', 'narration', 'timeline', 'step by step', 'time order', 'question and answer', 'beginning middle end'],
      ['problem-solution', 'problem solution', 'problem/solution', 'cause-effect', 'cause/effect', 'compare-contrast', 'compare/contrast', 'chronology', 'order of importance', 'spatial', 'spatial order', 'classification', 'definition', 'argument', 'argumentative', 'persuasive', 'expository', 'claim and evidence', 'pros and cons', 'general to specific', 'specific to general', 'main idea and details', 'thesis and support', 'flashback', 'comparison', 'process', 'linear', 'enumeration'],
      ['nonlinear', 'episodic', 'circular', 'cyclical', 'emphatic order', 'climactic order', 'in medias res', 'syllogistic', 'chiastic', 'ring composition', 'rogerian'],
      ['point-counterpoint', 'claim and counterclaim', 'counterargument and rebuttal', 'hypothesis and evidence', 'inverted pyramid', 'frame narrative', 'frame story', 'epistolary'],
      ['deductive', 'inductive', 'dialectical']
    ],
    gloss: {
      'point-counterpoint': 'alternates between opposing arguments',
      'claim and counterclaim': 'states a claim, then an opposing one',
      'counterargument and rebuttal': 'raises an objection, then answers it',
      'hypothesis and evidence': 'proposes an idea, then tests it',
      'inverted pyramid': 'most important facts first, details after',
      'frame narrative': 'a story told within another story',
      'frame story': 'a story told within another story',
      epistolary: 'told through letters or documents',
      deductive: 'main claim first, then the support',
      inductive: 'builds from specific details to a conclusion',
      dialectical: 'weighs opposing ideas toward a resolution'
    }
  },
  {
    id: 'rhet-purpose',
    skill: 'craft-tsp',
    prompt: 'Complete: “The main purpose of the passage is to ___.”',
    tiers: [
      ['inform', 'persuade', 'entertain', 'explain', 'describe', 'teach', 'educate', 'argue', 'convince', 'tell', 'show', 'share', 'express'],
      ['compare', 'contrast', 'criticize', 'criticise', 'analyze', 'illustrate', 'discuss', 'explore', 'introduce', 'summarize', 'narrate', 'warn', 'inspire', 'defend', 'propose', 'motivate', 'challenge', 'question', 'evaluate', 'clarify', 'demonstrate', 'recount', 'reflect', 'celebrate', 'praise', 'report', 'present', 'examine', 'encourage', 'support', 'prove', 'reveal', 'recommend', 'urge', 'outline', 'raise awareness', 'depict', 'portray', 'identify', 'investigate', 'suggest', 'convey', 'argue for', 'argue against', 'justify', 'establish', 'hypothesize', 'theorize', 'document', 'interpret', 'uncover', 'debate', 'contradict', 'mourn', 'ridicule'],
      ['critique', 'highlight', 'emphasize', 'characterize', 'chronicle', 'speculate', 'rebut', 'caution', 'debunk', 'commemorate', 'memorialize', 'assess', 'exemplify', 'contextualize', 'dispute', 'juxtapose', 'mock', 'parody', 'honor', 'expose', 'condemn', 'denounce', 'commend', 'illuminate', 'trace', 'excoriate', 'edify', 'valorize', 'adumbrate'],
      ['refute', 'advocate', 'underscore', 'satirize', 'qualify', 'explicate', 'expound', 'admonish', 'censure', 'laud', 'deride', 'lampoon', 'repudiate', 'eulogize', 'vindicate'],
      ['lament', 'elucidate', 'disparage', 'extol', 'exhort']
    ],
    gloss: {
      refute: 'to prove a claim wrong',
      advocate: 'to publicly support a cause or policy',
      underscore: 'to emphasize; stress the importance of',
      satirize: 'to mock using irony or exaggeration',
      qualify: 'to limit a claim or add conditions',
      explicate: 'to analyze and explain in detail',
      expound: 'to explain in careful detail',
      admonish: 'to warn or scold firmly',
      censure: 'to formally criticize or condemn',
      laud: 'to praise highly',
      deride: 'to mock or ridicule',
      lampoon: 'to mock through satire',
      repudiate: 'to reject completely',
      eulogize: 'to praise highly, especially the dead',
      vindicate: 'to clear of blame; prove right',
      lament: 'to express sorrow or regret about',
      elucidate: 'to make something clear; explain',
      disparage: 'to belittle; treat as unimportant',
      extol: 'to praise enthusiastically',
      exhort: 'to strongly urge someone to act'
    }
  },
  {
    id: 'rhet-evidence',
    skill: 'craft-tsp',
    prompt: 'An adjective for the quality of evidence or an argument',
    tiers: [
      ['strong', 'weak', 'good', 'bad', 'solid', 'convincing', 'believable', 'reliable', 'valid', 'logical', 'true', 'false', 'clear'],
      ['persuasive', 'credible', 'sound', 'effective', 'flawed', 'unconvincing', 'supported', 'unsupported', 'biased', 'sufficient', 'insufficient', 'limited', 'reasonable', 'plausible', 'powerful', 'inconclusive', 'misleading', 'questionable', 'faulty', 'shaky', 'airtight', 'trustworthy', 'unreliable', 'invalid', 'illogical', 'well-supported', 'well supported', 'one-sided', 'relevant', 'irrelevant', 'thorough', 'adequate', 'inadequate', 'objective', 'subjective', 'accurate', 'inaccurate', 'factual', 'detailed', 'vague', 'specific', 'outdated', 'exaggerated', 'statistical', 'scientific', 'well-reasoned'],
      ['implausible', 'conclusive', 'robust', 'rigorous', 'substantiated', 'overstated', 'flimsy', 'weighty', 'unfounded', 'baseless', 'definitive', 'oversimplified', 'sweeping', 'verifiable', 'unverified', 'ironclad', 'watertight', 'cherry-picked', 'tendentious', 'unimpeachable', 'indubitable', 'probative', 'sophistical', 'apodictic'],
      ['compelling', 'anecdotal', 'empirical', 'circumstantial', 'unsubstantiated', 'speculative', 'dubious', 'irrefutable', 'unassailable', 'incontrovertible', 'facile'],
      ['cogent', 'tenuous', 'specious', 'spurious', 'fallacious']
    ],
    gloss: {
      compelling: 'powerfully convincing; hard to ignore',
      anecdotal: 'based on personal stories, not data',
      empirical: 'based on observation or experiment',
      circumstantial: 'suggests a conclusion without directly proving it',
      unsubstantiated: 'not supported by evidence',
      speculative: 'based on guesswork, not firm evidence',
      dubious: 'doubtful; not to be trusted',
      irrefutable: 'impossible to disprove',
      unassailable: 'impossible to attack or question',
      incontrovertible: 'so certain no one can dispute it',
      facile: 'too simple; ignores real complexity',
      cogent: 'clear, logical, and convincing',
      tenuous: 'very weak or thinly supported',
      specious: 'seems right but is actually wrong',
      spurious: 'false; not genuine or valid',
      fallacious: 'based on faulty reasoning'
    }
  },

  // ───────────── Grammar (Standard English Conventions) ─────────────
  {
    id: 'gram-subordinating',
    skill: 'sec-boundaries',
    prompt: 'A subordinating conjunction (it starts a dependent clause)',
    tiers: [
      ['because', 'although', 'if', 'when', 'since', 'while', 'though', 'unless', 'after', 'before', 'until'],
      ['even though', 'as', 'once', 'so that', 'whenever', 'wherever', 'where', 'as if', 'even if', 'than', 'that', 'whether', 'whether or not', 'as long as', 'as soon as', 'now that', 'till', 'in order that', 'only if', 'how', 'by the time', 'every time', 'ever since'],
      ['as though', 'so long as', 'given that', 'assuming that', 'supposing', 'considering', 'except that', 'in case', 'in the event that', 'seeing that', 'just as', 'rather than', 'albeit', 'whilst', 'ere', 'forasmuch as', 'save that'],
      ['provided that', 'provided', 'insofar as', 'inasmuch as', 'in that'],
      ['whereas', 'lest']
    ],
    gloss: {
      'provided that': 'on the condition that',
      provided: 'on the condition that',
      'insofar as': 'to the extent that',
      'inasmuch as': 'since; to the extent that',
      'in that': 'for the reason that; because',
      whereas: 'while in contrast; starts a dependent clause',
      lest: 'for fear that ("lest we forget")'
    }
  },
  {
    id: 'gram-join-punct',
    skill: 'sec-boundaries',
    prompt: 'Punctuation that can correctly join two complete sentences',
    tiers: [
      ['semicolon', 'semi-colon', 'semi colon', 'period', ';', '.'],
      ['comma and', 'comma but', 'comma or', 'comma so', 'comma yet', 'comma for', 'comma nor', ', and', ', but', 'comma and conjunction', 'comma plus conjunction', 'comma + conjunction', 'comma with conjunction', 'comma and coordinating conjunction', 'comma + coordinating conjunction', 'comma + fanboys', 'comma and fanboys', 'full stop', 'question mark', 'exclamation point', 'exclamation mark', '?', '!'],
      ['semicolon however', 'semicolon + however', 'semicolon and however', '; however', 'semicolon + conjunctive adverb', 'semicolon and conjunctive adverb', 'semicolon + transition', 'semicolon and transition', 'en dash'],
      ['colon', ':'],
      ['em dash', 'em-dash', '—', 'dash']
    ],
    gloss: {
      colon: 'joins clauses when the second explains the first',
      ':': 'joins clauses when the second explains the first',
      'em dash': 'a single dash can join clauses, adding emphasis',
      'em-dash': 'a single dash can join clauses, adding emphasis',
      '—': 'a single dash can join clauses, adding emphasis',
      dash: 'the long em dash (—), not a hyphen'
    }
  },
  {
    id: 'gram-relative',
    skill: 'sec-form',
    prompt: 'A relative pronoun (it introduces a relative clause)',
    tiers: [
      ['who', 'which', 'that'],
      ['what', 'whoever', 'whichever', 'whatever', 'where', 'when', 'why'],
      ['whosoever', 'whomsoever', 'whatsoever', 'whichsoever', 'whoso', 'as', 'but', 'of which', 'to whom', 'wherein', 'whereby', 'whence'],
      ['whomever', 'in which'],
      ['whom', 'whose']
    ],
    gloss: {
      whomever: 'object form of whoever ("whomever you choose")',
      'in which': 'formal relative for places or situations',
      whom: 'object form: "to whom," "whom we met"',
      whose: 'possessive ("whose book"); never "who\'s"'
    }
  },
  {
    id: 'gram-coordinating',
    skill: 'sec-boundaries',
    prompt: 'A coordinating conjunction, or a correlative pair typed “x…y”',
    tiers: [
      ['and', 'but', 'or', 'so'],
      ['yet', 'either or', 'either...or', 'either/or', 'neither nor', 'neither...nor', 'neither/nor', 'both and', 'both...and', 'both/and'],
      ['rather than', 'rather...than', 'as as', 'as...as', 'not but', 'not...but', 'so that', 'so...that', 'such that', 'such...that', 'scarcely when', 'scarcely...when', 'hardly when', 'hardly...when', 'just as so', 'just as...so'],
      ['nor', 'for'],
      ['not only...but also', 'not only but also', 'not only/but also', 'no sooner...than', 'no sooner than', 'whether...or', 'whether or', 'whether/or', 'not only...but', 'not only but']
    ],
    gloss: {
      nor: 'joins negatives; flips word order: "nor did I"',
      for: 'the FANBOYS conjunction meaning "because"',
      'not only...but also': 'pairs two parallel ideas, stressing the second',
      'not only but also': 'pairs two parallel ideas, stressing the second',
      'not only/but also': 'pairs two parallel ideas, stressing the second',
      'no sooner...than': 'takes "than," never "when"',
      'no sooner than': 'takes "than," never "when"',
      'whether...or': 'presents two alternatives in parallel form',
      'whether or': 'presents two alternatives in parallel form',
      'whether/or': 'presents two alternatives in parallel form',
      'not only...but': 'pairs two parallel ideas, stressing the second',
      'not only but': 'pairs two parallel ideas, stressing the second'
    }
  },
  {
    id: 'gram-participle',
    skill: 'sec-form',
    prompt: 'An irregular past participle (fits in “have ___”)',
    tiers: [
      ['gone', 'seen', 'done', 'been', 'taken', 'eaten', 'given', 'written', 'known', 'gotten', 'got', 'made', 'said', 'had', 'found', 'brought', 'bought', 'thought', 'taught', 'caught', 'told', 'run', 'come', 'become', 'put', 'felt', 'left', 'kept', 'held', 'heard', 'sent', 'spent', 'lost', 'paid', 'won', 'sat', 'stood', 'understood', 'met', 'built', 'sold', 'cut', 'hit', 'set', 'let', 'read'],
      ['driven', 'ridden', 'broken', 'spoken', 'chosen', 'forgotten', 'fallen', 'grown', 'thrown', 'flown', 'drawn', 'shown', 'worn', 'torn', 'hidden', 'bitten', 'frozen', 'stolen', 'woken', 'beaten', 'blown', 'fed', 'led', 'meant', 'slept', 'fought', 'swept', 'dealt', 'bent', 'lent', 'dug', 'hung', 'stuck', 'struck', 'shot', 'shut', 'spread', 'burst', 'cost', 'hurt', 'quit', 'forgiven', 'mistaken', 'shaken', 'sworn', 'withdrawn', 'lit', 'learnt', 'burnt', 'dreamt', 'spilt', 'spelt', 'sped', 'shone', 'overcome', 'bet', 'broadcast', 'shed', 'split', 'cast', 'fit', 'overseen', 'undergone', 'rewritten', 'outdone', 'spat', 'wed', 'rid', 'upset', 'forecast'],
      ['sought', 'laid', 'risen', 'arisen', 'sewn', 'sown', 'mown', 'proven', 'forbidden', 'overtaken', 'undertaken', 'bled', 'fled', 'clung', 'flung', 'slung', 'spun', 'wrung', 'wept', 'crept', 'knelt', 'dwelt', 'leapt', 'wound', 'ground', 'bound', 'bred', 'slid', 'strung', 'stung', 'swung', 'swollen', 'awoken', 'misled', 'foreseen', 'withheld', 'upheld', 'thrust', 'forsaken', 'stricken', 'trodden', 'woven', 'strewn', 'hewn', 'shorn', 'slain', 'smitten', 'striven', 'bidden', 'beheld', 'forgone', 'shaven', 'stridden', 'cloven', 'begotten', 'laden', 'graven', 'besought', 'forborne', 'thriven'],
      ['begun', 'drunk', 'swum', 'sprung', 'shrunk', 'sunk', 'stunk', 'rung', 'sung'],
      ['lain', 'borne', 'wrought']
    ],
    gloss: {
      begun: 'from "begin"; not "have began"',
      drunk: 'from "drink"; not "have drank"',
      swum: 'from "swim"; not "have swam"',
      sprung: 'from "spring"; not "have sprang"',
      shrunk: 'from "shrink"; not "have shrank"',
      sunk: 'from "sink"; not "have sank"',
      stunk: 'from "stink"; not "have stank"',
      rung: 'from "ring"; not "have rang"',
      sung: 'from "sing"; not "have sang"',
      lain: 'from "lie" (recline); not "have laid"',
      borne: 'from "bear": carried; "borne out by evidence"',
      wrought: 'from "work": made; "changes wrought by war"'
    }
  },

  // ───────────── Math language ─────────────
  {
    id: 'math-center-spread',
    skill: 'psda-1var',
    prompt: 'A measure of center or spread in statistics',
    tiers: [
      ['mean', 'median', 'mode', 'range', 'average', 'avg'],
      ['arithmetic mean', 'deviation', 'midrange', 'mid-range'],
      ['geometric mean', 'harmonic mean', 'trimmed mean', 'coefficient of variation', 'median absolute deviation', 'quartile deviation', 'semi-interquartile range', 'root mean square', 'quadratic mean', 'trimean', 'winsorized mean', 'interdecile range'],
      ['variance', 'quartile'],
      ['standard deviation', 'interquartile range', 'weighted average', 'mean absolute deviation', 'sd', 'std dev', 'stdev', 'standard dev', 'std deviation', 'iqr', 'inter-quartile range', 'weighted mean', 'mad', 'mean deviation', 'average deviation']
    ],
    gloss: {
      variance: 'average squared distance from the mean',
      quartile: 'cut point splitting ordered data into quarters',
      'standard deviation': 'typical distance of data values from the mean',
      'interquartile range': 'Q3 minus Q1: spread of the middle half',
      'weighted average': 'average where some values count more',
      'mean absolute deviation': 'average distance of data values from the mean',
      sd: 'typical distance of data values from the mean',
      'std dev': 'typical distance of data values from the mean',
      stdev: 'typical distance of data values from the mean',
      'standard dev': 'typical distance of data values from the mean',
      'std deviation': 'typical distance of data values from the mean',
      iqr: 'Q3 minus Q1: spread of the middle half',
      'inter-quartile range': 'Q3 minus Q1: spread of the middle half',
      'weighted mean': 'average where some values count more',
      mad: 'average distance of data values from the mean',
      'mean deviation': 'average distance of data values from the mean',
      'average deviation': 'average distance of data values from the mean'
    }
  },
  {
    id: 'math-function-type',
    skill: 'adv-nonlinfunc',
    prompt: 'A type of function or mathematical model',
    tiers: [
      ['linear', 'quadratic', 'constant', 'linear function', 'quadratic function', 'linear model'],
      ['exponential', 'exponential function', 'exponential model', 'polynomial', 'cubic', 'absolute value', 'square root', 'exponential growth', 'exponential decay', 'inverse', 'nonlinear', 'proportional', 'parabolic'],
      ['logarithmic', 'logarithm', 'log', 'step', 'power', 'reciprocal', 'trigonometric', 'trig', 'sine', 'cosine', 'tangent', 'even', 'odd', 'periodic', 'cube root', 'one-to-one', 'sinusoidal', 'logistic', 'quartic', 'quintic', 'greatest integer', 'floor', 'ceiling', 'identity', 'monomial', 'transcendental', 'hyperbolic', 'gaussian', 'algebraic'],
      ['rational', 'rational function', 'radical', 'piecewise', 'piecewise function', 'piecewise linear'],
      ['direct variation', 'inverse variation', 'composite', 'composite function', 'directly proportional', 'inversely proportional']
    ],
    gloss: {
      rational: 'a ratio of two polynomials',
      'rational function': 'a ratio of two polynomials',
      radical: 'contains a root, like √x',
      piecewise: 'different rules on different intervals',
      'piecewise function': 'different rules on different intervals',
      'piecewise linear': 'straight-line pieces on different intervals',
      'direct variation': 'y = kx; y/x stays constant',
      'inverse variation': 'y = k/x; xy stays constant',
      composite: 'one function inside another: f(g(x))',
      'composite function': 'one function inside another: f(g(x))',
      'directly proportional': 'y = kx; y/x stays constant',
      'inversely proportional': 'y = k/x; xy stays constant'
    }
  },
  {
    id: 'math-triangle',
    skill: 'geo-lines',
    prompt: 'A type of triangle',
    tiers: [
      ['right', 'right-angled', 'right angled', 'right triangle', 'equilateral', 'equilateral triangle', 'isosceles', 'isosceles triangle', 'scalene', 'scalene triangle', 'acute', 'acute triangle', 'obtuse', 'obtuse triangle'],
      ['acute isosceles', 'obtuse isosceles', 'acute scalene', 'obtuse scalene', 'right scalene', 'regular'],
      ['medial', 'degenerate', 'pythagorean', 'heronian', 'golden', 'orthic', 'spherical', 'pedal', 'kepler', 'automedian', 'morley', 'excentral'],
      ['equiangular', 'oblique', '3-4-5', '5-12-13'],
      ['30-60-90', '45-45-90', 'special right', '30 60 90', '45 45 90', 'right isosceles', 'isosceles right', '30-60-90 triangle', '45-45-90 triangle', 'special right triangle']
    ],
    gloss: {
      equiangular: 'all three angles equal (60°)',
      oblique: 'any triangle with no right angle',
      '3-4-5': 'right triangle with sides 3, 4, 5',
      '5-12-13': 'right triangle with sides 5, 12, 13',
      '30-60-90': 'sides in ratio x : x√3 : 2x',
      '45-45-90': 'sides in ratio x : x : x√2',
      'special right': 'the 30-60-90 and 45-45-90 triangles',
      '30 60 90': 'sides in ratio x : x√3 : 2x',
      '45 45 90': 'sides in ratio x : x : x√2',
      'right isosceles': 'a 45-45-90 triangle: sides x, x, x√2',
      'isosceles right': 'a 45-45-90 triangle: sides x, x, x√2',
      '30-60-90 triangle': 'sides in ratio x : x√3 : 2x',
      '45-45-90 triangle': 'sides in ratio x : x : x√2',
      'special right triangle': 'the 30-60-90 and 45-45-90 triangles'
    }
  },
  {
    id: 'math-quadrilateral',
    skill: 'geo-lines',
    prompt: 'A type of quadrilateral',
    tiers: [
      ['square', 'rectangle', 'parallelogram', 'trapezoid', 'rhombus', 'rhombi'],
      ['trapezium', 'diamond'],
      ['rhomboid', 'oblong', 'irregular', 'regular', 'equilateral', 'lozenge', 'dart', 'arrowhead', 'deltoid', 'tangential', 'orthodiagonal', 'bicentric', 'equidiagonal', 'antiparallelogram', 'harmonic', 'crossed', 'golden rectangle', 'concave kite'],
      ['kite', 'right trapezoid', 'convex', 'concave'],
      ['isosceles trapezoid', 'cyclic']
    ],
    gloss: {
      kite: 'two pairs of equal adjacent sides',
      'right trapezoid': 'trapezoid with two right angles',
      convex: 'every interior angle under 180°',
      concave: 'one interior angle over 180°; caves in',
      'isosceles trapezoid': 'equal legs and equal base angles',
      cyclic: 'all vertices on a circle; opposite angles supplementary'
    }
  },
  {
    id: 'math-circle-part',
    skill: 'geo-circles',
    prompt: 'A part of a circle, or a line or angle related to one',
    tiers: [
      ['radius', 'radii', 'diameter', 'center', 'centre', 'circumference'],
      ['arc', 'chord', 'sector', 'semicircle', 'quadrant', 'perimeter'],
      ['segment', 'circular segment', 'minor arc', 'major arc', 'minor sector', 'major sector', 'sector area', 'tangent segment', 'secant segment', 'sagitta', 'tangent-chord angle', 'tangent chord angle'],
      ['secant', 'secant line', 'intercepted arc', 'point of tangency'],
      ['tangent', 'central angle', 'inscribed angle', 'arc length', 'tangent line']
    ],
    gloss: {
      secant: 'line crossing the circle at two points',
      'secant line': 'line crossing the circle at two points',
      'intercepted arc': 'the arc lying inside an angle',
      'point of tangency': 'where a tangent line touches the circle',
      tangent: 'line touching the circle at exactly one point',
      'central angle': 'vertex at the center; equals its arc',
      'inscribed angle': 'vertex on the circle; half its arc',
      'arc length': 'fraction of circumference: (θ/360) × 2πr',
      'tangent line': 'line touching the circle at exactly one point'
    }
  },
  {
    id: 'math-pythagorean',
    skill: 'geo-trig',
    prompt: 'A Pythagorean triple (type three whole numbers: a b c)',
    tiers: [
      ['3 4 5', '6 8 10'],
      ['9 12 15', '12 16 20', '15 20 25', '18 24 30', '21 28 35', '24 32 40', '27 36 45', '30 40 50', '33 44 55', '36 48 60', '39 52 65'],
      ['20 21 29', '40 42 58', '60 63 87', '80 84 116', '9 40 41', '18 80 82', '27 120 123', '36 160 164', '12 35 37', '24 70 74', '36 105 111', '48 140 148', '11 60 61', '22 120 122', '33 180 183', '44 240 244', '28 45 53', '56 90 106', '84 135 159', '112 180 212', '16 63 65', '32 126 130', '48 189 195', '64 252 260', '33 56 65', '66 112 130', '99 168 195', '132 224 260'],
      ['5 12 13', '10 24 26', '15 36 39', '20 48 52', '25 60 65', '16 30 34', '24 45 51', '32 60 68', '14 48 50', '21 72 75', '28 96 100'],
      ['8 15 17', '7 24 25']
    ],
    gloss: {
      '5 12 13': '5² + 12² = 13²',
      '10 24 26': '10² + 24² = 26² (2 × 5-12-13)',
      '15 36 39': '15² + 36² = 39² (3 × 5-12-13)',
      '20 48 52': '20² + 48² = 52² (4 × 5-12-13)',
      '25 60 65': '25² + 60² = 65² (5 × 5-12-13)',
      '16 30 34': '16² + 30² = 34² (2 × 8-15-17)',
      '24 45 51': '24² + 45² = 51² (3 × 8-15-17)',
      '32 60 68': '32² + 60² = 68² (4 × 8-15-17)',
      '14 48 50': '14² + 48² = 50² (2 × 7-24-25)',
      '21 72 75': '21² + 72² = 75² (3 × 7-24-25)',
      '28 96 100': '28² + 96² = 100² (4 × 7-24-25)',
      '8 15 17': '8² + 15² = 17²',
      '7 24 25': '7² + 24² = 25²'
    }
  },
  {
    id: 'math-slope',
    skill: 'alg-lin2',
    prompt: 'A word or phrase describing the slope of a line',
    tiers: [
      ['positive', 'negative', 'zero', 'undefined', 'steep', 'flat', 'increasing', 'decreasing', 'horizontal', 'vertical'],
      ['rate of change', 'constant', 'rise over run', 'rise/run', 'no slope', 'infinite', 'gentle', 'shallow', 'uphill', 'downhill', 'm', 'ratio', 'slant', 'nonzero'],
      ['gradient', 'steepness', 'incline', 'grade', 'inclination', 'pitch', 'derivative', 'difference quotient', 'dy/dx'],
      ['constant rate of change', 'change in y over change in x', 'delta y over delta x'],
      ['negative reciprocal', 'average rate of change', 'unit rate', 'opposite reciprocal']
    ],
    gloss: {
      'constant rate of change': 'what makes a graph a straight line',
      'change in y over change in x': 'slope formula: (y₂ − y₁)/(x₂ − x₁)',
      'delta y over delta x': 'Δy/Δx: change in y over change in x',
      'negative reciprocal': 'perpendicular slope: flip it and change sign',
      'average rate of change': 'slope between two points on any curve',
      'unit rate': 'change in y per one unit of x',
      'opposite reciprocal': 'perpendicular slope: flip it and change sign'
    }
  },
  {
    id: 'math-system-solutions',
    skill: 'alg-sys',
    prompt: 'A term for how many solutions a system of equations has',
    tiers: [
      ['one', 'none', 'zero', 'infinite', 'no solution', 'no solutions', 'one solution', 'infinite solutions', 'zero solutions', '1', '0'],
      ['infinitely many', 'infinitely many solutions', 'infinite number', 'infinitely', 'exactly one', 'exactly one solution', 'unique', 'unique solution', 'two', '2', 'many', 'single', 'infinity', 'no real solutions'],
      ['exactly two', 'three', '3', 'four', '4', 'empty set', 'null set', 'singleton', 'uncountably many', 'uncountably infinite'],
      ['consistent', 'independent', 'coincident'],
      ['inconsistent', 'dependent']
    ],
    gloss: {
      consistent: 'has at least one solution',
      independent: 'lines cross once: exactly one solution',
      coincident: 'same line twice: infinitely many solutions',
      inconsistent: 'no solution: the lines are parallel',
      dependent: 'equations describe the same line: infinitely many'
    }
  },
  {
    id: 'math-probability',
    skill: 'psda-prob',
    prompt: 'A term from probability',
    tiers: [
      ['chance', 'odds', 'likely', 'unlikely', 'random', 'outcome', 'event', 'certain', 'impossible', 'possible', 'fair', 'probable'],
      ['sample space', 'independent', 'dependent', 'experiment', 'trial', 'favorable outcome', 'with replacement', 'without replacement', 'tree diagram', 'equally likely', 'compound event', 'simulation', 'frequency', 'venn diagram', 'favorable'],
      ['permutation', 'combination', 'union', 'intersection', 'theoretical probability', 'experimental probability', 'random variable', 'distribution', 'probability distribution', 'independent events', 'dependent events', 'addition rule', 'multiplication rule', 'factorial', 'binomial distribution', 'binomial', 'normal distribution', 'bell curve', 'odds ratio', 'collectively exhaustive', 'bernoulli trial', 'bayes theorem', "bayes' theorem", 'stochastic', "gambler's fallacy", 'gamblers fallacy', 'markov chain', 'monte carlo', 'equiprobable', 'martingale', 'prior probability', 'posterior probability'],
      ['complement', 'relative frequency', 'two-way table', 'contingency table', 'expected value', 'law of large numbers', 'joint probability', 'marginal probability'],
      ['conditional probability', 'mutually exclusive', 'disjoint']
    ],
    gloss: {
      complement: 'everything but the event: 1 − P(A)',
      'relative frequency': 'times it happened ÷ total trials',
      'two-way table': 'grid of counts sorted by two categories',
      'contingency table': 'another name for a two-way table',
      'expected value': 'the long-run average outcome',
      'law of large numbers': 'more trials bring results closer to true odds',
      'joint probability': 'chance that two events both happen',
      'marginal probability': 'chance of one event, ignoring the others',
      'conditional probability': 'chance of A given that B happened',
      'mutually exclusive': 'events that cannot happen at the same time',
      disjoint: 'mutually exclusive: no outcomes in common'
    }
  },
  {
    id: 'math-study-design',
    skill: 'psda-claims',
    prompt: 'A term from study design or sampling',
    tiers: [
      ['survey', 'sample', 'population', 'experiment', 'random', 'bias', 'poll', 'data'],
      ['random sample', 'random sampling', 'random selection', 'control group', 'treatment group', 'experimental group', 'sample size', 'census', 'biased', 'placebo', 'representative', 'treatment', 'questionnaire', 'variable', 'control', 'randomized', 'participant', 'subject', 'respondent', 'sample survey', 'blind', 'hypothesis'],
      ['confidence interval', 'confidence level', 'response rate', 'randomized controlled trial', 'rct', 'single-blind', 'parameter', 'statistic', 'simple random sample', 'stratified sample', 'stratified random sample', 'cluster sample', 'systematic sample', 'blinding', 'double-blind', 'double blind', 'response bias', 'undercoverage', 'randomization', 'controlled experiment', 'causation', 'correlation', 'inference', 'statistically significant', 'statistical significance', 'independent variable', 'dependent variable', 'blocking', 'placebo effect', 'replication', 'sampling frame', 'matched pairs', 'external validity', 'internal validity', 'hawthorne effect', 'snowball sampling', 'quota sampling', 'randomized block design', 'quasi-experiment', "simpson's paradox", 'simpsons paradox', 'ecological fallacy'],
      ['observational study', 'convenience sample', 'voluntary response', 'voluntary response sample', 'voluntary response bias', 'sampling bias', 'selection bias', 'nonresponse bias', 'lurking variable', 'generalize', 'generalization'],
      ['random assignment', 'margin of error', 'confounding variable', 'confounding']
    ],
    gloss: {
      'observational study': "observes without assigning treatments; can't show causation",
      'convenience sample': 'whoever is easiest to reach; often biased',
      'voluntary response': 'people choose to respond; usually biased',
      'voluntary response sample': 'people choose to respond; usually biased',
      'voluntary response bias': 'bias when only motivated volunteers respond',
      'sampling bias': "sample doesn't represent the population",
      'selection bias': 'sample chosen in a way that skews results',
      'nonresponse bias': "bias from people who don't respond",
      'lurking variable': 'hidden factor affecting both studied variables',
      generalize: 'apply sample results to the whole population',
      generalization: 'applying sample results to the whole population',
      'random assignment': 'randomly placing subjects in groups; supports causation',
      'margin of error': 'how far an estimate may miss the truth',
      'confounding variable': 'hidden factor that muddles cause and effect',
      confounding: 'hidden factor that muddles cause and effect'
    }
  },
  {
    id: 'math-quadratic-graph',
    skill: 'adv-nonlinfunc',
    prompt: 'A part or feature of the graph of a quadratic',
    tiers: [
      ['vertex', 'curve', 'parabola', 'maximum', 'minimum', 'max', 'min'],
      ['root', 'zero', 'x-intercept', 'x intercept', 'y-intercept', 'y intercept', 'intercept', 'solution', 'turning point', 'symmetry', 'axis', 'opens up', 'opens down', 'opens upward', 'opens downward', 'u shape', 'width', 'domain', 'range', 'x-int', 'y-int', 'increasing', 'decreasing'],
      ['concave up', 'concave down', 'minimum value', 'maximum value', 'minimum point', 'maximum point', 'real root', 'increasing interval', 'decreasing interval', 'vertex form', 'discriminant', 'focus', 'directrix', 'latus rectum', 'focal length', 'focal chord', 'eccentricity'],
      ['end behavior', 'concavity'],
      ['double root', 'axis of symmetry', 'extremum', 'repeated root', 'line of symmetry']
    ],
    gloss: {
      'end behavior': 'what the graph does as x → ±∞',
      concavity: 'which way it opens: up or down',
      'double root': 'graph touches the x-axis at just one point',
      'axis of symmetry': 'vertical line x = −b/(2a) through the vertex',
      extremum: 'the maximum or minimum: the vertex',
      'repeated root': 'graph touches the x-axis at just one point',
      'line of symmetry': 'vertical line x = −b/(2a) through the vertex'
    }
  },
  {
    id: 'math-exponent-radical',
    skill: 'adv-equiv',
    prompt: 'A term used with expressions like x³ or √x',
    tiers: [
      ['power', 'base', 'exponent', 'square root', 'root', 'squared', 'cubed', 'square', 'cube', 'variable'],
      ['radical', 'coefficient', 'reciprocal', 'cube root', 'product rule', 'quotient rule', 'power rule', 'negative exponent', 'zero exponent', 'perfect square', 'nth root', 'fourth root', 'power of a power', 'power of a product', 'power of a quotient', 'radical sign', 'exponent rules', 'laws of exponents', 'degree', 'monomial', 'polynomial', 'cubic', 'exponential', 'superscript'],
      ['conjugate', 'perfect cube', 'like radicals', 'scientific notation', 'exponentiation', 'irrational', 'logarithm', 'log', 'surd', 'vinculum'],
      ['simplest radical form', 'rationalize', 'rationalize the denominator', 'rationalizing the denominator', 'principal square root', 'principal root', 'index'],
      ['rational exponent', 'extraneous solution', 'radicand', 'fractional exponent', 'extraneous root']
    ],
    gloss: {
      'simplest radical form': 'no perfect-square factors left under the root',
      rationalize: 'rewrite so no radical is in the denominator',
      'rationalize the denominator': 'rewrite so no radical is in the denominator',
      'rationalizing the denominator': 'rewrite so no radical is in the denominator',
      'principal square root': 'the nonnegative root: √9 = 3, not −3',
      'principal root': 'the nonnegative root: √9 = 3, not −3',
      index: 'the n in ⁿ√x; ∛x has index 3',
      'rational exponent': 'x^(1/n) means the nth root of x',
      'extraneous solution': 'fake answer created by squaring both sides',
      radicand: 'the expression under the radical sign',
      'fractional exponent': 'x^(1/n) means the nth root of x',
      'extraneous root': 'fake answer created by squaring both sides'
    }
  }
]);
