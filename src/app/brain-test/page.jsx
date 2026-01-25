"use client";
import { useState, useEffect } from "react";
import Header from "../components/header";
import Image from "next/image";
import MaktabImage from "../../../public/images/school6.jpg"
import Footer from "../components/footer";
const subjects = [
  {
    name: "Математика",
    questions: [
      // 5-sinf
      { q: "Найдите значение: 36 ÷ 6", options: ["5", "6", "7"], answer: "6" },
      // 7-sinf
      { q: "Решите: 3(x + 4) = 21. Найдите x.", options: ["3", "5", "7"], answer: "3" },
      // 9-sinf
      { q: "Найдите корень уравнения: x² = 49", options: ["±7", "7", "-7"], answer: "±7" },
      { q: "Сколько градусов в сумме углов треугольника?", options: ["180", "360", "90"], answer: "180" },
      { q: "Найдите 25% от 200", options: ["25", "50", "75"], answer: "50" },
    ],
  },
  {
    name: "Русский язык",
    questions: [
      { q: "Какое слово является существительным?", options: ["Бежать", "Красивый", "Школа"], answer: "Школа" },
      { q: "Сколько падежей в русском языке?", options: ["5", "6", "7"], answer: "6" },
      { q: "Укажите слово с приставкой:", options: ["Переписать", "Писатель", "Письмо"], answer: "Переписать" },
      { q: "Какое предложение сложное?", options: ["Я читаю книгу.", "Я читаю, и брат пишет.", "Читаю книгу."], answer: "Я читаю, и брат пишет." },
      { q: "Ударение в слове «звонит» падает на:", options: ["зВо́нит", "звонИ́т", "звОнит"], answer: "звонИ́т" },
    ],
  },
  {
    name: "Английский язык",
    questions: [
      { q: "Choose the correct form: He ___ to school.", options: ["go", "goes", "going"], answer: "goes" },
      { q: "Plural of 'child'?", options: ["Childs", "Children", "Childes"], answer: "Children" },
      { q: "Past tense of 'write'?", options: ["Writed", "Wrote", "Written"], answer: "Wrote" },
      { q: "Opposite of 'easy'?", options: ["Hard", "Fast", "Light"], answer: "Hard" },
      { q: "Choose correct: I am ___ student.", options: ["a", "an", "the"], answer: "a" },
    ],
  },
  {
    name: "Информатика",
    questions: [
      // 5-sinf
      { q: "Что такое алгоритм?", options: ["Компьютер", "Последовательность действий", "Программа"], answer: "Последовательность действий" },
      // 7-sinf
      { q: "Какое устройство является устройством ввода?", options: ["Монитор", "Принтер", "Клавиатура"], answer: "Клавиатура" },
      // 9-sinf
      { q: "Какой язык используется для создания веб-сайтов?", options: ["HTML", "Python", "C++"], answer: "HTML" },
      { q: "Что такое бит?", options: ["8 байт", "Минимальная единица информации", "Файл"], answer: "Минимальная единица информации" },
      { q: "Что делает CPU?", options: ["Хранит данные", "Обрабатывает данные", "Выводит изображение"], answer: "Обрабатывает данные" },
    ],
  },
];

const BrainTest = () => {
  const [started, setStarted] = useState(false);
  const [subjectIndex, setSubjectIndex] = useState(0);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [finished, setFinished] = useState(false);
  const [animatedPercents, setAnimatedPercents] = useState({});

  const currentSubject = subjects[subjectIndex];
  const currentQuestion = currentSubject?.questions[questionIndex];

  const handleAnswer = (option) => {
    setAnswers({
      ...answers,
      [`${subjectIndex}-${questionIndex}`]: option,
    });
  };

  const next = () => {
    if (questionIndex < 4) {
      setQuestionIndex(questionIndex + 1);
    } else if (subjectIndex < subjects.length - 1) {
      setSubjectIndex(subjectIndex + 1);
      setQuestionIndex(0);
    } else {
      setFinished(true);
    }
  };

  const calculatePercent = (subject, sIndex) => {
    let correct = 0;
    subject.questions.forEach((q, qIndex) => {
      if (answers[`${sIndex}-${qIndex}`] === q.answer) correct++;
    });
    return Math.round((correct / 5) * 100);
  };

  // 🔥 count-up animation
 useEffect(() => {
  if (finished) {
    subjects.forEach((_, i) => {
      const target = calculatePercent(subjects[i], i);
      let value = 0;

      if (target === 0) {
        setAnimatedPercents((prev) => ({ ...prev, [i]: 0 }));
        return;
      }

      const interval = setInterval(() => {
        value++;
        setAnimatedPercents((prev) => ({ ...prev, [i]: Math.min(value, target) }));
        if (value >= target) clearInterval(interval);
      }, 15);
    });
  }
}, [finished]);


  return (
    <div className="flex flex-col justify-between min-h-screen">
      <Header />

      <div className="pt-[10px] p-2">
        {!started && (
  <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-4 lg:gap-8">
    <div className="order-2 md:order-1 flex flex-col gap-4">
      <h1 className="font-semibold text-[20px] sm:text-[24px] md:text-[26px] lg:text-[28px] xl:text-[30px]">
        Проверь свои знания и сделайте первый шаг к развитию.
      </h1>
      <p className="text-[15px] sm:text-[16px] xl:text-[20px]">
        Превращаем образование в знания, а знания — в успех
      </p>
      <button
        onClick={() => setStarted(true)}
        className="bg-blue-600 text-white px-10 py-2 rounded-xl hover:scale-105 transition-all"
      >
        Начать тест
      </button>
    </div>

    <div className="order-1 md:order-2 flex justify-center">
      <Image
        src={MaktabImage}
        alt="Image of school"
        className="rounded-lg w-full h-auto object-cover"
      />
    </div>
  </div>
)}


{started && !finished && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70">
    <div className="bg-white rounded-2xl shadow-2xl p-6 w-[90%] max-w-xl animate-slideUp">
      <h3 className="text-2xl font-bold mb-2 text-center">{currentSubject.name}</h3>
      <p className="text-sm text-gray-500 mb-4 text-center">
        Вопрос {questionIndex + 1} из 5
      </p>

      <h4 className="text-lg font-semibold mb-4 text-center">
        {currentQuestion.q}
      </h4>

      <div className="space-y-3">
        {currentQuestion.options.map((opt) => (
          <button
            key={opt}
            onClick={() => handleAnswer(opt)}
            className={`w-full p-4 rounded-xl border transition-all duration-300
            ${
              answers[`${subjectIndex}-${questionIndex}`] === opt
                ? "bg-blue-600 text-white scale-105"
                : "hover:bg-gray-100"
            }`}
          >
            {opt}
          </button>
        ))}
      </div>

      <button
        onClick={next}
        className="mt-6 bg-green-600 text-white px-6 py-2 rounded-lg hover:scale-105 transition w-full"
      >
        {questionIndex === 4 ? "Следующий предмет" : "Следующий вопрос"}
      </button>
    </div>
  </div>
)}


        {finished && (
  <div className="space-y-8 animate-fadeIn max-w-xl mx-auto">
    <h2 className="text-3xl font-bold text-center">Результаты</h2>

    {subjects.map((subject, i) => (
      <div key={subject.name}>
        <div className="flex justify-between mb-1">
          <span className="font-semibold">{subject.name}</span>
          <span>{animatedPercents[i] || 0}%</span>
        </div>
        <div className="w-full bg-gray-200 h-4 rounded-full overflow-hidden">
          <div
            className="bg-blue-600 h-4 transition-all duration-700"
            style={{ width: `${animatedPercents[i] || 0}%` }}
          />
        </div>
      </div>
    ))}

    <div className="text-center mt-6">
      <button
        onClick={() => window.location.reload()}
        className="bg-red-600 text-white px-6 py-2 rounded-xl hover:scale-105 transition-all"
      >
        Начать заново
      </button>
    </div>
  </div>
)}
      </div>
<Footer/> 
    </div>
  );
};

export default BrainTest;
