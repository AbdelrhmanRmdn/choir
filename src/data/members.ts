export type VoiceType = 'soprano' | 'alto' | 'tenor' | 'bass';

export interface TimelineEntry {
  year: string;
  textAr: string;
  textEn: string;
}

export interface Member {
  id: number;
  nameAr: string;
  nameEn: string;
  voiceType: VoiceType;
  photo?: string;
  bioAr: string;
  bioEn: string;
  timeline: TimelineEntry[];
  favoritePiece: string;
  quote: string;
}

const m = (
  id: number,
  nameAr: string,
  nameEn: string,
  voiceType: VoiceType,
  bioAr: string,
  bioEn: string,
  timeline: [string, string, string][],
  favoritePiece: string,
  quote: string,
): Member => ({
  id,
  nameAr,
  nameEn,
  voiceType,
  bioAr,
  bioEn,
  timeline: timeline.map(([year, textAr, textEn]) => ({ year, textAr, textEn })),
  favoritePiece,
  quote,
});

export const members: Member[] = [
  m(1, 'سلمى الحسيني', 'Salma El-Husseini', 'soprano',
    'من أكثر SNF في مدينة المنصورة، انضممت سلمى إلى الكورال في موسمه الأول وهي في السادسة عشرة. تمتاز بصوت رشيق يصل إلى أعلى الدرجات، وشاركت في عشرات الحفلات داخل مصر وخارجها. تعمل اليوم كمدربة صوت للصف الأول من الكورال.',
    'Raised in Mansoura, Salma joined the choir in its very first season at sixteen. Known for a luminous voice that reaches the highest registers, she has performed in dozens of concerts across Egypt and abroad. Today she coaches the first row of the choir.',
    [
      ['2009', 'انضمت إلى كورال الجامعة كمغنية منفردة', 'Joined the university chorus as a soloist'],
      ['2013', 'تخرجت من معهد الفنون المسرحية', 'Graduated from the Higher Institute of Theatre Arts'],
      ['2016', 'جائزة أفضل صوت شاب في مهرجان القاهرة', 'Best Young Voice award at the Cairo Festival'],
      ['2019', 'أول جولة أوروبية مع الفرقة', 'First European tour with the ensemble'],
      ['2023', 'رُقّيت إلى مدربة الصوت للصف الأول', 'Promoted to vocal coach of the first row'],
    ],
    'الأطلال – كمال الطويل', 'الغناء صلا للذكرى، لا للمشهد.'),
  m(2, 'كريم عبد العال', 'Karim Abdel Aal', 'tenor',
    'كريم هو التينور الأول في الكورال منذ ثمانية أعوام. بدأ الغناء في هالة الكنيسة القبطية ثم التحق بفرقة التراب الشعبية. يتميز بنفَس طويل ودقة في العروض الطويلة، ويؤدي الدور الرئيسي في معظم ألحان سيد درويش.',
    'Karim has been the choir\'s first tenor for eight years. He began singing in a Coptic church choir before joining a folk Tarab ensemble. With long breath control and precision in extended works, he carries the lead in most Sayed Darwish pieces.',
    [
      ['2011', 'أول ظهور مع فرقة التراب الشعبية', 'First appearance with the folk Tarab ensemble'],
      ['2015', 'درس الأداء الشرقي تحت إشراف رضى الشعار', 'Studied Eastern performance under Reda El-Shaar'],
      ['2018', 'الانضمام إلى الكورال بصفة التينور الأول', 'Joined the choir as first tenor'],
      ['2021', 'تصدير تسجيل حفل دار الأوبرا', 'Released the Opera House live recording'],
      ['2024', 'قيادة فصل الأصوات الرجالية', 'Leading the men\'s section'],
    ],
    'أنا هو أنا – سيد درويش', 'الحنجرة التي لا تُمَرِّن، لا تُؤمِن.'),
  m(3, 'نورهان سعيد', 'Nourhan Sayed', 'alto',
    'نورهان هي حجر الأساس في صف الألتو. درست الموسيقى الشرقية في المعهد العالي وشاركت في فرقة التراث الوطني. صوتها الدافئ يحمل الحان فيروز ومحمد عبد الوهاب في أكثر المقاطع عمقاً.',
    'Nourhan is the anchor of the alto row. She studied Eastern music at the Higher Conservatory and performed with the National Heritage Troupe. Her warm tone carries Fairuz and Abdel Wahab melodies through their deepest passages.',
    [
      ['2012', 'التخرج من المعهد العالي للموسيقى', 'Graduated from the Higher Conservatory of Music'],
      ['2014', 'الانضمام إلى فرقة التراث الوطني', 'Joined the National Heritage Troupe'],
      ['2017', 'أول حفل منفرد في دار الأوبرا المصرية', 'First solo recital at the Egyptian Opera House'],
      ['2020', 'قيادة فصل الألتو في الكورال', 'Taking charge of the alto section'],
      ['2024', 'إشراف على مشروع موسيقي للنساء', 'Directing a women\'s music project'],
    ],
    'كيفك أنت – فيروز', 'الصوت الذي لا يخدم النص، لا يخدم شيء.'),
  m(4, 'محمود الجندي', 'Mahmoud El-Gendi', 'bass',
    'محمود هو أعمق صوت في الكورال وأقدم أعضائه. انضم عام تأسيس الفرقة وهو غطّاس في بحر الطرب القديم، ويشرف اليوم على اختيار المقاطع الشعبية في البرامج.',
    'Mahmoud is the deepest voice in the choir and its longest-serving member. He joined the year the ensemble was founded, and as a diver in the deep sea of classic Tarab he now curates the folk repertoire.',
    [
      ['2005', 'أول حفل مع فرقة شعبية في الإسكندرية', 'First concert with a folk troupe in Alexandria'],
      ['2008', 'المشاركة في تأسيس الكورال', 'Co-founded the choir'],
      ['2013', 'جولة في تونس والمغرب', 'Tour across Tunisia and Morocco'],
      ['2019', 'تكريم في مهرجان الموسيقى العربية', 'Honoured at the Arab Music Festival'],
      ['2025', 'ما زال يفتتح البرامج الشعبية', 'Still opening the folk programmes'],
    ],
    'يا مصر قولي – رياض السنباطي', 'كل جيل يغني بأصوات الذين سبقوه.'),
  m(5, 'ياسمين رفعت', 'Yasmin Refaat', 'soprano',
    'ياسمين عادت إلى مصر بعد خمس سنوات من الدراسة في ترييستي لتقود كورال الأوبرا. تخصصها في الموشحات الأندلسية، وتجمع بين التدريب الشرقي والغربي في أداء نادر النقاء.',
    'Yasmin returned to Egypt after five years studying in Trieste to lead the opera chorus. Specialising in Andalusian Muwashshahat, she blends Eastern and Western training in a rare purity of delivery.',
    [
      ['2014', 'التحاق بمعهد كونسرفاتوار ترييستي', 'Entering the Trieste Conservatory'],
      ['2017', 'أول عزف منفرد في سوق الموسيقى العربية', 'First recital at the Arab Music Souq'],
      ['2021', 'دراسات عليا في الموشحات الأندلسية', 'Postgraduate studies in Andalusian Muwashshahat'],
      ['2022', 'العودة إلى مصر والانضمام للكورال', 'Returning to Egypt and joining the choir'],
      ['2025', 'قيادة فصل السوبرانو', 'Leading the soprano section'],
    ],
    'بعدك لا يساوي – محمد عبد الوهاب', 'الغرب علمني التقنين، والشرق علمني الروح.'),
  m(6, 'عمر شاكر', 'Omar Shaker', 'tenor',
    'عمر هو أصغر أعضاء صف الرجال، لكنه الأسرع نمواً. حصل على منحة استكشاف المواهب عام 2019 وبرز في الأداء الديني قبل أن يتوسع نحو الموشحات والوطنيات.',
    'Omar is the youngest voice in the men\'s row and the fastest growing. A 2019 talent-scholarship recipient, he emerged in religious repertoire before expanding into Muwashshahat and patriotic works.',
    [
      ['2019', 'منحة استكشاف المواهب للصوت', 'Talent-scholarship for young voices'],
      ['2021', 'أول أداء منفرد في الأناشيد الوطنية', 'First solo in national anthems'],
      ['2022', 'الانضمام إلى الكورال', 'Joining the choir'],
      ['2023', 'تسجيل جولة الأضواء الرمضانية', 'Recording the Ramadan Lights tour'],
      ['2025', 'يؤدي الدور الأول في موسم الحفلات الجديد', 'Taking the lead role in the new season'],
    ],
    'يا رب الدنيا – الحان دينية', 'الصغير الذي يُسمع، يكبر أن يُسمَع.'),
  m(7, 'هبة رزق', 'Heba Rizk', 'alto',
    'هبة صوت عميق الدفء، تعمل مذيعة برامج ثقافية إلى جانب الغناء. انضمت إلى الكورال بعد حفل خيري عام 2018، وتتولى اليوم تنظيم البرامج المدرسية والفصول التعليمية.',
    'Heba\'s rich, warm voice pairs with her work as a cultural radio presenter. She joined the choir after a charity gala in 2018 and now organises the school programmes and educational workshops.',
    [
      ['2015', 'البداية في التلويين الجوقي', 'First choral ensemble experience'],
      ['2018', 'الانضمام بعد حفل خيري', 'Joined after a charity gala'],
      ['2020', 'إطلاق برنامج إذاعي عن الطرب القديم', 'Launching a radio show on classic Tarab'],
      ['2023', 'تنظيم الفصول المدرسية للكورال', 'Organising the choir\'s school workshops'],
      ['2025', 'القيادة المشتركة لفصل الألتو', 'Co-leading the alto section'],
    ],
    'النيل نجاتي – سونيا أحمد', 'المسرح مدرسة يكبر فيها الصغار.'),
  m(8, 'طارق منصور', 'Tarek Mansour', 'bass',
    'طارق مهندس صوت بالتدريب ومغني بالعزيمة. انضم عام 2020 وحوّل شغفه بالأرشيف الموسيقي إلى مرجع للفرقة، ويعتني اليوم بجودة الإصدارات والتسجيلات.',
    'Tarek trained as a sound engineer and sings out of sheer determination. Joining in 2020, he turned his passion for the musical archive into the ensemble\'s reference library and now curates the recordings.',
    [
      ['2017', 'دراسة هندسة الصوت في القاهرة', 'Studying sound engineering in Cairo'],
      ['2019', 'تسجيل فرق مستقلة في الإسكندرية', 'Recording independent ensembles in Alexandria'],
      ['2020', 'الانضمام إلى الكورال', 'Joining the choir'],
      ['2022', 'إطلاق الأرشيف الصوتي للفرقة', 'Launching the choir\'s audio archive'],
      ['2025', 'إشراف على الماسترينغ لموسم جديد', 'Overseeing mastering for a new season'],
    ],
    'الوقيفة على النيل – الحان شعبية', 'الأرشيف ذاكرة الأمة.'),
];
