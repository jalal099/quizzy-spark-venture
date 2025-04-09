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
    image: 'https://images.unsplash.com/photo-1597074866212-b4b8383e87d4?q=80&w=2940&auto=format&fit=crop',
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
  },
  {
    id: 'f1-drivers-championship',
    title: 'F1 Drivers Championship Quiz',
    description: 'Test your knowledge of Formula 1 drivers champions throughout the history of the sport.',
    image: 'https://images.unsplash.com/photo-1541752492-6262f5b2d185?q=80&w=2787&auto=format&fit=crop',
    difficulty: 'intermediate',
    timeLimit: 480,
    tags: ['Formula 1', 'Racing', 'Drivers'],
    questions: [
      {
        id: 'q1',
        type: 'multiple-choice',
        text: 'Who holds the record for the most Formula 1 Drivers\' Championship titles?',
        options: [
          { id: 'a', text: 'Michael Schumacher' },
          { id: 'b', text: 'Lewis Hamilton' },
          { id: 'c', text: 'Juan Manuel Fangio' },
          { id: 'd', text: 'Sebastian Vettel' }
        ],
        answer: 'b',
        explanation: 'Lewis Hamilton currently holds the record with 7 World Drivers\' Championship titles (2008, 2014, 2015, 2017, 2018, 2019, 2020), tied with Michael Schumacher who also has 7 titles.'
      },
      {
        id: 'q2',
        type: 'multiple-choice',
        text: 'Which driver won the first ever Formula 1 World Championship in 1950?',
        image: 'https://images.unsplash.com/photo-1504816623389-bc622fce87d4?q=80&w=2787&auto=format&fit=crop',
        options: [
          { id: 'a', text: 'Juan Manuel Fangio' },
          { id: 'b', text: 'Alberto Ascari' },
          { id: 'c', text: 'Giuseppe Farina' },
          { id: 'd', text: 'Stirling Moss' }
        ],
        answer: 'c',
        explanation: 'Giuseppe "Nino" Farina won the inaugural Formula 1 World Championship in 1950, driving for Alfa Romeo. He won 3 of the 7 championship races that season.'
      },
      {
        id: 'q3',
        type: 'multiple-choice',
        text: 'Which driver is known as "The Flying Finn" and won two championships in the 1990s?',
        options: [
          { id: 'a', text: 'Kimi Räikkönen' },
          { id: 'b', text: 'Mika Häkkinen' },
          { id: 'c', text: 'Valtteri Bottas' },
          { id: 'd', text: 'Keke Rosberg' }
        ],
        answer: 'b',
        explanation: 'Mika Häkkinen, known as "The Flying Finn," won consecutive World Championships in 1998 and 1999 with McLaren. He was known for his speed and was considered one of Michael Schumacher\'s greatest rivals.'
      },
      {
        id: 'q4',
        type: 'true-false',
        text: 'Ayrton Senna won a total of 5 Formula 1 World Championships during his career.',
        options: [
          { id: 'a', text: 'True' },
          { id: 'b', text: 'False' }
        ],
        answer: 'b',
        explanation: 'False. Ayrton Senna won 3 Formula 1 World Championships (1988, 1990, and 1991) during his career with McLaren before his tragic death at Imola in 1994.'
      },
      {
        id: 'q5',
        type: 'multiple-choice',
        text: 'Which German driver became the youngest-ever Formula 1 World Champion when he won his first title?',
        image: 'https://images.unsplash.com/photo-1611024847487-e26177381a3f?q=80&w=2787&auto=format&fit=crop',
        options: [
          { id: 'a', text: 'Michael Schumacher' },
          { id: 'b', text: 'Sebastian Vettel' },
          { id: 'c', text: 'Nico Rosberg' },
          { id: 'd', text: 'Nico Hülkenberg' }
        ],
        answer: 'b',
        explanation: 'Sebastian Vettel became the youngest F1 World Champion in 2010 at the age of 23 years and 134 days, driving for Red Bull Racing. He went on to win four consecutive titles from 2010 to 2013.'
      },
      {
        id: 'q6',
        type: 'multiple-choice',
        text: 'Which Brazilian driver won three Formula 1 World Championships?',
        options: [
          { id: 'a', text: 'Emerson Fittipaldi' },
          { id: 'b', text: 'Felipe Massa' },
          { id: 'c', text: 'Rubens Barrichello' },
          { id: 'd', text: 'Ayrton Senna' }
        ],
        answer: 'd',
        explanation: 'Ayrton Senna was a Brazilian driver who won three Formula 1 World Championships in 1988, 1990, and 1991 with McLaren. He is widely regarded as one of the greatest F1 drivers of all time.'
      },
      {
        id: 'q7',
        type: 'multiple-choice',
        text: 'Who was the first British driver to win the Formula 1 World Championship?',
        options: [
          { id: 'a', text: 'Stirling Moss' },
          { id: 'b', text: 'Mike Hawthorn' },
          { id: 'c', text: 'Jim Clark' },
          { id: 'd', text: 'Graham Hill' }
        ],
        answer: 'b',
        explanation: 'Mike Hawthorn became the first British driver to win the Formula 1 World Championship in 1958, driving for Ferrari. Sadly, he died in a road accident just months after retiring from the sport.'
      },
      {
        id: 'q8',
        type: 'multiple-choice',
        text: 'Which driver won the 2021 Formula 1 World Championship in controversial circumstances at the Abu Dhabi Grand Prix?',
        image: 'https://images.unsplash.com/photo-1518539204152-33985c562f6c?q=80&w=2787&auto=format&fit=crop',
        options: [
          { id: 'a', text: 'Lewis Hamilton' },
          { id: 'b', text: 'Max Verstappen' },
          { id: 'c', text: 'Valtteri Bottas' },
          { id: 'd', text: 'Sergio Perez' }
        ],
        answer: 'b',
        explanation: 'Max Verstappen won the 2021 Formula 1 World Championship after a controversial final lap at the Abu Dhabi Grand Prix, overtaking Lewis Hamilton following a contentious safety car restart decision by race director Michael Masi.'
      },
      {
        id: 'q9',
        type: 'true-false',
        text: 'Kimi Räikkönen is the only Finnish driver to have won a Formula 1 World Championship.',
        options: [
          { id: 'a', text: 'True' },
          { id: 'b', text: 'False' }
        ],
        answer: 'b',
        explanation: 'False. Finland has produced three F1 World Champions: Keke Rosberg (1982), Mika Häkkinen (1998, 1999), and Kimi Räikkönen (2007).'
      },
      {
        id: 'q10',
        type: 'multiple-choice',
        text: 'Which driver is nicknamed "The Professor" due to his methodical and analytical approach to racing?',
        options: [
          { id: 'a', text: 'Niki Lauda' },
          { id: 'b', text: 'Alain Prost' },
          { id: 'c', text: 'Jackie Stewart' },
          { id: 'd', text: 'Nelson Piquet' }
        ],
        answer: 'b',
        explanation: 'Alain Prost was nicknamed "The Professor" for his intellectual approach to racing, focusing on strategy and consistency rather than outright speed. He won four World Championships (1985, 1986, 1989, 1993).'
      }
    ]
  },
  {
    id: 'f1-constructors-championship',
    title: 'F1 Constructors Championship Quiz',
    description: 'Test your knowledge about Formula 1 teams and their success in the Constructors\' Championship throughout history.',
    image: 'https://images.unsplash.com/photo-1504639725590-34d0984388bd?q=80&w=2874&auto=format&fit=crop',
    difficulty: 'expert',
    timeLimit: 600,
    tags: ['Formula 1', 'Racing', 'Teams'],
    questions: [
      {
        id: 'q1',
        type: 'multiple-choice',
        text: 'Which team has won the most Formula 1 Constructors\' Championships?',
        image: 'https://images.unsplash.com/photo-1531254722074-95bee98daa73?q=80&w=2874&auto=format&fit=crop',
        options: [
          { id: 'a', text: 'Ferrari' },
          { id: 'b', text: 'McLaren' },
          { id: 'c', text: 'Mercedes' },
          { id: 'd', text: 'Red Bull Racing' }
        ],
        answer: 'a',
        explanation: 'Ferrari has won a record 16 Formula 1 Constructors\' Championships, with their first in 1961 and their most recent in 2008. This is significantly more than any other team.'
      },
      {
        id: 'q2',
        type: 'multiple-choice',
        text: 'In which year was the Formula 1 Constructors\' Championship first awarded?',
        options: [
          { id: 'a', text: '1950' },
          { id: 'b', text: '1958' },
          { id: 'c', text: '1963' },
          { id: 'd', text: '1970' }
        ],
        answer: 'b',
        explanation: 'The Formula 1 Constructors\' Championship was first awarded in 1958, eight years after the Drivers\' Championship began. The first winner was Vanwall, a British racing team.'
      },
      {
        id: 'q3',
        type: 'multiple-choice',
        text: 'Which team dominated the Formula 1 Constructors\' Championship from 2014 to 2021, winning eight consecutive titles?',
        options: [
          { id: 'a', text: 'Red Bull Racing' },
          { id: 'b', text: 'Ferrari' },
          { id: 'c', text: 'Mercedes' },
          { id: 'd', text: 'McLaren' }
        ],
        answer: 'c',
        explanation: 'Mercedes dominated Formula 1 from 2014 to 2021, winning eight consecutive Constructors\' Championships during the turbo-hybrid era, with drivers Lewis Hamilton, Nico Rosberg, and Valtteri Bottas.'
      },
      {
        id: 'q4',
        type: 'true-false',
        text: 'Brawn GP is the only Formula 1 team to win the Constructors\' Championship in their debut season.',
        options: [
          { id: 'a', text: 'True' },
          { id: 'b', text: 'False' }
        ],
        answer: 'a',
        explanation: 'True. Brawn GP achieved the remarkable feat of winning both the Constructors\' and Drivers\' Championships (with Jenson Button) in 2009, their first and only season in Formula 1 before being purchased by Mercedes.'
      },
      {
        id: 'q5',
        type: 'multiple-choice',
        text: 'Which team holds the record for the most consecutive Constructors\' Championship victories?',
        options: [
          { id: 'a', text: 'Ferrari (1999-2004)' },
          { id: 'b', text: 'Red Bull (2010-2013)' },
          { id: 'c', text: 'Mercedes (2014-2021)' },
          { id: 'd', text: 'McLaren (1988-1991)' }
        ],
        answer: 'c',
        explanation: 'Mercedes holds the record with 8 consecutive Constructors\' Championships from 2014 to 2021, during the turbo-hybrid era. This surpassed Ferrari\'s previous record of 6 consecutive titles.'
      }
    ]
  }
];

export default quizzes;

