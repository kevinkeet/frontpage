// SAT Daily question bank — Math: student-produced response (type the answer).
window.SAT_QUESTIONS = (window.SAT_QUESTIONS || []).concat([
  // ── Algebra ──────────────────────────────────────────────────────────
  // alg-lin1: linear equations in one variable
  { skill: 'alg-lin1', d: 1, type: 'spr', q: 'If 4(x − 3) = 2x + 10, what is the value of x?', ans: ['11'], exp: 'Distribute: 4x − 12 = 2x + 10, so 2x = 22 and x = 11.' },
  { skill: 'alg-lin1', d: 1, type: 'spr', passage: 'A plumber charges a $65 service fee plus $40 per hour of labor. The total charge for one repair job was $245.', q: 'For how many hours did the plumber work on this job?', ans: ['4.5'], exp: 'Solve 65 + 40h = 245: 40h = 180, so h = 4.5 hours.' },
  { skill: 'alg-lin1', d: 2, type: 'spr', q: 'What value of x satisfies the equation (2/3)x − 5 = (1/4)x + 5?', ans: ['24'], exp: 'Multiply every term by 12 to clear fractions: 8x − 60 = 3x + 60, so 5x = 120 and x = 24.' },
  { skill: 'alg-lin1', d: 3, type: 'spr', q: 'In the equation 3(kx − 2) = 12x + c, k and c are constants. If the equation has infinitely many solutions, what is the value of k + c?', ans: ['-2'], exp: 'The left side is 3kx − 6; for infinitely many solutions both sides must be identical, so 3k = 12 (k = 4) and c = −6. Then k + c = −2.' },

  // alg-lin2: linear equations in two variables
  { skill: 'alg-lin2', d: 1, type: 'spr', passage: 'A bakery sells muffins for $3 each and scones for $4 each. On Saturday, the bakery earned a total of $120 from muffins and scones, and it sold 16 muffins.', q: 'How many scones did the bakery sell on Saturday?', ans: ['18'], exp: 'Use 3m + 4s = 120 with m = 16: 48 + 4s = 120, so 4s = 72 and s = 18.' },
  { skill: 'alg-lin2', d: 2, type: 'spr', q: 'In the xy-plane, the graph of 5x − 2y = 30 intersects the y-axis at the point (0, b). What is the value of b?', ans: ['-15'], exp: 'On the y-axis x = 0, so −2y = 30 and y = −15.' },
  { skill: 'alg-lin2', d: 3, type: 'spr', q: 'What is the slope of the graph of 3(y − 4x) = 2x + 9 in the xy-plane?', ans: ['14/3'], exp: 'Distribute and isolate y: 3y − 12x = 2x + 9 gives 3y = 14x + 9, so y = (14/3)x + 3 and the slope is 14/3.' },

  // alg-linfunc: linear functions
  { skill: 'alg-linfunc', d: 1, type: 'spr', q: 'The function f is defined by f(x) = (3/4)x + 9. If f(a) = 21, what is the value of a?', ans: ['16'], exp: 'Set (3/4)a + 9 = 21, so (3/4)a = 12 and a = 12 · (4/3) = 16.' },
  { skill: 'alg-linfunc', d: 2, type: 'spr', passage: 'The total cost, in dollars, to rent a kayak is a linear function of the number of hours it is rented. Renting the kayak for 2 hours costs $38, and renting it for 5 hours costs $77.', q: 'What is the total cost, in dollars, to rent the kayak for 8 hours?', ans: ['116'], exp: 'The rate is (77 − 38)/(5 − 2) = 13 dollars per hour, so 8 hours costs 77 + 3(13) = 116 dollars.' },

  // alg-sys: systems of two linear equations
  { skill: 'alg-sys', d: 1, type: 'spr', q: 'The solution to the system of equations 3x + y = 19 and y = x − 1 is (x, y). What is the value of y?', ans: ['4'], exp: 'Substitute y = x − 1: 3x + x − 1 = 19, so 4x = 20 and x = 5. Then y = 5 − 1 = 4.' },
  { skill: 'alg-sys', d: 2, type: 'spr', passage: 'A coffee roaster mixes beans that cost $9 per pound with beans that cost $14 per pound to make 50 pounds of a blend. The total cost of the beans in the blend is $550.', q: 'How many pounds of the $14-per-pound beans are in the blend?', ans: ['20'], exp: 'With a + b = 50 and 9a + 14b = 550, substitute a = 50 − b: 450 + 5b = 550, so b = 20 pounds.' },
  { skill: 'alg-sys', d: 3, type: 'spr', q: 'In the system of equations ax + 3y = 12 and 4x + by = 6, a and b are constants. If the system has infinitely many solutions, what is the value of a + b?', ans: ['19/2'], exp: 'The first equation must be a multiple of the second; since 12 = 2 · 6, the first equation is 2 times the second, so a = 8 and 3 = 2b gives b = 3/2. Then a + b = 19/2.' },

  // alg-ineq: linear inequalities
  { skill: 'alg-ineq', d: 2, type: 'spr', q: 'What is the greatest integer value of x that satisfies the inequality 7 − 3x > 2(x − 9)?', ans: ['4'], exp: 'Distribute: 7 − 3x > 2x − 18, so 25 > 5x and x < 5. The greatest integer less than 5 is 4.' },
  { skill: 'alg-ineq', d: 3, type: 'spr', q: 'The integer x satisfies both 2x + 3 > 11 and 5x − 4 < 31. What is one possible value of x?', ans: ['5', '6'], exp: 'The first inequality gives x > 4 and the second gives 5x < 35, so x < 7. The integers strictly between 4 and 7 are 5 and 6.' },

  // ── Advanced Math ────────────────────────────────────────────────────
  // adv-equiv: equivalent expressions
  { skill: 'adv-equiv', d: 1, type: 'spr', q: 'If (x + 3)(x − k) = x² − 5x − 24 for all values of x, where k is a constant, what is the value of k?', ans: ['8'], exp: 'Expanding gives a constant term of −3k, so −3k = −24 and k = 8. Check: the x-term is (3 − 8)x = −5x.' },
  { skill: 'adv-equiv', d: 1, type: 'spr', q: 'The expression 3x(2x − 5) + 4x is equivalent to ax² + bx, where a and b are constants. What is the value of b?', ans: ['-11'], exp: 'Distribute: 6x² − 15x + 4x = 6x² − 11x, so b = −11.' },
  { skill: 'adv-equiv', d: 2, type: 'spr', q: 'If (ax + 3)² = 16x² + bx + 9 for all values of x, where a and b are constants and a > 0, what is the value of b?', ans: ['24'], exp: 'Expanding gives a²x² + 6ax + 9, so a² = 16 and a = 4. Then b = 6a = 24.' },
  { skill: 'adv-equiv', d: 3, type: 'spr', q: 'For x > 0, the expression (x³ · ∛x) / √x is equivalent to xᵃ, where a is a constant. What is the value of a?', ans: ['17/6'], exp: 'Write the radicals as exponents: x³ · x^(1/3) / x^(1/2) = x^(3 + 1/3 − 1/2). Over a common denominator, 18/6 + 2/6 − 3/6 = 17/6.' },

  // adv-nonlinfunc: nonlinear functions
  { skill: 'adv-nonlinfunc', d: 1, type: 'spr', q: 'The function f is defined by f(x) = 2x² − 3x + 1. What is the value of f(−2)?', ans: ['15'], exp: 'Substitute carefully: 2(−2)² − 3(−2) + 1 = 8 + 6 + 1 = 15.' },
  { skill: 'adv-nonlinfunc', d: 1, type: 'spr', passage: 'A biologist models the number of fish in a pond t years after the pond was stocked with the function P(t) = 80(1.5)ᵗ.', q: 'According to the model, how many fish are in the pond 2 years after it was stocked?', ans: ['180'], exp: 'P(2) = 80(1.5)² = 80(2.25) = 180.' },
  { skill: 'adv-nonlinfunc', d: 2, type: 'spr', q: 'In the xy-plane, the vertex of the graph of y = 2x² − 12x + 23 is (h, k). What is the value of h + k?', ans: ['8'], exp: 'The vertex x-coordinate is h = −(−12)/(2 · 2) = 3, and k = 2(9) − 12(3) + 23 = 5. So h + k = 8.' },
  { skill: 'adv-nonlinfunc', d: 2, type: 'spr', passage: 'The number of users of a new app t months after launch is modeled by the function U(t) = 1,500 · 2^(t/4).', q: 'According to the model, how many users will the app have 12 months after launch?', ans: ['12000'], exp: 'U(12) = 1,500 · 2^(12/4) = 1,500 · 2³ = 1,500 · 8 = 12,000.' },
  { skill: 'adv-nonlinfunc', d: 3, type: 'spr', q: 'The function f is defined by f(x) = a(x − 2)(x − 8), where a is a constant. If f(0) = 32, what is the minimum value of f(x)?', ans: ['-18'], exp: 'f(0) = a(−2)(−8) = 16a = 32, so a = 2. The vertex is midway between the zeros at x = 5, and f(5) = 2(3)(−3) = −18.' },

  // adv-nonlineq: nonlinear equations
  { skill: 'adv-nonlineq', d: 1, type: 'spr', q: 'What is the positive solution to the equation x² − 2x − 35 = 0?', ans: ['7'], exp: 'Factor: (x − 7)(x + 5) = 0, so x = 7 or x = −5. The positive solution is 7.' },
  { skill: 'adv-nonlineq', d: 2, type: 'spr', q: 'What is the sum of the solutions to the equation 2x² − 9x + 4 = 0?', ans: ['9/2'], exp: 'Factor: (2x − 1)(x − 4) = 0, so the solutions are 1/2 and 4, and their sum is 9/2. (For ax² + bx + c = 0 the sum is always −b/a.)' },
  { skill: 'adv-nonlineq', d: 2, type: 'spr', q: 'What is one possible value of x that satisfies the equation x(x + 4) = 21?', ans: ['3', '-7'], exp: 'Rewrite as x² + 4x − 21 = 0 and factor: (x + 7)(x − 3) = 0, so x = 3 or x = −7.' },
  { skill: 'adv-nonlineq', d: 3, type: 'spr', q: 'What is the solution to the equation √(x + 10) = x − 2?', ans: ['6'], exp: 'Squaring gives x + 10 = x² − 4x + 4, so x² − 5x − 6 = 0 and x = 6 or x = −1. Checking, x = −1 makes the right side −3, which cannot equal a square root, so only x = 6 works.' },
  { skill: 'adv-nonlineq', d: 3, type: 'spr', q: 'In the equation 2x² − 12x + c = 0, c is a constant. If the equation has exactly one real solution, what is the value of c?', ans: ['18'], exp: 'Exactly one real solution means the discriminant is 0: (−12)² − 4(2)(c) = 144 − 8c = 0, so c = 18.' },

  // ── Problem-Solving and Data Analysis ────────────────────────────────
  // psda-ratio: ratios, rates, proportions, units
  { skill: 'psda-ratio', d: 1, type: 'spr', q: 'A paint color is made by mixing blue paint and white paint in a ratio of 5 to 3. How many quarts of blue paint are needed to mix with 4.5 quarts of white paint?', ans: ['7.5'], exp: 'Set up the proportion 5/3 = b/4.5, so b = 4.5 · 5/3 = 7.5 quarts.' },
  { skill: 'psda-ratio', d: 2, type: 'spr', q: 'A car is traveling at a constant speed of 66 feet per second. What is the car’s speed in miles per hour? (1 mile = 5,280 feet)', ans: ['45'], exp: 'Multiply by 3,600 seconds per hour and divide by 5,280 feet per mile: 66 · 3,600 / 5,280 = 45 miles per hour.' },
  { skill: 'psda-ratio', d: 3, type: 'spr', q: 'On a scale drawing of a house, 1 inch represents 6 feet. A rectangular room is shown on the drawing as 2.5 inches by 3 inches. What is the actual area of the room, in square feet?', ans: ['270'], exp: 'Convert each dimension before multiplying: 2.5 · 6 = 15 feet and 3 · 6 = 18 feet, so the area is 15 · 18 = 270 square feet. (Areas scale by 6² = 36, not 6.)' },

  // psda-percent: percentages
  { skill: 'psda-percent', d: 1, type: 'spr', q: 'A bicycle helmet regularly priced at $80 is on sale for 15% off. What is the sale price of the helmet, in dollars?', ans: ['68'], exp: 'Paying 85% of the price: 0.85 · 80 = 68 dollars.' },
  { skill: 'psda-percent', d: 2, type: 'spr', q: 'The population of a town increased from 12,500 to 14,000. The population increased by p%. What is the value of p?', ans: ['12'], exp: 'Percent change = (14,000 − 12,500)/12,500 = 1,500/12,500 = 0.12, so p = 12.' },
  { skill: 'psda-percent', d: 2, type: 'spr', passage: 'A customer bought a pair of headphones that were discounted 20% from the original price. An 8% sales tax was then applied to the discounted price, and the customer paid a total of $54.', q: 'What was the original price of the headphones, in dollars?', ans: ['62.5'], exp: 'The total is P · 0.80 · 1.08 = 0.864P, so 0.864P = 54 and P = 62.50 dollars.' },

  // psda-1var: one-variable data
  { skill: 'psda-1var', d: 1, type: 'spr', q: 'What is the median of the data set 14, 9, 22, 17, 11, 9, 20, 16?', ans: ['15'], exp: 'In order: 9, 9, 11, 14, 16, 17, 20, 22. With 8 values the median is the mean of the 4th and 5th values: (14 + 16)/2 = 15.' },
  { skill: 'psda-1var', d: 3, type: 'spr', q: 'A data set consists of the five values 6, 9, 11, 14, and x, where x > 14. If the mean of the data set is equal to its median, what is the value of x?', ans: ['15'], exp: 'Because x > 14, the median is the middle value 11. Setting the mean equal to 11 gives (40 + x)/5 = 11, so x = 15.' },

  // psda-prob: probability and conditional probability
  { skill: 'psda-prob', d: 1, type: 'spr', q: 'An integer is selected at random from the integers 1 through 40, inclusive. What is the probability that the integer selected is a multiple of 6?', ans: ['3/20'], exp: 'The multiples of 6 from 1 to 40 are 6, 12, 18, 24, 30, 36, which is 6 of 40 integers, so the probability is 6/40 = 3/20.' },
  { skill: 'psda-prob', d: 2, type: 'spr', passage: 'Last month a veterinary clinic saw 160 pets: 96 dogs and 64 cats. Of the dogs, 72 were up to date on their vaccinations. Of the cats, 40 were up to date on their vaccinations.', q: 'If one of the pets that was up to date on its vaccinations is selected at random, what is the probability that the pet is a cat?', ans: ['5/14'], exp: 'The condition restricts the group to the 72 + 40 = 112 up-to-date pets, and 40 of them are cats, so the probability is 40/112 = 5/14.' },

  // ── Geometry and Trigonometry ────────────────────────────────────────
  // geo-area: area and volume
  { skill: 'geo-area', d: 1, type: 'spr', q: 'A rectangle has a length of 14 inches and a perimeter of 46 inches. What is the area of the rectangle, in square inches?', ans: ['126'], exp: 'From 2(14) + 2w = 46, the width is w = 9, so the area is 14 · 9 = 126 square inches.' },
  { skill: 'geo-area', d: 2, type: 'spr', q: 'A right circular cylinder has a radius of 4 centimeters and a volume of 112π cubic centimeters. What is the height of the cylinder, in centimeters?', ans: ['7'], exp: 'Use V = πr²h: 112π = π(4²)h = 16πh, so h = 7.' },
  { skill: 'geo-area', d: 3, type: 'spr', q: 'An equilateral triangle has a perimeter of 18. The area of the triangle can be written as k√3, where k is a constant. What is the value of k?', ans: ['9'], exp: 'Each side is 6, and the area of an equilateral triangle with side s is (√3/4)s² = (√3/4)(36) = 9√3, so k = 9.' },

  // geo-lines: lines, angles, and triangles
  { skill: 'geo-lines', d: 1, type: 'spr', q: 'Angles P and Q are complementary, and the measure of angle P is 4 times the measure of angle Q. What is the measure, in degrees, of angle P?', ans: ['72'], exp: 'Complementary angles sum to 90°: 4Q + Q = 90, so Q = 18° and P = 72°.' },
  { skill: 'geo-lines', d: 2, type: 'spr', q: 'Two parallel lines are intersected by a transversal. Two of the angles formed are same-side interior angles with measures (3x + 10)° and (5x − 30)°. What is the measure, in degrees, of the larger of these two angles?', ans: ['95'], exp: 'Same-side interior angles are supplementary: 8x − 20 = 180, so x = 25. The angles are 85° and 95°, and the larger is 95°.' },

  // geo-trig: right triangles and trigonometry
  { skill: 'geo-trig', d: 1, type: 'spr', q: 'The legs of a right triangle have lengths 7 and 24. What is the length of the hypotenuse?', ans: ['25'], exp: 'By the Pythagorean theorem, c² = 7² + 24² = 49 + 576 = 625, so c = 25.' },
  { skill: 'geo-trig', d: 2, type: 'spr', q: 'In right triangle ABC, angle C is the right angle and cos A = 5/13. What is the value of sin B?', ans: ['5/13'], exp: 'Angles A and B are complementary, so sin B = cos A = 5/13 (both equal AC/AB).' },
  { skill: 'geo-trig', d: 3, type: 'spr', q: 'In right triangle XYZ, angle Y is the right angle, sin X = 3/5, and XZ = 35. What is the perimeter of triangle XYZ?', ans: ['84'], exp: 'XZ is the hypotenuse, so the side opposite X is YZ = (3/5)(35) = 21. Then XY = √(35² − 21²) = 28, and the perimeter is 35 + 21 + 28 = 84.' },

  // geo-circles: circles
  { skill: 'geo-circles', d: 2, type: 'spr', q: 'A circle has a radius of 12 centimeters. An arc of the circle is intercepted by a central angle of 150°. The length of the arc is kπ centimeters. What is the value of k?', ans: ['10'], exp: 'Arc length = (150/360) · 2π(12) = (5/12)(24π) = 10π, so k = 10.' },
  { skill: 'geo-circles', d: 3, type: 'spr', q: 'In the xy-plane, the graph of x² + y² + 10x − 4y = 20 is a circle. What is the radius of the circle?', ans: ['7'], exp: 'Complete the square: (x² + 10x + 25) + (y² − 4y + 4) = 20 + 25 + 4, so (x + 5)² + (y − 2)² = 49 and the radius is √49 = 7.' }
]);
