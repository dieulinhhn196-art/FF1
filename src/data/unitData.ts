import { UnitModule } from '../types';

export const unitsData: UnitModule[] = [
  {
    "unit": "Unit 1: Colors",
    "vocabulary": [
      { "id": "u1_v1", "unit": "Unit 1", "word": "black", "phonics": "/blæk/", "meaning": "The color of night.", "meaning_vi": "màu đen", "example": "I have a black cat.", "image_prompt": "a black cat", "audio_text": "black", "audio_url": "https://ssl.gstatic.com/dictionary/static/sounds/oxford/black--_us_1.mp3" },
      { "id": "u1_v2", "unit": "Unit 1", "word": "blue", "phonics": "/bluː/", "meaning": "The color of the sky.", "meaning_vi": "màu xanh dương", "example": "The sky is blue.", "image_prompt": "a clear blue sky", "audio_text": "blue", "audio_url": "https://ssl.gstatic.com/dictionary/static/sounds/oxford/blue--_us_1.mp3" },
      { "id": "u1_v3", "unit": "Unit 1", "word": "green", "phonics": "/ɡriːn/", "meaning": "The color of grass.", "meaning_vi": "màu xanh lá", "example": "The grass is green.", "image_prompt": "green grass", "audio_text": "green", "audio_url": "https://ssl.gstatic.com/dictionary/static/sounds/oxford/green--_us_1.mp3" },
      { "id": "u1_v4", "unit": "Unit 1", "word": "red", "phonics": "/red/", "meaning": "The color of an apple.", "meaning_vi": "màu đỏ", "example": "I like red apples.", "image_prompt": "a red apple", "audio_text": "red", "audio_url": "https://ssl.gstatic.com/dictionary/static/sounds/oxford/red--_us_1.mp3" },
      { "id": "u1_v5", "unit": "Unit 1", "word": "yellow", "phonics": "/ˈjeləʊ/", "meaning": "The color of the sun.", "meaning_vi": "màu vàng", "example": "The sun is yellow.", "image_prompt": "a bright yellow sun", "audio_text": "yellow", "audio_url": "https://ssl.gstatic.com/dictionary/static/sounds/oxford/yellow--_us_1.mp3" }
    ],
    "lessons": [
      {
        "name": "Choose Meaning",
        "activities": [
          { "type": "choose_meaning", "question": "red", "options": ["màu đỏ", "màu xanh", "màu vàng"], "correct": "màu đỏ" },
          { "type": "choose_meaning", "question": "blue", "options": ["màu xanh", "màu đỏ", "màu đen"], "correct": "màu xanh" },
          { "type": "choose_meaning", "question": "green", "options": ["màu xanh lá", "màu vàng", "màu đỏ"], "correct": "màu xanh lá" },
          { "type": "choose_meaning", "question": "yellow", "options": ["màu vàng", "màu đen", "màu xanh"], "correct": "màu vàng" },
          { "type": "choose_meaning", "question": "black", "options": ["màu đen", "màu đỏ", "màu vàng"], "correct": "màu đen" }
        ]
      },
      {
        "name": "Listen & Choose",
        "activities": [
          { "type": "listen", "audio": "red.mp3", "options": ["red", "blue", "green"], "correct": "red" },
          { "type": "listen", "audio": "blue.mp3", "options": ["blue", "black", "green"], "correct": "blue" },
          { "type": "listen", "audio": "green.mp3", "options": ["green", "yellow", "red"], "correct": "green" },
          { "type": "listen", "audio": "yellow.mp3", "options": ["yellow", "black", "blue"], "correct": "yellow" },
          { "type": "listen", "audio": "black.mp3", "options": ["black", "red", "yellow"], "correct": "black" }
        ]
      },
      {
        "name": "Missing Letters",
        "activities": [
          { "type": "missing", "display": "r _ d", "answer": "e" },
          { "type": "missing", "display": "b _ u e", "answer": "l" },
          { "type": "missing", "display": "g _ e e n", "answer": "r" },
          { "type": "missing", "display": "y _ l l o w", "answer": "e" },
          { "type": "missing", "display": "b l _ c k", "answer": "a" }
        ]
      }
    ],
    "activities": {
      "flashcard": ["u1_v1", "u1_v2", "u1_v3", "u1_v4", "u1_v5"],
      "multiple_choice": [
        { "id": "u1_q1", "unit": "Unit 1", "question": "What color is the sky?", "options": ["Blue", "Red", "Black"], "correct_answer": "Blue" },
        { "id": "u1_q2", "unit": "Unit 1", "question": "What color is grass?", "options": ["Green", "Yellow", "Blue"], "correct_answer": "Green" },
        { "id": "u1_q3", "unit": "Unit 1", "question": "What color is an apple?", "options": ["Red", "Black", "Blue"], "correct_answer": "Red" },
        { "id": "u1_q4", "unit": "Unit 1", "question": "What color is the sun?", "options": ["Yellow", "Green", "Red"], "correct_answer": "Yellow" },
        { "id": "u1_q5", "unit": "Unit 1", "question": "What color is night?", "options": ["Black", "Blue", "Yellow"], "correct_answer": "Black" }
      ],
      "listening": []
    },
    "speaking": ["What is your favorite color?", "Point to something red.", "Is the sky green?"],
    "review": ["Name 3 colors.", "What color is your bag?", "Is the sun blue?"],
    "values": "Colors make the world beautiful."
  },
  {
    "unit": "Unit 2: School things",
    "vocabulary": [
      { "id": "u2_v1", "unit": "Unit 2", "word": "pen", "phonics": "/pen/", "meaning": "You use it to write.", "meaning_vi": "bút mực", "example": "I have a pen.", "image_prompt": "a pen", "audio_text": "pen", "audio_url": "https://ssl.gstatic.com/dictionary/static/sounds/oxford/pen--_us_1.mp3" },
      { "id": "u2_v2", "unit": "Unit 2", "word": "pencil", "phonics": "/ˈpensl/", "meaning": "You use it to draw.", "meaning_vi": "bút chì", "example": "This is my pencil.", "image_prompt": "a pencil", "audio_text": "pencil", "audio_url": "https://ssl.gstatic.com/dictionary/static/sounds/oxford/pencil--_us_1.mp3" },
      { "id": "u2_v3", "unit": "Unit 2", "word": "notebook", "phonics": "/ˈnəʊtbʊk/", "meaning": "You write in it.", "meaning_vi": "quyển vở", "example": "Open your notebook.", "image_prompt": "a notebook", "audio_text": "notebook", "audio_url": "https://ssl.gstatic.com/dictionary/static/sounds/oxford/notebook--_us_1.mp3" },
      { "id": "u2_v4", "unit": "Unit 2", "word": "desk", "phonics": "/desk/", "meaning": "You sit at it.", "meaning_vi": "bàn học", "example": "Sit at your desk.", "image_prompt": "a school desk", "audio_text": "desk", "audio_url": "https://ssl.gstatic.com/dictionary/static/sounds/oxford/desk--_us_1.mp3" },
      { "id": "u2_v5", "unit": "Unit 2", "word": "chair", "phonics": "/tʃer/", "meaning": "You sit on it.", "meaning_vi": "cái ghế", "example": "Sit on the chair.", "image_prompt": "a chair", "audio_text": "chair", "audio_url": "https://ssl.gstatic.com/dictionary/static/sounds/oxford/chair--_us_1.mp3" },
      { "id": "u2_v6", "unit": "Unit 2", "word": "crayon", "phonics": "/ˈkreɪən/", "meaning": "You color with it.", "meaning_vi": "bút sáp", "example": "I have many crayons.", "image_prompt": "crayons", "audio_text": "crayon", "audio_url": "https://ssl.gstatic.com/dictionary/static/sounds/oxford/crayon--_us_1.mp3" },
      { "id": "u2_v7", "unit": "Unit 2", "word": "lunchbox", "phonics": "/ˈlʌntʃbɒks/", "meaning": "It holds your food.", "meaning_vi": "hộp cơm", "example": "My lunchbox is red.", "image_prompt": "a lunchbox", "audio_text": "lunchbox", "audio_url": "https://ssl.gstatic.com/dictionary/static/sounds/oxford/lunchbox--_us_1.mp3" }
    ],
    "lessons": [
      {
        "name": "Choose Meaning",
        "activities": [
          { "type": "choose_meaning", "question": "pencil", "options": ["bút chì", "bàn", "ghế"], "correct": "bút chì" },
          { "type": "choose_meaning", "question": "notebook", "options": ["quyển vở", "bút", "ghế"], "correct": "quyển vở" },
          { "type": "choose_meaning", "question": "desk", "options": ["bàn", "ghế", "bút"], "correct": "bàn" },
          { "type": "choose_meaning", "question": "chair", "options": ["ghế", "bàn", "bút"], "correct": "ghế" },
          { "type": "choose_meaning", "question": "crayon", "options": ["bút sáp", "bút chì", "bàn"], "correct": "bút sáp" },
          { "type": "choose_meaning", "question": "lunchbox", "options": ["hộp cơm", "bàn", "ghế"], "correct": "hộp cơm" }
        ]
      },
      {
        "name": "Listen & Choose",
        "activities": [
          { "type": "listen", "audio": "pencil.mp3", "options": ["pencil", "pen", "desk"], "correct": "pencil" },
          { "type": "listen", "audio": "notebook.mp3", "options": ["notebook", "book", "desk"], "correct": "notebook" },
          { "type": "listen", "audio": "desk.mp3", "options": ["desk", "chair", "table"], "correct": "desk" },
          { "type": "listen", "audio": "chair.mp3", "options": ["chair", "desk", "sofa"], "correct": "chair" },
          { "type": "listen", "audio": "crayon.mp3", "options": ["crayon", "pencil", "pen"], "correct": "crayon" },
          { "type": "listen", "audio": "lunchbox.mp3", "options": ["lunchbox", "bag", "box"], "correct": "lunchbox" }
        ]
      },
      {
        "name": "Missing Letters",
        "activities": [
          { "type": "missing", "display": "p _ n c i l", "answer": "e" },
          { "type": "missing", "display": "n _ t e b o o k", "answer": "o" },
          { "type": "missing", "display": "d _ s k", "answer": "e" },
          { "type": "missing", "display": "c h _ i r", "answer": "a" },
          { "type": "missing", "display": "c r _ y o n", "answer": "a" },
          { "type": "missing", "display": "l u n c h b _ x", "answer": "o" }
        ]
      }
    ],
    "activities": {
      "flashcard": ["u2_v1", "u2_v2", "u2_v3", "u2_v4", "u2_v5", "u2_v6", "u2_v7"],
      "multiple_choice": [
        { "id": "u2_q1", "unit": "Unit 2", "question": "What do you use to write?", "options": ["Pen", "Chair", "Desk"], "correct_answer": "Pen" },
        { "id": "u2_q2", "unit": "Unit 2", "question": "What do you sit on?", "options": ["Chair", "Notebook", "Pen"], "correct_answer": "Chair" },
        { "id": "u2_q3", "unit": "Unit 2", "question": "What holds your food?", "options": ["Lunchbox", "Desk", "Crayon"], "correct_answer": "Lunchbox" }
      ],
      "listening": []
    },
    "speaking": ["What is in your bag?", "Show me your pencil.", "Is this a desk?"],
    "review": ["Name 3 school things.", "Where is your notebook?", "Do you have a lunchbox?"],
    "values": "Keep your school things tidy."
  },
  {
    "unit": "Unit 3: Toys",
    "vocabulary": [
      { "id": "u3_v1", "unit": "Unit 3", "word": "ball", "phonics": "/bɔːl/", "meaning": "You kick it.", "meaning_vi": "quả bóng", "example": "Kick the ball.", "image_prompt": "a ball", "audio_text": "ball", "audio_url": "https://ssl.gstatic.com/dictionary/static/sounds/oxford/ball--_us_1.mp3" },
      { "id": "u3_v2", "unit": "Unit 3", "word": "balloon", "phonics": "/bəˈluːn/", "meaning": "It flies in the air.", "meaning_vi": "bóng bay", "example": "I have a red balloon.", "image_prompt": "a balloon", "audio_text": "balloon", "audio_url": "https://ssl.gstatic.com/dictionary/static/sounds/oxford/balloon--_us_1.mp3" },
      { "id": "u3_v3", "unit": "Unit 3", "word": "robot", "phonics": "/ˈrəʊbɒt/", "meaning": "A toy machine.", "meaning_vi": "robot", "example": "My robot is cool.", "image_prompt": "a toy robot", "audio_text": "robot", "audio_url": "https://ssl.gstatic.com/dictionary/static/sounds/oxford/robot--_us_1.mp3" },
      { "id": "u3_v4", "unit": "Unit 3", "word": "puppet", "phonics": "/ˈpʌpɪt/", "meaning": "A toy you move with hands.", "meaning_vi": "con rối", "example": "I like the puppet.", "image_prompt": "a puppet", "audio_text": "puppet", "audio_url": "https://ssl.gstatic.com/dictionary/static/sounds/oxford/puppet--_us_1.mp3" },
      { "id": "u3_v5", "unit": "Unit 3", "word": "teddy bear", "phonics": "/ˈtedi ber/", "meaning": "A soft toy bear.", "meaning_vi": "gấu bông", "example": "I love my teddy bear.", "image_prompt": "a teddy bear", "audio_text": "teddy bear", "audio_url": "https://ssl.gstatic.com/dictionary/static/sounds/oxford/teddy--_us_1.mp3" }
    ],
    "lessons": [
      {
        "name": "Choose Meaning",
        "activities": [
          { "type": "choose_meaning", "question": "ball", "options": ["quả bóng", "robot", "bóng bay"], "correct": "quả bóng" },
          { "type": "choose_meaning", "question": "balloon", "options": ["bóng bay", "quả bóng", "robot"], "correct": "bóng bay" },
          { "type": "choose_meaning", "question": "robot", "options": ["robot", "con rối", "gấu"], "correct": "robot" },
          { "type": "choose_meaning", "question": "puppet", "options": ["con rối", "robot", "bóng"], "correct": "con rối" },
          { "type": "choose_meaning", "question": "teddy bear", "options": ["gấu bông", "robot", "bóng"], "correct": "gấu bông" }
        ]
      },
      {
        "name": "Listen & Choose",
        "activities": [
          { "type": "listen", "audio": "ball.mp3", "options": ["ball", "balloon", "robot"], "correct": "ball" },
          { "type": "listen", "audio": "balloon.mp3", "options": ["balloon", "ball", "robot"], "correct": "balloon" },
          { "type": "listen", "audio": "robot.mp3", "options": ["robot", "puppet", "ball"], "correct": "robot" },
          { "type": "listen", "audio": "puppet.mp3", "options": ["puppet", "robot", "teddy bear"], "correct": "puppet" },
          { "type": "listen", "audio": "teddy_bear.mp3", "options": ["teddy bear", "robot", "ball"], "correct": "teddy bear" }
        ]
      },
      {
        "name": "Missing Letters",
        "activities": [
          { "type": "missing", "display": "b _ l l", "answer": "a" },
          { "type": "missing", "display": "b a l l _ o n", "answer": "o" },
          { "type": "missing", "display": "r _ b o t", "answer": "o" },
          { "type": "missing", "display": "p u p p _ t", "answer": "e" },
          { "type": "missing", "display": "t e d d y _ e a r", "answer": "b" }
        ]
      }
    ],
    "activities": {
      "flashcard": ["u3_v1", "u3_v2", "u3_v3", "u3_v4", "u3_v5"],
      "multiple_choice": [
        { "id": "u3_q1", "unit": "Unit 3", "question": "What do you kick?", "options": ["Ball", "Robot", "Puppet"], "correct_answer": "Ball" },
        { "id": "u3_q2", "unit": "Unit 3", "question": "What is a soft toy bear?", "options": ["Teddy bear", "Balloon", "Ball"], "correct_answer": "Teddy bear" }
      ],
      "listening": []
    },
    "speaking": ["What is your favorite toy?", "Do you have a robot?", "Is this a balloon?"],
    "review": ["Name 3 toys.", "Where is your teddy bear?", "Can a ball fly?"],
    "values": "Share your toys with friends."
  },
  {
    "unit": "Unit 4: Animals",
    "vocabulary": [
      { "id": "u4_v1", "unit": "Unit 4", "word": "bear", "phonics": "/ber/", "meaning": "A big animal.", "meaning_vi": "con gấu", "example": "The bear is big.", "image_prompt": "a bear", "audio_text": "bear", "audio_url": "https://ssl.gstatic.com/dictionary/static/sounds/oxford/bear--_us_1.mp3" },
      { "id": "u4_v2", "unit": "Unit 4", "word": "bird", "phonics": "/bɜːrd/", "meaning": "It can fly.", "meaning_vi": "con chim", "example": "The bird is singing.", "image_prompt": "a bird", "audio_text": "bird", "audio_url": "https://ssl.gstatic.com/dictionary/static/sounds/oxford/bird--_us_1.mp3" },
      { "id": "u4_v3", "unit": "Unit 4", "word": "fish", "phonics": "/fɪʃ/", "meaning": "It swims in water.", "meaning_vi": "con cá", "example": "The fish is swimming.", "image_prompt": "a fish", "audio_text": "fish", "audio_url": "https://ssl.gstatic.com/dictionary/static/sounds/oxford/fish--_us_1.mp3" },
      { "id": "u4_v4", "unit": "Unit 4", "word": "frog", "phonics": "/frɒɡ/", "meaning": "It can jump.", "meaning_vi": "con ếch", "example": "The frog is green.", "image_prompt": "a frog", "audio_text": "frog", "audio_url": "https://ssl.gstatic.com/dictionary/static/sounds/oxford/frog--_us_1.mp3" },
      { "id": "u4_v5", "unit": "Unit 4", "word": "tiger", "phonics": "/ˈtaɪɡər/", "meaning": "A big cat.", "meaning_vi": "con hổ", "example": "The tiger is fast.", "image_prompt": "a tiger", "audio_text": "tiger", "audio_url": "https://ssl.gstatic.com/dictionary/static/sounds/oxford/tiger--_us_1.mp3" },
      { "id": "u4_v6", "unit": "Unit 4", "word": "panda", "phonics": "/ˈpændə/", "meaning": "A black and white bear.", "meaning_vi": "con gấu trúc", "example": "The panda is cute.", "image_prompt": "a panda", "audio_text": "panda", "audio_url": "https://ssl.gstatic.com/dictionary/static/sounds/oxford/panda--_us_1.mp3" },
      { "id": "u4_v7", "unit": "Unit 4", "word": "hippo", "phonics": "/ˈhɪpəʊ/", "meaning": "A big water animal.", "meaning_vi": "con hà mã", "example": "The hippo is in the water.", "image_prompt": "a hippo", "audio_text": "hippo", "audio_url": "https://ssl.gstatic.com/dictionary/static/sounds/oxford/hippo--_us_1.mp3" },
      { "id": "u4_v8", "unit": "Unit 4", "word": "crocodile", "phonics": "/ˈkrɒkədaɪl/", "meaning": "A long animal with big teeth.", "meaning_vi": "cá sấu", "example": "The crocodile is scary.", "image_prompt": "a crocodile", "audio_text": "crocodile", "audio_url": "https://ssl.gstatic.com/dictionary/static/sounds/oxford/crocodile--_us_1.mp3" }
    ],
    "lessons": [
      {
        "name": "Choose Meaning",
        "activities": [
          { "type": "choose_meaning", "question": "bear", "options": ["con gấu", "con chim", "con cá"], "correct": "con gấu" },
          { "type": "choose_meaning", "question": "bird", "options": ["con chim", "con cá", "con ếch"], "correct": "con chim" },
          { "type": "choose_meaning", "question": "fish", "options": ["con cá", "con gấu", "con hổ"], "correct": "con cá" },
          { "type": "choose_meaning", "question": "frog", "options": ["con ếch", "con hổ", "con chim"], "correct": "con ếch" },
          { "type": "choose_meaning", "question": "tiger", "options": ["con hổ", "con cá", "con chim"], "correct": "con hổ" },
          { "type": "choose_meaning", "question": "panda", "options": ["gấu trúc", "hổ", "chim"], "correct": "gấu trúc" },
          { "type": "choose_meaning", "question": "hippo", "options": ["hà mã", "cá sấu", "hổ"], "correct": "hà mã" },
          { "type": "choose_meaning", "question": "crocodile", "options": ["cá sấu", "hà mã", "chim"], "correct": "cá sấu" }
        ]
      },
      {
        "name": "Listen & Choose",
        "activities": [
          { "type": "listen", "audio": "bear.mp3", "options": ["bear", "bird", "fish"], "correct": "bear" },
          { "type": "listen", "audio": "bird.mp3", "options": ["bird", "frog", "fish"], "correct": "bird" },
          { "type": "listen", "audio": "fish.mp3", "options": ["fish", "frog", "bear"], "correct": "fish" },
          { "type": "listen", "audio": "frog.mp3", "options": ["frog", "fish", "tiger"], "correct": "frog" },
          { "type": "listen", "audio": "tiger.mp3", "options": ["tiger", "panda", "bear"], "correct": "tiger" },
          { "type": "listen", "audio": "panda.mp3", "options": ["panda", "tiger", "frog"], "correct": "panda" },
          { "type": "listen", "audio": "hippo.mp3", "options": ["hippo", "crocodile", "bear"], "correct": "hippo" },
          { "type": "listen", "audio": "crocodile.mp3", "options": ["crocodile", "hippo", "frog"], "correct": "crocodile" }
        ]
      },
      {
        "name": "Missing Letters",
        "activities": [
          { "type": "missing", "display": "b _ a r", "answer": "e" },
          { "type": "missing", "display": "b _ r d", "answer": "i" },
          { "type": "missing", "display": "f _ s h", "answer": "i" },
          { "type": "missing", "display": "f r _ g", "answer": "o" },
          { "type": "missing", "display": "t _ g e r", "answer": "i" },
          { "type": "missing", "display": "p _ n d a", "answer": "a" },
          { "type": "missing", "display": "h i p p _", "answer": "o" },
          { "type": "missing", "display": "c r o c _ d i l e", "answer": "o" }
        ]
      }
    ],
    "activities": {
      "flashcard": ["u4_v1", "u4_v2", "u4_v3", "u4_v4", "u4_v5", "u4_v6", "u4_v7", "u4_v8"],
      "multiple_choice": [
        { "id": "u4_q1", "unit": "Unit 4", "question": "What can fly?", "options": ["Bird", "Fish", "Bear"], "correct_answer": "Bird" },
        { "id": "u4_q2", "unit": "Unit 4", "question": "What is black and white?", "options": ["Panda", "Tiger", "Frog"], "correct_answer": "Panda" }
      ],
      "listening": []
    },
    "speaking": ["What is your favorite animal?", "Can a fish fly?", "Is the tiger fast?"],
    "review": ["Name 3 animals.", "What color is a frog?", "Is a bear big?"],
    "values": "Be kind to animals."
  },
  {
    "unit": "Unit 5: My body",
    "vocabulary": [
      { "id": "u5_v1", "unit": "Unit 5", "word": "arms", "phonics": "/ɑːrmz/", "meaning": "You have two arms.", "meaning_vi": "cánh tay", "example": "Wave your arms.", "image_prompt": "arms", "audio_text": "arms", "audio_url": "https://ssl.gstatic.com/dictionary/static/sounds/oxford/arm--_us_1.mp3" },
      { "id": "u5_v2", "unit": "Unit 5", "word": "hands", "phonics": "/hændz/", "meaning": "You use them to hold things.", "meaning_vi": "bàn tay", "example": "Clap your hands.", "image_prompt": "hands", "audio_text": "hands", "audio_url": "https://ssl.gstatic.com/dictionary/static/sounds/oxford/hand--_us_1.mp3" },
      { "id": "u5_v3", "unit": "Unit 5", "word": "legs", "phonics": "/leɡz/", "meaning": "You use them to walk.", "meaning_vi": "chân", "example": "I have two legs.", "image_prompt": "legs", "audio_text": "legs", "audio_url": "https://ssl.gstatic.com/dictionary/static/sounds/oxford/leg--_us_1.mp3" },
      { "id": "u5_v4", "unit": "Unit 5", "word": "eyes", "phonics": "/aɪz/", "meaning": "You use them to see.", "meaning_vi": "mắt", "example": "Close your eyes.", "image_prompt": "eyes", "audio_text": "eyes", "audio_url": "https://ssl.gstatic.com/dictionary/static/sounds/oxford/eye--_us_1.mp3" },
      { "id": "u5_v5", "unit": "Unit 5", "word": "ears", "phonics": "/ɪərz/", "meaning": "You use them to hear.", "meaning_vi": "tai", "example": "Listen with your ears.", "image_prompt": "ears", "audio_text": "ears", "audio_url": "https://ssl.gstatic.com/dictionary/static/sounds/oxford/ear--_us_1.mp3" },
      { "id": "u5_v6", "unit": "Unit 5", "word": "nose", "phonics": "/nəʊz/", "meaning": "You use it to smell.", "meaning_vi": "mũi", "example": "Touch your nose.", "image_prompt": "nose", "audio_text": "nose", "audio_url": "https://ssl.gstatic.com/dictionary/static/sounds/oxford/nose--_us_1.mp3" },
      { "id": "u5_v7", "unit": "Unit 5", "word": "mouth", "phonics": "/maʊθ/", "meaning": "You use it to eat.", "meaning_vi": "miệng", "example": "Open your mouth.", "image_prompt": "mouth", "audio_text": "mouth", "audio_url": "https://ssl.gstatic.com/dictionary/static/sounds/oxford/mouth--_us_1.mp3" },
      { "id": "u5_v8", "unit": "Unit 5", "word": "face", "phonics": "/feɪs/", "meaning": "The front of your head.", "meaning_vi": "khuôn mặt", "example": "Wash your face.", "image_prompt": "face", "audio_text": "face", "audio_url": "https://ssl.gstatic.com/dictionary/static/sounds/oxford/face--_us_1.mp3" },
      { "id": "u5_v9", "unit": "Unit 5", "word": "fingers", "phonics": "/ˈfɪŋɡərz/", "meaning": "You have ten fingers.", "meaning_vi": "ngón tay", "example": "Wiggle your fingers.", "image_prompt": "fingers", "audio_text": "fingers", "audio_url": "https://ssl.gstatic.com/dictionary/static/sounds/oxford/finger--_us_1.mp3" }
    ],
    "lessons": [
      {
        "name": "Choose Meaning",
        "activities": [
          { "type": "choose_meaning", "question": "arm", "options": ["cánh tay", "chân", "mắt"], "correct": "cánh tay" },
          { "type": "choose_meaning", "question": "hand", "options": ["bàn tay", "chân", "tai"], "correct": "bàn tay" },
          { "type": "choose_meaning", "question": "leg", "options": ["chân", "tay", "mắt"], "correct": "chân" },
          { "type": "choose_meaning", "question": "eye", "options": ["mắt", "tai", "mũi"], "correct": "mắt" },
          { "type": "choose_meaning", "question": "ear", "options": ["tai", "mắt", "miệng"], "correct": "tai" },
          { "type": "choose_meaning", "question": "nose", "options": ["mũi", "tai", "miệng"], "correct": "mũi" },
          { "type": "choose_meaning", "question": "mouth", "options": ["miệng", "mũi", "tai"], "correct": "miệng" },
          { "type": "choose_meaning", "question": "face", "options": ["khuôn mặt", "tay", "chân"], "correct": "khuôn mặt" },
          { "type": "choose_meaning", "question": "finger", "options": ["ngón tay", "chân", "tai"], "correct": "ngón tay" }
        ]
      },
      {
        "name": "Listen & Choose",
        "activities": [
          { "type": "listen", "audio": "arm.mp3", "options": ["arm", "hand", "leg"], "correct": "arm" },
          { "type": "listen", "audio": "hand.mp3", "options": ["hand", "arm", "leg"], "correct": "hand" },
          { "type": "listen", "audio": "leg.mp3", "options": ["leg", "hand", "arm"], "correct": "leg" },
          { "type": "listen", "audio": "eye.mp3", "options": ["eye", "ear", "nose"], "correct": "eye" },
          { "type": "listen", "audio": "ear.mp3", "options": ["ear", "eye", "mouth"], "correct": "ear" },
          { "type": "listen", "audio": "nose.mp3", "options": ["nose", "mouth", "eye"], "correct": "nose" },
          { "type": "listen", "audio": "mouth.mp3", "options": ["mouth", "nose", "ear"], "correct": "mouth" },
          { "type": "listen", "audio": "face.mp3", "options": ["face", "eye", "nose"], "correct": "face" },
          { "type": "listen", "audio": "finger.mp3", "options": ["finger", "hand", "leg"], "correct": "finger" }
        ]
      },
      {
        "name": "Missing Letters",
        "activities": [
          { "type": "missing", "display": "_ r m s", "answer": "a" },
          { "type": "missing", "display": "h _ n d s", "answer": "a" },
          { "type": "missing", "display": "l _ g s", "answer": "e" },
          { "type": "missing", "display": "_ y e s", "answer": "e" },
          { "type": "missing", "display": "e _ r s", "answer": "a" },
          { "type": "missing", "display": "n _ s e", "answer": "o" },
          { "type": "missing", "display": "m _ u t h", "answer": "o" },
          { "type": "missing", "display": "f _ c e", "answer": "a" },
          { "type": "missing", "display": "f i n g _ r s", "answer": "e" }
        ]
      }
    ],
    "activities": {
      "flashcard": ["u5_v1", "u5_v2", "u5_v3", "u5_v4", "u5_v5", "u5_v6", "u5_v7", "u5_v8", "u5_v9"],
      "multiple_choice": [
        { "id": "u5_q1", "unit": "Unit 5", "question": "What do you use to see?", "options": ["Eyes", "Ears", "Nose"], "correct_answer": "Eyes" },
        { "id": "u5_q2", "unit": "Unit 5", "question": "What do you use to hear?", "options": ["Ears", "Eyes", "Mouth"], "correct_answer": "Ears" }
      ],
      "listening": []
    },
    "speaking": ["Touch your nose.", "Clap your hands.", "Wiggle your fingers."],
    "review": ["How many eyes do you have?", "What do you use to smell?", "Point to your face."],
    "values": "Keep your body clean."
  },
  {
    "unit": "Unit 6: Lunchtime",
    "vocabulary": [
      { "id": "u6_v1", "unit": "Unit 6", "word": "banana", "phonics": "/bəˈnænə/", "meaning": "A yellow fruit.", "meaning_vi": "chuối", "example": "I like bananas.", "image_prompt": "a banana", "audio_text": "banana", "audio_url": "https://ssl.gstatic.com/dictionary/static/sounds/oxford/banana--_us_1.mp3" },
      { "id": "u6_v2", "unit": "Unit 6", "word": "mango", "phonics": "/ˈmæŋɡəʊ/", "meaning": "A sweet fruit.", "meaning_vi": "xoài", "example": "The mango is sweet.", "image_prompt": "a mango", "audio_text": "mango", "audio_url": "https://ssl.gstatic.com/dictionary/static/sounds/oxford/mango--_us_1.mp3" },
      { "id": "u6_v3", "unit": "Unit 6", "word": "pear", "phonics": "/per/", "meaning": "A green fruit.", "meaning_vi": "lê", "example": "I have a pear.", "image_prompt": "a pear", "audio_text": "pear", "audio_url": "https://ssl.gstatic.com/dictionary/static/sounds/oxford/pear--_us_1.mp3" },
      { "id": "u6_v4", "unit": "Unit 6", "word": "pineapple", "phonics": "/ˈpaɪnæpl/", "meaning": "A fruit with spikes.", "meaning_vi": "dứa", "example": "The pineapple is yellow.", "image_prompt": "a pineapple", "audio_text": "pineapple", "audio_url": "https://ssl.gstatic.com/dictionary/static/sounds/oxford/pineapple--_us_1.mp3" },
      { "id": "u6_v5", "unit": "Unit 6", "word": "watermelon", "phonics": "/ˈwɔːtərmelən/", "meaning": "A big green fruit.", "meaning_vi": "dưa hấu", "example": "The watermelon is big.", "image_prompt": "a watermelon", "audio_text": "watermelon", "audio_url": "https://ssl.gstatic.com/dictionary/static/sounds/oxford/watermelon--_us_1.mp3" },
      { "id": "u6_v6", "unit": "Unit 6", "word": "sandwich", "phonics": "/ˈsænwɪtʃ/", "meaning": "Bread with food inside.", "meaning_vi": "bánh mì kẹp", "example": "I have a sandwich.", "image_prompt": "a sandwich", "audio_text": "sandwich", "audio_url": "https://ssl.gstatic.com/dictionary/static/sounds/oxford/sandwich--_us_1.mp3" },
      { "id": "u6_v7", "unit": "Unit 6", "word": "cake", "phonics": "/keɪk/", "meaning": "A sweet treat.", "meaning_vi": "bánh", "example": "I like cake.", "image_prompt": "a cake", "audio_text": "cake", "audio_url": "https://ssl.gstatic.com/dictionary/static/sounds/oxford/cake--_us_1.mp3" },
      { "id": "u6_v8", "unit": "Unit 6", "word": "cookie", "phonics": "/ˈkʊki/", "meaning": "A small sweet treat.", "meaning_vi": "bánh quy", "example": "I have a cookie.", "image_prompt": "a cookie", "audio_text": "cookie", "audio_url": "https://ssl.gstatic.com/dictionary/static/sounds/oxford/cookie--_us_1.mp3" },
      { "id": "u6_v9", "unit": "Unit 6", "word": "drink", "phonics": "/drɪŋk/", "meaning": "You drink it.", "meaning_vi": "đồ uống", "example": "I have a drink.", "image_prompt": "a drink", "audio_text": "drink", "audio_url": "https://ssl.gstatic.com/dictionary/static/sounds/oxford/drink--_us_1.mp3" }
    ],
    "lessons": [
      {
        "name": "Choose Meaning",
        "activities": [
          { "type": "choose_meaning", "question": "banana", "options": ["chuối", "xoài", "lê"], "correct": "chuối" },
          { "type": "choose_meaning", "question": "mango", "options": ["xoài", "chuối", "lê"], "correct": "xoài" },
          { "type": "choose_meaning", "question": "pear", "options": ["lê", "chuối", "dứa"], "correct": "lê" },
          { "type": "choose_meaning", "question": "pineapple", "options": ["dứa", "lê", "chuối"], "correct": "dứa" },
          { "type": "choose_meaning", "question": "watermelon", "options": ["dưa hấu", "xoài", "lê"], "correct": "dưa hấu" },
          { "type": "choose_meaning", "question": "sandwich", "options": ["bánh mì kẹp", "bánh", "nước"], "correct": "bánh mì kẹp" },
          { "type": "choose_meaning", "question": "cake", "options": ["bánh", "nước", "trái cây"], "correct": "bánh" },
          { "type": "choose_meaning", "question": "cookie", "options": ["bánh quy", "bánh", "nước"], "correct": "bánh quy" },
          { "type": "choose_meaning", "question": "drink", "options": ["đồ uống", "bánh", "trái cây"], "correct": "đồ uống" }
        ]
      },
      {
        "name": "Listen & Choose",
        "activities": [
          { "type": "listen", "audio": "banana.mp3", "options": ["banana", "mango", "pear"], "correct": "banana" },
          { "type": "listen", "audio": "mango.mp3", "options": ["mango", "banana", "pear"], "correct": "mango" },
          { "type": "listen", "audio": "pear.mp3", "options": ["pear", "banana", "apple"], "correct": "pear" },
          { "type": "listen", "audio": "pineapple.mp3", "options": ["pineapple", "pear", "banana"], "correct": "pineapple" },
          { "type": "listen", "audio": "watermelon.mp3", "options": ["watermelon", "mango", "pear"], "correct": "watermelon" },
          { "type": "listen", "audio": "sandwich.mp3", "options": ["sandwich", "cake", "cookie"], "correct": "sandwich" },
          { "type": "listen", "audio": "cake.mp3", "options": ["cake", "cookie", "drink"], "correct": "cake" },
          { "type": "listen", "audio": "cookie.mp3", "options": ["cookie", "cake", "bread"], "correct": "cookie" },
          { "type": "listen", "audio": "drink.mp3", "options": ["drink", "cake", "fruit"], "correct": "drink" }
        ]
      },
      {
        "name": "Missing Letters",
        "activities": [
          { "type": "missing", "display": "b _ n a n a", "answer": "a" },
          { "type": "missing", "display": "m _ n g o", "answer": "a" },
          { "type": "missing", "display": "p _ a r", "answer": "e" },
          { "type": "missing", "display": "p i n e a p p _ e", "answer": "l" },
          { "type": "missing", "display": "w a t e r m e l _ n", "answer": "o" },
          { "type": "missing", "display": "s a n d w _ c h", "answer": "i" },
          { "type": "missing", "display": "c _ k e", "answer": "a" },
          { "type": "missing", "display": "c _ o k i e", "answer": "o" },
          { "type": "missing", "display": "d r _ n k", "answer": "i" }
        ]
      }
    ],
    "activities": {
      "flashcard": ["u6_v1", "u6_v2", "u6_v3", "u6_v4", "u6_v5", "u6_v6", "u6_v7", "u6_v8", "u6_v9"],
      "multiple_choice": [
        { "id": "u6_q1", "unit": "Unit 6", "question": "What is yellow and a fruit?", "options": ["Banana", "Sandwich", "Cake"], "correct_answer": "Banana" },
        { "id": "u6_q2", "unit": "Unit 6", "question": "What is a big green fruit?", "options": ["Watermelon", "Mango", "Pear"], "correct_answer": "Watermelon" }
      ],
      "listening": []
    },
    "speaking": ["What is for lunch?", "Do you like bananas?", "Is the cake sweet?"],
    "review": ["Name 3 fruits.", "What is your favorite lunch?", "Is a pineapple yellow?"],
    "values": "Eat healthy food."
  }
];
