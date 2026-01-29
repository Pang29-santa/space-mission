import { PlanetData } from '../models/planet.model';

export const SOLAR_SYSTEM_DATA: PlanetData[] = [
  {
    id: 'sun',
    name: 'ดวงอาทิตย์',
    type: 'Star',
    color: '#FDB813',
    sizeRelative: 3,
    orbitPeriod: 0,
    distanceAU: 0,
    description: 'ดาวฤกษ์ที่เป็นศูนย์กลางของระบบสุริยะของเรา เป็นทรงกลมพลาสมาที่ร้อนจัดอย่างเกือบสมบูรณ์แบบ',
    stats: {
      temp: '5,500°C',
      diameter: '1.4 ล้าน กม.',
      moons: 0,
      dayLength: 'N/A'
    },
    funFacts: [
      'ดวงอาทิตย์มีมวลคิดเป็น 99.86% ของมวลทั้งหมดในระบบสุริยะ',
      'ถ้าดวงอาทิตย์เป็นถังเปล่า เราสามารถใส่โลกเข้าไปข้างในได้ถึงหนึ่งล้านใบ'
    ]
  },
  {
    id: 'mercury',
    name: 'ดาวพุธ',
    type: 'Planet',
    color: '#A5A5A5',
    sizeRelative: 0.38,
    orbitPeriod: 10,
    distanceAU: 0.4,
    description: 'ดาวเคราะห์ที่เล็กที่สุดในระบบสุริยะของเราและอยู่ใกล้ดวงอาทิตย์มากที่สุด',
    stats: {
      temp: '-180°C ถึง 430°C',
      diameter: '4,880 กม.',
      moons: 0,
      dayLength: '59 วันบนโลก'
    },
    funFacts: [
      'ดาวพุธกำลังหดตัวลงเมื่อแกนกลางเย็นตัวลง',
      'หนึ่งปีบนดาวพุธยาวนานเพียง 88 วันบนโลกเท่านั้น'
    ]
  },
  {
    id: 'venus',
    name: 'ดาวศุกร์',
    type: 'Planet',
    color: '#E3BB76',
    sizeRelative: 0.95,
    orbitPeriod: 15,
    distanceAU: 0.7,
    description: 'หมุนในทิศทางตรงกันข้ามกับดาวเคราะห์ส่วนใหญ่ และเป็นดาวเคราะห์ที่ร้อนที่สุดในระบบสุริยะ',
    stats: {
      temp: '465°C',
      diameter: '12,104 กม.',
      moons: 0,
      dayLength: '243 วันบนโลก'
    },
    funFacts: [
      'ดาวศุกร์ร้อนกว่าดาวพุธแม้ว่าจะอยู่ไกลกว่าก็ตาม',
      'หนึ่งวันบนดาวศุกร์ยาวนานกว่าหนึ่งปีบนดาวศุกร์เสียอีก!'
    ]
  },
  {
    id: 'earth',
    name: 'โลก',
    type: 'Planet',
    color: '#22A6B3',
    sizeRelative: 1,
    orbitPeriod: 20,
    distanceAU: 1.0,
    description: 'บ้านของเรา เป็นสถานที่แห่งเดียวที่เรารู้จักในปัจจุบันว่ามีสิ่งมีชีวิตอาศัยอยู่',
    stats: {
      temp: '-88°C ถึง 58°C',
      diameter: '12,742 กม.',
      moons: 1,
      dayLength: '24 ชั่วโมง'
    },
    funFacts: [
      'โลกไม่ได้เป็นทรงกลมที่สมบูรณ์แบบ',
      'ชั้นบรรยากาศช่วยปกป้องเราจากอุกกาบาต'
    ]
  },
  {
    id: 'mars',
    name: 'ดาวอังคาร',
    type: 'Planet',
    color: '#EB4D4B',
    sizeRelative: 0.53,
    orbitPeriod: 25,
    distanceAU: 1.5,
    description: 'โลกที่เต็มไปด้วยฝุ่น หนาวเย็น และเป็นทะเลทราย โดยมีชั้นบรรยากาศที่เบาบางมาก',
    stats: {
      temp: '-63°C',
      diameter: '6,779 กม.',
      moons: 2,
      dayLength: '24.6 ชั่วโมง'
    },
    funFacts: [
      'ดาวอังคารเป็นที่ตั้งของภูเขาที่สูงที่สุดในระบบสุริยะ',
      'มีหลักฐานว่าเคยมีน้ำท่วมในอดีตบนดาวอังคาร'
    ]
  },
  {
    id: 'jupiter',
    name: 'ดาวพฤหัสบดี',
    type: 'Planet',
    color: '#F9CA24',
    sizeRelative: 2.2,
    orbitPeriod: 45,
    distanceAU: 2.5,
    description: 'ดาวพฤหัสบดีมีมวลมากกว่าดาวเคราะห์ดวงอื่นทั้งหมดรวมกันถึงสองเท่า',
    stats: {
      temp: '-145°C',
      diameter: '139,820 กม.',
      moons: 95,
      dayLength: '10 ชั่วโมง'
    },
    funFacts: [
      'จุดแดงใหญ่คือพายุที่มีขนาดใหญ่กว่าโลกเสียอีก',
      'ดาวพฤหัสบดีมีเวลาหนึ่งวันที่สั้นที่สุดในบรรดาดาวเคราะห์ทั้งหมด'
    ]
  },
  {
    id: 'saturn',
    name: 'ดาวเสาร์',
    type: 'Planet',
    color: '#F0DF9F',
    sizeRelative: 2.0,
    orbitPeriod: 60,
    distanceAU: 3.5,
    description: 'โดดเด่นด้วยระบบวงแหวนน้ำแข็งที่สวยงามและซับซ้อน',
    stats: {
      temp: '-178°C',
      diameter: '116,460 กม.',
      moons: 146,
      dayLength: '10.7 ชั่วโมง'
    },
    funFacts: [
      'คุณไม่สามารถยืนบนดาวเสาร์ได้ เพราะมันประกอบด้วยก๊าซเป็นส่วนใหญ่',
      'วงแหวนของมันทำจากเศษน้ำแข็งและหิน'
    ]
  },
  {
    id: 'uranus',
    name: 'ดาวยูเรนัส',
    type: 'Planet',
    color: '#7DE5FA',
    sizeRelative: 1.5,
    orbitPeriod: 80,
    distanceAU: 4.5,
    description: 'ยักษ์น้ำแข็งที่หมุนทำมุมเกือบ 90 องศากับระนาบวงโคจรของมัน',
    stats: {
      temp: '-224°C',
      diameter: '50,724 กม.',
      moons: 28,
      dayLength: '17 ชั่วโมง'
    },
    funFacts: [
      'ดาวยูเรนัสเป็นดาวเคราะห์ที่หนาวที่สุดในระบบสุริยะ',
      'มันโคจรโดยการตะแคงข้าง หมุนเหมือนลูกบอลที่กลิ้งไป'
    ]
  },
  {
    id: 'neptune',
    name: 'ดาวเนปจูน',
    type: 'Planet',
    color: '#4834D4',
    sizeRelative: 1.5,
    orbitPeriod: 100,
    distanceAU: 5.5,
    description: 'มืด หนาวเย็น และถูกพัดกระหน่ำด้วยลมที่มีความเร็วเหนือเสียง',
    stats: {
      temp: '-214°C',
      diameter: '49,244 กม.',
      moons: 16,
      dayLength: '16 ชั่วโมง'
    },
    funFacts: [
      'ดาวเนปจูนมีพายุหมุนที่รุนแรงที่สุดในระบบสุริยะ',
      'เป็นดาวเคราะห์ดวงแรกที่ถูกค้นพบผ่านการคำนวณทางคณิตศาสตร์'
    ]
  },
  {
    id: 'moon',
    name: 'ดวงจันทร์',
    type: 'Moon',
    parentId: 'earth',
    color: '#bdc3c7',
    sizeRelative: 0.27,
    orbitPeriod: 1, // Relative to Earth's orbit
    distanceAU: 0.05, // Scaled distance from Earth
    description: 'บริวารเพียงดวงเดียวของโลกและเป็นดวงจันทร์ที่ใหญ่ที่สุดอันดับ 5 ในระบบสุริยะ',
    stats: {
      temp: '-173°C ถึง 127°C',
      diameter: '3,475 กม.',
      moons: 0,
      dayLength: '27.3 วันบนโลก'
    },
    funFacts: [
      'ดวงจันทร์มีผลต่อการเกิดน้ำขึ้นน้ำลงบนโลก',
      'มนุษย์คนแรกที่เหยียบดวงจันทร์คือ นีล อาร์มสตรอง ในปี 1969'
    ]
  }
];
