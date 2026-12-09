// SAT Daily — Connections puzzle bank (NYT-style: red herrings + wordplay purples).
// Each puzzle: 4 groups of 4, ordered easiest → hardest (yellow, green, blue, purple).
window.SAT_CONNECTIONS = [
  {
    groups: [
      { title: 'Synonyms for CRUEL', items: ['HARSH', 'CALLOUS', 'SPITEFUL', 'VICIOUS'] },
      { title: 'Statistics terms', items: ['MEAN', 'MEDIAN', 'MODE', 'OUTLIER'] },
      { title: 'Modes of writing', items: ['NARRATIVE', 'EXPOSITORY', 'ARGUMENTATIVE', 'DESCRIPTIVE'] },
      { title: 'Hidden body parts', items: ['FLIPPANT', 'LEGACY', 'EARNEST', 'DISARM'] }
    ]
  },
  {
    groups: [
      { title: 'Synonyms for PRAISE', items: ['HAIL', 'EXTOL', 'ACCLAIM', 'COMMEND'] },
      { title: 'Synonyms for SUPPORT', items: ['BOLSTER', 'BUTTRESS', 'CHAMPION', 'UPHOLD'] },
      { title: 'Transitions showing contrast', items: ['HOWEVER', 'CONVERSELY', 'NONETHELESS', 'WHEREAS'] },
      { title: '___ + POINT', items: ['VANTAGE', 'TURNING', 'FOCAL', 'STAND'] }
    ]
  },
  {
    groups: [
      { title: 'Synonyms for GIVE UP', items: ['CEDE', 'YIELD', 'RENOUNCE', 'RELINQUISH'] },
      { title: 'Farming verbs', items: ['SOW', 'PLANT', 'TILL', 'REAP'] },
      { title: 'Words describing tone', items: ['WRY', 'WISTFUL', 'SARDONIC', 'REVERENT'] },
      { title: 'Homophones of SAT words', items: ['SEED', 'STAYED', 'TACKED', 'WROTE'] }
    ]
  },
  {
    groups: [
      { title: 'Synonyms for YEARN', items: ['CRAVE', 'HANKER', 'COVET', 'LONG'] },
      { title: 'Synonyms for TARDY', items: ['BELATED', 'OVERDUE', 'DILATORY', 'DELAYED'] },
      { title: 'Parts of speech', items: ['NOUN', 'PRONOUN', 'CONJUNCTION', 'PREPOSITION'] },
      { title: 'SAT words minus their first letter', items: ['RAVEN', 'LATE', 'RODE', 'PINE'] }
    ]
  },
  {
    groups: [
      { title: 'Synonyms for FURY', items: ['IRE', 'WRATH', 'RAGE', 'INDIGNATION'] },
      { title: 'Figure out from clues', items: ['INFER', 'DEDUCE', 'SURMISE', 'GATHER'] },
      { title: 'What an author can do to a claim', items: ['CONCEDE', 'REFUTE', 'QUALIFY', 'SUBSTANTIATE'] },
      { title: 'Anagrams of math terms', items: ['ANGER', 'GLEAN', 'MAIDEN', 'ONCE'] }
    ]
  },
  {
    groups: [
      { title: 'Slow-witted', items: ['DIM', 'DULL', 'VACUOUS', 'DOLTISH'] },
      { title: 'Quadrilaterals', items: ['RHOMBUS', 'TRAPEZOID', 'KITE', 'PARALLELOGRAM'] },
      { title: 'Sentence structures', items: ['SIMPLE', 'COMPOUND', 'COMPLEX', 'COMPOUND-COMPLEX'] },
      { title: 'Math terms that describe people', items: ['OBTUSE', 'RADICAL', 'IRRATIONAL', 'SQUARE'] }
    ]
  },
  {
    groups: [
      { title: 'Synonyms for STUBBORN', items: ['OBSTINATE', 'ADAMANT', 'INTRANSIGENT', 'UNYIELDING'] },
      { title: 'Shrink back', items: ['CRINGE', 'RECOIL', 'WINCE', 'FLINCH'] },
      { title: 'Root CRED (believe)', items: ['CREDIBLE', 'CREDULOUS', 'CREDENCE', 'CREDENTIAL'] },
      { title: 'Start with an animal', items: ['DOGMATIC', 'RAMPANT', 'COWER', 'RATIFY'] }
    ]
  },
  {
    groups: [
      { title: 'Synonyms for SULLY', items: ['TAINT', 'TARNISH', 'BESMIRCH', 'DEFILE'] },
      { title: 'Algebra verbs', items: ['SIMPLIFY', 'FACTOR', 'EXPAND', 'EVALUATE'] },
      { title: 'Root LOQU (speak)', items: ['LOQUACIOUS', 'ELOQUENT', 'SOLILOQUY', 'COLLOQUIAL'] },
      { title: 'AB + ___ = SAT word', items: ['RIDGE', 'SOLVE', 'STAIN', 'ERRANT'] }
    ]
  },
  {
    groups: [
      { title: 'Synonyms for EAGER', items: ['GUNG-HO', 'ZEALOUS', 'ARDENT', 'FERVENT'] },
      { title: 'Synonyms for MAJESTIC', items: ['STATELY', 'AUGUST', 'IMPERIAL', 'GRAND'] },
      { title: 'Cause-and-effect transitions', items: ['THEREFORE', 'CONSEQUENTLY', 'THUS', 'HENCE'] },
      { title: 'Spelled backward, another word', items: ['LAUD', 'AVID', 'REGAL', 'EMIT'] }
    ]
  },
  {
    groups: [
      { title: 'Synonyms for DETERIORATE', items: ['ERODE', 'WITHER', 'ATROPHY', 'DEGENERATE'] },
      { title: 'Forms of nonfiction', items: ['MEMOIR', 'BIOGRAPHY', 'EDITORIAL', 'TREATISE'] },
      { title: 'Root MAL (bad)', items: ['MALICE', 'MALADY', 'MALIGN', 'MALEVOLENT'] },
      { title: 'Sound like two letters', items: ['ESSAY', 'EXCEL', 'ENVY', 'DECAY'] }
    ]
  },
  {
    groups: [
      { title: 'Extremely small', items: ['MINUSCULE', 'DIMINUTIVE', 'INFINITESIMAL', 'MICROSCOPIC'] },
      { title: 'Make furious', items: ['INFURIATE', 'ENRAGE', 'MADDEN', 'EXASPERATE'] },
      { title: 'Parts of a sentence', items: ['OBJECT', 'CLAUSE', 'PHRASE', 'APPOSITIVE'] },
      { title: 'Two pronunciations, two meanings', items: ['MINUTE', 'INCENSE', 'ENTRANCE', 'DESERT'] }
    ]
  },
  {
    groups: [
      { title: 'Synonyms for APPROVE', items: ['ENDORSE', 'CONFIRM', 'AUTHORIZE', 'GREEN-LIGHT'] },
      { title: 'Synonyms for BLUNDER', items: ['GAFFE', 'LAPSE', 'FAUX PAS', 'ERROR'] },
      { title: 'Ways to display data', items: ['HISTOGRAM', 'SCATTERPLOT', 'BOX PLOT', 'DOT PLOT'] },
      { title: 'Words that are their own opposites', items: ['SANCTION', 'CLEAVE', 'OVERSIGHT', 'TABLE'] }
    ]
  },
  {
    groups: [
      { title: 'Synonyms for LOUD', items: ['CLAMOROUS', 'BOISTEROUS', 'STRIDENT', 'RAUCOUS'] },
      { title: 'Synonyms for ENERGIZE', items: ['INVIGORATE', 'ENLIVEN', 'GALVANIZE', 'REVITALIZE'] },
      { title: 'Root VOC/VOKE (call)', items: ['EVOKE', 'REVOKE', 'ADVOCATE', 'EQUIVOCATE'] },
      { title: "Don't mean what they seem to", items: ['NOISOME', 'ENERVATE', 'RESTIVE', 'INVALUABLE'] }
    ]
  },
  {
    groups: [
      { title: 'Synonyms for HATE', items: ['DETEST', 'LOATHE', 'DESPISE', 'SCORN'] },
      { title: 'Synonyms for SKILLFUL', items: ['ADROIT', 'DEXTEROUS', 'NIMBLE', 'PROFICIENT'] },
      { title: 'Rhetorical devices', items: ['PARADOX', 'OXYMORON', 'ANALOGY', 'ANTITHESIS'] },
      { title: 'Letters in alphabetical order', items: ['ABHOR', 'ADEPT', 'DEFT', 'ABET'] }
    ]
  },
  {
    groups: [
      { title: 'Synonyms for SOCIABLE', items: ['AFFABLE', 'CONVIVIAL', 'AMIABLE', 'OUTGOING'] },
      { title: 'Synonyms for FUNNY', items: ['JOCULAR', 'DROLL', 'WITTY', 'HILARIOUS'] },
      { title: 'Algebra terms', items: ['EXPRESSION', 'VARIABLE', 'COEFFICIENT', 'CONSTANT'] },
      { title: 'Contain all five vowels', items: ['TENACIOUS', 'GREGARIOUS', 'EQUATION', 'FACETIOUS'] }
    ]
  },
  {
    groups: [
      { title: 'Synonyms for CARELESS', items: ['CURSORY', 'PERFUNCTORY', 'HAPHAZARD', 'SLIPSHOD'] },
      { title: 'Synonyms for SEIZE', items: ['USURP', 'CONFISCATE', 'APPROPRIATE', 'ANNEX'] },
      { title: 'Punctuation marks', items: ['SEMICOLON', 'APOSTROPHE', 'HYPHEN', 'ELLIPSIS'] },
      { title: 'Hidden punctuation marks', items: ['SLAPDASH', 'COMMANDEER', 'PERIODIC', 'COLONIZE'] }
    ]
  },
  {
    groups: [
      { title: 'Synonyms for IRRITABLE', items: ['IRASCIBLE', 'PEEVISH', 'TESTY', 'CANTANKEROUS'] },
      { title: 'Graph features', items: ['AXIS', 'ORIGIN', 'LEGEND', 'SCALE'] },
      { title: 'Roles in a story', items: ['PROTAGONIST', 'ANTAGONIST', 'FOIL', 'NARRATOR'] },
      { title: '___ + WORD', items: ['CROSS', 'PASS', 'KEY', 'FORE'] }
    ]
  },
  {
    groups: [
      { title: 'Synonyms for OBVIOUS', items: ['EVIDENT', 'MANIFEST', 'PATENT', 'OVERT'] },
      { title: 'Signs of things to come', items: ['PORTENT', 'HARBINGER', 'OMEN', 'PRESAGE'] },
      { title: 'Literary devices', items: ['IRONY', 'ALLUSION', 'FORESHADOWING', 'IMAGERY'] },
      { title: 'Sound like math terms', items: ['MIEN', 'PLAIN', 'SIGN', 'SOME'] }
    ]
  },
  {
    groups: [
      { title: 'Synonyms for HUMILIATE', items: ['DEMEAN', 'DEGRADE', 'BELITTLE', 'HUMBLE'] },
      { title: 'Synonyms for EQUIVOCATE', items: ['WAFFLE', 'DODGE', 'PREVARICATE', 'SIDESTEP'] },
      { title: 'Figurative language', items: ['METAPHOR', 'SIMILE', 'PERSONIFICATION', 'HYPERBOLE'] },
      { title: 'Math term plus one letter', items: ['IRATE', 'ABASE', 'HEDGE', 'FACET'] }
    ]
  },
  {
    groups: [
      { title: 'Synonyms for SPOIL', items: ['IMPAIR', 'BLIGHT', 'RUIN', 'DEFACE'] },
      { title: 'Synonyms for CORRUPT', items: ['CROOKED', 'DISHONEST', 'UNSCRUPULOUS', 'DEPRAVED'] },
      { title: 'Where a graph meets the x-axis', items: ['ZEROS', 'ROOTS', 'SOLUTIONS', 'X-INTERCEPTS'] },
      { title: 'Anagrams of body parts', items: ['KEEN', 'MAR', 'VENAL', 'BELOW'] }
    ]
  },
  {
    groups: [
      { title: 'Synonyms for ESSENTIAL', items: ['VITAL', 'INDISPENSABLE', 'REQUISITE', 'CRUCIAL'] },
      { title: 'Synonyms for UNORIGINAL', items: ['HACKNEYED', 'TRITE', 'BANAL', 'STALE'] },
      { title: 'Root GRESS (step)', items: ['DIGRESS', 'TRANSGRESS', 'REGRESS', 'EGRESS'] },
      { title: 'Math terms that double as SAT words', items: ['INTEGRAL', 'DERIVATIVE', 'TANGENT', 'EXPONENT'] }
    ]
  },
  {
    groups: [
      { title: 'Synonyms for STINGY', items: ['MISERLY', 'PARSIMONIOUS', 'TIGHTFISTED', 'CHEAP'] },
      { title: 'Agreements to stop fighting', items: ['TRUCE', 'CEASEFIRE', 'ACCORD', 'TREATY'] },
      { title: 'Root SCRIB/SCRIPT (write)', items: ['TRANSCRIBE', 'PROSCRIBE', 'MANUSCRIPT', 'CIRCUMSCRIBE'] },
      { title: 'Start with a body part', items: ['LEGIBLE', 'ARMISTICE', 'SKINFLINT', 'CHINTZY'] }
    ]
  },
  {
    groups: [
      { title: 'Synonyms for FRUITFUL', items: ['PROLIFIC', 'FERTILE', 'FECUND', 'BOUNTIFUL'] },
      { title: 'Parts of an argument', items: ['PREMISE', 'REASONING', 'REBUTTAL', 'CONCESSION'] },
      { title: 'Drama terms', items: ['SCENE', 'DIALOGUE', 'ASIDE', 'MONOLOGUE'] },
      { title: 'COUNTER + ___', items: ['CLAIM', 'PRODUCTIVE', 'ACT', 'POINT'] }
    ]
  },
  {
    groups: [
      { title: 'Synonyms for WANDER', items: ['ROAM', 'RAMBLE', 'ROVE', 'DRIFT'] },
      { title: 'Hard to understand', items: ['ESOTERIC', 'ABSTRUSE', 'RECONDITE', 'CRYPTIC'] },
      { title: 'Transitions that add a point', items: ['MOREOVER', 'FURTHERMORE', 'ADDITIONALLY', 'BESIDES'] },
      { title: 'Hidden math terms', items: ['MEANDER', 'MODERATE', 'CONSUMMATE', 'ARCANE'] }
    ]
  },
  {
    groups: [
      { title: 'Synonyms for EQUALITY', items: ['EQUIVALENCE', 'EVENNESS', 'SAMENESS', 'BALANCE'] },
      { title: 'Synonyms for AGREEMENT', items: ['CONCORD', 'CONSENSUS', 'UNANIMITY', 'ASSENT'] },
      { title: 'Modal verbs', items: ['CAN', 'MIGHT', 'MUST', 'SHOULD'] },
      { title: 'DIS + ___ = SAT word', items: ['MAY', 'ARRAY', 'PARITY', 'CORD'] }
    ]
  },
  {
    groups: [
      { title: 'Criticized harshly', items: ['BERATED', 'CASTIGATED', 'LAMBASTED', 'EXCORIATED'] },
      { title: 'Emphasized', items: ['UNDERSCORED', 'HIGHLIGHTED', 'ACCENTUATED', 'SPOTLIGHTED'] },
      { title: 'Plot structure', items: ['EXPOSITION', 'RISING ACTION', 'CLIMAX', 'RESOLUTION'] },
      { title: 'Read backward, a new word', items: ['REVILED', 'REPAID', 'STRESSED', 'REWARD'] }
    ]
  },
  {
    groups: [
      { title: 'Look at closely', items: ['EXAMINE', 'INSPECT', 'PERUSE', 'SCRUTINIZE'] },
      { title: 'Question words', items: ['WHO', 'WHAT', 'WHERE', 'WHEN'] },
      { title: 'Forms of TO BE', items: ['IS', 'BEEN', 'WAS', 'WERE'] },
      { title: 'Sound like letters', items: ['QUEUE', 'EYE', 'WHY', 'ARE'] }
    ]
  },
  {
    groups: [
      { title: 'Make less severe', items: ['MITIGATE', 'ALLEVIATE', 'ASSUAGE', 'MOLLIFY'] },
      { title: 'Survive a hardship', items: ['ENDURE', 'BRAVE', 'WITHSTAND', 'OUTLAST'] },
      { title: 'Transitions that introduce an example', items: ['FOR INSTANCE', 'NAMELY', 'SPECIFICALLY', 'TO ILLUSTRATE'] },
      { title: 'Contronyms (their own opposites)', items: ['TEMPER', 'WEATHER', 'MOOT', 'SCREEN'] }
    ]
  },
  {
    groups: [
      { title: 'Synonyms for CONCEITED', items: ['ARROGANT', 'HAUGHTY', 'SMUG', 'PRETENTIOUS'] },
      { title: 'Spend wastefully', items: ['SQUANDER', 'DISSIPATE', 'FRITTER', 'SPLURGE'] },
      { title: 'Root PATH (feeling)', items: ['EMPATHY', 'APATHY', 'ANTIPATHY', 'PATHOS'] },
      { title: 'Sound like body parts', items: ['VAIN', 'WASTE', 'PALETTE', 'NAVAL'] }
    ]
  },
  {
    groups: [
      { title: 'Smooth-talking', items: ['FLUENT', 'SILVER-TONGUED', 'SUAVE', 'GLIB'] },
      { title: 'Done on purpose', items: ['PREMEDITATED', 'CALCULATED', 'WILLFUL', 'INTENTIONAL'] },
      { title: 'Sound devices in poetry', items: ['ALLITERATION', 'ASSONANCE', 'CONSONANCE', 'ONOMATOPOEIA'] },
      { title: 'Adjective or verb, depending on how you say it', items: ['DELIBERATE', 'ARTICULATE', 'ELABORATE', 'INTIMATE'] }
    ]
  }
];
