import type { Lesson } from "./types";

const topic = "Work, Force and Energy";
const topicSlug = "work-force-energy";

export const physicsLessons: Lesson[] = [
  {
    slug: "forces-push-and-pull",
    subject: "science",
    subjectLabel: "Science",
    discipline: "Physics",
    topic,
    topicSlug,
    title: "Forces are pushes and pulls",
    grades: [5, 6],
    summary: "A force is a push or a pull. A force can start an object, stop it, speed it up, slow it down, or change its direction.",
    keywords: ["force", "push", "pull", "motion", "start", "stop", "direction"],
    sections: [
      {
        heading: "What a force is",
        paragraphs: [
          "A force is a push or a pull. You use a force when you open a door, kick a ball, or lift a bag.",
          "A force is not the same thing as speed. The force is the push or pull. The motion is what the object does after that push or pull.",
        ],
      },
      {
        heading: "What a force can change",
        paragraphs: [
          "A force can make a still object start moving. It can slow a moving object down or stop it. It can make an object go faster, and it can make an object turn.",
          "If nothing pushes or pulls an object, and it is already sitting still, it stays still. If it is already sliding on a very smooth surface, it keeps going. Real surfaces always push back a little, and that push is friction.",
        ],
      },
    ],
    formulas: [],
    examples: [
      {
        title: "A rolling ball",
        prompt: "A ball is still. A student kicks it, and it rolls, then stops.",
        steps: [
          "The kick is a push, so it is a force. It makes the still ball start moving.",
          "The ground rubs on the ball. That rub is a force called friction, and it slows the ball until it stops.",
        ],
        answer: "The kick starts the motion. Friction stops it.",
      },
    ],
    practice: [
      {
        id: "kick-or-speed",
        question: "Is the kick a force, or is it the ball's speed?",
        hint: "A force is the push or the pull itself.",
        answer: "The kick is a force.",
        accepted: ["force", "a force", "the kick is a force"],
      },
    ],
    watchouts: [
      "Students sometimes call the motion a force. The motion is the result. The force is the push or pull.",
    ],
  },
  {
    slug: "measuring-force",
    subject: "science",
    subjectLabel: "Science",
    discipline: "Physics",
    topic,
    topicSlug,
    title: "Measuring force in newtons",
    grades: [5, 6, 7, 8],
    summary: "Force is measured in newtons (N). Weight is the pull of gravity, and a mass of 1 kg weighs about 9.8 N.",
    keywords: ["newton", "weight", "gravity", "spring scale", "mass", "kilogram", "g"],
    sections: [
      {
        heading: "The newton",
        paragraphs: [
          "The unit of force is the newton, written N. A spring scale measures force. The scale stretches more when the pull is stronger, and the number of newtons is larger.",
          "One newton is about the weight of a small apple with a mass of 100 g. A bigger pull is a bigger number of newtons.",
        ],
      },
      {
        heading: "Mass and weight",
        paragraphs: [
          "Mass tells how much matter is in an object. It is measured in kilograms. Weight is the force of gravity on that mass, so weight is measured in newtons.",
          "Near Earth, weight = mass × 9.8. The 9.8 has the unit N/kg. A mass of 1 kg weighs 9.8 N. On the Moon the mass would be the same, but the weight would be smaller, because the Moon's gravity is weaker.",
          "In class, a rough estimate sometimes uses 10 instead of 9.8. Bright Desk's calculator uses 9.8.",
        ],
      },
    ],
    formulas: [
      {
        name: "Weight",
        expression: "W = m × 9.8",
        meaning: "Weight in newtons equals mass in kilograms times 9.8 N/kg.",
      },
    ],
    examples: [
      {
        title: "A 2 kg bag",
        prompt: "What is the weight of a bag of mass 2 kg on Earth?",
        steps: [
          "Weight = mass × 9.8.",
          "Weight = 2 × 9.8 = 19.6.",
          "The unit of weight is the newton.",
        ],
        answer: "19.6 N",
      },
    ],
    practice: [
      {
        id: "half-kilo",
        question: "What is the weight, in newtons, of a mass of 0.5 kg on Earth? Use g = 9.8.",
        hint: "Multiply the mass by 9.8.",
        answer: "4.9 N",
        accepted: ["4.9", "4.9 n", "4.9 newtons"],
      },
    ],
    watchouts: [
      "Kilograms measure mass. Newtons measure force, including weight. Do not write a weight in kilograms.",
    ],
  },
  {
    slug: "kinds-of-forces",
    subject: "science",
    subjectLabel: "Science",
    discipline: "Physics",
    topic,
    topicSlug,
    title: "Contact forces and forces at a distance",
    grades: [5, 6, 7],
    summary: "Some forces need a touch, such as friction and a kick. Gravity and magnetism can pull without a touch.",
    keywords: ["friction", "gravity", "magnet", "contact", "non-contact", "air resistance", "drag"],
    sections: [
      {
        heading: "Forces that touch",
        paragraphs: [
          "A contact force acts where two things touch. A kick, a catch, the support from a chair, and friction are contact forces.",
          "Friction is the force that opposes sliding. Rough surfaces make more friction than smooth ones. Friction lets shoes grip the ground, and it also slows a sliding book. Air resistance is friction from the air. It pushes against a moving object.",
        ],
      },
      {
        heading: "Forces that act across a gap",
        paragraphs: [
          "A non-contact force acts without a touch. Gravity pulls every mass toward every other mass. Earth's gravity pulls you downward, which is your weight.",
          "A magnet pulls iron, nickel, and cobalt, and it can also push another magnet away. You can feel that pull before the magnet touches the object.",
        ],
      },
    ],
    formulas: [],
    examples: [
      {
        title: "A book on a table",
        prompt: "A book lies still on a table. Which forces act on it?",
        steps: [
          "Gravity pulls the book down. That force is the book's weight.",
          "The table pushes up on the book where they touch. That upward push is a contact force.",
          "The two forces balance, so the book stays still.",
        ],
        answer: "Gravity pulls down and the table pushes up.",
      },
    ],
    practice: [
      {
        id: "magnet-kind",
        question: "Is the pull of a magnet a contact force or a non-contact force?",
        hint: "Ask whether the magnet must touch the object.",
        answer: "non-contact",
        accepted: ["non contact", "a non-contact force", "non-contact force"],
      },
    ],
    watchouts: [
      "Friction opposes sliding. It does not start every motion. A push can start the motion, and friction then works against it.",
    ],
  },
  {
    slug: "balanced-and-unbalanced-forces",
    subject: "science",
    subjectLabel: "Science",
    discipline: "Physics",
    topic,
    topicSlug,
    title: "Balanced and unbalanced forces",
    grades: [6, 7, 8],
    summary: "Balanced forces leave the motion unchanged. Unbalanced forces change an object's speed or direction. At grade 8, F = m × a.",
    keywords: ["balanced", "unbalanced", "net force", "newton first law", "acceleration", "f=ma", "inertia"],
    sections: [
      {
        heading: "Balanced forces",
        paragraphs: [
          "Forces are balanced when the pushes and pulls cancel. The net force is zero. A still object stays still. A moving object keeps the same speed and the same direction.",
          "A book on a table is an example. Gravity pulls down and the table pushes up with the same size of force. A car moving at a steady speed on a flat road is another: the engine's forward force matches the friction and air resistance backward.",
        ],
      },
      {
        heading: "Unbalanced forces",
        paragraphs: [
          "Forces are unbalanced when one direction wins. The object speeds up, slows down, or turns. That change in motion is an acceleration.",
          "The size of the winning force matters. A stronger net force changes the motion more quickly. A larger mass changes its motion more slowly under the same force.",
          "At grade 8 this is written F = m × a. F is the net force in newtons, m is the mass in kilograms, and a is the acceleration in metres per second squared. One newton is the force that gives a mass of 1 kg an acceleration of 1 m/s².",
        ],
      },
    ],
    formulas: [
      {
        name: "Net force",
        expression: "F = m × a",
        meaning: "Net force in newtons equals mass in kilograms times acceleration in m/s². Use this in grade 8.",
      },
    ],
    examples: [
      {
        title: "A wagon that speeds up",
        prompt: "A wagon of mass 10 kg speeds up at 2 m/s². What net force is acting?",
        steps: [
          "The motion is changing, so the forces are unbalanced.",
          "F = m × a = 10 × 2 = 20.",
          "The unit is the newton.",
        ],
        answer: "20 N",
      },
    ],
    practice: [
      {
        id: "steady-book",
        question: "A book rests on a table and does not move. Are the forces on it balanced or unbalanced?",
        hint: "If the motion is not changing, the forces cancel.",
        answer: "balanced",
        accepted: ["balanced forces", "they are balanced"],
      },
      {
        id: "four-kilo",
        question: "A mass of 4 kg accelerates at 3 m/s². What is the net force?",
        hint: "Multiply mass by acceleration.",
        answer: "12 N",
        accepted: ["12", "12 n", "12 newtons"],
      },
    ],
    watchouts: [
      "Constant speed in a straight line means the forces are balanced, even though the object is moving.",
      "F = m × a uses the net force, not every single force by itself.",
    ],
  },
  {
    slug: "what-is-work",
    subject: "science",
    subjectLabel: "Science",
    discipline: "Physics",
    topic,
    topicSlug,
    title: "What work means in physics",
    grades: [6, 7, 8],
    summary: "Work is done when a force moves an object in the direction of that force. Work = force × distance, and the unit is the joule.",
    keywords: ["work", "joule", "force times distance", "wall", "no movement", "same direction"],
    sections: [
      {
        heading: "Work needs movement",
        paragraphs: [
          "In everyday speech, work means any hard effort. In physics, work has a stricter meaning. Work is done only when a force moves an object along the direction of that force.",
          "If you push a wall and the wall does not move, you may feel tired, but the work done on the wall is zero. There is a force, but the distance moved is zero.",
        ],
      },
      {
        heading: "The formula and the joule",
        paragraphs: [
          "When the force and the distance point the same way, work = force × distance. Force is in newtons, distance is in metres, and work is in joules (J). One joule is the work done by a force of 1 N moving an object 1 m.",
          "If the force is sideways to the movement, that force does no work. When you carry a bag along a level corridor at a steady height, your upward pull balances the weight, but the bag's movement is horizontal. That upward force does no work. Your muscles still use energy, because the body is more complicated than the bag alone.",
          "A force opposite the movement, such as friction on a sliding box, takes energy out of the motion. For grades 6 to 8, say that friction does negative work: it removes energy from the moving object and warms the surfaces.",
        ],
      },
    ],
    formulas: [
      {
        name: "Work",
        expression: "W = F × d",
        meaning: "Work in joules equals force in newtons times distance in metres, when they point the same way.",
      },
    ],
    examples: [
      {
        title: "Pushing a box",
        prompt: "A student pushes a box with a force of 40 N and it slides 3 m in that direction. How much work is done?",
        steps: [
          "The force and the distance point the same way, so W = F × d.",
          "W = 40 × 3 = 120.",
          "The unit is the joule.",
        ],
        answer: "120 J",
      },
    ],
    practice: [
      {
        id: "still-wall",
        question: "You push a stuck door with 50 N and it does not move. How much work do you do on the door?",
        hint: "Work needs a distance. The distance here is zero.",
        answer: "0 J",
        accepted: ["0", "zero", "0 joules", "no work"],
      },
      {
        id: "ten-metres",
        question: "A force of 12 N moves a trolley 5 m in the same direction. How much work is done?",
        hint: "Multiply 12 by 5.",
        answer: "60 J",
        accepted: ["60", "60 j", "60 joules"],
      },
    ],
    watchouts: [
      "Effort without movement is not work in physics.",
      "Do not multiply a force by a distance that is perpendicular to that force.",
    ],
  },
  {
    slug: "energy-around-you",
    subject: "science",
    subjectLabel: "Science",
    discipline: "Physics",
    topic,
    topicSlug,
    title: "Energy is the ability to do work",
    grades: [5, 6, 7],
    summary: "Energy is the ability to do work or to make a change. It is measured in joules, the same unit as work.",
    keywords: ["energy", "joule", "chemical", "heat", "light", "sound", "stored", "movement"],
    sections: [
      {
        heading: "A working definition",
        paragraphs: [
          "Energy is what lets a force do work, or lets something change. A moving hammer can drive a nail. Food lets you lift a bag. A battery can light a lamp. Each of those has energy.",
          "Energy is measured in joules, just like work. Giving an object 20 J of energy means you have given it the ability to do 20 J of work.",
        ],
      },
      {
        heading: "Forms you can name",
        paragraphs: [
          "Kinetic energy is the energy of movement. A rolling ball has it. Potential energy is stored energy. A book on a high shelf has gravitational potential energy, because gravity can pull it down.",
          "Other forms appear in the same topic. Chemical energy is stored in food and fuel. Thermal energy is the energy of warmer matter. Light and sound carry energy too. A force is not a form of energy. A force can transfer energy when it does work.",
        ],
      },
    ],
    formulas: [],
    examples: [
      {
        title: "A raised book",
        prompt: "A student lifts a book onto a shelf. What energy does the book gain?",
        steps: [
          "The student does work against gravity.",
          "The book is higher than before, so it stores gravitational potential energy.",
        ],
        answer: "Gravitational potential energy",
      },
    ],
    practice: [
      {
        id: "rolling",
        question: "A ball is rolling across the floor. Which form of energy does the motion give it: kinetic or potential?",
        hint: "Kinetic energy belongs to movement.",
        answer: "kinetic",
        accepted: ["kinetic energy"],
      },
    ],
    watchouts: [
      "Force and energy are different. A force is a push or pull, measured in newtons. Energy is the ability to do work, measured in joules.",
    ],
  },
  {
    slug: "kinetic-and-potential-energy",
    subject: "science",
    subjectLabel: "Science",
    discipline: "Physics",
    topic,
    topicSlug,
    title: "Kinetic energy and gravitational potential energy",
    grades: [6, 7, 8],
    summary: "Kinetic energy is ½mv². Gravitational potential energy is mgh, with g = 9.8 N/kg on this site. Doubling speed multiplies kinetic energy by 4.",
    keywords: ["kinetic", "potential", "one half mv squared", "mgh", "height", "speed", "stored"],
    sections: [
      {
        heading: "Kinetic energy",
        paragraphs: [
          "Kinetic energy is the energy an object has because it is moving. KE = ½ × mass × speed². Mass is in kilograms, speed is in metres per second, and energy is in joules.",
          "The speed is squared. If the speed doubles and the mass stays the same, the kinetic energy becomes 4 times as large. If the speed becomes 3 times as large, the kinetic energy becomes 9 times as large. A small increase in speed adds more energy than the same increase in mass.",
        ],
      },
      {
        heading: "Gravitational potential energy",
        paragraphs: [
          "Gravitational potential energy is stored because of height. GPE = mass × 9.8 × height. Height is measured from a level you choose and call zero, such as the floor or the ground.",
          "A higher object, or a heavier object, stores more of this energy. On the floor you chose as zero, the gravitational potential energy is 0 J, even if the object has mass. Lifting it does work, and that work is stored as extra potential energy.",
        ],
      },
    ],
    formulas: [
      {
        name: "Kinetic energy",
        expression: "KE = ½ × m × v²",
        meaning: "Kinetic energy in joules. Mass in kilograms, speed in metres per second.",
      },
      {
        name: "Gravitational potential energy",
        expression: "GPE = m × 9.8 × h",
        meaning: "Potential energy in joules from a chosen zero height. This site uses g = 9.8 N/kg.",
      },
    ],
    examples: [
      {
        title: "A running student",
        prompt: "A student of mass 40 kg runs at 3 m/s. What is the kinetic energy?",
        steps: [
          "KE = ½ × m × v².",
          "v² = 3 × 3 = 9.",
          "KE = ½ × 40 × 9 = 20 × 9 = 180.",
        ],
        answer: "180 J",
      },
      {
        title: "A book on a shelf",
        prompt: "A book of mass 1 kg is 2 m above the floor. Take the floor as zero. What is its gravitational potential energy?",
        steps: [
          "GPE = m × 9.8 × h.",
          "GPE = 1 × 9.8 × 2 = 19.6.",
        ],
        answer: "19.6 J",
      },
    ],
    practice: [
      {
        id: "double-speed",
        question: "A trolley doubles its speed and its mass stays the same. By what number do you multiply its kinetic energy?",
        hint: "Speed is squared. 2 squared is 4.",
        answer: "4",
        accepted: ["four", "4 times", "multiplied by 4"],
      },
      {
        id: "two-kg-shelf",
        question: "A box of mass 2 kg is lifted 3 m. Using g = 9.8, what gravitational potential energy does it gain?",
        hint: "Multiply 2 × 9.8 × 3.",
        answer: "58.8 J",
        accepted: ["58.8", "58.8 j", "58.8 joules"],
      },
    ],
    watchouts: [
      "Square the speed before you multiply by the mass. Do not square the whole of ½mv.",
      "Say which level is height zero before you give a potential energy.",
    ],
  },
  {
    slug: "energy-changes",
    subject: "science",
    subjectLabel: "Science",
    discipline: "Physics",
    topic,
    topicSlug,
    title: "How energy changes form",
    grades: [7, 8],
    summary: "Energy changes from one form to another. The total stays the same. Friction turns some mechanical energy into thermal energy.",
    keywords: ["conservation", "transfer", "pendulum", "friction", "thermal", "mechanical"],
    sections: [
      {
        heading: "A change, not a loss of the total",
        paragraphs: [
          "Energy is not used up and gone. It changes form, or it moves from one object to another. This is conservation of energy: the total energy stays the same.",
          "A pendulum is a clear case. At the top of a swing it is slow, so it has little kinetic energy and more gravitational potential energy. At the bottom it is low and fast, so the potential energy has become kinetic energy. On the way up, kinetic energy becomes potential energy again.",
        ],
      },
      {
        heading: "Where friction puts the energy",
        paragraphs: [
          "A real swing slowly stops. The mechanical energy, which means kinetic plus potential, gets smaller. It has not vanished. Friction and air resistance warm the string, the air, and the support by a tiny amount. Thermal energy has increased.",
          "When a force does work, it transfers energy. Lifting a box transfers energy from you into gravitational potential energy. A bat does work on a ball and transfers energy into the ball's motion.",
        ],
      },
    ],
    formulas: [],
    examples: [
      {
        title: "A falling apple",
        prompt: "An apple falls from a branch, with little air resistance. What energy change happens on the way down?",
        steps: [
          "At the branch the apple has gravitational potential energy.",
          "As it falls, that potential energy becomes kinetic energy.",
          "Just before it lands it is moving fastest, so its kinetic energy is greatest and its potential energy is least.",
        ],
        answer: "Gravitational potential energy changes into kinetic energy.",
      },
    ],
    practice: [
      {
        id: "swing-bottom",
        question: "At the bottom of a swing, which form is greater: kinetic energy or gravitational potential energy?",
        hint: "The swing is lowest and fastest at the bottom.",
        answer: "kinetic energy",
        accepted: ["kinetic", "kinetic is greater"],
      },
    ],
    watchouts: [
      "Saying energy is lost usually means it left the moving object. Ask where it went. With friction, it becomes thermal energy.",
    ],
  },
  {
    slug: "power",
    subject: "science",
    subjectLabel: "Science",
    discipline: "Physics",
    topic,
    topicSlug,
    title: "Power is how fast work is done",
    grades: [8],
    summary: "Power is the rate of doing work. Power = work ÷ time, and the unit is the watt. One watt is one joule each second.",
    keywords: ["power", "watt", "rate", "joule per second", "faster"],
    sections: [
      {
        heading: "Same work, less time",
        paragraphs: [
          "Two students lift the same box onto the same shelf. They do the same work, because the force and the distance match. The student who finishes in less time has the greater power.",
          "Power = work ÷ time. Work is in joules, time is in seconds, and power is in watts (W). One watt is a rate of one joule of work each second. A larger watt number means the work is done faster, not that there is more work.",
        ],
      },
      {
        heading: "Do not mix it with the math word",
        paragraphs: [
          "In algebra, a power means a number such as 2³. In this physics lesson, power means how fast work is done, in watts. The word is the same and the meaning is not.",
        ],
      },
    ],
    formulas: [
      {
        name: "Power",
        expression: "P = W ÷ t",
        meaning: "Power in watts equals work in joules divided by time in seconds.",
      },
    ],
    examples: [
      {
        title: "Climbing the stairs",
        prompt: "A student does 1200 J of work climbing stairs in 6 s. What is the power?",
        steps: [
          "P = W ÷ t.",
          "P = 1200 ÷ 6 = 200.",
          "The unit is the watt.",
        ],
        answer: "200 W",
      },
    ],
    practice: [
      {
        id: "same-work",
        question: "Two people do 500 J of work. One takes 10 s and the other takes 5 s. Who has the greater power?",
        hint: "Power is larger when the same work takes less time.",
        answer: "the person who takes 5 s",
        accepted: ["5 s", "5 seconds", "the faster one", "the one who takes 5 seconds"],
      },
    ],
    watchouts: [
      "A watt is not a joule. Watts measure the rate. Joules measure the work or the energy.",
      "Physics power and a mathematical power are different ideas. Check which topic the question is in.",
    ],
  },
];
