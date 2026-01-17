
import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { SetupView } from './components/SetupView';
import { QuizView } from './components/QuizView';
import { ResultView } from './components/ResultView';
import { AppState, Question, QuizResult } from './types';

// ข้อสอบทั้งหมด 27 ข้อที่สกัดมาจากรูปภาพที่คุณส่งมา
const FIXED_QUESTIONS: Question[] = [
  {
    id: 'q1',
    text: 'คำสั่งใดเมื่อ run แล้วจะเกิด error?',
    options: ['"The correct answer is answer number" + 2', '"I said " + ("Hey " * 2) + "Hey!"', 'True + False', '"I can add integers, like " + str(5) + " to strings."'],
    correctAnswerIndex: 0
  },
  {
    id: 'q2',
    text: 'แอพพลิเคชั่นต่อไปนี้ใช้ภาษา Python ในการพัฒนายกเว้น?',
    options: ['Photoshop', 'Wiki', 'Google Map', 'Bittorent'],
    correctAnswerIndex: 0
  },
  {
    id: 'q3',
    text: 'ข้อใดกล่าวไม่ถูกต้องเกี่ยวกับ Python',
    options: ['ภาษา Python เป็น glue language', 'ภาษา Python เป็นภาษาระดับเดียวกับ Java', 'ภาษา Python เป็น Server Script', 'ภาษา Python มีจุดด้อยเรื่องการคำนวณคณิตศาสตร์'],
    correctAnswerIndex: 3
  },
  {
    id: 'q4',
    text: 'ข้อใดกล่าวถูกต้องเกี่ยวกับ Python',
    options: ['ภาษา Python ไม่สนับสนุนการใช้งานบน Linux', 'ภาษา Python เป็นภาษาแบบ Interpreted', 'ภาษา Python เป็น Client script', 'ภาษา Python เป็น Low level language'],
    correctAnswerIndex: 1
  },
  {
    id: 'q5',
    text: 'ข้อใดกล่าวถูกต้องเกี่ยวกับ TCP socket',
    options: ['TCP คือการส่งข้อมูลแบบ DATAGRAM', 'การส่งข้อมูลแบบ TCP จะสามารถรับประกันได้ว่าข้อมูลที่ฝ่ายได้รับจะเป็นไปตามลำดับของการส่ง', 'TCP socket สามารถรับข้อมูลได้เท่านั้น ไม่สามารถส่งข้อมูลได้', 'TCP คือการส่งข้อมูลแบบ connectionless'],
    correctAnswerIndex: 1
  },
  {
    id: 'q6',
    text: 'ถ้าต้องการได้เลข IP ของเครื่องที่ใช้อยู่ต้องใช้คำสั่งใด',
    options: ['gethostname(\'localhost\')', 'gethostbyaddr(\'localhost\')', 'gethostname()', 'gethostbyname(gethostname())'],
    correctAnswerIndex: 3
  },
  {
    id: 'q7',
    text: 'ข้อใดไม่ถือเป็น Address ในระบบเครือข่ายคอมพิวเตอร์',
    options: ['Port address', 'IP Address', 'MAC address', 'Mail address'],
    correctAnswerIndex: 3
  },
  {
    id: 'q8',
    text: 'โปรแกรมดังรูปแสดงผลอย่างไรบ้าง (จากรูปโค้ด 3/1)',
    options: ['3.0 finish', '3.0 Well done finish', '3.0', '3.0 Error exception Well done finish'],
    correctAnswerIndex: 1
  },
  {
    id: 'q9',
    text: 'ถ้าเปิดไฟล์ name = hours.txt แบบ \'r+\' แล้วใส่ข้อมูลต่อท้าย หลังจากนั้นให้แสดงผลออกมาทุกบรรทัด ต้องใช้คำสั่งใดช่วย',
    options: ['name.join()', 'name.split()', 'name.seek()', 'name.tell()'],
    correctAnswerIndex: 2
  },
  {
    id: 'q10',
    text: 'ถ้าหากใน folder ของเรามีไฟล์ชื่อ "hours.txt" อยู่ คำสั่งใดต่อไปนี้ที่จะ raise error',
    options: ['ไม่มีคำสั่งใด raise error', 'filename = open("hours.txt",\'a\')', 'filename = open("hours.txt",\'r\')', 'filename = open("hours.txt",\'w+\')'],
    correctAnswerIndex: 0
  },
  {
    id: 'q11',
    text: 'อุปกรณ์ใน Data Link Layer คือ',
    options: ['Switch', 'Router', 'สาย UTP', 'Card LAN'],
    correctAnswerIndex: 0
  },
  {
    id: 'q12',
    text: 'คำสั่งใดใน Socket Programming ฝั่ง Server ที่ทำหน้าที่ \'Blocking\' หรือหยุดรอจนกว่าจะมี Client ติดต่อเข้ามา?',
    options: ['s.connect()', 's.accept()', 's.listen()', 's.bind()'],
    correctAnswerIndex: 1
  },
  {
    id: 'q13',
    text: 'transport layer ส่งข้อมูลเป็นแบบใด',
    options: ['packets', 'bits', 'segments', 'frames'],
    correctAnswerIndex: 2
  },
  {
    id: 'q14',
    text: 'ข้อใดกล่าวไม่ถูกต้อง (Port/Socket)',
    options: ['Port 21 ถูกจับจองไว้สำหรับ FTP', 'FTP, HTTP, SMTP เป็น high level socket', 'Port number อยู่ระหว่าง 1-65535', '1 Port สามารถมีได้ 1 socket เท่านั้น'],
    correctAnswerIndex: 3
  },
  {
    id: 'q15',
    text: 'คำสั่งต่อไปนี้เป็นคำสั่งที่ใช้ bind ไปที่ localhost ยกเว้น',
    options: ['bind(("",9000))', 'bind(("mycomputer",9000))', 'bind(("127.0.0.1",9000))', 'bind(("localhost",9000))'],
    correctAnswerIndex: 1
  },
  {
    id: 'q16',
    text: 'ถ้าต้องการตรวจสอบชนิดของตัวแปร x ข้อใดคือคำสั่งที่ถูกต้อง',
    options: ['print(typeof(x))', 'print(type(x))', 'print(Type(x))', 'print(TypeOf(x))'],
    correctAnswerIndex: 1
  },
  {
    id: 'q17',
    text: 'Python เป็นภาษาคอมพิวเตอร์ระดับใด',
    options: ['Natural language', 'Very high level', 'High level', 'Low level'],
    correctAnswerIndex: 2
  },
  {
    id: 'q18',
    text: 'ถ้าหากใน folder ของเรามีไฟล์ชื่อ "hours.txt" อยู่ คำสั่งใดต่อไปนี้ที่จะ raise error (os module)',
    options: ['os.rename()', 'os.remove()', 'os.listdir()', 'os.rmdir()'],
    correctAnswerIndex: 3
  },
  {
    id: 'q19',
    text: 'ข้อมูลแบบ JSON ต้องทำงานร่วมกับข้อมูลชนิดใดเมื่อเขียนด้วยภาษา Python',
    options: ['String', 'Tuple', 'Dictionary', 'List'],
    correctAnswerIndex: 2
  },
  {
    id: 'q20',
    text: 'input = open("hours.txt") คำสั่งใดที่จะ raise error?',
    options: ['input.write("wed")', 'input.readline()', 'input.read()', 'input.close()'],
    correctAnswerIndex: 0
  },
  {
    id: 'q21',
    text: 'ถ้าต้องการเปลี่ยนข้อมูลที่เป็น dictionary ให้เป็นไฟล์ json ต้องใช้คำสั่งใด',
    options: ['json.dump(..)', 'json.indent()', 'json.load(..)', 'json.read(..)'],
    correctAnswerIndex: 0
  },
  {
    id: 'q22',
    text: 'JSON ย่อมาจากคำว่า ?',
    options: ['Java Script Object Notation', 'Java Script Online Name', 'Java Script Online Notation', 'Java Script Object Name'],
    correctAnswerIndex: 0
  },
  {
    id: 'q23',
    text: 'ข้อใดกล่าวถูกต้อง (Error handling)',
    options: ['ถ้าหากเรา run โปรแกรมผ่านในครั้งนี้ ในครั้งต่อๆ ไปก็จะต้อง run ผ่านอย่างแน่นอน', 'การไม่ดักจับ error จะไม่มีปัญหาเพราะอย่างมากโปรแกรมก็แค่หลุดจากหน้าจอ', 'การดักจับ error ด้วย exception เป็นเรื่องวุ่นวาย ทำให้โปรแกรมมีความยาวเกินไป', 'การดักจับ error ด้วย exception มีความจำเป็น โดยเฉพาะเมื่อทำงานกับ object เช่น ไฟล์ หรือ socket'],
    correctAnswerIndex: 3
  },
  {
    id: 'q24',
    text: 'ข้อใดกล่าวไม่ถูกต้อง (Exception)',
    options: ['ในการเขียน try/except สามารถระบุได้เพียงแค่ 1 except เดียวเท่านั้น', 'try/except : คือการตรวจจับ error ใน try และทำการเปลี่ยนเส้นทางของ event', 'try/finally: โปรแกรมที่อยู่ใน finally จะถูก action ไม่ว่าจะเกิด error หรือไม่', 'Error ที่เกิดขึ้นระหว่างการ execute โปรแกรมจะเรียกว่า exception'],
    correctAnswerIndex: 0
  },
  {
    id: 'q25',
    text: 'โปรแกรมดังรูปแสดงผลอย่างไรบ้าง (กรณีเกิด Error)',
    options: ['Error exception finish', 'finish', 'Error exception', 'finish Error exception'],
    correctAnswerIndex: 0
  },
  {
    id: 'q26',
    text: 'ข้อใดคือลำดับของ 7 Layers ที่ถูกต้อง',
    options: ['APTSNDP', 'PDNTSPA', 'ASPTNDP', 'PDTNSPA'],
    correctAnswerIndex: 1
  },
  {
    id: 'q27',
    text: 'ข้อใดเป็นการบอกว่าเป็น การเชื่อมสัญญาณแบบ UDP',
    options: ['server.send(str.encode("Message"))', 'server = socket(AF_INET, SOCK_DGRAM)', 'server = socket(AF_INET, SOCK_STREAM)', 'server.bind(("localhost",5000))'],
    correctAnswerIndex: 1
  }
];

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(AppState.SETUP);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [result, setResult] = useState<QuizResult | null>(null);
  const [gold, setGold] = useState(0);

  const handleStartQuiz = () => {
    // สุ่มลำดับคำถามเพื่อให้ดูสนุกขึ้น
    const shuffled = [...FIXED_QUESTIONS].sort(() => Math.random() - 0.5);
    setQuestions(shuffled);
    setState(AppState.QUIZ);
  };

  const handleCorrectAnswer = () => {
    setGold(prev => prev + Math.floor(Math.random() * 50) + 50);
  };

  const handleFinishQuiz = (answers: number[]) => {
    let score = 0;
    questions.forEach((q, idx) => {
      if (answers[idx] === q.correctAnswerIndex) score++;
    });

    setResult({
      score,
      total: questions.length,
      userAnswers: answers,
      questions: questions,
      goldEarned: score * 100
    });
    setGold(prev => prev + (score * 100));
    setState(AppState.RESULT);
  };

  const resetQuiz = () => {
    setState(AppState.SETUP);
    setQuestions([]);
    setResult(null);
  };

  return (
    <Layout gold={gold}>
      {state === AppState.SETUP && <SetupView onStart={handleStartQuiz} />}

      {state === AppState.QUIZ && (
        <QuizView questions={questions} onFinish={handleFinishQuiz} onAnswerCorrect={handleCorrectAnswer} />
      )}

      {state === AppState.RESULT && result && (
        <ResultView result={result} onRestart={resetQuiz} />
      )}
    </Layout>
  );
};

export default App;
