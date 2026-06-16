document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       0. LANGUAGE SWITCHER
       ========================================================================== */
    const translations = {
        de: {
            'Волна': 'Welle',
            'Волна•': 'Welle•',
            'История': 'Geschichte',
            'Галерея': 'Galerie',
            'Уникальность': 'Einzigartigkeit',
            'Цель': 'Ziel',
            'Об авторе': 'Uber die Autorin',
            'Поддержать': 'Unterstutzen',
            'Эксклюзивный Арт-Объект': 'Exklusives Kunstobjekt',
            'Волна, рожденная из тысяч спичек': 'Eine Welle aus Tausenden von Streichholzern',
            'Необычное произведение искусства, созданное вручную с терпением, вниманием к деталям и верой в будущее.': 'Ein ungewohnliches Kunstwerk, von Hand geschaffen mit Geduld, Liebe zum Detail und Vertrauen in die Zukunft.',
            'Эта волна — больше, чем декоративный объект. Она стала результатом сотен часов кропотливой работы. Приобретая её, вы не просто становитесь владельцем уникального арт-объекта — вы помогаете автору продолжить обучение в Германии и развивать свой творческий путь.': 'Diese Welle ist mehr als ein dekoratives Objekt. Sie ist das Ergebnis Hunderter Stunden sorgfaltiger Handarbeit. Mit dem Erwerb werden Sie nicht nur Besitzer eines einzigartigen Kunstobjekts, sondern helfen der Autorin, ihr Studium in Deutschland fortzusetzen und ihren kreativen Weg weiterzugehen.',
            'Поддержать проект': 'Projekt unterstutzen',
            'Смотреть детали': 'Details ansehen',
            'История этой волны': 'Die Geschichte dieser Welle',
            'Путь от простой спички до сложного художественного образа, вдохновленного силой океана': 'Der Weg vom einfachen Streichholz zu einer komplexen, vom Ozean inspirierten Kunstform',
            'Терпение как творческий манифест': 'Geduld als kreatives Manifest',
            'Каждая спичка была размещена вручную. Без промышленного производства, без автоматизации, только идея, терпение и желание создать что-то уникальное.': 'Jedes Streichholz wurde von Hand platziert. Ohne industrielle Fertigung, ohne Automatisierung, nur mit einer Idee, Geduld und dem Wunsch, etwas Einzigartiges zu schaffen.',
            'Эта работа символизирует движение вперед, преодоление препятствий и стремление к новым горизонтам. Динамичный изгиб застывшего дерева показывает силу, преодолевающую силу гравитации.': 'Diese Arbeit symbolisiert Bewegung nach vorn, das Uberwinden von Hindernissen und den Wunsch nach neuen Horizonten. Die dynamische Kurve des erstarrten Holzes zeigt eine Kraft, die der Schwerkraft trotzt.',
            'Сегодня эта скульптура продается с особой целью — помочь автору оплатить обучение в Германии и получить новые знания для развития своего мастерства.': 'Heute wird diese Skulptur mit einem besonderen Ziel verkauft: der Autorin zu helfen, ihr Studium in Deutschland zu finanzieren und neue Kenntnisse fur ihre handwerkliche Entwicklung zu gewinnen.',
            'Принять участие': 'Mitmachen',
            'Июль 2024': 'Juli 2024',
            'Идея и Проектирование': 'Idee und Entwurf',
            'Поиск вдохновения в океанских течениях. Проектирование каркаса и расчет количества элементов (более 15,000 спичек).': 'Inspiration durch Meeresstromungen. Entwurf des Rahmens und Berechnung der Elemente (mehr als 15.000 Streichholzer).',
            'Сентябрь 2024': 'September 2024',
            'Начало Создания': 'Beginn der Arbeit',
            'Укладка первых слоев. Процесс требовал ювелирной точности: каждый шов выравнивался вручную, чтобы добиться плавного изгиба.': 'Verlegen der ersten Schichten. Der Prozess erforderte hochste Prazision: Jede Fuge wurde von Hand ausgerichtet, um eine fließende Kurve zu erreichen.',
            'Март 2025': 'Marz 2025',
            'Завершение и Покраска': 'Fertigstellung und Lackierung',
            'Скульптура обретает законченный вид. Покрытие специальным акрилом бирюзово-синего оттенка и защитными слоями лака.': 'Die Skulptur erhalt ihre endgultige Form. Beschichtung mit speziellem turkis-blauem Acryl und schutzenden Lackschichten.',
            'Сентябрь 2026': 'September 2026',
            'Обучение в Германии': 'Studium in Deutschland',
            'Целевой этап. Поступление на факультет промышленного дизайна и архитектуры для масштабирования навыков автора.': 'Der Zielschritt: Studium im Bereich Industriedesign und Architektur, um die Fahigkeiten der Autorin weiterzuentwickeln.',
            'Рассмотрите скульптуру со всех ракурсов и прочувствуйте детали ручной работы': 'Betrachten Sie die Skulptur aus allen Blickwinkeln und erleben Sie die Details der Handarbeit',
            'Все': 'Alle',
            'Общий вид': 'Gesamtansicht',
            'Детали конструкции': 'Konstruktionsdetails',
            'Вид сбоку': 'Seitenansicht',
            'Процесс создания': 'Entstehungsprozess',
            'Скульптура «Волна»': 'Skulptur „Welle“',
            'Гребень волны': 'Wellenkamm',
            'Профиль изгиба': 'Profil der Kurve',
            'В мастерской': 'In der Werkstatt',
            'Почему эта работа уникальна': 'Warum diese Arbeit einzigartig ist',
            'Свойства и ценности, делающие «Волну» неповторимым произведением искусства': 'Eigenschaften und Werte, die „Welle“ zu einem unverwechselbaren Kunstwerk machen',
            'Полностью ручная работа': 'Vollstandig handgefertigt',
            'Сотни часов кропотливого труда. Каждая спичка отобрана вручную, обрезана и встроена в общую форму.': 'Hunderte Stunden sorgfaltiger Arbeit. Jedes Streichholz wurde von Hand ausgewahlt, zugeschnitten und in die Gesamtform eingefugt.',
            'Единственный экземпляр': 'Ein Einzelstuck',
            'Повторение невозможно. Волна создана спонтанным движением руки мастера без 3D-принтеров и шаблонов.': 'Eine Wiederholung ist unmoglich. Die Welle entstand durch die spontane Handbewegung der Kunstlerin, ohne 3D-Drucker oder Schablonen.',
            'Натуральный материал': 'Naturliches Material',
            'Создано из обычных спичек, превращенных в экологичное и эстетичное произведение искусства.': 'Aus gewohnlichen Streichholzern geschaffen und in ein okologisches, asthetisches Kunstwerk verwandelt.',
            'История и смысл': 'Geschichte und Bedeutung',
            'Каждая покупка поддерживает реальную образовательную цель автора, становясь вкладом в его будущее.': 'Jeder Kauf unterstutzt ein echtes Bildungsziel der Autorin und wird zu einem Beitrag zu ihrer Zukunft.',
            'Иногда искусство — это не только объект, который мы покупаем.': 'Manchmal ist Kunst nicht nur ein Objekt, das wir kaufen.',
            'Иногда это история человека, в которую мы решаем поверить.': 'Manchmal ist es die Geschichte eines Menschen, an die wir glauben mochten.',
            'Елизавета (@elizykoo)': 'Elizaveta (@elizykoo)',
            'Автор скульптуры «Волна»': 'Autorin der Skulptur „Welle“',
            'Цель проекта': 'Projektziel',
            'Финансовая открытость и путь к получению европейского образования': 'Finanzielle Transparenz und der Weg zu einer europaischen Ausbildung',
            'Обучение автора в Германии': 'Studium der Autorin in Deutschland',
            'Цель сбора средств — оплата семестровых взносов, учебных материалов, а также формирование обязательного блокированного счета (Sperrkonto) для получения студенческой визы в Германии.': 'Ziel der Sammlung ist die Finanzierung von Semesterbeitragen, Lernmaterialien und des verpflichtenden Sperrkontos fur ein Studentenvisum in Deutschland.',
            'Елизавета была принята на программу промышленного дизайна в престижный немецкий университет. Эта поездка — её шанс научиться сочетать традиционное деревянное ремесло с современными технологиями проектирования.': 'Elizaveta wurde fur ein Industriedesign-Programm an einer renommierten deutschen Hochschule angenommen. Diese Reise ist ihre Chance, traditionelles Holzhandwerk mit modernen Entwurfstechnologien zu verbinden.',
            'Вы можете приобрести саму скульптуру целиком (она достанется крупнейшему меценату) или сделать комфортный взнос, поддержав талантливого автора на его старте.': 'Sie konnen die Skulptur als Ganzes erwerben (sie geht an den großten Forderer) oder einen passenden Beitrag leisten, um eine talentierte Autorin am Anfang ihres Weges zu unterstutzen.',
            'Собрано на образование': 'Fur die Ausbildung gesammelt',
            'Достигнуто': 'Erreicht',
            'Осталось собрать': 'Noch zu sammeln',
            'Дней осталось': 'Tage verbleibend',
            'Патронов': 'Unterstutzer',
            'Краудфандинг по модели «Все или ничего». Цель должна быть достигнута до 10 июля 2026.': 'Crowdfunding nach dem Alles-oder-nichts-Prinzip. Das Ziel muss bis zum 10. Juli 2026 erreicht werden.',
            'Поддержать автора': 'Autorin unterstutzen',
            'Если эта работа вдохновила вас, вы можете приобрести её или внести добровольный вклад для поддержки обучения автора': 'Wenn diese Arbeit Sie inspiriert, konnen Sie sie erwerben oder freiwillig zur Ausbildung der Autorin beitragen',
            'Поддержка': 'Unterstutzung',
            'Цифровая благодарность от автора и регулярные отчеты о его обучении в Германии.': 'Digitaler Dank der Autorin und regelmaßige Updates uber ihr Studium in Deutschland.',
            'Вклад в обучение': 'Beitrag zur Ausbildung',
            'Открытка с автографом автора и эксклюзивная фотография скульптуры в высоком качестве.': 'Eine signierte Postkarte und ein exklusives hochauflosendes Foto der Skulptur.',
            'Коллекционер': 'Sammler',
            'Сертификат мецената, небольшая деревянная миниатюра-талисман и упоминание вашего имени на подставке скульптуры.': 'Forderzertifikat, eine kleine Holzminiatur als Talisman und Ihr Name auf dem Sockel der Skulptur.',
            'Главный меценат': 'Hauptforderer',
            'Главная награда: оригинальный чертеж проекта, гравировка имени на скульптуре и личная онлайн-встреча с автором.': 'Die Hauptbelohnung: Originalentwurf des Projekts, Namensgravur auf der Skulptur und ein personliches Online-Treffen mit der Autorin.',
            'Или укажите свою сумму вклада': 'Oder geben Sie Ihren eigenen Beitrag ein',
            'Другая сумма': 'Anderer Betrag',
            'Поддержать через Wise': 'Uber Wise unterstutzen',
            'Безопасный платеж через Wise API': 'Sichere Zahlung uber Wise API',
            'Прямая поддержка автора': 'Direkte Unterstutzung der Autorin',
            'ЕЛИЗАВЕТА': 'ELIZAVETA',
            'Создатель': 'Schopferin',
            'Елизавета': 'Elizaveta',
            'Скульптор, дизайнер, мечтатель •': 'Bildhauerin, Designerin, Traumerin •',
            'Я занимаюсь деревообработкой и масштабным моделированием с самого детства. Для меня дерево — это живой материал, способный передавать энергию и движение. Идея создать динамическую скульптуру волны из такого статичного и мелкого материала, как спички, родилась как вызов самой себе.': 'Seit meiner Kindheit beschaftige ich mich mit Holzarbeit und großformatigem Modellbau. Fur mich ist Holz ein lebendiges Material, das Energie und Bewegung vermitteln kann. Die Idee, aus einem so statischen und kleinen Material wie Streichholzern eine dynamische Welle zu schaffen, entstand als Herausforderung an mich selbst.',
            'Каждая деталь была обработана наждачной бумагой и подогнана по миллиметру. Спичка за спичкой, слой за слоем — так создавалась эта работа на протяжении полутора лет.': 'Jedes Detail wurde geschliffen und millimetergenau angepasst. Streichholz fur Streichholz, Schicht fur Schicht entstand diese Arbeit uber anderthalb Jahre hinweg.',
            '«Каждая спичка в этой волне — это шаг к моей мечте. Напоминание о том, что даже самые грандиозные цели складываются из крошечных, терпеливых шагов».': '„Jedes Streichholz in dieser Welle ist ein Schritt zu meinem Traum. Eine Erinnerung daran, dass selbst die großten Ziele aus kleinen, geduldigen Schritten entstehen.“',
            'Поступление в Германию — это возможность выйти на международный уровень, освоить современные экологичные методы архитектуры и дизайна, чтобы продолжить создавать объекты, меняющие пространство вокруг нас.': 'Das Studium in Deutschland ist die Chance, international zu wachsen, moderne nachhaltige Methoden in Architektur und Design zu erlernen und weiterhin Objekte zu schaffen, die den Raum um uns herum verandern.',
            'Все средства направляются на образовательные расходы автора. Гарантия прозрачности.': 'Alle Mittel fließen in die Bildungsausgaben der Autorin. Transparenz garantiert.',
            'Ответы на популярные вопросы о создании скульптуры, доставке и поддержке': 'Antworten auf haufige Fragen zur Entstehung der Skulptur, Lieferung und Unterstutzung',
            'Как создавалась работа?': 'Wie wurde die Arbeit geschaffen?',
            'Работа создавалась полностью вручную в мастерской автора. На жесткий деревянный каркас-основу наносилась полимерная основа, после чего каждая спичка обрезалась, шлифовалась и приклеивалась отдельно с помощью высокопрочного столярного клея. Затем конструкция покрывалась водоотталкивающим грунтом, окрашивалась акрилом и лакировалась.': 'Die Arbeit entstand vollstandig von Hand in der Werkstatt der Autorin. Auf einen festen Holzrahmen wurde eine Polymerbasis aufgetragen; danach wurde jedes Streichholz zugeschnitten, geschliffen und einzeln mit starkem Holzleim befestigt. Anschließend wurde die Konstruktion grundiert, mit Acryl bemalt und lackiert.',
            'Сколько времени заняло создание?': 'Wie lange dauerte die Entstehung?',
            'В общей сложности на проектирование, сборку, просушку слоев и финишную отделку ушло более 18 месяцев. Было использовано около 15,000 спичек. Работа требовала высокой концентрации, поэтому автор мог уделять ей не более 2-3 часов в день.': 'Insgesamt dauerten Entwurf, Aufbau, Trocknung der Schichten und Endbearbeitung mehr als 18 Monate. Es wurden etwa 15.000 Streichholzer verwendet. Die Arbeit erforderte hohe Konzentration, daher konnte die Autorin ihr nur 2-3 Stunden pro Tag widmen.',
            'Можно ли доставить изделие в другую страну?': 'Kann die Skulptur in ein anderes Land geliefert werden?',
            'Да, скульптура может быть надежно упакована в деревянный защитный бокс-кейс с амортизирующим ложементом и отправлена в любую точку мира международными курьерскими службами (DHL, FedEx). Стоимость доставки рассчитывается индивидуально и будет полностью покрыта из общих сборов проекта.': 'Ja, die Skulptur kann sicher in einer schutzenden Holzkiste mit Polsterung verpackt und mit internationalen Kurierdiensten (DHL, FedEx) weltweit versendet werden. Die Versandkosten werden individuell berechnet und aus den Gesamtmitteln des Projekts gedeckt.',
            'Как используются собранные средства?': 'Wie werden die gesammelten Mittel verwendet?',
            'Все средства (за вычетом комиссий платежных систем) будут перечислены на блокированный счет автора (Sperrkonto), необходимый для подтверждения финансовой состоятельности в консульстве Германии. Средства пойдут на оплату университетского сбора (Semesterbeitrag), медицинской страховки и аренду жилья в студенческом кампусе.': 'Alle Mittel (abzuglich Zahlungsgebuhren) werden auf das Sperrkonto der Autorin uberwiesen, das fur den Nachweis finanzieller Mittel beim deutschen Konsulat erforderlich ist. Sie decken Semesterbeitrag, Krankenversicherung und Wohnkosten im Studierendenumfeld.',
            'Как связаться с автором?': 'Wie kann man die Autorin kontaktieren?',
            'Вы можете отправить личное сообщение автору через форму или написать напрямую в Telegram/Email (контактные данные будут доступны в письме-подтверждении после совершения любой поддержки). Автор всегда рад ответить на вопросы коллекционеров и обсудить детали.': 'Sie konnen der Autorin uber das Formular eine private Nachricht senden oder direkt per Telegram/E-Mail schreiben (Kontaktdaten werden nach jeder Unterstutzung in der Bestatigungs-E-Mail verfugbar sein). Die Autorin beantwortet gern Fragen von Sammlern und bespricht Details.',
            'Станьте частью этой истории': 'Werden Sie Teil dieser Geschichte',
            'Приобретая эту работу или поддерживая проект, вы помогаете таланту развиваться и превращаете мечту об обучении в реальность.': 'Mit dem Erwerb dieser Arbeit oder Ihrer Unterstutzung helfen Sie einem Talent zu wachsen und machen den Traum vom Studium zur Realitat.',
            '© 2026 Елизавета (@elizykoo). Все права защищены. Эксклюзивный арт-проект краудфандинга.': '© 2026 Elizaveta (@elizykoo). Alle Rechte vorbehalten. Exklusives Crowdfunding-Kunstprojekt.',
            'Перевод в поддержку проекта': 'Uberweisung zur Projektunterstutzung',
            'Вы собираетесь перевести': 'Sie werden uberweisen',
            'Ваше имя (для благодарностей)': 'Ihr Name (fur Danksagungen)',
            'Иван Иванов': 'Max Mustermann',
            'Ваш Email': 'Ihre E-Mail',
            'Оплатить через Wise Secure': 'Mit Wise Secure bezahlen',
            'Установление защищенного соединения...': 'Sichere Verbindung wird hergestellt...',
            'Пожалуйста, не закрывайте это окно.': 'Bitte schließen Sie dieses Fenster nicht.',
            'Спасибо за поддержку!': 'Danke fur Ihre Unterstutzung!',
            'Ваш вклад успешно отправлен. Спасибо, что помогаете автору в достижении его мечты.': 'Ihr Beitrag wurde erfolgreich gesendet. Danke, dass Sie der Autorin helfen, ihren Traum zu verwirklichen.',
            'Вернуться на сайт': 'Zuruck zur Website',
            'Минимальный размер поддержки составляет €5. Пожалуйста, укажите подходящую сумму.': 'Der Mindestbeitrag betragt €5. Bitte geben Sie einen passenden Betrag ein.',
            'Ошибка сервера': 'Serverfehler',
            'Ошибка': 'Fehler',
            'Пожалуйста, попробуйте ещё раз.': 'Bitte versuchen Sie es erneut.',
            'Волна — Уникальная Скульптура из Спичек | Арт-Проект': 'Welle - Einzigartige Skulptur aus Streichholzern | Kunstprojekt',
            'Уникальная скульптура «Волна», полностью созданная вручную из 15,000 спичек. Поддержите проект, станьте владельцем шедевра и помогите автору оплатить обучение в Германии.': 'Einzigartige Skulptur „Welle“, vollstandig von Hand aus 15.000 Streichholzern geschaffen. Unterstutzen Sie das Projekt und helfen Sie der Autorin, ihr Studium in Deutschland zu finanzieren.',
            'Волна — Уникальная Скульптура из Спичек': 'Welle - Einzigartige Skulptur aus Streichholzern',
            'Эксклюзивный арт-объект ручной работы. Сбор средств на оплату обучения автора в Германии.': 'Exklusives handgefertigtes Kunstobjekt. Spendensammlung fur das Studium der Autorin in Deutschland.',
            'Скульптура Волна из спичек': 'Skulptur Welle aus Streichholzern',
            'Общий вид скульптуры Волна': 'Gesamtansicht der Skulptur Welle',
            'Крупный план гребня волны из спичек': 'Nahaufnahme des Wellenkamms aus Streichholzern',
            'Вид сбоку скульптуры Волна': 'Seitenansicht der Skulptur Welle',
            'Процесс создания скульптуры': 'Entstehungsprozess der Skulptur'
        },
        en: {
            'Волна': 'Wave',
            'Волна•': 'Wave•',
            'История': 'Story',
            'Галерея': 'Gallery',
            'Уникальность': 'Uniqueness',
            'Цель': 'Goal',
            'Об авторе': 'About',
            'Поддержать': 'Support',
            'Эксклюзивный Арт-Объект': 'Exclusive Art Object',
            'Волна, рожденная из тысяч спичек': 'A wave born from thousands of matches',
            'Необычное произведение искусства, созданное вручную с терпением, вниманием к деталям и верой в будущее.': 'An unusual artwork made by hand with patience, attention to detail, and belief in the future.',
            'Эта волна — больше, чем декоративный объект. Она стала результатом сотен часов кропотливой работы. Приобретая её, вы не просто становитесь владельцем уникального арт-объекта — вы помогаете автору продолжить обучение в Германии и развивать свой творческий путь.': 'This wave is more than a decorative object. It is the result of hundreds of hours of meticulous work. By acquiring it, you do not just become the owner of a unique artwork; you help the artist continue her studies in Germany and grow her creative path.',
            'Поддержать проект': 'Support the project',
            'Смотреть детали': 'View details',
            'История этой волны': 'The story of this wave',
            'Путь от простой спички до сложного художественного образа, вдохновленного силой океана': 'The path from a simple match to a complex artistic form inspired by the power of the ocean',
            'Терпение как творческий манифест': 'Patience as a creative manifesto',
            'Каждая спичка была размещена вручную. Без промышленного производства, без автоматизации, только идея, терпение и желание создать что-то уникальное.': 'Every match was placed by hand. No industrial production, no automation, only an idea, patience, and the desire to create something unique.',
            'Эта работа символизирует движение вперед, преодоление препятствий и стремление к новым горизонтам. Динамичный изгиб застывшего дерева показывает силу, преодолевающую силу гравитации.': 'This work symbolizes moving forward, overcoming obstacles, and reaching for new horizons. The dynamic curve of frozen wood shows a force overcoming gravity.',
            'Сегодня эта скульптура продается с особой целью — помочь автору оплатить обучение в Германии и получить новые знания для развития своего мастерства.': 'Today this sculpture is offered with a special purpose: to help the artist pay for her studies in Germany and gain new knowledge to develop her craft.',
            'Принять участие': 'Take part',
            'Июль 2024': 'July 2024',
            'Идея и Проектирование': 'Idea and design',
            'Поиск вдохновения в океанских течениях. Проектирование каркаса и расчет количества элементов (более 15,000 спичек).': 'Searching for inspiration in ocean currents. Designing the frame and calculating the number of elements (more than 15,000 matches).',
            'Сентябрь 2024': 'September 2024',
            'Начало Создания': 'Beginning of creation',
            'Укладка первых слоев. Процесс требовал ювелирной точности: каждый шов выравнивался вручную, чтобы добиться плавного изгиба.': 'Laying the first layers. The process required jewel-like precision: every seam was aligned by hand to achieve a smooth curve.',
            'Март 2025': 'March 2025',
            'Завершение и Покраска': 'Completion and painting',
            'Скульптура обретает законченный вид. Покрытие специальным акрилом бирюзово-синего оттенка и защитными слоями лака.': 'The sculpture takes its final form, coated with special turquoise-blue acrylic and protective layers of lacquer.',
            'Сентябрь 2026': 'September 2026',
            'Обучение в Германии': 'Studies in Germany',
            'Целевой этап. Поступление на факультет промышленного дизайна и архитектуры для масштабирования навыков автора.': 'The target stage: entering industrial design and architecture studies to expand the artist’s skills.',
            'Рассмотрите скульптуру со всех ракурсов и прочувствуйте детали ручной работы': 'Explore the sculpture from every angle and feel the details of the handmade work',
            'Все': 'All',
            'Общий вид': 'General view',
            'Детали конструкции': 'Construction details',
            'Вид сбоку': 'Side view',
            'Процесс создания': 'Making process',
            'Скульптура «Волна»': '“Wave” sculpture',
            'Гребень волны': 'Wave crest',
            'Профиль изгиба': 'Curve profile',
            'В мастерской': 'In the workshop',
            'Почему эта работа уникальна': 'Why this work is unique',
            'Свойства и ценности, делающие «Волну» неповторимым произведением искусства': 'The qualities and values that make “Wave” a one-of-a-kind artwork',
            'Полностью ручная работа': 'Fully handmade',
            'Сотни часов кропотливого труда. Каждая спичка отобрана вручную, обрезана и встроена в общую форму.': 'Hundreds of hours of meticulous work. Every match was selected by hand, trimmed, and built into the overall form.',
            'Единственный экземпляр': 'One-of-a-kind piece',
            'Повторение невозможно. Волна создана спонтанным движением руки мастера без 3D-принтеров и шаблонов.': 'It cannot be repeated. The wave was created through the artist’s spontaneous hand movement, without 3D printers or templates.',
            'Натуральный материал': 'Natural material',
            'Создано из обычных спичек, превращенных в экологичное и эстетичное произведение искусства.': 'Made from ordinary matches transformed into an ecological and aesthetic work of art.',
            'История и смысл': 'Story and meaning',
            'Каждая покупка поддерживает реальную образовательную цель автора, становясь вкладом в его будущее.': 'Every purchase supports the artist’s real educational goal and becomes an investment in her future.',
            'Иногда искусство — это не только объект, который мы покупаем.': 'Sometimes art is not only an object we buy.',
            'Иногда это история человека, в которую мы решаем поверить.': 'Sometimes it is a person’s story we choose to believe in.',
            'Елизавета (@elizykoo)': 'Elizaveta (@elizykoo)',
            'Автор скульптуры «Волна»': 'Artist behind the “Wave” sculpture',
            'Цель проекта': 'Project goal',
            'Финансовая открытость и путь к получению европейского образования': 'Financial transparency and the path toward a European education',
            'Обучение автора в Германии': 'The artist’s studies in Germany',
            'Цель сбора средств — оплата семестровых взносов, учебных материалов, а также формирование обязательного блокированного счета (Sperrkonto) для получения студенческой визы в Германии.': 'The fundraising goal covers semester fees, study materials, and the required blocked account (Sperrkonto) for a student visa in Germany.',
            'Елизавета была принята на программу промышленного дизайна в престижный немецкий университет. Эта поездка — её шанс научиться сочетать традиционное деревянное ремесло с современными технологиями проектирования.': 'Elizaveta has been accepted into an industrial design program at a respected German university. This journey is her chance to combine traditional woodcraft with modern design technologies.',
            'Вы можете приобрести саму скульптуру целиком (она достанется крупнейшему меценату) или сделать комфортный взнос, поддержав талантливого автора на его старте.': 'You can acquire the full sculpture (it will go to the largest patron) or make a comfortable contribution to support a talented artist at the start of her journey.',
            'Собрано на образование': 'Raised for education',
            'Достигнуто': 'Reached',
            'Осталось собрать': 'Left to raise',
            'Дней осталось': 'Days left',
            'Патронов': 'Patrons',
            'Краудфандинг по модели «Все или ничего». Цель должна быть достигнута до 10 июля 2026.': 'All-or-nothing crowdfunding. The goal must be reached by July 10, 2026.',
            'Поддержать автора': 'Support the artist',
            'Если эта работа вдохновила вас, вы можете приобрести её или внести добровольный вклад для поддержки обучения автора': 'If this work inspires you, you can acquire it or make a voluntary contribution to support the artist’s education',
            'Поддержка': 'Support',
            'Цифровая благодарность от автора и регулярные отчеты о его обучении в Германии.': 'A digital thank-you from the artist and regular updates about her studies in Germany.',
            'Вклад в обучение': 'Education contribution',
            'Открытка с автографом автора и эксклюзивная фотография скульптуры в высоком качестве.': 'A signed postcard from the artist and an exclusive high-resolution photo of the sculpture.',
            'Коллекционер': 'Collector',
            'Сертификат мецената, небольшая деревянная миниатюра-талисман и упоминание вашего имени на подставке скульптуры.': 'A patron certificate, a small wooden talisman miniature, and your name mentioned on the sculpture base.',
            'Главный меценат': 'Lead patron',
            'Главная награда: оригинальный чертеж проекта, гравировка имени на скульптуре и личная онлайн-встреча с автором.': 'The main reward: original project drawing, name engraving on the sculpture, and a personal online meeting with the artist.',
            'Или укажите свою сумму вклада': 'Or enter your own contribution amount',
            'Другая сумма': 'Other amount',
            'Поддержать через Wise': 'Support via Wise',
            'Безопасный платеж через Wise API': 'Secure payment via Wise API',
            'Прямая поддержка автора': 'Direct support for the artist',
            'ЕЛИЗАВЕТА': 'ELIZAVETA',
            'Создатель': 'Creator',
            'Елизавета': 'Elizaveta',
            'Скульптор, дизайнер, мечтатель •': 'Sculptor, designer, dreamer •',
            'Я занимаюсь деревообработкой и масштабным моделированием с самого детства. Для меня дерево — это живой материал, способный передавать энергию и движение. Идея создать динамическую скульптуру волны из такого статичного и мелкого материала, как спички, родилась как вызов самой себе.': 'I have worked with wood and large-scale modeling since childhood. To me, wood is a living material capable of carrying energy and movement. The idea of creating a dynamic wave sculpture from such a static, tiny material as matches was born as a challenge to myself.',
            'Каждая деталь была обработана наждачной бумагой и подогнана по миллиметру. Спичка за спичкой, слой за слоем — так создавалась эта работа на протяжении полутора лет.': 'Every detail was sanded and fitted down to the millimeter. Match by match, layer by layer, this work was created over a year and a half.',
            '«Каждая спичка в этой волне — это шаг к моей мечте. Напоминание о том, что даже самые грандиозные цели складываются из крошечных, терпеливых шагов».': '“Every match in this wave is a step toward my dream. A reminder that even the greatest goals are built from tiny, patient steps.”',
            'Поступление в Германию — это возможность выйти на международный уровень, освоить современные экологичные методы архитектуры и дизайна, чтобы продолжить создавать объекты, меняющие пространство вокруг нас.': 'Studying in Germany is a chance to reach an international level, learn modern sustainable methods of architecture and design, and continue creating objects that transform the space around us.',
            'Все средства направляются на образовательные расходы автора. Гарантия прозрачности.': 'All funds go toward the artist’s educational expenses. Transparency guaranteed.',
            'Ответы на популярные вопросы о создании скульптуры, доставке и поддержке': 'Answers to common questions about the sculpture, delivery, and support',
            'Как создавалась работа?': 'How was the work created?',
            'Работа создавалась полностью вручную в мастерской автора. На жесткий деревянный каркас-основу наносилась полимерная основа, после чего каждая спичка обрезалась, шлифовалась и приклеивалась отдельно с помощью высокопрочного столярного клея. Затем конструкция покрывалась водоотталкивающим грунтом, окрашивалась акрилом и лакировалась.': 'The work was created entirely by hand in the artist’s workshop. A polymer base was applied to a rigid wooden frame; then each match was cut, sanded, and glued individually with strong wood glue. Finally, the structure was primed, painted with acrylic, and lacquered.',
            'Сколько времени заняло создание?': 'How long did it take to create?',
            'В общей сложности на проектирование, сборку, просушку слоев и финишную отделку ушло более 18 месяцев. Было использовано около 15,000 спичек. Работа требовала высокой концентрации, поэтому автор мог уделять ей не более 2-3 часов в день.': 'In total, design, assembly, layer drying, and finishing took more than 18 months. Around 15,000 matches were used. The work required intense concentration, so the artist could devote only 2-3 hours a day to it.',
            'Можно ли доставить изделие в другую страну?': 'Can the piece be shipped internationally?',
            'Да, скульптура может быть надежно упакована в деревянный защитный бокс-кейс с амортизирующим ложементом и отправлена в любую точку мира международными курьерскими службами (DHL, FedEx). Стоимость доставки рассчитывается индивидуально и будет полностью покрыта из общих сборов проекта.': 'Yes, the sculpture can be securely packed in a protective wooden case with cushioning and shipped worldwide through international courier services (DHL, FedEx). Delivery cost is calculated individually and will be covered from the project’s total funds.',
            'Как используются собранные средства?': 'How will the collected funds be used?',
            'Все средства (за вычетом комиссий платежных систем) будут перечислены на блокированный счет автора (Sperrkonto), необходимый для подтверждения финансовой состоятельности в консульстве Германии. Средства пойдут на оплату университетского сбора (Semesterbeitrag), медицинской страховки и аренду жилья в студенческом кампусе.': 'All funds, minus payment processing fees, will be transferred to the artist’s blocked account (Sperrkonto), required to prove financial stability at the German consulate. The funds will cover the university semester fee, health insurance, and student housing.',
            'Как связаться с автором?': 'How can I contact the artist?',
            'Вы можете отправить личное сообщение автору через форму или написать напрямую в Telegram/Email (контактные данные будут доступны в письме-подтверждении после совершения любой поддержки). Автор всегда рад ответить на вопросы коллекционеров и обсудить детали.': 'You can send the artist a private message through the form or write directly via Telegram/E-mail (contact details will be available in the confirmation email after any contribution). The artist is always happy to answer collectors’ questions and discuss details.',
            'Станьте частью этой истории': 'Become part of this story',
            'Приобретая эту работу или поддерживая проект, вы помогаете таланту развиваться и превращаете мечту об обучении в реальность.': 'By acquiring this work or supporting the project, you help talent grow and turn the dream of studying into reality.',
            '© 2026 Елизавета (@elizykoo). Все права защищены. Эксклюзивный арт-проект краудфандинга.': '© 2026 Elizaveta (@elizykoo). All rights reserved. Exclusive crowdfunding art project.',
            'Перевод в поддержку проекта': 'Transfer in support of the project',
            'Вы собираетесь перевести': 'You are about to transfer',
            'Ваше имя (для благодарностей)': 'Your name (for thanks)',
            'Иван Иванов': 'John Smith',
            'Ваш Email': 'Your email',
            'Оплатить через Wise Secure': 'Pay with Wise Secure',
            'Установление защищенного соединения...': 'Establishing secure connection...',
            'Пожалуйста, не закрывайте это окно.': 'Please do not close this window.',
            'Спасибо за поддержку!': 'Thank you for your support!',
            'Ваш вклад успешно отправлен. Спасибо, что помогаете автору в достижении его мечты.': 'Your contribution has been sent successfully. Thank you for helping the artist reach her dream.',
            'Вернуться на сайт': 'Return to site',
            'Минимальный размер поддержки составляет €5. Пожалуйста, укажите подходящую сумму.': 'The minimum support amount is €5. Please enter a suitable amount.',
            'Ошибка сервера': 'Server error',
            'Ошибка': 'Error',
            'Пожалуйста, попробуйте ещё раз.': 'Please try again.',
            'Волна — Уникальная Скульптура из Спичек | Арт-Проект': 'Wave - Unique Matchstick Sculpture | Art Project',
            'Уникальная скульптура «Волна», полностью созданная вручную из 15,000 спичек. Поддержите проект, станьте владельцем шедевра и помогите автору оплатить обучение в Германии.': 'A unique “Wave” sculpture, fully handmade from 15,000 matches. Support the project, become the owner of a masterpiece, and help the artist pay for her studies in Germany.',
            'Волна — Уникальная Скульптура из Спичек': 'Wave - Unique Matchstick Sculpture',
            'Эксклюзивный арт-объект ручной работы. Сбор средств на оплату обучения автора в Германии.': 'Exclusive handmade art object. Fundraising for the artist’s studies in Germany.',
            'Скульптура Волна из спичек': 'Wave sculpture made of matches',
            'Общий вид скульптуры Волна': 'General view of the Wave sculpture',
            'Крупный план гребня волны из спичек': 'Close-up of the matchstick wave crest',
            'Вид сбоку скульптуры Волна': 'Side view of the Wave sculpture',
            'Процесс создания скульптуры': 'Sculpture creation process'
        }
    };

    const languageLabels = {
        ru: 'ru-RU',
        de: 'de-DE',
        en: 'en-US'
    };
    const textNodeOriginals = new WeakMap();
    const attrOriginals = new WeakMap();
    let currentLanguage = localStorage.getItem('volnaLanguage') || 'ru';
    if (!languageLabels[currentLanguage]) currentLanguage = 'ru';

    function normalizeText(value) {
        return value.replace(/\s+/g, ' ').trim();
    }

    function translateValue(original, lang) {
        if (lang === 'ru') return original;
        return translations[lang]?.[normalizeText(original)] || original;
    }

    function t(original) {
        return translateValue(original, currentLanguage);
    }

    function translatePage(lang) {
        currentLanguage = lang;
        localStorage.setItem('volnaLanguage', lang);
        document.documentElement.lang = lang;

        document.querySelectorAll('.language-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.lang === lang);
        });

        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
            acceptNode(node) {
                const parentTag = node.parentElement?.tagName;
                if (parentTag === 'SCRIPT' || parentTag === 'STYLE') {
                    return NodeFilter.FILTER_REJECT;
                }
                return NodeFilter.FILTER_ACCEPT;
            }
        });
        const textNodes = [];
        while (walker.nextNode()) textNodes.push(walker.currentNode);

        textNodes.forEach(node => {
            const original = textNodeOriginals.get(node) || normalizeText(node.nodeValue);
            if (!original) return;
            textNodeOriginals.set(node, original);
            const leading = node.nodeValue.match(/^\s*/)?.[0] || '';
            const trailing = node.nodeValue.match(/\s*$/)?.[0] || '';
            node.nodeValue = `${leading}${translateValue(original, lang)}${trailing}`;
        });

        document.querySelectorAll('[placeholder], [alt], [title], meta[name="description"], meta[property="og:title"], meta[property="og:description"]').forEach(el => {
            ['placeholder', 'alt', 'title', 'content'].forEach(attr => {
                if (!el.hasAttribute(attr)) return;
                let originals = attrOriginals.get(el);
                if (!originals) {
                    originals = {};
                    attrOriginals.set(el, originals);
                }
                if (!originals[attr]) originals[attr] = el.getAttribute(attr);
                el.setAttribute(attr, translateValue(originals[attr], lang));
            });
        });

        const titleOriginal = document.titleOriginal || document.title;
        document.titleOriginal = titleOriginal;
        document.title = translateValue(titleOriginal, lang);

        document.querySelectorAll('.faq-item.active .faq-answer').forEach(answer => {
            answer.style.maxHeight = answer.scrollHeight + 'px';
        });
    }

    document.querySelectorAll('.language-btn').forEach(btn => {
        btn.addEventListener('click', () => translatePage(btn.dataset.lang));
    });

    translatePage(currentLanguage);

    /* ==========================================================================
       1. STICKY HEADER EFFECT
       ========================================================================== */
    const header = document.getElementById('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('header-scrolled');
        } else {
            header.classList.remove('header-scrolled');
        }
    });

    /* ==========================================================================
       2. SCROLL REVEAL (Intersection Observer)
       ========================================================================== */
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Stop observing once revealed
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    /* ==========================================================================
       3. FUNDING PROJECT PROGRESS STATS — LOADED FROM BACKEND API
       ========================================================================== */
    let fundingGoal   = 15000;
    let fundingRaised = 11450;
    let patronsCount  = 89;

    const raisedAmountEl   = document.getElementById('raised-amount');
    const remainingAmountEl = document.getElementById('remaining-amount');
    const progressPercentEl = document.getElementById('progress-percent');
    const patronsCountEl    = document.getElementById('patrons-count');
    const progressBar       = document.getElementById('progress-bar');
    const fundingCard       = document.querySelector('.funding-card');

    let statsAnimated    = false;
    let statsObserved    = false;  // whether funding card is in view yet

    // ── Animate counter from initialStart → targetRaised ──────────────────────
    function animateStats(targetRaised, initialStart = 0) {
        // Only guard the scroll-triggered first load; re-runs after donations are fine
        if (statsAnimated && initialStart === 0) return;
        statsAnimated = true;

        const duration  = 2000;
        const startTime = performance.now();
        const startRaised      = initialStart;
        const targetPercent    = Math.min(Math.round((targetRaised / fundingGoal) * 100), 100);
        const targetRemaining  = Math.max(fundingGoal - targetRaised, 0);

        function update(currentTime) {
            const elapsed  = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const ease     = progress * (2 - progress); // easeOutQuad

            const cur         = Math.round(startRaised + (targetRaised - startRaised) * ease);
            const curPercent  = Math.round((cur / fundingGoal) * 100);
            const curRemaining = Math.max(fundingGoal - cur, 0);

            const locale = languageLabels[currentLanguage] || 'ru-RU';
            raisedAmountEl.innerHTML    = `€${cur.toLocaleString(locale)} <span>/ €${fundingGoal.toLocaleString(locale)}</span>`;
            remainingAmountEl.textContent = `€${curRemaining.toLocaleString(locale)}`;
            progressPercentEl.textContent = `${curPercent}%`;
            progressBar.style.width       = `${curPercent}%`;

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                raisedAmountEl.innerHTML    = `€${targetRaised.toLocaleString(locale)} <span>/ €${fundingGoal.toLocaleString(locale)}</span>`;
                remainingAmountEl.textContent = `€${targetRemaining.toLocaleString(locale)}`;
                progressPercentEl.textContent = `${targetPercent}%`;
                progressBar.style.width       = `${targetPercent}%`;
            }
        }
        requestAnimationFrame(update);
    }

    // ── Fetch live stats from Express backend on page load ────────────────────
    async function loadStats() {
        try {
            const res  = await fetch('/api/stats');
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const data = await res.json();

            fundingGoal   = data.fundingGoal;
            fundingRaised = data.fundingRaised;
            patronsCount  = data.patronsCount;

            // Update patrons counter immediately (no animation needed)
            if (patronsCountEl) patronsCountEl.textContent = patronsCount;

            // If the funding card is already visible, animate now
            if (statsObserved) animateStats(fundingRaised);
        } catch (err) {
            console.warn('⚠️ Could not reach /api/stats. Using defaults.', err.message);
            // Fall back to hardcoded defaults already set above
            if (statsObserved) animateStats(fundingRaised);
        }
    }

    // ── Trigger animation when funding card scrolls into view ─────────────────
    const fundingObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !statsAnimated) {
                statsObserved = true;
                animateStats(fundingRaised);
            }
        });
    }, { threshold: 0.2 });

    if (fundingCard) fundingObserver.observe(fundingCard);

    // Kick off API load immediately
    loadStats();

    /* ==========================================================================
       4. INTERACTIVE GALLERY & LIGHTBOX
       ========================================================================== */
    const filterButtons = document.querySelectorAll('.gallery-filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');
    
    let activeItems = Array.from(galleryItems); // Items matching current filter
    let currentImageIndex = 0;

    // Filter Logic
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active classes
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');
            activeItems = [];

            galleryItems.forEach(item => {
                const category = item.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue) {
                    item.style.display = 'block';
                    // Trigger reflow for animation
                    item.offsetHeight; 
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1)';
                    activeItems.push(item);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // Lightbox open
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            currentImageIndex = activeItems.indexOf(item);
            if (currentImageIndex === -1) currentImageIndex = 0;
            openLightbox();
        });
    });

    function openLightbox() {
        const item = activeItems[currentImageIndex];
        const src = item.getAttribute('data-src');
        const caption = item.querySelector('.gallery-item-title').textContent;
        const category = item.querySelector('.gallery-item-category').textContent;

        lightboxImg.src = src;
        lightboxCaption.innerHTML = `${caption} <span>— ${category}</span>`;
        
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden'; // Lock scroll
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = ''; // Unlock scroll
        setTimeout(() => {
            lightboxImg.src = '';
            lightboxCaption.textContent = '';
        }, 300);
    }

    function showNextImage() {
        if (activeItems.length <= 1) return;
        currentImageIndex = (currentImageIndex + 1) % activeItems.length;
        openLightbox();
    }

    function showPrevImage() {
        if (activeItems.length <= 1) return;
        currentImageIndex = (currentImageIndex - 1 + activeItems.length) % activeItems.length;
        openLightbox();
    }

    // Lightbox Events
    lightboxClose.addEventListener('click', closeLightbox);
    lightboxNext.addEventListener('click', showNextImage);
    lightboxPrev.addEventListener('click', showPrevImage);

    // Close on click outside image
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Keyboard bindings for Lightbox
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') showNextImage();
        if (e.key === 'ArrowLeft') showPrevImage();
    });

    /* ==========================================================================
       5. DONATION / SUPPORT WIDGET (Tiers & Custom Input)
       ========================================================================== */
    const tierCards = document.querySelectorAll('.tier-card');
    const customAmountInput = document.getElementById('custom-amount');
    const wisePayButton = document.getElementById('wise-pay-button');
    let selectedAmount = 50; // Initial value from the selected tier

    // Tier Card click handler
    tierCards.forEach(card => {
        card.addEventListener('click', () => {
            tierCards.forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');
            
            selectedAmount = parseInt(card.getAttribute('data-amount'), 10);
            customAmountInput.value = ''; // Reset custom input when card selected
        });
    });

    // Custom Amount input handler
    customAmountInput.addEventListener('input', () => {
        // Deselect all preset tier cards
        tierCards.forEach(c => c.classList.remove('selected'));
        
        const parsedVal = parseInt(customAmountInput.value, 10);
        if (!isNaN(parsedVal) && parsedVal > 0) {
            selectedAmount = parsedVal;
        } else {
            selectedAmount = 0; // Invalid
        }
    });

    /* ==========================================================================
       6. WISE CHECKOUT — POSTS TO BACKEND /api/donate
       ========================================================================== */
    const wiseSimModal      = document.getElementById('wise-sim-modal');
    const wiseSimClose      = document.getElementById('wise-sim-close');
    const wiseAmountDisplay = document.getElementById('wise-amount-display');
    const wisePaymentForm   = document.getElementById('wise-payment-form');

    const formContainer        = document.getElementById('wise-form-container');
    const loadingContainer     = document.getElementById('wise-loading-container');
    const successContainer     = document.getElementById('wise-success-container');
    const successThanksMessage = document.getElementById('success-thanks-message');
    const successDoneBtn       = document.getElementById('success-done-btn');

    // ── Open the modal ─────────────────────────────────────────────────────────
    wisePayButton.addEventListener('click', () => {
        if (selectedAmount < 5) {
            alert(t('Минимальный размер поддержки составляет €5. Пожалуйста, укажите подходящую сумму.'));
            customAmountInput.focus();
            return;
        }
        wiseAmountDisplay.textContent = `€${selectedAmount}`;
        formContainer.style.display    = 'block';
        loadingContainer.style.display = 'none';
        successContainer.style.display = 'none';
        wiseSimModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });

    // ── Close modal ────────────────────────────────────────────────────────────
    function closeWiseModal() {
        wiseSimModal.classList.remove('active');
        document.body.style.overflow = '';
        wisePaymentForm.reset();
    }
    wiseSimClose.addEventListener('click', closeWiseModal);
    wiseSimModal.addEventListener('click', (e) => {
        if (e.target === wiseSimModal) closeWiseModal();
    });

    function escapeHtml(value) {
        return value.replace(/[&<>"']/g, char => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;'
        }[char]));
    }

    function buildSuccessMessage(senderName, senderEmail, amount) {
        const safeName = escapeHtml(senderName);
        const safeEmail = escapeHtml(senderEmail);

        if (currentLanguage === 'de') {
            return `Liebe/r <strong>${safeName}</strong>, Ihr Beitrag von ` +
                `<strong>€${amount}</strong> wurde erfolgreich gespeichert! <br><br>` +
                `Eine Bestatigung wurde an <strong>${safeEmail}</strong> gesendet. ` +
                `Danke, dass Sie an den Traum der Autorin glauben!`;
        }

        if (currentLanguage === 'en') {
            return `Dear <strong>${safeName}</strong>, your contribution of ` +
                `<strong>€${amount}</strong> has been saved successfully! <br><br>` +
                `A confirmation has been sent to <strong>${safeEmail}</strong>. ` +
                `Thank you for believing in the artist's dream!`;
        }

        return `Дорогая <strong>${safeName}</strong>, ваш вклад в размере ` +
            `<strong>€${amount}</strong> успешно сохранён! <br><br>` +
            `Подтверждение отправлено на <strong>${safeEmail}</strong>. ` +
            `Спасибо, что поверили в мечту автора!`;
    }

    // ── Form submit: POST to /api/donate ───────────────────────────────────────
    wisePaymentForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const senderName  = document.getElementById('wise-sender-name').value.trim();
        const senderEmail = document.getElementById('wise-sender-email').value.trim();
        if (!senderName || !senderEmail) return;

        // Show spinner
        formContainer.style.display    = 'none';
        loadingContainer.style.display = 'flex';

        try {
            // ── Call backend ──────────────────────────────────────────────────
            const res = await fetch('/api/donate', {
                method:  'POST',
                headers: { 'Content-Type': 'application/json' },
                body:    JSON.stringify({
                    amount: selectedAmount,
                    name:   senderName,
                    email:  senderEmail
                })
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || t('Ошибка сервера'));
            }

            // ── Update in-memory state from server response ────────────────────
            const oldRaised = fundingRaised;
            fundingGoal    = data.fundingGoal;
            fundingRaised  = data.fundingRaised;
            patronsCount   = data.patronsCount;

            // ── Show success state ─────────────────────────────────────────────
            loadingContainer.style.display = 'none';
            successContainer.style.display = 'block';
            successThanksMessage.innerHTML = buildSuccessMessage(senderName, senderEmail, selectedAmount);

            // ── Animate counters from old → new value ──────────────────────────
            if (patronsCountEl) patronsCountEl.textContent = patronsCount;
            statsAnimated = false; // allow re-animation
            animateStats(fundingRaised, oldRaised);

        } catch (err) {
            console.error('Donate error:', err);
            loadingContainer.style.display = 'none';
            formContainer.style.display    = 'block';
            alert(`${t('Ошибка')}: ${err.message}. ${t('Пожалуйста, попробуйте ещё раз.')}`);
        }
    });

    // ── Return to site after success ───────────────────────────────────────────
    successDoneBtn.addEventListener('click', closeWiseModal);

    /* ==========================================================================
       7. FAQ ACCORDIONS
       ========================================================================== */
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(btn => {
        btn.addEventListener('click', () => {
            const item = btn.parentElement;
            const answer = item.querySelector('.faq-answer');
            const isActive = item.classList.contains('active');

            // Close all other accordions first for accordion exclusivity
            document.querySelectorAll('.faq-item').forEach(otherItem => {
                otherItem.classList.remove('active');
                otherItem.querySelector('.faq-answer').style.maxHeight = '0px';
            });

            if (!isActive) {
                item.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + 'px';
            } else {
                item.classList.remove('active');
                answer.style.maxHeight = '0px';
            }
        });
    });

});
