import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  Play, 
  Star, 
  Trophy, 
  ArrowLeft, 
  Volume2, 
  CheckCircle2, 
  XCircle,
  Award,
  Flame,
  Gamepad2,
  GraduationCap,
  Info,
  LayoutGrid,
  Palette,
  PenTool,
  Pencil,
  Book,
  Backpack,
  Gamepad,
  ToyBrick,
  Cat,
  Dog,
  Bird,
  Fish,
  User,
  Eye,
  Ear,
  Apple,
  Coffee,
  Pizza,
  MousePointer2,
  Ghost,
  Heart,
  Sun,
  Cloud,
  Umbrella,
  Zap,
  Moon,
  Star as StarIcon,
  Mic,
  MicOff,
  Loader2,
  Sparkles,
  MessageCircle,
  Circle,
  Paintbrush,
  Highlighter,
  Table,
  Armchair,
  Dribbble,
  PartyPopper,
  Bot,
  PawPrint,
  Bug,
  Hand,
  Footprints,
  Smile,
  Banana,
  Cherry,
  Sandwich,
  Cake,
  Cookie,
  Milk,
  GlassWater,
  Citrus
} from 'lucide-react';
import { unitsData } from './data/unitData';
import { miniTestData } from './data/miniTestData';
import { Vocabulary, QuizQuestion, UserProgress, UnitModule, Lesson, LessonActivity } from './types';
import { getNextSessionWords, updateMastery } from './lib/algorithm';

type Screen = 'home' | 'units' | 'lessons' | 'lesson_play' | 'flashcards' | 'quiz' | 'results' | 'guide' | 'speaking';
type Mode = 'learning' | 'practice' | 'test' | 'speaking';

const INITIAL_PROGRESS: UserProgress = {
  mastery: {},
  streak: 1,
  points: 0,
  badges: [],
  lastPractice: new Date().toISOString()
};

export default function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [mode, setMode] = useState<Mode>('learning');
  const [progress, setProgress] = useState<UserProgress>(() => {
    const saved = localStorage.getItem('kids_english_progress');
    return saved ? JSON.parse(saved) : INITIAL_PROGRESS;
  });
  
  const [currentUnit, setCurrentUnit] = useState<UnitModule | null>(null);
  const [currentLesson, setCurrentLesson] = useState<Lesson | null>(null);
  const [activityIndex, setActivityIndex] = useState(0);
  const [currentWords, setCurrentWords] = useState<Vocabulary[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showWord, setShowWord] = useState(false);
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>([]);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [lessonScore, setLessonScore] = useState(0);
  const [lastAnswerCorrect, setLastAnswerCorrect] = useState<boolean | null>(null);

  // AI Speaking State
  const [isRecording, setIsRecording] = useState(false);
  const [mediaRecorder, setMediaRecorder] = useState<MediaRecorder | null>(null);
  const [audioChunks, setAudioChunks] = useState<Blob[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [feedback, setFeedback] = useState<{ score: number, comment: string, correction?: string } | null>(null);
  const [shuffledLetters, setShuffledLetters] = useState<string[]>([]);

  // Shuffle letters for 'missing' activity when index changes
  useEffect(() => {
    if (currentLesson && currentLesson.activities[activityIndex]?.type === 'missing') {
      const activity = currentLesson.activities[activityIndex];
      const letters = Array.from(new Set([
        ...(activity.answer || '').toLowerCase(),
        'a', 'e', 'i', 'o', 'u', 'b', 'c', 'd', 'f', 'g', 'h', 'k', 'l', 'm', 'n', 'p', 'r', 's', 't'
      ])).slice(0, 12).sort(() => Math.random() - 0.5);
      setShuffledLetters(letters);
    }
  }, [currentLesson, activityIndex]);

  useEffect(() => {
    localStorage.setItem('kids_english_progress', JSON.stringify(progress));
  }, [progress]);

  const playAudio = (url?: string) => {
    if (!url) return;
    const audio = new Audio(url);
    audio.play().catch(e => console.error("Audio play failed", e));
  };

  const startLearning = (unit: UnitModule) => {
    setCurrentUnit(unit);
    if (mode === 'learning') {
      const sessionWords = getNextSessionWords(unit.vocabulary, progress, 8);
      setCurrentWords(sessionWords);
      setCurrentIndex(0);
      setShowWord(false);
      setScreen('flashcards');
    } else if (mode === 'practice') {
      setScreen('lessons');
    } else if (mode === 'test') {
      startQuiz(unit);
    } else if (mode === 'speaking') {
      const sessionWords = getNextSessionWords(unit.vocabulary, progress, 5);
      setCurrentWords(sessionWords);
      setCurrentIndex(0);
      setFeedback(null);
      setScreen('speaking');
    } else if (mode === 'lessons') {
      setScreen('lessons');
    }
  };

  const startLesson = (lesson: Lesson) => {
    // Shuffle options for each activity
    const shuffledActivities = lesson.activities.map(activity => {
      if (activity.options) {
        return {
          ...activity,
          options: [...activity.options].sort(() => Math.random() - 0.5)
        };
      }
      return activity;
    });

    setCurrentLesson({ ...lesson, activities: shuffledActivities });
    setActivityIndex(0);
    setLessonScore(0);
    setScreen('lesson_play');
  };

  const handleLessonActivityAnswer = (isCorrect: boolean) => {
    if (isCorrect) {
      setLessonScore(s => s + 1);
      setProgress(p => ({ ...p, points: p.points + 10 }));
    }
    setLastAnswerCorrect(isCorrect);

    setTimeout(() => {
      setLastAnswerCorrect(null);
      if (activityIndex < (currentLesson?.activities.length || 0) - 1) {
        setActivityIndex(activityIndex + 1);
      } else {
        setScreen('results');
      }
    }, 1000);
  };

  const startQuiz = (unit: UnitModule) => {
    const questions = [...unit.activities.multiple_choice]
      .sort(() => Math.random() - 0.5)
      .slice(0, 5)
      .map(q => ({
        ...q,
        options: [...q.options].sort(() => Math.random() - 0.5)
      }));
    
    setQuizQuestions(questions);
    setQuizIndex(0);
    setQuizScore(0);
    setLastAnswerCorrect(null);
    setScreen('quiz');
  };

  const startMiniTest = () => {
    const shuffled = [...miniTestData]
      .sort(() => Math.random() - 0.5)
      .slice(0, 10)
      .map(activity => {
        if (activity.options) {
          return {
            ...activity,
            options: [...activity.options].sort(() => Math.random() - 0.5)
          };
        }
        return activity;
      });

    const mockLesson: Lesson = {
      name: "Mini Test",
      activities: shuffled
    };
    setCurrentLesson(mockLesson);
    setActivityIndex(0);
    setLessonScore(0);
    setScreen('lesson_play');
  };

  const handleNextFlashcard = () => {
    if (currentIndex < currentWords.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setShowWord(false);
    } else {
      startQuiz(currentUnit!);
    }
  };

  const handleQuizAnswer = (answer: string) => {
    const isCorrect = answer === quizQuestions[quizIndex].correct_answer;
    setLastAnswerCorrect(isCorrect);
    
    if (isCorrect) {
      setQuizScore(s => s + 1);
      setProgress(p => ({ ...p, points: p.points + 20 }));
    }

    setTimeout(() => {
      setLastAnswerCorrect(null);
      if (quizIndex < quizQuestions.length - 1) {
        setQuizIndex(quizIndex + 1);
      } else {
        setScreen('results');
        if (quizScore >= 4 && !progress.badges.includes('Star Student')) {
          setProgress(p => ({ ...p, badges: [...p.badges, 'Star Student'] }));
        }
      }
    }, 1000);
  };

  // AI Pronunciation Logic
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      const chunks: Blob[] = [];

      recorder.ondataavailable = (e) => chunks.push(e.data);
      recorder.onstop = () => {
        setAudioChunks(chunks);
        analyzePronunciation(chunks);
      };

      recorder.start();
      setMediaRecorder(recorder);
      setIsRecording(true);
      setFeedback(null);
    } catch (err) {
      console.error("Error accessing microphone:", err);
      alert("Please allow microphone access to practice speaking!");
    }
  };

  const stopRecording = () => {
    if (mediaRecorder && isRecording) {
      mediaRecorder.stop();
      setIsRecording(false);
      mediaRecorder.stream.getTracks().forEach(track => track.stop());
    }
  };

  const analyzePronunciation = async (chunks: Blob[]) => {
    setIsAnalyzing(true);
    try {
      const audioBlob = new Blob(chunks, { type: 'audio/webm' });
      const base64Audio = await new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
        reader.readAsDataURL(audioBlob);
      });

      const targetWord = currentWords[currentIndex].word;
      
      const response = await fetch('/api/gemini', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          audio: base64Audio,
          targetWord: targetWord,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to analyze pronunciation');
      }

      const result = await response.json();
      setFeedback(result);
      if (result.score >= 80) {
        setProgress(p => ({ ...p, points: p.points + 30 }));
      }
    } catch (err) {
      console.error("AI Analysis failed:", err);
      setFeedback({ score: 0, comment: "Có lỗi xảy ra, hãy thử lại nhé!" });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const FeatureCard = ({ title, icon: Icon, gradient, onClick }: { title: string, icon: any, gradient: string, onClick: () => void }) => (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`relative overflow-hidden p-6 rounded-[2.5rem] flex flex-col items-center justify-center gap-4 text-white shadow-xl ${gradient} min-h-[160px]`}
    >
      <div className="bg-white/20 p-4 rounded-2xl backdrop-blur-md">
        <Icon className="w-8 h-8" />
      </div>
      <span className="font-black text-lg text-center leading-tight">{title}</span>
      <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -mr-8 -mt-8" />
    </motion.button>
  );

  const WordIllustration = ({ word }: { word: string }) => {
    const lowerWord = word.toLowerCase();
    
    // Simple mapping for demonstration - in a real app, this would be more extensive
    const iconMap: Record<string, any> = {
      'red': Circle,
      'blue': Circle,
      'green': Circle,
      'yellow': Circle,
      'black': Circle,
      'pen': PenTool,
      'pencil': Pencil,
      'notebook': Book,
      'desk': Table,
      'chair': Armchair,
      'crayon': Highlighter,
      'lunchbox': Backpack,
      'ball': Dribbble,
      'balloon': Circle,
      'robot': Bot,
      'puppet': User,
      'teddy bear': PawPrint,
      'teddy': PawPrint,
      'bear': PawPrint,
      'bird': Bird,
      'fish': Fish,
      'frog': PawPrint,
      'tiger': Cat,
      'panda': Dog,
      'hippo': PawPrint,
      'crocodile': PawPrint,
      'arm': Hand,
      'arms': Hand,
      'hand': Hand,
      'hands': Hand,
      'leg': Footprints,
      'legs': Footprints,
      'eye': Eye,
      'eyes': Eye,
      'ear': Ear,
      'ears': Ear,
      'nose': Circle,
      'mouth': Smile,
      'face': Smile,
      'finger': Hand,
      'fingers': Hand,
      'banana': Banana,
      'mango': Apple,
      'pear': Apple,
      'pineapple': Apple,
      'watermelon': Circle,
      'sandwich': Sandwich,
      'cake': Cake,
      'cookie': Cookie,
      'drink': GlassWater
    };

    const Icon = iconMap[lowerWord] || StarIcon;
    const colorMap: Record<string, string> = {
      'red': 'text-red-500',
      'blue': 'text-blue-500',
      'green': 'text-green-500',
      'yellow': 'text-yellow-500',
      'black': 'text-black',
      'pen': 'text-blue-600',
      'pencil': 'text-amber-500',
      'notebook': 'text-purple-500',
      'desk': 'text-amber-800',
      'chair': 'text-amber-700',
      'crayon': 'text-pink-500',
      'lunchbox': 'text-red-400',
      'ball': 'text-orange-500',
      'balloon': 'text-pink-400',
      'robot': 'text-blue-400',
      'puppet': 'text-indigo-400',
      'teddy bear': 'text-amber-800',
      'teddy': 'text-pink-400',
      'bear': 'text-amber-900',
      'bird': 'text-blue-400',
      'fish': 'text-cyan-400',
      'frog': 'text-emerald-500',
      'tiger': 'text-amber-500',
      'panda': 'text-zinc-800',
      'hippo': 'text-slate-400',
      'crocodile': 'text-emerald-800',
      'arm': 'text-orange-200',
      'arms': 'text-orange-200',
      'hand': 'text-orange-200',
      'hands': 'text-orange-200',
      'leg': 'text-orange-200',
      'legs': 'text-orange-200',
      'eye': 'text-blue-400',
      'eyes': 'text-blue-400',
      'ear': 'text-orange-200',
      'ears': 'text-orange-200',
      'nose': 'text-pink-300',
      'mouth': 'text-red-400',
      'face': 'text-orange-200',
      'finger': 'text-orange-200',
      'fingers': 'text-orange-200',
      'banana': 'text-yellow-400',
      'mango': 'text-orange-400',
      'pear': 'text-lime-500',
      'pineapple': 'text-yellow-500',
      'watermelon': 'text-green-700',
      'sandwich': 'text-amber-600',
      'cake': 'text-pink-400',
      'cookie': 'text-amber-700',
      'drink': 'text-blue-300'
    };
    const iconColor = colorMap[lowerWord] || 'text-primary';

    const filledIcons = [
      'red', 'blue', 'green', 'yellow', 'black', 'balloon',
      'frog', 'tiger', 'panda', 'hippo', 'crocodile', 'bear', 'bird', 'fish', 'cat', 'dog',
      'pineapple', 'watermelon',
      'star'
    ];
    const isFilled = filledIcons.includes(lowerWord);

    return (
      <div className="w-full h-full flex flex-col items-center justify-center gap-4">
        <div className={`p-8 rounded-full bg-gray-50 flex items-center justify-center ${iconColor}`}>
          <Icon size={80} strokeWidth={1.5} fill={isFilled ? 'currentColor' : 'none'} />
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center">
      <div className="w-full max-w-6xl bg-background relative overflow-hidden flex flex-col shadow-2xl md:my-4 md:rounded-[3rem]">
        {/* Header */}
        <header className="p-4 md:p-6 flex justify-between items-center bg-white/50 backdrop-blur-sm sticky top-0 z-10 w-full">
        <div className="flex items-center gap-2">
          <div className="bg-accent p-2 rounded-full shadow-sm">
            <Flame className="w-5 h-5 text-orange-500" />
          </div>
          <span className="font-bold text-lg">{progress.streak}</span>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setScreen('guide')}
            className="p-2 bg-white rounded-full shadow-sm hover:bg-gray-50 transition-colors"
          >
            <Info className="w-5 h-5 text-primary" />
          </button>
          <div className="flex items-center gap-2">
            <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
            <span className="font-bold text-lg">{progress.points}</span>
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col p-6">
        <AnimatePresence mode="wait">
          {screen === 'home' && (
            <motion.div 
              key="home"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex-1 flex flex-col gap-8"
            >
              <div className="mt-4">
                <h1 className="text-4xl font-black text-primary mb-2">English Fun!</h1>
                <p className="text-gray-500 font-bold">What do you want to do today?</p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                <FeatureCard 
                  title="Learn Vocabulary" 
                  icon={BookOpen} 
                  gradient="bg-gradient-to-br from-purple-500 to-indigo-600"
                  onClick={() => { setMode('learning'); setScreen('units'); }}
                />
                <FeatureCard 
                  title="Practice" 
                  icon={Gamepad2} 
                  gradient="bg-gradient-to-br from-amber-500 to-orange-600"
                  onClick={() => { setMode('practice'); setScreen('units'); }}
                />
                <FeatureCard 
                  title="AI Speaking" 
                  icon={Mic} 
                  gradient="bg-gradient-to-br from-emerald-500 to-teal-600"
                  onClick={() => { setMode('speaking'); setScreen('units'); }}
                />
                <FeatureCard 
                  title="Mini Test" 
                  icon={GraduationCap} 
                  gradient="bg-gradient-to-br from-blue-500 to-cyan-600"
                  onClick={() => startMiniTest()}
                />
              </div>

              <div className="bg-white p-6 rounded-[2rem] card-shadow mt-auto">
                <h3 className="font-black text-gray-400 mb-4 flex items-center gap-2">
                  <Award className="w-5 h-5" /> MY BADGES
                </h3>
                <div className="flex gap-4 overflow-x-auto pb-2">
                  {progress.badges.length > 0 ? progress.badges.map(badge => (
                    <div key={badge} className="flex-shrink-0 bg-accent/30 p-4 rounded-2xl flex flex-col items-center gap-2">
                      <Award className="w-8 h-8 text-orange-600" />
                      <span className="text-[10px] font-black text-orange-800 uppercase">{badge}</span>
                    </div>
                  )) : (
                    <p className="text-gray-300 font-bold italic">No badges yet. Keep learning!</p>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {screen === 'guide' && (
            <motion.div 
              key="guide"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="flex-1 flex flex-col h-full"
            >
              {/* Top Bar */}
              <div className="flex items-center gap-4 mb-8">
                <button 
                  onClick={() => setScreen('home')} 
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <ArrowLeft className="w-6 h-6 text-gray-600" />
                </button>
                <h2 className="text-xl font-black text-gray-800">My Google AI Studio App</h2>
              </div>

              {/* Content Scroll Area */}
              <div className="flex-1 overflow-y-auto pr-2 flex flex-col gap-10 max-w-4xl mx-auto w-full">
                {/* Section 1: Learn Vocabulary */}
                <div className="flex items-start gap-5">
                  <div className="w-16 h-16 shrink-0 bg-purple-100 rounded-[20px] flex items-center justify-center shadow-sm">
                    <BookOpen className="w-8 h-8 text-purple-600" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-xl font-bold text-purple-600">Learn Vocabulary</h3>
                    <p className="text-gray-500 font-medium leading-relaxed">
                      Pick a topic and learn new words one by one.<br />
                      You can see the English word, its pronunciation, and meaning.
                    </p>
                  </div>
                </div>

                {/* Section 2: Practice */}
                <div className="flex items-start gap-5">
                  <div className="w-16 h-16 shrink-0 bg-pink-100 rounded-[20px] flex items-center justify-center shadow-sm">
                    <Gamepad2 className="w-8 h-8 text-pink-600" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-xl font-bold text-purple-600">Practice</h3>
                    <p className="text-gray-500 font-medium leading-relaxed">
                      Play fun games to remember words better.<br />
                      We have simple activities to practice listening and reading.
                    </p>
                  </div>
                </div>

                {/* Section 3: Mini Test */}
                <div className="flex items-start gap-5">
                  <div className="w-16 h-16 shrink-0 bg-gradient-to-br from-purple-500 to-pink-500 rounded-[20px] flex items-center justify-center shadow-sm">
                    <Trophy className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-xl font-bold text-purple-600">Mini Test</h3>
                    <p className="text-gray-500 font-medium leading-relaxed">
                      Take a quick quiz of 10 questions.<br />
                      You will get your score at the end.
                    </p>
                  </div>
                </div>

                {/* Section 4: Audio Support */}
                <div className="flex items-start gap-5">
                  <div className="w-16 h-16 shrink-0 bg-blue-100 rounded-[20px] flex items-center justify-center shadow-sm">
                    <Volume2 className="w-8 h-8 text-blue-600" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-xl font-bold text-purple-600">Audio Support</h3>
                    <p className="text-gray-500 font-medium leading-relaxed">
                      Tap the speaker button anytime.<br />
                      Listen and repeat the pronunciation.
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom Button */}
              <div className="mt-8 pt-4">
                <button 
                  onClick={() => setScreen('home')}
                  className="w-full py-5 bg-purple-600 text-white font-black text-xl rounded-[24px] shadow-lg shadow-purple-200 hover:bg-purple-700 active:scale-[0.98] transition-all"
                >
                  Got it!
                </button>
              </div>
            </motion.div>
          )}

          {screen === 'units' && (
            <motion.div 
              key="units"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="flex-1"
            >
              <button onClick={() => setScreen('home')} className="mb-6 flex items-center gap-2 text-gray-500 font-bold">
                <ArrowLeft /> Back
              </button>
              <h2 className="text-2xl font-bold mb-6">Choose a Unit</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 overflow-y-auto max-h-[70vh] pr-2">
                {unitsData.map((unit, idx) => (
                  <button 
                    key={unit.unit}
                    onClick={() => startLearning(unit)}
                    className="p-6 bg-white rounded-3xl border-4 border-secondary text-left card-shadow flex justify-between items-center group"
                  >
                    <div>
                      <h3 className="text-xl font-black text-secondary">Unit {idx + 1}</h3>
                      <p className="text-gray-500 font-bold">{unit.unit.split(': ')[1]}</p>
                    </div>
                    <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center group-hover:bg-secondary group-hover:text-white transition-colors">
                      <Play className="fill-current" />
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {screen === 'flashcards' && currentWords[currentIndex] && (
            <motion.div 
              key="flashcards"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex-1 flex flex-col gap-6"
            >
              <div className="flex justify-between items-center max-w-2xl mx-auto w-full">
                <button onClick={() => setScreen('units')} className="text-gray-400"><ArrowLeft /></button>
                <div className="h-2 flex-1 mx-4 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-secondary transition-all duration-500" 
                    style={{ width: `${((currentIndex + 1) / currentWords.length) * 100}%` }}
                  />
                </div>
                <span className="font-bold text-gray-400">{currentIndex + 1}/{currentWords.length}</span>
              </div>

              <div className="flex-1 bg-white rounded-[3rem] p-8 card-shadow flex flex-col items-center justify-center text-center gap-4 relative overflow-hidden max-w-2xl mx-auto w-full">
                <div className="w-full h-64 flex items-center justify-center relative">
                  <WordIllustration word={currentWords[currentIndex].word} />
                </div>

                <AnimatePresence mode="wait">
                  {!showWord ? (
                    <motion.button
                      key="reveal"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onClick={() => {
                        setShowWord(true);
                        playAudio(currentWords[currentIndex].audio_url);
                      }}
                      className="kid-button bg-accent text-gray-800"
                    >
                      Show Word
                    </motion.button>
                  ) : (
                    <motion.div
                      key="word"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex flex-col items-center gap-2"
                    >
                      <h2 className="text-4xl font-black text-primary capitalize">{currentWords[currentIndex].word}</h2>
                      <p className="text-lg text-gray-400 font-medium">{currentWords[currentIndex].phonics}</p>
                      <p className="text-xl text-secondary font-bold">{currentWords[currentIndex].meaning_vi}</p>
                      <button 
                        onClick={() => playAudio(currentWords[currentIndex].audio_url)}
                        className="p-3 bg-secondary/10 rounded-full text-secondary hover:bg-secondary hover:text-white transition-colors"
                      >
                        <Volume2 className="w-6 h-6" />
                      </button>
                      <p className="mt-2 text-gray-600 font-medium italic">"{currentWords[currentIndex].example}"</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {showWord && (
                <div className="max-w-2xl mx-auto w-full">
                  <button 
                    onClick={handleNextFlashcard}
                    className="kid-button bg-secondary text-white w-full"
                  >
                    {currentIndex === currentWords.length - 1 ? 'Next Game!' : 'Next'}
                  </button>
                </div>
              )}
            </motion.div>
          )}

          {screen === 'lessons' && currentUnit && (
            <motion.div 
              key="lessons"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex-1 flex flex-col gap-6"
            >
              <div className="flex items-center gap-4">
                <button onClick={() => setScreen('units')} className="p-2 bg-white rounded-xl shadow-sm text-gray-400"><ArrowLeft /></button>
                <h2 className="text-2xl font-black text-primary">Select Practice</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                {currentUnit.lessons.map((lesson, idx) => (
                  <motion.button
                    key={idx}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => startLesson(lesson)}
                    className="bg-white p-6 rounded-[2rem] card-shadow flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-amber-100 rounded-2xl flex items-center justify-center text-amber-600 font-black text-xl">
                        {idx + 1}
                      </div>
                      <div className="text-left">
                        <h3 className="font-black text-gray-700 text-lg">{lesson.name.replace('Lesson', 'Practice')}</h3>
                        <p className="text-gray-400 text-sm font-bold">{lesson.activities.length} Activities</p>
                      </div>
                    </div>
                    <div className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-300 group-hover:bg-amber-500 group-hover:text-white transition-colors">
                      <Play className="w-5 h-5 fill-current" />
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {screen === 'lesson_play' && currentLesson && (
            <motion.div 
              key="lesson_play"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex-1 flex flex-col gap-6"
            >
              <div className="flex justify-between items-center max-w-2xl mx-auto w-full">
                <button onClick={() => setScreen('lessons')} className="text-gray-400"><ArrowLeft /></button>
                <div className="h-2 flex-1 mx-4 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-amber-500 transition-all duration-500" 
                    style={{ width: `${((activityIndex + 1) / currentLesson.activities.length) * 100}%` }}
                  />
                </div>
                <span className="font-bold text-gray-400">{activityIndex + 1}/{currentLesson.activities.length}</span>
              </div>

              <div className="flex-1 bg-white rounded-[3rem] p-8 card-shadow flex flex-col items-center justify-center text-center gap-6 relative overflow-hidden max-w-2xl mx-auto w-full">
                {lastAnswerCorrect === true && (
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute inset-0 z-10 bg-emerald-500/90 flex items-center justify-center">
                    <CheckCircle2 className="w-32 h-32 text-white" />
                  </motion.div>
                )}
                {lastAnswerCorrect === false && (
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute inset-0 z-10 bg-rose-500/90 flex items-center justify-center">
                    <XCircle className="w-32 h-32 text-white" />
                  </motion.div>
                )}

                {currentLesson.activities[activityIndex].type === 'choose_meaning' && (
                  <div className="w-full flex flex-col gap-8">
                    <div className="flex flex-col items-center gap-4">
                      <WordIllustration word={currentLesson.activities[activityIndex].question || ''} />
                      <h2 className="text-4xl font-black text-primary capitalize">{currentLesson.activities[activityIndex].question}</h2>
                      <p className="text-gray-400 font-bold">What does this mean?</p>
                    </div>
                    <div className="grid grid-cols-1 gap-4">
                      {currentLesson.activities[activityIndex].options?.map((opt, i) => (
                        <button 
                          key={i}
                          onClick={() => handleLessonActivityAnswer(opt === currentLesson.activities[activityIndex].correct)}
                          className="kid-button bg-gray-50 hover:bg-amber-100 text-gray-700 border-2 border-gray-100 hover:border-amber-300"
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {currentLesson.activities[activityIndex].type === 'listen' && (
                  <div className="w-full flex flex-col gap-8">
                    <div className="flex flex-col items-center gap-4">
                      <button 
                        onClick={() => {
                          const word = currentLesson.activities[activityIndex].correct || '';
                          let formattedWord = word.toLowerCase().replace(/\s+/g, '_');
                          if (formattedWord === 'teddy_bear') formattedWord = 'teddy';
                          playAudio(`https://ssl.gstatic.com/dictionary/static/sounds/oxford/${formattedWord}--_us_1.mp3`);
                        }}
                        className="w-32 h-32 bg-amber-100 rounded-full flex items-center justify-center text-amber-600 hover:bg-amber-500 hover:text-white transition-all shadow-lg"
                      >
                        <Volume2 className="w-16 h-16" />
                      </button>
                      <p className="text-gray-400 font-bold">Listen and choose the word</p>
                    </div>
                    <div className="grid grid-cols-1 gap-4">
                      {currentLesson.activities[activityIndex].options?.map((opt, i) => (
                        <button 
                          key={i}
                          onClick={() => handleLessonActivityAnswer(opt === currentLesson.activities[activityIndex].correct)}
                          className="kid-button bg-gray-50 hover:bg-amber-100 text-gray-700 border-2 border-gray-100 hover:border-amber-300 capitalize"
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {currentLesson.activities[activityIndex].type === 'missing' && (
                  <div className="w-full flex flex-col gap-8">
                    <div className="flex flex-col items-center gap-4">
                      <WordIllustration word={currentLesson.activities[activityIndex].display?.replace('_', currentLesson.activities[activityIndex].answer || '') || ''} />
                      <h2 className="text-5xl font-black text-primary tracking-widest">{currentLesson.activities[activityIndex].display}</h2>
                      <p className="text-gray-400 font-bold">Find the missing letter!</p>
                    </div>
                    <div className="grid grid-cols-4 gap-4">
                      {shuffledLetters.map((letter, i) => (
                        <button 
                          key={i}
                          onClick={() => handleLessonActivityAnswer(letter === currentLesson.activities[activityIndex].answer)}
                          className="w-full aspect-square bg-gray-50 rounded-2xl flex items-center justify-center text-2xl font-black text-gray-700 border-2 border-gray-100 hover:bg-amber-100 hover:border-amber-300 uppercase"
                        >
                          {letter}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {screen === 'speaking' && currentWords[currentIndex] && (
            <motion.div 
              key="speaking"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex-1 flex flex-col gap-6"
            >
              <div className="flex justify-between items-center max-w-2xl mx-auto w-full">
                <button onClick={() => setScreen('units')} className="text-gray-400"><ArrowLeft /></button>
                <div className="h-2 flex-1 mx-4 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-emerald-500 transition-all duration-500" 
                    style={{ width: `${((currentIndex + 1) / currentWords.length) * 100}%` }}
                  />
                </div>
                <span className="font-bold text-gray-400">{currentIndex + 1}/{currentWords.length}</span>
              </div>

              <div className="flex-1 bg-white rounded-[3rem] p-8 card-shadow flex flex-col items-center justify-center text-center gap-6 relative overflow-hidden max-w-2xl mx-auto w-full">
                <WordIllustration word={currentWords[currentIndex].word} />
                
                <div className="flex flex-col items-center gap-2">
                  <h2 className="text-4xl font-black text-primary capitalize">{currentWords[currentIndex].word}</h2>
                  <p className="text-lg text-gray-400 font-medium">{currentWords[currentIndex].phonics}</p>
                  <button 
                    onClick={() => playAudio(currentWords[currentIndex].audio_url)}
                    className="p-3 bg-emerald-100 rounded-full text-emerald-600 hover:bg-emerald-600 hover:text-white transition-colors"
                  >
                    <Volume2 className="w-6 h-6" />
                  </button>
                </div>

                <div className="w-full flex flex-col items-center gap-4">
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={isRecording ? stopRecording : startRecording}
                    disabled={isAnalyzing}
                    className={`w-20 h-20 rounded-full flex items-center justify-center shadow-lg transition-colors ${
                      isRecording ? 'bg-red-500 animate-pulse' : 'bg-emerald-500'
                    } ${isAnalyzing ? 'opacity-50' : ''}`}
                  >
                    {isAnalyzing ? (
                      <Loader2 className="w-10 h-10 text-white animate-spin" />
                    ) : isRecording ? (
                      <MicOff className="w-10 h-10 text-white" />
                    ) : (
                      <Mic className="w-10 h-10 text-white" />
                    )}
                  </motion.button>
                  <p className="font-bold text-gray-500">
                    {isAnalyzing ? 'AI is listening...' : isRecording ? 'Recording...' : 'Tap to speak'}
                  </p>
                </div>

                <AnimatePresence>
                  {feedback && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="w-full p-4 rounded-2xl bg-emerald-50 border-2 border-emerald-100 flex flex-col gap-2"
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-black text-emerald-700">Score: {feedback.score}%</span>
                        <div className="flex gap-1">
                          {[1, 2, 3, 4, 5].map(s => (
                            <StarIcon key={s} className={`w-4 h-4 ${feedback.score >= s * 20 ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'}`} />
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-emerald-800 font-bold">{feedback.comment}</p>
                      {feedback.correction && (
                        <p className="text-xs text-emerald-600 italic">Tip: {feedback.correction}</p>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {feedback && feedback.score >= 60 && (
                <div className="max-w-2xl mx-auto w-full">
                  <button 
                    onClick={() => {
                      if (currentIndex < currentWords.length - 1) {
                        setCurrentIndex(currentIndex + 1);
                        setFeedback(null);
                      } else {
                        setScreen('results');
                      }
                    }}
                    className="kid-button bg-emerald-500 text-white w-full flex items-center justify-center gap-2"
                  >
                    Next Word <ArrowLeft className="rotate-180" />
                  </button>
                </div>
              )}
            </motion.div>
          )}

          {screen === 'quiz' && quizQuestions[quizIndex] && (
            <motion.div 
              key="quiz"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex-1 flex flex-col gap-6"
            >
              <div className="flex justify-between items-center max-w-2xl mx-auto w-full">
                <div className="h-2 flex-1 mr-4 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary transition-all duration-500" 
                    style={{ width: `${((quizIndex + 1) / quizQuestions.length) * 100}%` }}
                  />
                </div>
                <span className="font-bold text-gray-400">{quizIndex + 1}/{quizQuestions.length}</span>
              </div>

              <div className="flex-1 flex flex-col gap-8 max-w-2xl mx-auto w-full">
                <div className="bg-white p-8 rounded-[2rem] card-shadow text-center">
                  <h3 className="text-2xl font-bold text-gray-700">{quizQuestions[quizIndex].question}</h3>
                </div>

                <div className="grid gap-4">
                  {quizQuestions[quizIndex].options.map((option) => (
                    <button
                      key={option}
                      disabled={lastAnswerCorrect !== null}
                      onClick={() => handleQuizAnswer(option)}
                      className={`
                        p-6 rounded-2xl font-black text-xl text-left transition-all border-b-8
                        ${lastAnswerCorrect === null 
                          ? 'bg-white border-gray-200 hover:bg-gray-50 active:translate-y-1 active:border-b-4' 
                          : option === quizQuestions[quizIndex].correct_answer
                            ? 'bg-green-100 border-green-500 text-green-700'
                            : 'bg-red-100 border-red-500 text-red-700 opacity-50'
                        }
                      `}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              {lastAnswerCorrect !== null && (
                <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-50">
                  <motion.div
                    initial={{ scale: 0, rotate: -20 }}
                    animate={{ scale: 1.5, rotate: 0 }}
                    className={lastAnswerCorrect ? "text-green-500" : "text-red-500"}
                  >
                    {lastAnswerCorrect ? <CheckCircle2 size={120} /> : <XCircle size={120} />}
                  </motion.div>
                </div>
              )}
            </motion.div>
          )}

          {screen === 'results' && (
            <motion.div 
              key="results"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex-1 flex flex-col items-center justify-center text-center gap-8"
            >
              {(() => {
                const isQuiz = !!quizQuestions.length && screen === 'results' && !currentLesson;
                const score = isQuiz ? quizScore : lessonScore;
                const total = isQuiz ? quizQuestions.length : (currentLesson?.activities.length || 0);
                const points = isQuiz ? quizScore * 20 : lessonScore * 10;

                return (
                  <>
                    <div className="relative">
                      <Trophy className="w-32 h-32 text-yellow-500 mx-auto" />
                      <div className="absolute -top-4 -right-4 bg-primary text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl shadow-lg">
                        {score}
                      </div>
                    </div>

                    <div>
                      <h2 className="text-4xl font-black text-primary mb-2">Well Done!</h2>
                      <p className="text-xl text-gray-500 font-bold">You got {score} out of {total}</p>
                    </div>

                    <div className="bg-white p-6 rounded-3xl card-shadow w-full flex flex-col gap-4">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-gray-400">Points Earned</span>
                        <span className="font-black text-secondary">+{points}</span>
                      </div>
                      <div className="h-1 bg-gray-100 w-full rounded-full" />
                      <p className="text-sm text-gray-400 font-medium italic">"{currentUnit?.values}"</p>
                    </div>
                  </>
                );
              })()}

              <div className="flex flex-col gap-4 w-full">
                <button 
                  onClick={() => {
                    setScreen('home');
                    setCurrentLesson(null);
                    setQuizQuestions([]);
                  }}
                  className="kid-button bg-secondary text-white w-full"
                >
                  Back to Home
                </button>
                <button 
                  onClick={() => {
                    if (currentLesson) {
                      startLesson(currentLesson);
                    } else if (currentUnit) {
                      startLearning(currentUnit);
                    }
                  }}
                  className="text-gray-400 font-bold hover:text-primary transition-colors"
                >
                  Practice Again
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      </div>
    </div>
  );
}
