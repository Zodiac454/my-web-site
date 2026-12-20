/* 1. Данные исследования: 6 органов и 31 метафора.
   У каждого органа: id, названия (ru/en), картинка, описание, общий анализ (analysis)
   и массив metaphors. Поля метафоры: quote (цитата), emotion, imagery, structure,
   concept, type, frequency и image (иллюстрация). */
const organs = [
  {
    "id": "face",
    "name": "Лицо",
    "englishName": "Face",
    "image": "images/organ-1.webp",
    "description": {
      "ru": "Центр выражения эмоций через физиологические реакции",
      "en": "Center of emotional expression through physiological reactions"
    },
    "metaphors": [
      {
        "quote": "He felt the heart rise in his face and neck. (Rowling, 2000: 261)",
        "emotion": "Волнение, повышение температуры лица.",
        "imagery": "Образ восходящего тепла, связанный с усиленной работой сердца при волнении.",
        "structure": "Сложное дополнение (Complex Object): 'felt the heart rise'.",
        "concept": "Физиологическое обоснование: при волнении учащается сердцебиение, кровь приливает к лицу, вызывая ощущение жара.",
        "type": "Сенсорная (тепло → эмоция), физиологическая.",
        "frequency": "Распространённая",
        "image": "images/metaphor-1-1.webp"
      },
      {
        "quote": "... feeling distinctly hot in the face. (Rowling, 1998: 21)",
        "emotion": "Смущение, стеснение.",
        "imagery": "Прилагательное 'hot' обозначает жар, который связан с эмоциональным смущением.",
        "structure": "Глагольная конструкция с причастием: 'feeling hot in the face'.",
        "concept": "Жар в лице ассоциируется с физиологической реакцией на смущение или неловкость.",
        "type": "Сенсорная (температура → эмоция), физиологическая.",
        "frequency": "Распространённая",
        "image": "images/metaphor-1-2.webp"
      },
      {
        "quote": "Now it felt as though cold hands were slapping his face. (Rowling, 1998: 57)",
        "emotion": "Страх, тревога.",
        "imagery": "Образ холодных рук, ударяющих по лицу, передает неожиданное и неприятное ощущение.",
        "structure": "Сравнительная конструкция 'felt as though' + метафорический объект.",
        "concept": "Физическое ощущение холода часто ассоциируется с испугом или внезапной тревогой.",
        "type": "Сенсорная (холод → эмоция), сравнительная.",
        "frequency": "Средняя",
        "image": "images/metaphor-1-3.webp"
      }
    ],
    "analysis": {
      "ru": "\nЛицо как центр выражения эмоций через физиологические реакции:\n- Температура лица передает внутреннее состояние: жар ('hot in the face') связан с волнением и смущением.\n- Холод ('cold hands slapping his face') отражает страх и тревогу.\nМетафоры с 'face' строятся на сенсорных ощущениях, что делает их выразительным инструментом для описания эмоциональных состояний.\n",
      "en": "\nFace as the center of emotional expression through physiological reactions:\n- Face temperature conveys inner states: heat ('hot in the face') is associated with excitement and embarrassment.\n- Cold ('cold hands slapping his face') reflects fear and anxiety.\nMetaphors with 'face' are built on sensory perceptions, making them an expressive tool for describing emotional states.\n"
    }
  },
  {
    "id": "head",
    "name": "Голова/Мозг",
    "englishName": "Head/Brain",
    "image": "images/organ-2.webp",
    "description": {
      "ru": "Центр умственного и эмоционального напряжения",
      "en": "Center of mental and emotional tension"
    },
    "metaphors": [
      {
        "quote": "He felt as though he was screwing up his whole brain in concentration. (Rowling, 1999: 426)",
        "emotion": "Чрезмерное напряжение, сосредоточенность.",
        "imagery": "Образ завинчивания (screwing up) мозга передает ощущение сильного умственного напряжения.",
        "structure": "Сравнительная конструкция 'felt as though' + метафорический глагол 'screwing up'.",
        "concept": "Глагол 'screw up' в прямом смысле означает 'закручивать', что символизирует напряжение и скованность мыслительного процесса.",
        "type": "Материальная (закручивание → эмоция), гиперболическая.",
        "frequency": "Средняя",
        "image": "images/metaphor-2-1.webp"
      },
      {
        "quote": "His head felt as though it was about to split in two. (Rowling, 1999: 248)",
        "emotion": "Перевозбуждение, эмоциональный всплеск.",
        "imagery": "Образ разделяющейся головы создает ощущение крайнего напряжения и перегруженности.",
        "structure": "Сравнительная конструкция 'felt as though' + глагольная конструкция 'was about to split'.",
        "concept": "Метафора гиперболизирует ощущение перегрузки, когда эмоции выходят из-под контроля.",
        "type": "Материальная (разделение → эмоция), гиперболическая.",
        "frequency": "Распространённая",
        "image": "images/metaphor-2-2.webp"
      }
    ],
    "analysis": {
      "ru": "\nГолова/Мозг как центр умственного и эмоционального напряжения:\n- Образы физического воздействия передают интенсивность эмоций: 'screwing up his whole brain' выражает чрезмерную концентрацию через метафору закручивания.\n- 'His head was about to split' передает ощущение перегруженности через образ раскалывающейся головы.\nИспользование гиперболы усиливает восприятие стресса и давления.\n",
      "en": "\nHead/Brain as the center of mental and emotional tension:\n- Physical impact metaphors convey emotional intensity: 'screwing up his whole brain' expresses excessive concentration through the metaphor of tightening.\n- 'His head was about to split' conveys the feeling of being overwhelmed through the image of a splitting head.\nThe use of hyperbole enhances the perception of stress and pressure.\n"
    }
  },
  {
    "id": "stomach",
    "name": "Желудок",
    "englishName": "Stomach",
    "image": "images/organ-3.webp",
    "description": {
      "ru": "Центр переваривания эмоций",
      "en": "Center of digesting emotions"
    },
    "metaphors": [
      {
        "quote": "Harry felt as though an ice cube had slipped down into his stomach… (Rowling, 2000: 12)",
        "emotion": "Внезапное волнение, тревога, испуг.",
        "imagery": "Образ холода и скольжения передаёт эффект оцепенения, близкий к страху.",
        "structure": "Сравнительная конструкция 'as though' + образное существительное 'ice cube'.",
        "concept": "В английском языке тревога часто передаётся через холод.",
        "type": "Сенсорная (холод → эмоция), сравнительная",
        "frequency": "Авторская",
        "image": "images/metaphor-3-1.webp"
      },
      {
        "quote": "... feeling as though there was a golf-ball stuck in his throat (Rowling, 2000: 424)",
        "emotion": "Тревожность, стресс, подавленность.",
        "imagery": "Образ твёрдого мяча в горле создаёт ощущение физического препятствия, мешающего говорить или дышать.",
        "structure": "Сравнительная конструкция 'as though' + объект метафоры ('golf-ball stuck in throat').",
        "concept": "Русский аналог — 'ком в горле', но в английском варианте акцент на твёрдости объекта, что усиливает физический дискомфорт.",
        "type": "Сенсорная (физическое ощущение → эмоция), сравнительная",
        "frequency": "Редкая",
        "image": "images/metaphor-3-2.webp"
      },
      {
        "quote": "He felt as though the bottom had dropped out of his stomach (Rowling, 1997: 371)",
        "emotion": "Ощущение провала, страха, шока.",
        "imagery": "Потеря опоры в желудке ассоциируется с ощущением падения в пустоту, что усиливает страх.",
        "structure": "Сравнительная конструкция 'as though' + метафорический глагол 'dropped out'.",
        "concept": "В русском языке нет точного аналога, но схожий эффект передаёт выражение 'сердце ушло в пятки'.",
        "type": "Гиперболическая, сравнительная",
        "frequency": "Редкая",
        "image": "images/metaphor-3-3.webp"
      },
      {
        "quote": "He felt the excitement drain out of him as though someone had just pulled a plug in his stomach (Rowling, 2000: 403)",
        "emotion": "Резкий спад эмоций, разочарование.",
        "imagery": "Радость представлена как жидкость, утечка которой подчёркивает моментальное эмоциональное опустошение.",
        "structure": "Сравнительная конструкция 'as though' + метафорическое действие ('pulled a plug').",
        "concept": "В русском языке эмоции редко сравнивают с жидкостью, но можно привести аналог — 'как выжали', передающий ощущение усталости и опустошённости.",
        "type": "Метонимическая (жидкость → эмоция), сравнительная",
        "frequency": "Редкая",
        "image": "images/metaphor-3-4.webp"
      },
      {
        "quote": "There was a leaden feeling in his stomach… (Rowling, 2000: 134)",
        "emotion": "Тяжесть на душе, депрессия, уныние.",
        "imagery": "Слово 'leaden' ('свинцовый') передаёт ощущение тяжести, как физической, так и эмоциональной.",
        "structure": "Стандартная существительная конструкция 'a leaden feeling'.",
        "concept": "Русский аналог — 'на душе как камень', что также подчёркивает физическую тяжесть эмоций.",
        "type": "Сенсорная (вес → эмоция), устойчивая",
        "frequency": "Распространённая",
        "image": "images/metaphor-3-5.webp"
      },
      {
        "quote": "As he said it, his stomach flooded with a wave of molten panic (Rowling, 2000: 280)",
        "emotion": "Острое чувство паники, неконтролируемый страх.",
        "imagery": "Образ расплавленного металла подчёркивает жгучий, нестерпимый характер паники.",
        "structure": "Глагольная конструкция 'flooded with a wave' + метафорический эпитет 'molten panic'.",
        "concept": "В русском языке есть похожая концепция 'паника накрыла', но английский вариант усиливает эффект через образ жара.",
        "type": "Сенсорная (жидкость/температура → эмоция), гиперболическая",
        "frequency": "Распространённая",
        "image": "images/metaphor-3-6.webp"
      },
      {
        "quote": "A large, dead weight seemed to fall through Harry's chest into his stomach (Rowling, 2000: 425)",
        "emotion": "Чувство подавленности, тоски, шока.",
        "imagery": "'Dead weight' ('мертвый груз') ассоциируется с внезапным ощущением тяжести внутри, как если бы что-то массивное физически упало в желудок.",
        "structure": "Глагольная конструкция 'seemed to fall through' + существительное 'dead weight'.",
        "concept": "Используется для описания эмоционального потрясения через ощущение физической тяжести.",
        "type": "Материальная (вес → эмоция), гиперболическая",
        "frequency": "Распространённая",
        "image": "images/metaphor-3-7.webp"
      },
      {
        "quote": "His stomach slipped several notches (Rowling, 2000: 546)",
        "emotion": "Резкое усиление волнения, беспокойства.",
        "imagery": "Образ 'notches' ('деления шкалы') создает представление о градуированной шкале тревожности, а 'slipped' ('соскользнул') подчеркивает резкое падение контроля.",
        "structure": "Глагольная конструкция 'slipped several notches'.",
        "concept": "Подчеркивает внезапное усиление страха, показывая его измеримость.",
        "type": "Пространственная (изменение положения → эмоция)",
        "frequency": "Редкая",
        "image": "images/metaphor-3-8.webp"
      },
      {
        "quote": "He felt a chill in his stomach (Rowling, 2000: 610)",
        "emotion": "Подсознательная тревога, предчувствие опасности.",
        "imagery": "Образ холода ассоциируется со страхом, оцепенением, особенно когда он ощущается в желудке – ключевом органе, реагирующем на стресс.",
        "structure": "Глагольная конструкция 'felt a chill in' + объект метафоры 'his stomach'.",
        "concept": "Связывает физическое ощущение холода с интуитивным предчувствием опасности.",
        "type": "Сенсорная (температура → эмоция), метонимическая",
        "frequency": "Устойчивая",
        "image": "images/metaphor-3-9.webp"
      },
      {
        "quote": "Some sort of explosion took place in the pit of his stomach (Rowling, 1999: 408)",
        "emotion": "Сильное эмоциональное потрясение – страх или негодование.",
        "imagery": "Образ 'explosion' ('взрыв') создаёт представление о мгновенном, мощном выбросе эмоций.",
        "structure": "Глагольная конструкция 'took place' + существительное 'explosion'.",
        "concept": "Подчеркивает внезапность и интенсивность эмоций через образ разрушения.",
        "type": "Гиперболическая, событийная (действие → эмоция)",
        "frequency": "Распространённая",
        "image": "images/metaphor-3-10.webp"
      },
      {
        "quote": "Mouth dry, stomach lurching, Harry sprang after him, trying not to make a sound (Rowling, 1998: 25)",
        "emotion": "Внезапное волнение, страх перед неизвестностью.",
        "imagery": "Образ 'stomach lurching' ('желудок кренится') ассоциируется с морской болезнью, неустойчивостью, физическим дискомфортом от тревоги.",
        "structure": "Абсолютная конструкция 'stomach lurching'.",
        "concept": "Отражает связь эмоций и физиологических реакций тела через нестабильность.",
        "type": "Движенческая (нестабильность → эмоция), сравнительная",
        "frequency": "Редкая",
        "image": "images/metaphor-3-11.webp"
      },
      {
        "quote": "Harry ran up the hall into the kitchen and felt his stomach disappear (Rowling, 1998: 25)",
        "emotion": "Крайний испуг, потеря контроля.",
        "imagery": "Образ 'stomach disappear' ('желудок исчез') – это гипербола, создающая ощущение пустоты, возникающей от шока.",
        "structure": "Глагольная конструкция 'felt his stomach disappear'.",
        "concept": "Связывает экстремальный страх с ощущением потери центра тяжести.",
        "type": "Гиперболическая, событийная (исчезновение → эмоция)",
        "frequency": "Редкая",
        "image": "images/metaphor-3-12.webp"
      },
      {
        "quote": "He had the horrible sensation that something very large was fighting to get out of his stomach (Rowling, 1999: 326)",
        "emotion": "Тревога, нестерпимое беспокойство.",
        "imagery": "Образ 'something fighting to get out' создаёт представление о страхе как о живом существе, пытающемся вырваться наружу.",
        "structure": "Сложноподчинённое предложение с конструкцией 'had the sensation that'.",
        "concept": "Персонифицирует эмоции, делая их осязаемыми и неконтролируемыми.",
        "type": "Анималистическая (страх = живое существо), гиперболическая",
        "frequency": "Авторская",
        "image": "images/metaphor-3-13.webp"
      },
      {
        "quote": "Trying to ignore the sinking feeling of disappointment in his stomach… (Rowling, 2000: 172)",
        "emotion": "Медленное осознание разочарования.",
        "imagery": "Образ 'sinking feeling' ('тонущее чувство') создаёт эффект постепенного угасания эмоций.",
        "structure": "Глагольная конструкция 'trying to ignore' + существительное 'sinking feeling'.",
        "concept": "Передаёт ощущение эмоционального истощения через образ погружения.",
        "type": "Движенческая (погружение → эмоция), сравнительная",
        "frequency": "Устойчивая",
        "image": "images/metaphor-3-14.webp"
      }
    ],
    "analysis": {
      "ru": "\nЖелудок как центр тревоги и страха:\n- ‘His stomach flooded with a wave of molten panic’ — паника представлена как лавина, затопляющая желудок.\n- ‘His stomach slipped several notches’ — страх ощущается как резкое падение внутри.\n\nЖелудок как место эмоционального опустошения:\n- ‘He felt the excitement drain out of him as though someone had just pulled a plug in his stomach’ — эмоции утрачиваются, словно жидкость, уходящая через пробку.\n\nЖелудок как орган, реагирующий на стресс через физические ощущения:\n- ‘He felt a chill in his stomach’ — страх вызывает ощущение холода.\n- ‘There was a leaden feeling in his stomach’ — депрессия воспринимается как тяжесть.\n",
      "en": "\nStomach as the center of anxiety and fear:\n- ‘His stomach flooded with a wave of molten panic’ — panic is represented as a wave flooding the stomach.\n- ‘His stomach slipped several notches’ — fear is felt as a sudden drop inside.\n\nStomach as a place of emotional depletion:\n- ‘He felt the excitement drain out of him as though someone had just pulled a plug in his stomach’ — emotions are lost like liquid draining through a plug.\n\nStomach as an organ reacting to stress through physical sensations:\n- ‘He felt a chill in his stomach’ — fear causes a sensation of cold.\n- ‘There was a leaden feeling in his stomach’ — depression is perceived as heaviness.\n"
    }
  },
  {
    "id": "heart",
    "name": "Сердце",
    "englishName": "Heart",
    "image": "images/organ-4.webp",
    "description": {
      "ru": "Центр любви и боли",
      "en": "Center of love and pain"
    },
    "metaphors": [
      {
        "quote": "He felt his heart sinking / His heart sank (Rowling, 1999: 322)",
        "emotion": "Подавленность, разочарование, уныние",
        "imagery": "Образ движения вниз (ассоциация с тонущим предметом) передает потерю надежды и энергии",
        "structure": "Предикатная конструкция (his heart sank) и Complex Object (he felt his heart sink)",
        "concept": "Восприятие «вверх» как положительного (радость, успех) и «вниз» как отрицательного (грусть, поражение) подтверждает концепцию UP IS GOOD, DOWN IS BAD (Lakoff & Johnson)",
        "type": "Движенческая (падение → эмоция), устойчивая",
        "frequency": "Высокая",
        "image": "images/metaphor-4-1.webp"
      },
      {
        "quote": "His heart felt lighter than air (Rowling, 2000: 315) / His heart was lighter than it had been in a month (Rowling, 1998: 270) / Harry's heart lightened considerably (Rowling, 1998: 92)",
        "emotion": "Радость, облегчение, озарение",
        "imagery": "Образ легкости (сердце становится легче воздуха) ассоциируется с подъемом настроения",
        "structure": "Предикатная конструкция с to be (his heart was lighter), глагольная конструкция (his heart lightened considerably)",
        "concept": "Противоположность метафоре «heart sinking»: если sinking означает упадок духа, то lightening символизирует освобождение от тревог и негативных эмоций",
        "type": "Пространственная (легкость → эмоция), устойчивая",
        "frequency": "Высокая",
        "image": "images/metaphor-4-2.webp"
      },
      {
        "quote": "His heart doing a kind of drum-roll in his chest (Rowling, 1999: 441)",
        "emotion": "Сильное волнение, тревога, напряжение",
        "imagery": "Сердце сравнивается с барабанной дробью, передающей учащенное сердцебиение от волнения",
        "structure": "Абсолютная конструкция (his heart doing a kind of drum-roll in his chest)",
        "concept": "Связь звукового образа и эмоций: сильное волнение передается через звук барабана, что усиливает восприятие тревожности",
        "type": "Звуковая (ритм → эмоция), сравнительная",
        "frequency": "Средняя",
        "image": "images/metaphor-4-3.webp"
      },
      {
        "quote": "His heart gave a leap (Rowling, 1997: 29)",
        "emotion": "Волнение, предвкушение, испуг",
        "imagery": "Образ скачка сердца (ассоциация с неожиданной реакцией на шок или радостное волнение)",
        "structure": "Конструкция с give (his heart gave a leap), более образная, чем простое his heart leapt",
        "concept": "Сравнение с устойчивыми выражениями to give a smile, to give a laugh, где конструкция give + Noun усиливает эмоциональную окраску",
        "type": "Кинетическая (резкое движение → эмоция), сравнительная",
        "frequency": "Средняя",
        "image": "images/metaphor-4-4.webp"
      },
      {
        "quote": "Harry picked it up and stared at it, his heart twanging like a giant elastic band (Rowling, 1997: 42)",
        "emotion": "Волнение, тревога, напряжение",
        "imagery": "Образ натянутой эластичной ленты подчеркивает резкость, нервозность",
        "structure": "Абсолютная конструкция (his heart twanging like a giant elastic band)",
        "concept": "Глагол twang передает ощущение внезапного напряжения, подобного натянутой струне",
        "type": "Акустическая (звук → эмоция), сравнительная",
        "frequency": "Средняя",
        "image": "images/metaphor-4-5.webp"
      },
      {
        "quote": "His heart thudded painfully (Rowling, 1999: 317)",
        "emotion": "Сильное волнение, страх, напряжение",
        "imagery": "Образ глухого удара сердца передает тревожное напряжение",
        "structure": "Глагольная конструкция (his heart thudded painfully)",
        "concept": "Использование звука (thud) как физической реакции на стресс усиливает восприятие страха",
        "type": "Акустическая (звук → эмоция), устойчивая",
        "frequency": "Высокая",
        "image": "images/metaphor-4-6.webp"
      },
      {
        "quote": "His heart was pounding like a hammer (Rowling, 1999: 308)",
        "emotion": "Испуг, адреналин, напряжение",
        "imagery": "Сердце сравнивается с молотом, подчеркивая его интенсивную, ритмичную работу от страха",
        "structure": "Сравнительная конструкция (his heart was pounding like a hammer)",
        "concept": "Сравнение с сильным ударяющим предметом усиливает ощущение неконтролируемого страха",
        "type": "Звуковая (ритм → эмоция), сравнительная",
        "frequency": "Средняя",
        "image": "images/metaphor-4-7.webp"
      },
      {
        "quote": "His heart was racing (Rowling, 1999: 320)",
        "emotion": "Сильное волнение, паника",
        "imagery": "Образ гонки сердца передает учащенное сердцебиение в моменты стресса",
        "structure": "Глагольная конструкция (his heart was racing)",
        "concept": "Связь движения и эмоций: сердце представлено как нечто несущееся вперед в неконтролируемом порыве",
        "type": "Движенческая (быстрое движение → эмоция), устойчивая",
        "frequency": "Высокая",
        "image": "images/metaphor-4-8.webp"
      }
    ],
    "analysis": {
      "ru": "\nСердце как ключевой символ эмоций и душевных переживаний:\n- Метафоры с heart передают эмоциональные переживания через движение, вес и звук.\n- Движение: сердце может «падать» (his heart sank), «подниматься» (his heart lightened), «прыгать» (his heart gave a leap).\n- Вес: «легкое» сердце ассоциируется с облегчением, «тяжелое» – с тоской и угнетением.\n- Звук и вибрация: метафоры his heart twanging like a giant elastic band и his heart doing a drum-roll создают эффект физического отклика эмоций.\n",
      "en": "\nHeart as the key symbol of emotions and mental experiences:\n- Metaphors with heart convey emotional experiences through movement, weight, and sound.\n- Movement: the heart can \"fall\" (his heart sank), \"rise\" (his heart lightened), or \"jump\" (his heart gave a leap).\n- Weight: a \"light\" heart is associated with relief, while a \"heavy\" heart is linked to sadness and oppression.\n- Sound and vibration: metaphors like his heart twanging like a giant elastic band and his heart doing a drum-roll create the effect of a physical emotional response.\n"
    }
  },
  {
    "id": "chest",
    "name": "Грудь",
    "englishName": "Chest",
    "image": "images/organ-5.webp",
    "description": {
      "ru": "Центр эмоционального напряжения",
      "en": "Center of emotional tension"
    },
    "metaphors": [
      {
        "quote": "Some of the anger ... seemed to burst through a dam in his chest. (Rowling, 2000: 262)",
        "emotion": "Гнев, злоба",
        "imagery": "Гнев представлен как сила, прорывающаяся через 'дамбу' в груди, что подчеркивает сильное эмоциональное напряжение",
        "structure": "Глагольная конструкция 'burst through' + существительное 'dam in his chest'",
        "concept": "Образ 'dam' (плотина, перегородка) символизирует внутренний барьер, сдерживающий эмоции. Прорыв этого барьера означает потерю контроля над чувствами.",
        "type": "Материальная (преграда → эмоция), гиперболическая",
        "frequency": "Редкая",
        "image": "images/metaphor-5-1.webp"
      },
      {
        "quote": "The tight, tense knot in his chest seemed to ease slightly. (Rowling, 2000: 19)",
        "emotion": "Тревога, напряженность, переход к спокойному состоянию",
        "imagery": "Грудь представлена как место, где завязывается 'узел' напряжения, который затем ослабевает",
        "structure": "Существительная конструкция 'tight, tense knot' + глагол 'ease'",
        "concept": "Метафора передает ощущение скованности и сжатости, свойственной тревоге. Ослабление 'узла' символизирует постепенное улучшение эмоционального состояния.",
        "type": "Сенсорная (напряжение → эмоция), динамическая",
        "frequency": "Распространённая",
        "image": "images/metaphor-5-2.webp"
      }
    ],
    "analysis": {
      "ru": "\nГрудь как место подавления и ослабления эмоций:\n- Образ 'dam in his chest' символизирует эмоциональный барьер, сдерживающий чувства, который при сильном гневе разрушается.\n- Образ 'tight, tense knot in his chest' показывает тревожность как напряжение, завязывающееся в груди.\n",
      "en": "\nChest as a place of suppression and weakening of emotions:\n- The image of 'dam in his chest' symbolizes an emotional barrier that holds back feelings and breaks under strong anger.\n- The image of 'tight, tense knot in his chest' shows anxiety as tension tied up in the chest.\n"
    }
  },
  {
    "id": "legs",
    "name": "Ноги",
    "englishName": "Legs",
    "image": "images/organ-6.webp",
    "description": {
      "ru": "Центр физической устойчивости",
      "en": "Center of physical stability"
    },
    "metaphors": [
      {
        "quote": "His legs felt like water. (Rowling, 1998: 232)",
        "emotion": "Испуг, потеря контроля над телом",
        "imagery": "Образ превращения ног в воду символизирует слабость и потерю устойчивости из-за страха",
        "structure": "Сравнительная конструкция 'felt like' + существительное 'water'",
        "concept": "В русском языке аналог — 'подкосились ноги'.",
        "type": "Сенсорная (жидкость → слабость), сравнительная",
        "frequency": "Редкая",
        "image": "images/metaphor-6-1.webp"
      },
      {
        "quote": "Some of the feelings started coming back to his legs. (Rowling, 1999: 380)",
        "emotion": "Постепенное возвращение к нормальному состоянию, восстановление после страха",
        "imagery": "Чувство, возвращающееся в ноги, передает образ выхода из состояния оцепенения",
        "structure": "Глагольная конструкция 'started coming back' + объект 'feeling'",
        "concept": "Используется концепция физического оцепенения как реакции на страх. В русском языке аналог — 'пришел в себя'.",
        "type": "Фазовая (возвращение → восстановление эмоций), динамическая",
        "frequency": "Средняя",
        "image": "images/metaphor-6-2.webp"
      }
    ],
    "analysis": {
      "ru": "\nНоги как символ контроля над телом:\n- 'His legs felt like water' символизирует потерю устойчивости из-за испуга.\n- 'Some of the feeling started coming back to his legs' передает ослабление страха.\n",
      "en": "\nLegs as a symbol of control over the body:\n- 'His legs felt like water' symbolizes loss of stability due to fear.\n- 'Some of the feeling started coming back to his legs' conveys the weakening of fear.\n"
    }
  }
];

/* Текст окна «О проекте» на двух языках: вступление, блоки со списками и заключение.
   Ключи ru/en совпадают с кодами языков в state.lang. */
const about = {
  ru: {
    title: 'О проекте',
    intro:
      'Это научное исследование посвящено изучению метафор, связанных с частями тела, в английском языке на материале романов Дж. К. Роулинг о Гарри Поттере.',
    blocks: [
      {
        title: 'Цель исследования',
        items: [
          'Классификация и описание метафор, передающих душевные состояния человека.',
          'Анализ механизмов метафоризации эмоций через образы частей тела.',
        ],
      },
      {
        title: 'Основные объекты исследования',
        items: [
          'Метафоры с лексемами stomach, inside(s), heart, chest, face, head/brain, leg.',
          '31 пример из 4 книг о Гарри Поттере.',
        ],
      },
      {
        title: 'Ключевые находки',
        items: [
          'Наиболее часто используются метафоры с stomach — 14 примеров.',
          'Затем идут heart (8), face (3) и другие части тела.',
          'Желудок чаще всего связан с тревогой и страхом.',
          'Сердце — с радостью и разочарованием.',
        ],
      },
      {
        title: 'Практическое применение',
        items: [
          'Для улучшения понимания художественных текстов.',
          'В образовательных целях (Reading for Pleasure).',
          'Для проектов «Читающая школа» и «Читающая нация» в Казахстане.',
        ],
      },
    ],
    outro:
      'Этот сайт создан как интерактивное приложение к исследованию, чтобы наглядно представить результаты, облегчить понимание метафор для учащихся, предоставить конкретные примеры использования метафор и проиллюстрировать связь между физическими и эмоциональными состояниями.',
  },
  en: {
    title: 'About the project',
    intro:
      "This research study explores metaphors connected with body parts in the English language, based on J. K. Rowling's Harry Potter novels.",
    blocks: [
      {
        title: 'Purpose of the study',
        items: [
          "Classify and describe metaphors that convey a person's emotional states.",
          'Analyse how emotions are metaphorised through images of body parts.',
        ],
      },
      {
        title: 'Main objects of the study',
        items: [
          'Metaphors with the lexemes stomach, inside(s), heart, chest, face, head/brain, leg.',
          '31 examples from 4 Harry Potter books.',
        ],
      },
      {
        title: 'Key findings',
        items: [
          'Metaphors with stomach are the most frequent — 14 examples.',
          'They are followed by heart (8), face (3) and other body parts.',
          'Stomach is most often associated with anxiety and fear.',
          'Heart — with joy and disappointment.',
        ],
      },
      {
        title: 'Practical application',
        items: [
          'To improve the understanding of literary texts.',
          'For educational purposes (Reading for Pleasure).',
          'For the "Reading School" and "Reading Nation" projects in Kazakhstan.',
        ],
      },
    ],
    outro:
      'This website was created as an interactive companion to the study: to present the results clearly, make the metaphors easier for students to understand, provide concrete examples of their use and illustrate the connection between physical and emotional states.',
  },
};

/* 2. Подписи интерфейса.
   UI — слова, которые подставляются в собранную разметку;
   MESSAGES — тексты ошибок валидации формы. */
const UI = {
  ru: {
    analysis: 'Анализ',
    metaphors: 'Метафоры',
    labels: {
      emotion: 'Эмоция',
      imagery: 'Образность',
      structure: 'Синтаксическая структура',
      concept: 'Концептуальный анализ',
      type: 'Тип',
      frequency: 'Частотность',
    },
    cardAlt: (name) => `Иллюстрация органа «${name}»`,
    themeDark: 'Включить тёмную тему',
    themeLight: 'Включить светлую тему',
    closeLabel: 'Закрыть окно',
  },
  en: {
    analysis: 'Analysis',
    metaphors: 'Metaphors',
    labels: {
      emotion: 'Emotion',
      imagery: 'Imagery',
      structure: 'Syntactic structure',
      concept: 'Conceptual analysis',
      type: 'Type',
      frequency: 'Frequency',
    },
    cardAlt: (name) => `Illustration of the organ "${name}"`,
    themeDark: 'Switch to dark theme',
    themeLight: 'Switch to light theme',
    closeLabel: 'Close window',
  },
};

/* Тексты ошибок формы на двух языках; ключи совпадают с именами полей */
const MESSAGES = {
  ru: {
    name: 'Введите имя — минимум 2 символа.',
    email: 'Введите корректный email, например name@mail.ru.',
    message: 'Сообщение должно быть не короче 10 символов.',
    consent: 'Отметьте согласие на обработку данных.',
  },
  en: {
    name: 'Enter a name — at least 2 characters.',
    email: 'Enter a valid email, for example name@mail.ru.',
    message: 'The message must be at least 10 characters long.',
    consent: 'Please agree to data processing.',
  },
};

/* 3. Состояние: язык и тема запоминаются в localStorage.
   read/save — безопасные обёртки: в приватном режиме браузер может
   запретить доступ к хранилищу, и сайт должен продолжать работать. */
function read(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // В приватном режиме хранилище может быть недоступно
  }
}

/* Начальные настройки: сохранённые значения или русский язык и светлая тема */
const state = {
  lang: read('lang') === 'en' ? 'en' : 'ru',
  theme: read('theme') === 'dark' ? 'dark' : 'light',
};

/* Узлы, к которым обращается вся дальнейшая логика */
const grid = document.getElementById('organs-grid');
const modals = document.getElementById('modals');
const langButton = document.querySelector('[data-action="toggle-lang"]');
const themeButton = document.querySelector('[data-action="toggle-theme"]');
const form = document.getElementById('feedback-form');
const success = document.querySelector('[data-success]');

/* 4. Сборка разметки: функции возвращают HTML-строки, render() вставляет их в страницу */

/* Экранирует текст перед вставкой в HTML, чтобы кавычки и теги из данных не ломали разметку */
function esc(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* Карточка органа на главной: ссылка, которая открывает окно через data-modal.
   Класс reveal и задержка index * 60 мс дают плавное появление карточек по очереди. */
function cardHTML(organ, t, index = 0) {
  const name = state.lang === 'en' ? organ.englishName : organ.name;

  return `
    <a class="organ-card reveal" style="--reveal-delay: ${index * 60}ms"
      href="#modal-${organ.id}" data-modal="modal-${organ.id}">
      <img class="organ-card__icon" src="${organ.image}" alt="${esc(t.cardAlt(name))}"
        width="72" height="72" loading="lazy">
      <span class="organ-card__name">${esc(name)}</span>
      <span class="organ-card__name-en" lang="en">${esc(organ.englishName)}</span>
    </a>`;
}

/* Одна метафора: цитата с иллюстрацией и шесть строк разбора с подписями из UI.labels */
function metaphorHTML(metaphor, t) {
  const fields = ['emotion', 'imagery', 'structure', 'concept', 'type', 'frequency'];
  const rows = fields
    .map(
      (key) => `
        <div class="metaphor__row">
          <dt class="metaphor__label">${t.labels[key]}:</dt>
          <dd class="metaphor__value">${esc(metaphor[key])}</dd>
        </div>`
    )
    .join('');

  return `
    <li class="metaphor">
      <div class="metaphor__head">
        <img class="metaphor__icon" src="${metaphor.image}" alt=""
          width="64" height="64" loading="lazy">
        <p class="metaphor__quote">${esc(metaphor.quote)}</p>
      </div>
      <dl class="metaphor__rows">${rows}</dl>
    </li>`;
}

/* Окно органа: шапка, общий анализ и список всех его метафор */
function organModalHTML(organ, t) {
  const name = state.lang === 'en' ? organ.englishName : organ.name;
  const id = `modal-${organ.id}`;
  const list = organ.metaphors.map((metaphor) => metaphorHTML(metaphor, t)).join('');

  return `
    <section class="modal" id="${id}" role="dialog" aria-modal="true"
      aria-hidden="true" aria-labelledby="${id}-title">
      <div class="modal__overlay" data-close></div>

      <div class="modal__dialog">
        <button class="modal__close" type="button" data-close aria-label="${esc(t.closeLabel)}"
          data-aria-ru="Закрыть окно" data-aria-en="Close window">&times;</button>

        <header class="modal__head">
          <img class="modal__icon" src="${organ.image}" alt="${esc(t.cardAlt(name))}"
            width="80" height="80">
          <div>
            <h2 class="modal__title" id="${id}-title">
              <span>${esc(name)}</span>
              <span class="modal__title-en" lang="en">${esc(organ.englishName)}</span>
            </h2>
            <p class="modal__desc">${esc(organ.description[state.lang])}</p>
          </div>
        </header>

        <h3 class="modal__section-title">${t.analysis}</h3>
        <p class="modal__analysis">${esc(organ.analysis[state.lang].trim())}</p>

        <h3 class="modal__section-title">
          ${t.metaphors} <span class="modal__count">${organ.metaphors.length}</span>
        </h3>
        <ul class="metaphors">${list}</ul>
      </div>
    </section>`;
}

/* Окно «О проекте»: собирается из объекта about для текущего языка */
function aboutHTML(t) {
  const data = about[state.lang];
  const blocks = data.blocks
    .map(
      (block) => `
        <h3 class="modal__section-title">${esc(block.title)}</h3>
        <ul class="modal__list">
          ${block.items.map((item) => `<li>${esc(item)}</li>`).join('')}
        </ul>`
    )
    .join('');

  return `
    <section class="modal" id="about" role="dialog" aria-modal="true"
      aria-hidden="true" aria-labelledby="about-title">
      <div class="modal__overlay" data-close></div>

      <div class="modal__dialog">
        <button class="modal__close" type="button" data-close aria-label="${esc(t.closeLabel)}"
          data-aria-ru="Закрыть окно" data-aria-en="Close window">&times;</button>

        <h2 class="modal__title modal__title--center" id="about-title">${esc(data.title)}</h2>
        <p class="modal__text">${esc(data.intro)}</p>
        ${blocks}
        <p class="modal__text">${esc(data.outro)}</p>
      </div>
    </section>`;
}

/* Перерисовывает карточки и окна под текущий язык; вызывается при запуске и смене языка */
function render() {
  const t = UI[state.lang];
  grid.innerHTML = organs.map((organ, index) => cardHTML(organ, t, index)).join('');
  modals.innerHTML =
    organs.map((organ) => organModalHTML(organ, t)).join('') + aboutHTML(t);
  observeReveals();
}

/* 4.1. Появление блоков при прокрутке.
   Элементы с классом .reveal получают .is-visible, когда попадают в область видимости.
   Если IntersectionObserver не поддерживается, показываем всё сразу. */
const revealObserver =
  'IntersectionObserver' in window
    ? new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      )
    : null;

function observeReveals() {
  const items = document.querySelectorAll('.reveal:not(.is-visible)');

  if (!revealObserver) {
    items.forEach((item) => item.classList.add('is-visible'));
    return;
  }

  items.forEach((item) => revealObserver.observe(item));
}

/* 4.2. Подсветка активного раздела в верхнем меню при прокрутке страницы */
const navLinks = [...document.querySelectorAll('.topnav__link')];
const navSections = navLinks
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

function setActiveNav(id) {
  navLinks.forEach((link) => {
    const isActive = link.getAttribute('href') === `#${id}`;
    link.classList.toggle('is-active', isActive);

    if (isActive) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

if ('IntersectionObserver' in window && navSections.length > 0) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveNav(entry.target.id);
        }
      });
    },
    { rootMargin: '-35% 0px -35% 0px', threshold: 0 }
  );

  navSections.forEach((section) => navObserver.observe(section));
}

/* Клик по ссылке меню подсвечивает её сразу, не дожидаясь прокрутки */
navLinks.forEach((link) => {
  link.addEventListener('click', () => setActiveNav(link.getAttribute('href').slice(1)));
});

/* 5. Язык и тема.
   applyLang переводит статичную разметку по data-атрибутам,
   updateThemeButton и applyTheme отвечают за кнопку темы и data-theme у body. */
function applyLang() {
  const isEn = state.lang === 'en';
  document.documentElement.lang = state.lang;

  // Сначала пересобираем карточки и окна, потом переводим всё, что есть в DOM
  render();

  document.querySelectorAll('[data-ru][data-en]').forEach((element) => {
    element.textContent = isEn ? element.dataset.en : element.dataset.ru;
  });

  document.querySelectorAll('[data-ph-ru][data-ph-en]').forEach((element) => {
    element.placeholder = isEn ? element.dataset.phEn : element.dataset.phRu;
  });

  document.querySelectorAll('[data-aria-ru][data-aria-en]').forEach((element) => {
    element.setAttribute('aria-label', isEn ? element.dataset.ariaEn : element.dataset.ariaRu);
  });

  langButton.textContent = isEn ? 'RU Русский' : 'EN English';
  langButton.setAttribute('aria-pressed', String(isEn));

  updateThemeButton();
}

/* Иконка, aria-pressed и подпись кнопки темы зависят от темы и текущего языка */
function updateThemeButton() {
  const isDark = state.theme === 'dark';
  const t = UI[state.lang];

  themeButton.textContent = isDark ? '🌙' : '☀️';
  themeButton.setAttribute('aria-pressed', String(isDark));
  themeButton.setAttribute('aria-label', isDark ? t.themeLight : t.themeDark);
}

/* Тема хранится в data-theme у body: от этого атрибута зависят CSS-переменные */
function applyTheme() {
  document.body.dataset.theme = state.theme;
  updateThemeButton();
}

/* 6. Модальные окна.
   activeModal — открытое сейчас окно (нужно для Escape и ловушки фокуса),
   lastFocused — элемент, на который вернём фокус после закрытия. */
let activeModal = null;
let lastFocused = null;

/* Открывает окно по id; opener — кнопка или ссылка, с которой пришли */
function openModal(id, opener) {
  const modal = document.getElementById(id);

  if (!modal) {
    return;
  }

  if (activeModal) {
    closeModal(false);
  }

  lastFocused = opener || document.activeElement;
  activeModal = modal;

  modal.classList.add('modal--open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('page--locked');

  if (id === 'feedback') {
    resetFeedback();
  }

  const closeButton = modal.querySelector('.modal__close');
  if (closeButton) {
    closeButton.focus();
  }
}

/* Закрывает окно и по умолчанию возвращает фокус туда, откуда его открыли */
function closeModal(restoreFocus = true) {
  if (!activeModal) {
    return;
  }

  activeModal.classList.remove('modal--open');
  activeModal.setAttribute('aria-hidden', 'true');
  activeModal = null;
  document.body.classList.remove('page--locked');

  if (restoreFocus && lastFocused) {
    lastFocused.focus();
  }
}

/* Делегирование кликов: data-modal открывает окно, data-close закрывает */
document.addEventListener('click', (event) => {
  const opener = event.target.closest('[data-modal]');

  if (opener) {
    event.preventDefault();
    openModal(opener.dataset.modal, opener);
    return;
  }

  if (event.target.closest('[data-close]')) {
    event.preventDefault();
    closeModal();
  }
});

/* Escape закрывает окно, Tab не выпускает фокус за его пределы (ловушка фокуса) */
document.addEventListener('keydown', (event) => {
  if (!activeModal) {
    return;
  }

  if (event.key === 'Escape') {
    closeModal();
    return;
  }

  if (event.key !== 'Tab') {
    return;
  }

  // Только видимые элементы: скрытые поля не должны получать фокус
  const focusable = [...activeModal.querySelectorAll('a[href], button, input, textarea')].filter(
    (element) => element.offsetParent !== null
  );

  if (focusable.length === 0) {
    return;
  }

  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});

/* 7. Форма обратной связи: проверка полей и сохранение сообщений в localStorage */

/* Снимает подсветку ошибок и очищает тексты под полями */
function clearErrors() {
  form.querySelectorAll('[aria-invalid]').forEach((element) => {
    element.removeAttribute('aria-invalid');
  });

  form.querySelectorAll('[data-error-for]').forEach((element) => {
    element.textContent = '';
  });
}

/* Приводит окно к исходному виду при открытии: пустая форма, без ошибок */
function resetFeedback() {
  form.reset();
  form.hidden = false;
  success.hidden = true;
  clearErrors();
}

/* Читает сохранённые сообщения; повреждённые данные считаем пустым списком */
function readFeedback() {
  try {
    const data = JSON.parse(read('feedback') || '[]');
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

/* Добавляет новое сообщение с датой отправки к уже сохранённым */
function saveFeedback(values) {
  const saved = readFeedback();
  saved.push({ ...values, date: new Date().toISOString() });
  save('feedback', JSON.stringify(saved));
}

/* Отправка: проверяем поля и либо показываем ошибки, либо сохраняем и благодарим */
form.addEventListener('submit', (event) => {
  event.preventDefault();
  clearErrors();

  const values = {
    name: form.elements.name.value.trim(),
    email: form.elements.email.value.trim(),
    message: form.elements.message.value.trim(),
    consent: form.elements.consent.checked,
  };

  const messages = MESSAGES[state.lang];
  const errors = [];

  if (values.name.length < 2) {
    errors.push({ field: 'name', text: messages.name });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.push({ field: 'email', text: messages.email });
  }

  if (values.message.length < 10) {
    errors.push({ field: 'message', text: messages.message });
  }

  if (!values.consent) {
    errors.push({ field: 'consent', text: messages.consent });
  }

  if (errors.length > 0) {
    errors.forEach(({ field, text }) => {
      const input = form.elements[field];
      input.setAttribute('aria-invalid', 'true');

      const slot = form.querySelector(`[data-error-for="${field}"]`);
      if (slot) {
        slot.textContent = text;
      }
    });

    // Фокус на первое поле с ошибкой, чтобы пользователь сразу увидел, что исправить
    form.elements[errors[0].field].focus();
    return;
  }

  saveFeedback(values);
  form.hidden = true;
  success.hidden = false;
  success.querySelector('button').focus();
});

// Ошибка исчезает, как только пользователь начал исправлять поле
form.addEventListener('input', (event) => {
  if (!event.target.name) {
    return;
  }

  event.target.removeAttribute('aria-invalid');

  const slot = form.querySelector(`[data-error-for="${event.target.name}"]`);
  if (slot) {
    slot.textContent = '';
  }
});

/* 8. Запуск: обработчики кнопок и первая отрисовка страницы */
themeButton.addEventListener('click', () => {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  save('theme', state.theme);
  applyTheme();
});

langButton.addEventListener('click', () => {
  // Окна после смены языка перерисуются, поэтому закрываем текущее без возврата фокуса
  closeModal(false);
  state.lang = state.lang === 'ru' ? 'en' : 'ru';
  save('lang', state.lang);
  applyLang();
});

/* Первичная отрисовка: applyLang строит карточки и окна, applyTheme включает сохранённую тему */
applyLang();
applyTheme();
