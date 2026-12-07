// المفتاح هو كود الدولة (ADM0_A3). كل معلم له اسم ووصف بالعربي والإنجليزي.
const LANDMARKS = {
  EGY: [
    {
      lat: 29.9792, lng: 31.1342,
      name: { ar: 'أهرامات الجيزة', en: 'Pyramids of Giza' },
      desc: {
        ar: 'بُنيت أهرامات الجيزة قبل حوالي أربعة آلاف وخمسمائة سنة لتكون مقابر للملوك. هرم خوفو هو الأكبر، وظل أطول بناء صنعه الإنسان لما يقرب من ثلاثة آلاف وثمانمائة سنة.',
        en: 'The Pyramids of Giza were built about four thousand five hundred years ago as royal tombs. The Great Pyramid of Khufu is the largest, and it remained the tallest man-made structure for nearly three thousand eight hundred years.'
      }
    },
    {
      lat: 25.7188, lng: 32.6573,
      name: { ar: 'معبد الكرنك', en: 'Karnak Temple' },
      desc: {
        ar: 'معبد الكرنك في الأقصر هو من أكبر المجمعات الدينية في العالم القديم، وتم بناؤه وتوسيعه على مدى حوالي ألفي سنة. تشتهر قاعة الأعمدة فيه بأعمدتها الضخمة المنقوشة.',
        en: 'Karnak Temple in Luxor is one of the largest religious complexes of the ancient world, built and expanded over about two thousand years. Its famous hall is filled with giant carved columns.'
      }
    },
    {
      lat: 22.3372, lng: 31.6258,
      name: { ar: 'معبد أبو سمبل', en: 'Abu Simbel' },
      desc: {
        ar: 'نحت الملك رمسيس الثاني معبد أبو سمبل في الصخر قبل أكثر من ثلاثة آلاف ومائتي سنة. وفي ستينيات القرن العشرين تم تقطيعه ونقله إلى مكان أعلى لإنقاذه من مياه بحيرة السد العالي.',
        en: 'King Ramesses the Second carved the Abu Simbel temples into the rock more than three thousand two hundred years ago. In the nineteen sixties they were cut apart and moved to higher ground to save them from the rising waters of the Aswan High Dam lake.'
      }
    }
  ],

  FRA: [
    {
      lat: 48.8584, lng: 2.2945,
      name: { ar: 'برج إيفل', en: 'Eiffel Tower' },
      desc: {
        ar: 'بُني برج إيفل في باريس بين عامي ألف وثمانمائة وسبعة وثمانين وألف وثمانمائة وتسعة وثمانين، ليكون مدخل المعرض العالمي. يبلغ ارتفاعه حوالي ثلاثمائة وثلاثين متراً.',
        en: 'The Eiffel Tower in Paris was built between eighteen eighty seven and eighteen eighty nine as the entrance to the World Fair. It is about three hundred and thirty meters tall.'
      }
    },
    {
      lat: 48.6361, lng: -1.5115,
      name: { ar: 'مون سان ميشيل', en: 'Mont Saint-Michel' },
      desc: {
        ar: 'مون سان ميشيل دير من العصور الوسطى فوق جزيرة صخرية صغيرة. يحيط به الماء عند المد العالي، فيبدو كأنه يطفو على البحر.',
        en: 'Mont Saint-Michel is a medieval abbey on a small rocky island. At high tide it is surrounded by water, so it looks as if it is floating on the sea.'
      }
    }
  ],

  ITA: [
    {
      lat: 41.8902, lng: 12.4922,
      name: { ar: 'الكولوسيوم', en: 'The Colosseum' },
      desc: {
        ar: 'الكولوسيوم في روما أكبر مدرج بناه الرومان، واكتمل بناؤه سنة ثمانين ميلادية. كان يتسع لحوالي خمسين ألف متفرج لمشاهدة العروض والمصارعات.',
        en: 'The Colosseum in Rome is the largest amphitheater built by the Romans, completed in the year eighty. It could hold around fifty thousand spectators for shows and gladiator fights.'
      }
    },
    {
      lat: 40.7509, lng: 14.4869,
      name: { ar: 'مدينة بومبي', en: 'Pompeii' },
      desc: {
        ar: 'دُفنت مدينة بومبي تحت الرماد البركاني عندما ثار بركان فيزوف سنة تسعة وسبعين ميلادية. حفظ الرماد المدينة بشكل مذهل، فيمكننا اليوم رؤية بيوتها وشوارعها كما كانت.',
        en: 'The city of Pompeii was buried under volcanic ash when Mount Vesuvius erupted in the year seventy nine. The ash preserved it so well that we can still see its houses and streets today.'
      }
    }
  ],

  CHN: [
    {
      lat: 40.3598, lng: 116.0200,
      name: { ar: 'سور الصين العظيم', en: 'The Great Wall of China' },
      desc: {
        ar: 'بُني سور الصين العظيم على مدى قرون لحماية الصين من الغزوات. ويصل طول أجزائه المتصلة إلى آلاف الكيلومترات، وأشهر أجزائه بُنيت في عهد أسرة مينغ.',
        en: 'The Great Wall of China was built over many centuries to protect China from invasions. Its connected sections stretch for thousands of kilometers, and its most famous parts were built during the Ming dynasty.'
      }
    },
    {
      lat: 34.3841, lng: 109.2785,
      name: { ar: 'جيش التيراكوتا', en: 'Terracotta Army' },
      desc: {
        ar: 'جيش التيراكوتا آلاف التماثيل الطينية للجنود دُفنت مع أول إمبراطور للصين قبل حوالي ألفين ومائتي سنة. اكتشفها مزارعون بالصدفة سنة ألف وتسعمائة وأربعة وسبعين.',
        en: 'The Terracotta Army is a collection of thousands of clay soldiers buried with the first emperor of China about two thousand two hundred years ago. Farmers discovered it by accident in nineteen seventy four.'
      }
    }
  ],

  IND: [
    {
      lat: 27.1751, lng: 78.0421,
      name: { ar: 'تاج محل', en: 'Taj Mahal' },
      desc: {
        ar: 'بنى الإمبراطور شاه جهان تاج محل في مدينة أغرا بين عامي ألف وستمائة واثنين وثلاثين وألف وستمائة وثلاثة وخمسين، تخليداً لذكرى زوجته ممتاز محل. وهو مصنوع من الرخام الأبيض.',
        en: 'Emperor Shah Jahan built the Taj Mahal in Agra between sixteen thirty two and sixteen fifty three in memory of his wife Mumtaz Mahal. It is made of white marble.'
      }
    },
    {
      lat: 28.6562, lng: 77.2410,
      name: { ar: 'القلعة الحمراء', en: 'Red Fort' },
      desc: {
        ar: 'القلعة الحمراء في دلهي بُنيت من الحجر الرملي الأحمر في عهد شاه جهان، وكانت مقر إقامة أباطرة المغول لقرابة مائتي سنة.',
        en: 'The Red Fort in Delhi was built from red sandstone under Shah Jahan, and it was the home of the Mughal emperors for nearly two hundred years.'
      }
    }
  ],

  PER: [
    {
      lat: -13.1631, lng: -72.5450,
      name: { ar: 'ماتشو بيتشو', en: 'Machu Picchu' },
      desc: {
        ar: 'ماتشو بيتشو مدينة بناها شعب الإنكا في القرن الخامس عشر فوق جبال الأنديز على ارتفاع حوالي ألفين وأربعمائة متر. ولم يعرفها العالم الخارجي إلا في عام ألف وتسعمائة وأحد عشر.',
        en: 'Machu Picchu is a city built by the Inca people in the fifteenth century high in the Andes mountains, at about two thousand four hundred meters. The outside world only learned about it in nineteen eleven.'
      }
    },
    {
      lat: -14.7390, lng: -75.1300,
      name: { ar: 'خطوط نازكا', en: 'Nazca Lines' },
      desc: {
        ar: 'خطوط نازكا رسومات عملاقة لحيوانات وأشكال هندسية محفورة في صحراء بيرو قبل أكثر من ألف وخمسمائة سنة. ولا يمكن رؤيتها بوضوح إلا من الجو.',
        en: 'The Nazca Lines are giant drawings of animals and shapes carved into the Peruvian desert more than fifteen hundred years ago. They can only be seen clearly from the air.'
      }
    }
  ]
};