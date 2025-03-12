export interface Option {
  id: string;
  text: string;
}

export interface Question {
  id: string;
  type: 'multiple-choice' | 'true-false';
  text: string;
  image?: string;
  options: Option[];
  answer: string;
  explanation?: string;
}

export interface Quiz {
  id: string;
  title: string;
  description: string;
  image: string;
  difficulty: 'beginner' | 'intermediate' | 'expert';
  timeLimit: number; // in seconds
  tags: string[];
  questions: Question[];
}

const quizzes: Quiz[] = [
  {
    id: 'f1-2025',
    title: '2025 F1 Circuits Quiz',
    description: 'Test your knowledge about the upcoming 2025 Formula 1 circuits and their characteristics.',
    image: 'https://images.unsplash.com/photo-1567502669551-8d73f50a874f?q=80&w=2787&auto=format&fit=crop',
    difficulty: 'expert',
    timeLimit: 600,
    tags: ['Formula 1', 'Racing', 'Circuits'],
    questions: [
      {
        id: 'q1',
        type: 'multiple-choice',
        text: 'This iconic circuit features a tunnel section and is considered one of the most challenging street circuits. Which track is it?',
        image: 'https://images.unsplash.com/photo-1568834471767-314f4f7b28f1?q=80&w=2787&auto=format&fit=crop',
        options: [
          { id: 'a', text: 'Circuit de Monaco' },
          { id: 'b', text: 'Marina Bay Street Circuit' },
          { id: 'c', text: 'Baku City Circuit' },
          { id: 'd', text: 'Jeddah Corniche Circuit' }
        ],
        answer: 'a',
        explanation: 'The Circuit de Monaco is famous for its tunnel section after the harbor chicane. The tunnel is one of the fastest sections of the track, where cars emerge from darkness into bright sunlight at the Nouvelle Chicane.'
      },
      {
        id: 'q2',
        type: 'multiple-choice',
        text: 'Known as the "Temple of Speed", this circuit has the highest average speed of any F1 track. Which is it?',
        image: 'https://images.unsplash.com/photo-1504816623389-bc622fce87d4?q=80&w=2787&auto=format&fit=crop',
        options: [
          { id: 'a', text: 'Silverstone' },
          { id: 'b', text: 'Spa-Francorchamps' },
          { id: 'c', text: 'Autodromo Nazionale Monza' },
          { id: 'd', text: 'Red Bull Ring' }
        ],
        answer: 'c',
        explanation: 'Monza, nicknamed the "Temple of Speed", consistently produces the highest average speeds in F1 due to its long straights and fast corners. The circuit features minimal downforce setups and maximum power requirements.'
      },
      {
        id: 'q3',
        type: 'true-false',
        text: 'The Spa-Francorchamps circuit in Belgium was originally over 14km long when it first hosted F1 races.',
        options: [
          { id: 'a', text: 'True' },
          { id: 'b', text: 'False' }
        ],
        answer: 'a',
        explanation: 'The original Spa circuit was indeed 14.1km long and used public roads through the Ardennes forest. It was shortened to its current 7km layout in 1979 for safety reasons, while retaining iconic features like Eau Rouge.'
      },
      {
        id: 'q4',
        type: 'multiple-choice',
        text: 'What unique feature does the Yas Marina Circuit in Abu Dhabi have?',
        image: 'https://images.unsplash.com/photo-1670397336811-d140e89eda11?q=80&w=2787&auto=format&fit=crop',
        options: [
          { id: 'a', text: 'Underground pitlane' },
          { id: 'b', text: 'Hotel straddling the track' },
          { id: 'c', text: 'Track passing under a waterfall' },
          { id: 'd', text: 'Floating grandstand' }
        ],
        answer: 'b',
        explanation: 'The Yas Marina Circuit features the iconic Yas Viceroy Hotel which straddles the track. The building\'s LED facade changes colors and creates stunning visual effects during night races.'
      },
      {
        id: 'q5',
        type: 'multiple-choice',
        text: 'Which famous corner sequence at Suzuka Circuit forms a figure-eight layout?',
        image: 'https://images.unsplash.com/photo-1541277205782-767883f835fd?q=80&w=2787&auto=format&fit=crop',
        options: [
          { id: 'a', text: '130R' },
          { id: 'b', text: 'Spoon Curve' },
          { id: 'c', text: 'Degner Curve' },
          { id: 'd', text: 'S Curves' }
        ],
        answer: 'd',
        explanation: 'The S Curves (or "Esses") at Suzuka create the track\'s unique figure-eight layout, with the track passing over itself. This makes Suzuka the only F1 circuit with such a configuration.'
      }
    ]
  },
  {
    id: 'track-spotting',
    title: 'F1 Track Spotting Challenge',
    description: 'Can you identify these famous Formula 1 circuits from their distinctive features and aerial views?',
    image: 'https://images.unsplash.com/photo-1515816052701-a29e7580e544?q=80&w=2787&auto=format&fit=crop',
    difficulty: 'expert',
    timeLimit: 450,
    tags: ['Formula 1', 'Circuits', 'Geography'],
    questions: [
      {
        id: 'q1',
        type: 'multiple-choice',
        text: 'This track section, considered one of F1\'s most challenging, features a steep uphill climb followed by a blind crest. Which circuit is it from?',
        image: 'https://images.unsplash.com/photo-1617645752028-15f5172c6819?q=80&w=2914&auto=format&fit=crop',
        options: [
          { id: 'a', text: 'Silverstone (Maggots-Becketts)' },
          { id: 'b', text: 'Spa-Francorchamps (Eau Rouge-Raidillon)' },
          { id: 'c', text: 'Suzuka (130R)' },
          { id: 'd', text: 'Interlagos (Senna S)' }
        ],
        answer: 'b',
        explanation: 'This is the famous Eau Rouge-Raidillon complex at Spa-Francorchamps. The sequence involves a 40-meter elevation change as cars climb uphill through fast, sweeping corners with compression forces up to 4G.'
      },
      {
        id: 'q2',
        type: 'multiple-choice',
        text: 'Famous for its banking and seaside location, which historic circuit returned to F1 in 2021 after a long absence?',
        options: [
          { id: 'a', text: 'Imola' },
          { id: 'b', text: 'Paul Ricard' },
          { id: 'c', text: 'Zandvoort' },
          { id: 'd', text: 'Portimão' }
        ],
        answer: 'c',
        explanation: 'Circuit Zandvoort in the Netherlands features unique banked corners, including the famous Tarzan corner and the newly renovated final corner with 18-degree banking, making it steeper than Indianapolis.'
      },
      {
        id: 'q3',
        type: 'multiple-choice',
        text: 'Which circuit\'s main straight runs through what was once the Olympic Stadium?',
        options: [
          { id: 'a', text: 'Monza' },
          { id: 'b', text: 'Mexico City' },
          { id: 'c', text: 'Barcelona' },
          { id: 'd', text: 'Albert Park' }
        ],
        answer: 'b',
        explanation: 'The Autódromo Hermanos Rodríguez in Mexico City features a unique section where cars pass through the Foro Sol stadium, which was originally built for the 1968 Olympics and now serves as a baseball stadium.'
      }
    ]
  },
  {
    id: 'history-world-war',
    title: 'World War II History',
    description: 'Explore the major events, figures, and impacts of the Second World War.',
    image: 'https://images.unsplash.com/photo-1597074866212-b4b8383e8cfa?q=80&w=2940&auto=format&fit=crop',
    difficulty: 'expert',
    timeLimit: 450,
    tags: ['History', 'War', 'Politics'],
    questions: [
      {
        id: 'q1',
        type: 'multiple-choice',
        text: 'When did World War II begin?',
        options: [
          { id: 'a', text: 'September 1, 1939' },
          { id: 'b', text: 'June 28, 1914' },
          { id: 'c', text: 'December 7, 1941' },
          { id: 'd', text: 'August 6, 1945' }
        ],
        answer: 'a',
        explanation: 'World War II began on September 1, 1939, when Nazi Germany invaded Poland, leading Britain and France to declare war on Germany two days later.'
      },
      {
        id: 'q2',
        type: 'multiple-choice',
        text: 'Which battle is considered the turning point of World War II in the Pacific?',
        options: [
          { id: 'a', text: 'Battle of Midway' },
          { id: 'b', text: 'Battle of the Bulge' },
          { id: 'c', text: 'Battle of Britain' },
          { id: 'd', text: 'Battle of Stalingrad' }
        ],
        answer: 'a',
        explanation: 'The Battle of Midway in June 1942 is widely regarded as the turning point in the Pacific War, as it halted Japanese expansion and shifted the momentum in favor of the United States.'
      },
      {
        id: 'q3',
        type: 'true-false',
        text: 'The United States entered World War II after the bombing of Pearl Harbor.',
        options: [
          { id: 'a', text: 'True' },
          { id: 'b', text: 'False' }
        ],
        answer: 'a',
        explanation: 'The United States declared war on Japan the day after the Pearl Harbor attack on December 7, 1941, officially entering World War II.'
      }
    ]
  },
  {
    id: 'technology-basics',
    title: 'Technology Fundamentals',
    description: 'Test your knowledge about basic technology concepts and innovations.',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2940&auto=format&fit=crop',
    difficulty: 'beginner',
    timeLimit: 180,
    tags: ['Technology', 'Computers', 'Innovation'],
    questions: [
      {
        id: 'q1',
        type: 'multiple-choice',
        text: 'What does CPU stand for?',
        options: [
          { id: 'a', text: 'Central Processing Unit' },
          { id: 'b', text: 'Computer Processing Unit' },
          { id: 'c', text: 'Central Program Utility' },
          { id: 'd', text: 'Computer Program Utility' }
        ],
        answer: 'a',
        explanation: 'CPU stands for Central Processing Unit, which is the primary component of a computer that performs most of the processing and calculations.'
      },
      {
        id: 'q2',
        type: 'multiple-choice',
        text: 'Which of these is not a programming language?',
        options: [
          { id: 'a', text: 'Python' },
          { id: 'b', text: 'Java' },
          { id: 'c', text: 'Microsoft' },
          { id: 'd', text: 'C++' }
        ],
        answer: 'c',
        explanation: 'Microsoft is a technology company, not a programming language. Python, Java, and C++ are all programming languages.'
      }
    ]
  },
  {
    id: 'history-ancient',
    title: 'Ancient Civilizations',
    description: 'Explore the fascinating world of ancient civilizations, from Egypt to Rome.',
    image: 'https://images.unsplash.com/photo-1608425234257-c60dae959fe7?q=80&w=2787&auto=format&fit=crop',
    difficulty: 'beginner',
    timeLimit: 300,
    tags: ['History', 'Ancient', 'Civilizations'],
    questions: [
      {
        id: 'q1',
        type: 'multiple-choice',
        text: 'Which ancient civilization built the Great Pyramids of Giza?',
        options: [
          { id: 'a', text: 'Ancient Egyptians' },
          { id: 'b', text: 'Mesopotamians' },
          { id: 'c', text: 'Greeks' },
          { id: 'd', text: 'Romans' }
        ],
        answer: 'a',
        explanation: 'The Great Pyramids were built by the Ancient Egyptians during the Old Kingdom period, around 2686-2181 BCE.'
      },
      {
        id: 'q2',
        type: 'multiple-choice',
        text: 'What was the main writing system of ancient Egypt?',
        options: [
          { id: 'a', text: 'Cuneiform' },
          { id: 'b', text: 'Hieroglyphics' },
          { id: 'c', text: 'Sanskrit' },
          { id: 'd', text: 'Greek alphabet' }
        ],
        answer: 'b',
        explanation: 'Hieroglyphics was the formal writing system used in Ancient Egypt, consisting of pictographic characters.'
      }
    ]
  },
  {
    id: 'tech-programming',
    title: 'Programming Fundamentals',
    description: 'Test your knowledge of basic programming concepts and principles.',
    image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=2787&auto=format&fit=crop',
    difficulty: 'intermediate',
    timeLimit: 450,
    tags: ['Technology', 'Programming', 'Computer Science'],
    questions: [
      {
        id: 'q1',
        type: 'multiple-choice',
        text: 'What is the time complexity of binary search?',
        options: [
          { id: 'a', text: 'O(n)' },
          { id: 'b', text: 'O(log n)' },
          { id: 'c', text: 'O(n²)' },
          { id: 'd', text: 'O(1)' }
        ],
        answer: 'b',
        explanation: 'Binary search has a time complexity of O(log n) as it halves the search space in each iteration.'
      },
      {
        id: 'q2',
        type: 'multiple-choice',
        text: 'Which data structure operates on the LIFO principle?',
        options: [
          { id: 'a', text: 'Queue' },
          { id: 'b', text: 'Stack' },
          { id: 'c', text: 'Tree' },
          { id: 'd', text: 'Graph' }
        ],
        answer: 'b',
        explanation: 'A Stack operates on Last-In-First-Out (LIFO) principle, where the last element added is the first one to be removed.'
      }
    ]
  },
  {
    id: 'science-space',
    title: 'Space Exploration',
    description: 'Journey through the cosmos with questions about space exploration and astronomy.',
    image: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=2872&auto=format&fit=crop',
    difficulty: 'expert',
    timeLimit: 600,
    tags: ['Science', 'Space', 'Astronomy'],
    questions: [
      {
        id: 'q1',
        type: 'multiple-choice',
        text: 'Which spacecraft was the first to land humans on the Moon?',
        options: [
          { id: 'a', text: 'Apollo 8' },
          { id: 'b', text: 'Apollo 11' },
          { id: 'c', text: 'Gemini 4' },
          { id: 'd', text: 'Soyuz 1' }
        ],
        answer: 'b',
        explanation: 'Apollo 11 was the first spacecraft to land humans on the Moon on July 20, 1969, with astronauts Neil Armstrong and Buzz Aldrin.'
      },
      {
        id: 'q2',
        type: 'true-false',
        text: 'Mars has two moons named Phobos and Deimos.',
        options: [
          { id: 'a', text: 'True' },
          { id: 'b', text: 'False' }
        ],
        answer: 'a',
        explanation: 'Mars indeed has two moons: Phobos and Deimos, which were discovered by American astronomer Asaph Hall in 1877.'
      }
    ]
  },
  {
    id: 'geography-world',
    title: 'World Geography Challenge',
    description: 'Test your knowledge of countries, capitals, and geographical features.',
    image: 'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=2833&auto=format&fit=crop',
    difficulty: 'intermediate',
    timeLimit: 450,
    tags: ['Geography', 'World', 'Travel'],
    questions: [
      {
        id: 'q1',
        type: 'multiple-choice',
        text: 'Which country is home to the highest mountain peak, Mount Everest?',
        options: [
          { id: 'a', text: 'India' },
          { id: 'b', text: 'China' },
          { id: 'c', text: 'Nepal' },
          { id: 'd', text: 'Bhutan' }
        ],
        answer: 'c',
        explanation: 'Mount Everest is located in Nepal, in the Mahalangur Himal sub-range of the Himalayas.'
      },
      {
        id: 'q2',
        type: 'multiple-choice',
        text: 'Which is the largest desert in the world?',
        options: [
          { id: 'a', text: 'Sahara Desert' },
          { id: 'b', text: 'Antarctic Desert' },
          { id: 'c', text: 'Arctic Desert' },
          { id: 'd', text: 'Gobi Desert' }
        ],
        answer: 'b',
        explanation: 'The Antarctic Desert is the largest desert in the world, covering an area of about 5.5 million square miles.'
      }
    ]
  },
  {
    id: 'sports-olympics',
    title: 'Olympic Games History',
    description: 'Challenge yourself with questions about the Olympic Games through history.',
    image: 'https://images.unsplash.com/photo-1569517282132-25d22f4573e6?q=80&w=2940&auto=format&fit=crop',
    difficulty: 'expert',
    timeLimit: 500,
    tags: ['Sports', 'Olympics', 'History'],
    questions: [
      {
        id: 'q1',
        type: 'multiple-choice',
        text: 'Which ancient Greek city was the birthplace of the Olympic Games?',
        options: [
          { id: 'a', text: 'Athens' },
          { id: 'b', text: 'Sparta' },
          { id: 'c', text: 'Olympia' },
          { id: 'd', text: 'Delphi' }
        ],
        answer: 'c',
        explanation: 'The Olympic Games originated in Olympia, Greece, where they were held every four years from the 8th century BC to the 4th century AD.'
      },
      {
        id: 'q2',
        type: 'multiple-choice',
        text: 'When were the first modern Olympic Games held?',
        options: [
          { id: 'a', text: '1886' },
          { id: 'b', text: '1896' },
          { id: 'c', text: '1900' },
          { id: 'd', text: '1904' }
        ],
        answer: 'b',
        explanation: 'The first modern Olympic Games were held in Athens, Greece, in 1896, thanks to the efforts of Pierre de Coubertin.'
      }
    ]
  }
];

export default quizzes;
