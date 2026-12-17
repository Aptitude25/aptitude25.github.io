/* Tap-to-read term cards, shared by Aptitude Daily and Itihasam. Phase 1: freedom struggle.
   Row: [wiki title, English match, Telugu stems, EN[name,when & where,who,cause,how,result,exam point], TE[same]] */
(function(){
if(window.__gloss)return;window.__gloss=1;
const D=[
["Regulating Act 1773","Regulating Act","రెగ్యులేటింగ్ చట్ట",
["Regulating Act, 1773","1773 · British Parliament","PM Lord North; Warren Hastings","Company's debts, misrule and corruption in Bengal after the Diwani.","Parliament took its first control over the Company's Indian administration. Bengal's Governor became Governor-General with a council of four.","Supreme Court set up at Calcutta (1774); Bombay and Madras placed under Bengal.","First Governor-General of Bengal: Warren Hastings. First Chief Justice: Elijah Impey."],
["రెగ్యులేటింగ్ చట్టం, 1773","1773 · బ్రిటిష్ పార్లమెంట్","ప్రధాని లార్డ్ నార్త్; వారన్ హేస్టింగ్స్","దివానీ తర్వాత బెంగాల్‌లో కంపెనీ అప్పులు, దుష్పరిపాలన, అవినీతి.","కంపెనీ పాలనపై పార్లమెంట్ తొలి నియంత్రణ. బెంగాల్ గవర్నర్ నలుగురు సభ్యుల మండలితో గవర్నర్ జనరల్ అయ్యాడు.","కలకత్తాలో సుప్రీంకోర్టు (1774); బొంబాయి, మద్రాసు బెంగాల్ కిందికి.","బెంగాల్ తొలి గవర్నర్ జనరల్: వారన్ హేస్టింగ్స్. తొలి ప్రధాన న్యాయమూర్తి: ఎలిజా ఇంపే."]],
["Pitt's India Act","Pitt['’]s India Act","పిట్స్ ఇండియా",
["Pitt's India Act, 1784","1784 · British Parliament","PM William Pitt the Younger","Defects of the Regulating Act.","Board of Control handled political affairs; Court of Directors kept commercial affairs.","Dual control that lasted till 1858.","Company lands were first called British possessions in India."],
["పిట్స్ ఇండియా చట్టం, 1784","1784 · బ్రిటిష్ పార్లమెంట్","ప్రధాని విలియం పిట్","రెగ్యులేటింగ్ చట్టంలోని లోపాలు.","రాజకీయ వ్యవహారాలు బోర్డ్ ఆఫ్ కంట్రోల్‌కు; వాణిజ్యం కోర్ట్ ఆఫ్ డైరెక్టర్స్‌కు.","1858 వరకు ద్వంద్వ నియంత్రణ.","కంపెనీ ప్రాంతాలను తొలిసారి భారత్‌లో బ్రిటిష్ ఆస్తులుగా పేర్కొంది."]],
["Permanent Settlement","Permanent Settlement","శాశ్వత శిస్తు|శాశ్వత భూమిశిస్తు",
["Permanent Settlement","1793 · Bengal, Bihar, Odisha","Lord Cornwallis; John Shore","The Company wanted a fixed, sure land revenue.","Zamindars were made owners of land and had to pay a fixed sum on a set date (Sunset Law).","Peasants became tenants and suffered; many zamindars lost estates for default.","State share 10/11, zamindar 1/11."],
["శాశ్వత శిస్తు విధానం","1793 · బెంగాల్, బీహార్, ఒడిశా","లార్డ్ కారన్‌వాలిస్; జాన్ షోర్","కంపెనీకి స్థిరమైన, ఖచ్చితమైన భూమిశిస్తు అవసరం.","జమీందార్లు భూ యజమానులయ్యారు; నిర్ణీత తేదీలోగా స్థిర శిస్తు కట్టాలి (సూర్యాస్తమయ చట్టం).","రైతులు కౌలుదారులై నష్టపోయారు; బకాయిలతో చాలా జమీందారీలు పోయాయి.","ప్రభుత్వ వాటా 10/11, జమీందారు 1/11."]],
["Subsidiary alliance","Subsidiary Alliance","సైన్య సహకార",
["Subsidiary Alliance","From 1798 · Indian states","Lord Wellesley","To expand British power and keep the French out without direct war.","A ruler kept British troops at his own cost, took a Resident, and gave up independent foreign relations.","States lost sovereignty and often territory.","First to join: Nizam of Hyderabad (1798). The Ceded Districts (Rayalaseema) went to the British in 1800."],
["సైన్య సహకార పద్ధతి","1798 నుంచి · స్వదేశీ సంస్థానాలు","లార్డ్ వెల్లస్లీ","యుద్ధం లేకుండా బ్రిటిష్ అధికారం విస్తరణ, ఫ్రెంచ్ వారిని దూరంగా ఉంచడం.","రాజు తన ఖర్చుతో బ్రిటిష్ సైన్యాన్ని పోషించాలి, రెసిడెంట్‌ను అంగీకరించాలి, విదేశాంగ స్వేచ్ఛ వదులుకోవాలి.","సంస్థానాలు సార్వభౌమత్వం, భూభాగం కోల్పోయాయి.","మొదట చేరినది హైదరాబాద్ నిజాం (1798). 1800లో దత్త మండలాలు (రాయలసీమ) బ్రిటిష్ వారికి."]],
["Charter Act 1833","Charter Act(?: of)?,? 1833","1833 చార్టర్",
["Charter Act, 1833","1833 · British Parliament","Lord William Bentinck","Pressure for free trade and a central government.","The Company's trade ended; it became only an administrative body.","Governor-General of Bengal became Governor-General of India; a Law Member (Macaulay) was added.","First Governor-General of India: Bentinck."],
["1833 చార్టర్ చట్టం","1833 · బ్రిటిష్ పార్లమెంట్","లార్డ్ విలియం బెంటింక్","స్వేచ్ఛా వాణిజ్యం, కేంద్రీకృత పాలన కోసం ఒత్తిడి.","కంపెనీ వాణిజ్యం ముగిసింది; పరిపాలనా సంస్థగా మాత్రమే మిగిలింది.","భారత గవర్నర్ జనరల్ పదవి ఏర్పడింది; న్యాయ సభ్యుడు (మెకాలే) చేరాడు.","భారత తొలి గవర్నర్ జనరల్: బెంటింక్."]],
["Doctrine of lapse","Doctrine of Lapse","రాజ్యసంక్రమణ",
["Doctrine of Lapse","1848–1856","Lord Dalhousie","To annex states and increase revenue.","A state without a natural heir passed to the British; adopted sons were not recognised.","Satara (1848), Jhansi (1853), Nagpur (1854) annexed; a major cause of 1857.","Awadh was annexed (1856) for misgovernment, not under this doctrine."],
["రాజ్యసంక్రమణ సిద్ధాంతం","1848–1856","లార్డ్ డల్హౌసీ","సంస్థానాల విలీనం, ఆదాయం పెంపు.","సహజ వారసుడు లేని రాజ్యం బ్రిటిష్ పరం; దత్తపుత్రుడికి గుర్తింపు లేదు.","సతారా (1848), ఝాన్సీ (1853), నాగపూర్ (1854) విలీనం; 1857కు ప్రధాన కారణం.","అవధ్ (1856) దుష్పరిపాలన పేరుతో విలీనమైంది, ఈ సిద్ధాంతంతో కాదు."]],
["Indian Rebellion of 1857","Revolt of 1857|1857 Revolt|Sepoy Mutiny","1857 తిరుగుబాటు|సిపాయిల తిరుగుబాటు",
["Revolt of 1857","10 May 1857 · began at Meerut","Mangal Pandey, Bahadur Shah II, Rani Lakshmibai, Nana Saheb, Tantia Tope","Greased cartridges (immediate); annexations, heavy revenue, fear for religion.","Sepoys marched to Delhi and declared Bahadur Shah emperor; it spread to Kanpur, Lucknow, Jhansi and Bihar.","Crushed by 1858; Company rule ended.","Governor-General then: Lord Canning."],
["1857 తిరుగుబాటు","1857 మే 10 · మీరట్‌లో ప్రారంభం","మంగళ్ పాండే, బహదూర్ షా II, ఝాన్సీ లక్ష్మీబాయి, నానా సాహెబ్, తాంతియా తోపే","తక్షణ కారణం కొవ్వు పూసిన తూటాలు; విలీనాలు, భారీ శిస్తు, మతంపై భయం.","సిపాయిలు ఢిల్లీ చేరి బహదూర్ షాను చక్రవర్తిగా ప్రకటించారు; కాన్పూర్, లక్నో, ఝాన్సీ, బీహార్‌కు వ్యాపించింది.","1858 నాటికి అణచివేత; కంపెనీ పాలన ముగింపు.","అప్పటి గవర్నర్ జనరల్: లార్డ్ కానింగ్."]],
["Government of India Act 1858","Government of India Act,? (?:of )?1858","1858 భారత ప్రభుత్వ",
["Government of India Act, 1858","1858; Queen's Proclamation at Allahabad, 1 Nov","Queen Victoria; Lord Canning","The Revolt of 1857.","Power passed from the Company to the Crown; a Secretary of State with a 15-member council was created.","Governor-General also became Viceroy.","First Viceroy: Canning."],
["భారత ప్రభుత్వ చట్టం, 1858","1858; నవంబర్ 1న అలహాబాద్‌లో రాణి ప్రకటన","విక్టోరియా రాణి; లార్డ్ కానింగ్","1857 తిరుగుబాటు.","అధికారం కంపెనీ నుంచి రాజరికానికి; 15 మంది మండలితో భారత రాజ్య కార్యదర్శి.","గవర్నర్ జనరల్ వైస్రాయ్ కూడా అయ్యాడు.","తొలి వైస్రాయ్: కానింగ్."]],
["Indian National Congress","Indian National Congress","భారత జాతీయ కాంగ్రెస్",
["Indian National Congress founded","28 December 1885 · Bombay","A.O. Hume; president W.C. Bonnerjee","Growing political awareness and need for an all-India platform.","72 delegates met at Gokuldas Tejpal Sanskrit College.","Became the main body of the freedom struggle.","Viceroy then: Lord Dufferin."],
["భారత జాతీయ కాంగ్రెస్ స్థాపన","1885 డిసెంబర్ 28 · బొంబాయి","ఎ.ఓ. హ్యూమ్; అధ్యక్షుడు డబ్ల్యు.సి. బెనర్జీ","రాజకీయ చైతన్యం, అఖిల భారత వేదిక అవసరం.","గోకుల్‌దాస్ తేజ్‌పాల్ సంస్కృత కళాశాలలో 72 మంది ప్రతినిధులు.","స్వాతంత్ర్యోద్యమ ప్రధాన సంస్థ అయింది.","అప్పటి వైస్రాయ్: లార్డ్ డఫ్రిన్."]],
["Partition of Bengal (1905)","Partition of Bengal","బెంగాల్ విభజన",
["Partition of Bengal","16 October 1905 · Bengal","Lord Curzon","Officially administrative ease; really to divide nationalists and communities.","Bengal was split into East Bengal & Assam and the rest of Bengal.","Swadeshi movement; partition annulled in 1911.","Annulment announced by George V at the Delhi Durbar; capital moved to Delhi."],
["బెంగాల్ విభజన","1905 అక్టోబర్ 16 · బెంగాల్","లార్డ్ కర్జన్","పైకి పరిపాలనా సౌలభ్యం; అసలు జాతీయవాదులను, మతాలను విడదీయడం.","తూర్పు బెంగాల్-అస్సాం, మిగిలిన బెంగాల్‌గా విభజన.","స్వదేశీ ఉద్యమం; 1911లో విభజన రద్దు.","ఢిల్లీ దర్బార్‌లో జార్జ్ V రద్దు ప్రకటన; రాజధాని ఢిల్లీకి."]],
["Swadeshi movement","Swadeshi Movement","స్వదేశీ ఉద్యమ",
["Swadeshi Movement","Began 7 August 1905 · Calcutta Town Hall","Surendranath Banerjee, B.C. Pal, Aurobindo, Tilak","Partition of Bengal.","Boycott of foreign goods, promotion of Indian industry and national education, samitis and Vande Mataram.","Spread across India, including coastal Andhra.","B.C. Pal's 1907 tour stirred Andhra (Vandemataram movement)."],
["స్వదేశీ ఉద్యమం","1905 ఆగస్టు 7 · కలకత్తా టౌన్ హాల్","సురేంద్రనాథ్ బెనర్జీ, బి.సి. పాల్, అరవిందో, తిలక్","బెంగాల్ విభజన.","విదేశీ వస్తు బహిష్కరణ, స్వదేశీ పరిశ్రమలు, జాతీయ విద్య, సమితులు, వందేమాతరం.","ఆంధ్ర తీరంతో సహా దేశమంతా వ్యాపించింది.","1907లో బి.సి. పాల్ పర్యటన ఆంధ్రలో వందేమాతర ఉద్యమాన్ని రగిలించింది."]],
["All-India Muslim League","Muslim League","ముస్లిం లీగ్",
["All-India Muslim League","30 December 1906 · Dhaka","Nawab Salimullah, Aga Khan","To protect Muslim political interests.","Founded after the Simla deputation asked for separate electorates.","Later demanded Pakistan (Lahore Resolution, 1940).","Viceroy then: Lord Minto."],
["అఖిల భారత ముస్లిం లీగ్","1906 డిసెంబర్ 30 · ఢాకా","నవాబ్ సలీముల్లా, ఆగాఖాన్","ముస్లింల రాజకీయ ప్రయోజనాల రక్షణ.","ప్రత్యేక నియోజకవర్గాలు కోరిన సిమ్లా రాయబారం తర్వాత స్థాపన.","తర్వాత పాకిస్థాన్ కోరింది (లాహోర్ తీర్మానం, 1940).","అప్పటి వైస్రాయ్: లార్డ్ మింటో."]],
["Surat Split","Surat Split","సూరత్ చీలిక",
["Surat Split","December 1907 · Surat","Moderates (Gokhale, Pherozeshah Mehta) and Extremists (Tilak, Lajpat Rai, Pal)","Differences over methods, the boycott and the choice of president.","The session broke up in disorder.","Congress split; reunited at Lucknow (1916).","President: Rash Behari Ghosh."],
["సూరత్ చీలిక","1907 డిసెంబర్ · సూరత్","మితవాదులు (గోఖలే, ఫిరోజ్‌షా మెహతా), అతివాదులు (తిలక్, లజపత్ రాయ్, పాల్)","పద్ధతులు, బహిష్కరణ, అధ్యక్ష ఎంపికపై భేదాలు.","సమావేశం గందరగోళంతో భగ్నమైంది.","కాంగ్రెస్ చీలింది; 1916 లక్నోలో ఏకమైంది.","అధ్యక్షుడు: రాస్ బిహారీ ఘోష్."]],
["Indian Councils Act 1909","Morley[–-]Minto Reforms?|Indian Councils Act,? (?:of )?1909","మింటో-మార్లే|మార్లే-మింటో",
["Morley–Minto Reforms","Indian Councils Act, 1909","Secretary of State Morley; Viceroy Minto","To win over Moderates and divide nationalists.","Councils were enlarged; Indians could ask supplementary questions.","Separate electorates for Muslims.","S.P. Sinha was the first Indian in the Viceroy's Executive Council."],
["మింటో-మార్లే సంస్కరణలు","భారత కౌన్సిళ్ల చట్టం, 1909","రాజ్య కార్యదర్శి మార్లే; వైస్రాయ్ మింటో","మితవాదులను ఆకట్టుకోవడం, జాతీయవాదులను విడదీయడం.","శాసన మండళ్ల విస్తరణ; అనుబంధ ప్రశ్నలు అడిగే హక్కు.","ముస్లింలకు ప్రత్యేక నియోజకవర్గాలు.","వైస్రాయ్ కార్యనిర్వాహక మండలిలో తొలి భారతీయుడు ఎస్.పి. సిన్హా."]],
["Lucknow Pact","Lucknow Pact","లక్నో ఒప్పంద",
["Lucknow Pact","December 1916 · Lucknow","Congress and Muslim League; Jinnah, Tilak","War-time politics and a common demand for self-government.","Congress accepted separate electorates; both put a joint reform scheme.","Hindu–Muslim unity; Moderates and Extremists also reunited.","Congress president: Ambica Charan Mazumdar."],
["లక్నో ఒప్పందం","1916 డిసెంబర్ · లక్నో","కాంగ్రెస్, ముస్లిం లీగ్; జిన్నా, తిలక్","యుద్ధకాల రాజకీయాలు, స్వపరిపాలన ఉమ్మడి కోరిక.","ప్రత్యేక నియోజకవర్గాలను కాంగ్రెస్ అంగీకరించింది; ఉమ్మడి సంస్కరణ పథకం.","హిందూ-ముస్లిం ఐక్యత; మితవాద-అతివాదుల కలయిక.","కాంగ్రెస్ అధ్యక్షుడు: అంబికా చరణ్ మజుందార్."]],
["Indian Home Rule movement","Home Rule (?:Movement|League)s?","హోమ్ ?రూల్",
["Home Rule Movement","1916 · India","Tilak (April, Poona); Annie Besant (September, Madras)","A lull in politics and hope from the First World War.","Leagues spread the demand for self-government through papers, meetings and reading rooms.","Led to the August Declaration (1917).","Tilak: 'Swaraj is my birthright'. Madanapalle was an active Andhra centre."],
["హోమ్ రూల్ ఉద్యమం","1916 · భారత్","తిలక్ (ఏప్రిల్, పూనా); అనిబిసెంట్ (సెప్టెంబర్, మద్రాసు)","రాజకీయ స్తబ్దత, మొదటి ప్రపంచ యుద్ధం తెచ్చిన ఆశ.","పత్రికలు, సభలు, పఠనాలయాల ద్వారా స్వపరిపాలన ప్రచారం.","1917 ఆగస్టు ప్రకటనకు దారి.","తిలక్: 'స్వరాజ్యం నా జన్మహక్కు'. ఆంధ్రలో మదనపల్లె ముఖ్య కేంద్రం."]],
["Champaran Satyagraha","Champaran(?: Satyagraha)?","చంపారన్",
["Champaran Satyagraha","1917 · Bihar","Gandhi, invited by Raj Kumar Shukla; Rajendra Prasad","Forced indigo cultivation on 3/20 of land (tinkathia).","Gandhi defied an order to leave and recorded peasants' complaints.","Tinkathia abolished; 25% of illegal dues refunded.","Gandhi's first satyagraha in India."],
["చంపారన్ సత్యాగ్రహం","1917 · బీహార్","రాజ్‌కుమార్ శుక్లా ఆహ్వానంతో గాంధీ; రాజేంద్ర ప్రసాద్","భూమిలో 3/20 వంతు బలవంతపు నీలిమందు సాగు (తీన్‌కథియా).","వెళ్లిపోవాలన్న ఆదేశాన్ని ధిక్కరించి రైతుల ఫిర్యాదులు నమోదు చేశారు.","తీన్‌కథియా రద్దు; 25% సొమ్ము తిరిగి చెల్లింపు.","భారత్‌లో గాంధీ తొలి సత్యాగ్రహం."]],
["Kheda Satyagraha","Kheda Satyagraha","ఖేడా సత్యాగ్రహ",
["Kheda Satyagraha","1918 · Gujarat","Gandhi, Vallabhbhai Patel","Crop failure, yet revenue was demanded.","Peasants pledged not to pay.","Government collected only from those able to pay.","First non-cooperation; Ahmedabad mill strike (1918) saw Gandhi's first hunger strike."],
["ఖేడా సత్యాగ్రహం","1918 · గుజరాత్","గాంధీ, వల్లభాయ్ పటేల్","పంట నష్టమైనా శిస్తు వసూలు.","శిస్తు కట్టబోమని రైతుల ప్రతిజ్ఞ.","కట్టగలవారి నుంచే వసూలుకు ప్రభుత్వ అంగీకారం.","తొలి సహాయ నిరాకరణ; 1918 అహ్మదాబాద్ మిల్లు సమ్మెలో గాంధీ తొలి నిరాహార దీక్ష."]],
["Rowlatt Act","Rowlatt (?:Act|Satyagraha)","రౌలట్",
["Rowlatt Act","March 1919","Justice Sidney Rowlatt's committee; Gandhi","To continue war-time powers against revolutionaries.","Allowed arrest and detention without trial; Gandhi called a hartal on 6 April.","Protests led to Jallianwala Bagh.","Called the Black Act: no appeal, no lawyer."],
["రౌలట్ చట్టం","1919 మార్చి","సిడ్నీ రౌలట్ కమిటీ; గాంధీ","విప్లవకారులపై యుద్ధకాల అధికారాల కొనసాగింపు.","విచారణ లేకుండా నిర్బంధం; ఏప్రిల్ 6న గాంధీ హర్తాళ్ పిలుపు.","నిరసనలు జలియన్‌వాలాబాగ్‌కు దారితీశాయి.","నల్ల చట్టం: అప్పీలు, వకీలు లేవు."]],
["Jallianwala Bagh massacre","Jallianwala(?: Bagh)?(?: massacre)?","జలియన్ ?వాలా",
["Jallianwala Bagh massacre","13 April 1919 (Baisakhi) · Amritsar","General Dyer; Lt Governor Michael O'Dwyer","Arrest of Satyapal and Kitchlew; ban on meetings.","Troops fired without warning on a gathering in an enclosed ground.","Hundreds killed; Hunter Committee inquiry; Tagore gave up his knighthood.","Udham Singh shot O'Dwyer in London (1940)."],
["జలియన్‌వాలాబాగ్ దురంతం","1919 ఏప్రిల్ 13 (బైశాఖి) · అమృత్‌సర్","జనరల్ డయ్యర్; లెఫ్టినెంట్ గవర్నర్ ఓ'డయ్యర్","సత్యపాల్, కిచ్లూ అరెస్టు; సభలపై నిషేధం.","చుట్టూ గోడలున్న మైదానంలోని సభపై హెచ్చరిక లేకుండా కాల్పులు.","వందల మంది మృతి; హంటర్ కమిటీ; ఠాగూర్ నైట్‌హుడ్ త్యాగం.","1940లో లండన్‌లో ఉధమ్ సింగ్ ఓ'డయ్యర్‌ను కాల్చాడు."]],
["Government of India Act 1919","Montagu[–-]Chelmsford Reforms?|Montford Reforms?|Government of India Act,? (?:of )?1919","మాంటేగు|1919 భారత ప్రభుత్వ",
["Montagu–Chelmsford Reforms","Government of India Act, 1919","Montagu; Chelmsford","August Declaration (1917) and war-time demands.","Dyarchy in provinces (reserved and transferred subjects); two Houses at the centre.","Seen as inadequate by Congress.","Dyarchy began in the provinces, not at the centre."],
["మాంటేగు-చెమ్స్‌ఫర్డ్ సంస్కరణలు","భారత ప్రభుత్వ చట్టం, 1919","మాంటేగు; చెమ్స్‌ఫర్డ్","1917 ఆగస్టు ప్రకటన, యుద్ధకాల డిమాండ్లు.","రాష్ట్రాల్లో ద్వంద్వ పాలన (రిజర్వుడు, బదిలీ విషయాలు); కేంద్రంలో ద్విసభ.","సరిపోవని కాంగ్రెస్ భావించింది.","ద్వంద్వ పాలన రాష్ట్రాల్లో, కేంద్రంలో కాదు."]],
["Khilafat Movement","Khilafat(?: Movement)?","ఖిలాఫత్",
["Khilafat Movement","1919–1924","Ali brothers, Maulana Azad, Hasrat Mohani","Harsh treatment of Turkey and the Caliph after the First World War.","Joined with Gandhi's Non-Cooperation for a common fight.","Ended when Turkey abolished the Caliphate (1924).","Gandhi presided over the All India Khilafat Conference (1919)."],
["ఖిలాఫత్ ఉద్యమం","1919–1924","అలీ సోదరులు, మౌలానా ఆజాద్, హస్రత్ మొహానీ","మొదటి ప్రపంచ యుద్ధం తర్వాత టర్కీ, ఖలీఫా పట్ల కఠిన వైఖరి.","గాంధీ సహాయ నిరాకరణతో కలిసి ఉమ్మడి పోరాటం.","1924లో టర్కీ ఖలీఫా పదవి రద్దుతో ముగింపు.","1919 అఖిల భారత ఖిలాఫత్ సభకు గాంధీ అధ్యక్షత."]],
["Non-cooperation movement","Non[- ]?Co[- ]?operation(?: Movement)?","సహాయ నిరాకరణ",
["Non-Cooperation Movement","1920–1922","Gandhi; approved at Calcutta and Nagpur sessions (1920)","Punjab wrongs, Khilafat and weak 1919 reforms.","Boycott of schools, courts, councils and foreign cloth; khadi and national schools.","Withdrawn in February 1922 after Chauri Chaura.","In Andhra: Chirala–Perala, Palnadu forest satyagraha, Pedanandipadu no-tax campaign."],
["సహాయ నిరాకరణ ఉద్యమం","1920–1922","గాంధీ; 1920 కలకత్తా, నాగపూర్ సమావేశాల ఆమోదం","పంజాబ్ దురాగతాలు, ఖిలాఫత్, 1919 సంస్కరణల బలహీనత.","పాఠశాలలు, కోర్టులు, కౌన్సిళ్లు, విదేశీ వస్త్రాల బహిష్కరణ; ఖాదీ, జాతీయ పాఠశాలలు.","చౌరీచౌరా తర్వాత 1922 ఫిబ్రవరిలో ఉపసంహరణ.","ఆంధ్రలో: చీరాల-పేరాల, పల్నాడు అటవీ సత్యాగ్రహం, పెదనందిపాడు పన్నుల నిరాకరణ."]],
["Chauri Chaura incident","Chauri Chaura","చౌరీ ?చౌరా",
["Chauri Chaura incident","4 February 1922 · Gorakhpur district (UP)","A crowd of volunteers and peasants","Police firing on a procession.","The crowd set the police station on fire; 22 policemen died.","Gandhi withdrew Non-Cooperation (Bardoli resolution).","Gandhi was then jailed for six years (released 1924)."],
["చౌరీచౌరా ఘటన","1922 ఫిబ్రవరి 4 · గోరఖ్‌పూర్ జిల్లా (యూపీ)","వాలంటీర్లు, రైతుల గుంపు","ఊరేగింపుపై పోలీసు కాల్పులు.","గుంపు పోలీస్ స్టేషన్‌కు నిప్పు; 22 మంది పోలీసులు మృతి.","గాంధీ సహాయ నిరాకరణ ఉపసంహరణ (బార్డోలీ తీర్మానం).","గాంధీకి ఆరేళ్ల జైలు (1924లో విడుదల)."]],
["Swaraj Party","Swaraj (?:Party|Party)","స్వరాజ్ ?(?:య )?పార్టీ",
["Swaraj Party","1 January 1923","C.R. Das, Motilal Nehru","No activity after Non-Cooperation was withdrawn.","Entered councils to oppose the government from within.","Weakened after C.R. Das's death (1925).","Pro-changers vs No-changers (Patel, Rajendra Prasad, Rajaji)."],
["స్వరాజ్య పార్టీ","1923 జనవరి 1","సి.ఆర్. దాస్, మోతీలాల్ నెహ్రూ","ఉద్యమ ఉపసంహరణ తర్వాత స్తబ్దత.","కౌన్సిళ్లలో చేరి లోపలి నుంచి ప్రతిఘటన.","1925లో దాస్ మరణంతో బలహీనం.","మార్పు కోరేవారు, కోరనివారు (పటేల్, రాజేంద్ర ప్రసాద్, రాజాజీ)."]],
["Simon Commission","Simon Commission","సైమన్ (?:కమిషన్|కమీషన్)",
["Simon Commission","Appointed 1927; came in February 1928","Sir John Simon; seven British members","To review the 1919 Act.","No Indian member, so it was boycotted with 'Simon Go Back'.","Lajpat Rai died after a lathi charge; report in 1930.","Andhra: T. Prakasam bared his chest at Madras."],
["సైమన్ కమిషన్","1927లో నియామకం; 1928 ఫిబ్రవరిలో రాక","సర్ జాన్ సైమన్; ఏడుగురు బ్రిటిష్ సభ్యులు","1919 చట్టం సమీక్ష.","భారతీయ సభ్యుడు లేనందున 'సైమన్ గో బ్యాక్' బహిష్కరణ.","లాఠీచార్జి తర్వాత లజపత్ రాయ్ మృతి; 1930లో నివేదిక.","ఆంధ్ర: మద్రాసులో టంగుటూరి ప్రకాశం ఛాతీ చూపారు."]],
["Nehru Report","Nehru Report","నెహ్రూ (?:నివేదిక|రిపోర్ట్)",
["Nehru Report","August 1928","Committee under Motilal Nehru","Birkenhead's challenge to Indians to frame an agreed constitution.","Proposed dominion status, joint electorates and fundamental rights.","Jinnah rejected it and gave his Fourteen Points (1929).","First major Indian attempt at a constitution."],
["నెహ్రూ నివేదిక","1928 ఆగస్టు","మోతీలాల్ నెహ్రూ కమిటీ","అంగీకృత రాజ్యాంగం తయారుచేయమన్న బిర్కెన్‌హెడ్ సవాలు.","డొమినియన్ హోదా, ఉమ్మడి నియోజకవర్గాలు, ప్రాథమిక హక్కుల ప్రతిపాదన.","జిన్నా తిరస్కరించి 14 సూత్రాలు (1929) ప్రతిపాదించారు.","భారతీయుల తొలి ప్రధాన రాజ్యాంగ ప్రయత్నం."]],
["Purna Swaraj","Purna Swaraj|Lahore Session","పూర్ణ స్వరాజ్|లాహోర్ (?:సమావేశ|కాంగ్రెస్)",
["Lahore Session and Purna Swaraj","December 1929 · Lahore","President Jawaharlal Nehru","Dominion status was not granted within a year.","Congress declared complete independence as its goal.","26 January 1930 observed as Independence Day.","The tricolour was hoisted on the Ravi on 31 December 1929."],
["లాహోర్ సమావేశం, పూర్ణ స్వరాజ్యం","1929 డిసెంబర్ · లాహోర్","అధ్యక్షుడు జవహర్‌లాల్ నెహ్రూ","ఏడాదిలో డొమినియన్ హోదా ఇవ్వకపోవడం.","సంపూర్ణ స్వాతంత్ర్యం లక్ష్యంగా కాంగ్రెస్ ప్రకటన.","1930 జనవరి 26 స్వాతంత్ర్య దినంగా పాటింపు.","1929 డిసెంబర్ 31న రావి తీరాన త్రివర్ణ పతాకావిష్కరణ."]],
["Salt March","Dandi March|Salt Satyagraha|Salt March","దండి (?:యాత్ర|మార్చ్)|ఉప్పు సత్యాగ్రహ",
["Dandi March (Salt Satyagraha)","12 March – 6 April 1930 · Sabarmati to Dandi","Gandhi with 78 followers","Salt tax and monopoly; Irwin ignored Gandhi's eleven demands.","About 385 km march; Gandhi made salt and broke the law.","Started Civil Disobedience all over India.","Vedaranyam: Rajaji. Andhra camps (sibirams) made salt."],
["దండి యాత్ర (ఉప్పు సత్యాగ్రహం)","1930 మార్చి 12 – ఏప్రిల్ 6 · సబర్మతి నుంచి దండి","78 మంది అనుచరులతో గాంధీ","ఉప్పు పన్ను, గుత్తాధిపత్యం; గాంధీ 11 కోర్కెలను ఇర్విన్ పట్టించుకోలేదు.","సుమారు 385 కి.మీ యాత్ర; ఉప్పు తయారుచేసి చట్ట ధిక్కారం.","దేశమంతా శాసనోల్లంఘన ప్రారంభం.","వేదారణ్యం: రాజాజీ. ఆంధ్రలో శిబిరాల్లో ఉప్పు తయారీ."]],
["Civil disobedience movement","Civil Disobedience(?: Movement)?","శాసనోల్లంఘన",
["Civil Disobedience Movement","1930–1934","Gandhi","Purna Swaraj resolution and rejection of Gandhi's demands.","Breaking salt and forest laws, no-tax campaigns, boycott; suspended by the Gandhi–Irwin Pact and resumed in 1932.","Withdrawn in 1934; women joined in large numbers.","Frontier: Khan Abdul Ghaffar Khan's Red Shirts."],
["శాసనోల్లంఘన ఉద్యమం","1930–1934","గాంధీ","పూర్ణ స్వరాజ్ తీర్మానం, గాంధీ కోర్కెల తిరస్కరణ.","ఉప్పు, అటవీ చట్టాల ధిక్కారం, పన్నుల నిరాకరణ, బహిష్కరణ; గాంధీ-ఇర్విన్ ఒప్పందంతో నిలిచి 1932లో పునఃప్రారంభం.","1934లో ఉపసంహరణ; మహిళలు భారీగా పాల్గొన్నారు.","సరిహద్దులో ఖాన్ అబ్దుల్ గఫార్ ఖాన్ ఎర్ర చొక్కాలు."]],
["Round Table Conferences (India)","Round Table Conferences?","రౌండ్ టేబుల్",
["Round Table Conferences","1930, 1931, 1932 · London","British government, Indian delegates; Ambedkar attended all three","To discuss constitutional reform after the Simon report.","Congress boycotted the first and third; Gandhi alone represented it at the second.","Led to the Government of India Act, 1935.","Second conference failed on the communal question."],
["రౌండ్ టేబుల్ సమావేశాలు","1930, 1931, 1932 · లండన్","బ్రిటిష్ ప్రభుత్వం, భారత ప్రతినిధులు; మూడింటికీ అంబేద్కర్ హాజరు","సైమన్ నివేదిక తర్వాత రాజ్యాంగ సంస్కరణలపై చర్చ.","మొదటి, మూడవ వాటిని కాంగ్రెస్ బహిష్కరించింది; రెండవదానికి గాంధీ ఏకైక ప్రతినిధి.","1935 చట్టానికి దారి.","మత సమస్యపై రెండవ సమావేశం విఫలం."]],
["Gandhi–Irwin Pact","(?:Gandhi[–-] ?)?Irwin Pact|Delhi Pact","(?:గాంధీ[–-] ?)?ఇర్విన్ (?:ఒప్పంద|ఒడంబడిక)",
["Gandhi–Irwin Pact","5 March 1931 · Delhi","Gandhi and Viceroy Irwin; Sapru and Jayakar helped","Government needed Congress at the Round Table Conference.","Congress stopped Civil Disobedience and agreed to attend; government released non-violent prisoners, returned unsold property, allowed coastal salt making and peaceful picketing.","Gandhi attended the second conference; the pact did not save Bhagat Singh (hanged 23 March 1931).","Also called the Delhi Pact; endorsed at Karachi session (president Patel)."],
["గాంధీ-ఇర్విన్ ఒప్పందం","1931 మార్చి 5 · ఢిల్లీ","గాంధీ, వైస్రాయ్ ఇర్విన్; సప్రూ, జయకర్ సహాయం","రౌండ్ టేబుల్ సమావేశానికి కాంగ్రెస్ హాజరు ప్రభుత్వానికి అవసరం.","కాంగ్రెస్ ఉద్యమం నిలిపి హాజరుకు అంగీకరించింది; ప్రభుత్వం అహింసాయుత ఖైదీల విడుదల, అమ్మని ఆస్తుల వాపసు, తీరంలో ఉప్పు తయారీ, శాంతియుత పికెటింగ్‌కు అంగీకరించింది.","గాంధీ రెండవ సమావేశానికి హాజరు; భగత్ సింగ్ ఉరి (1931 మార్చి 23) ఆగలేదు.","ఢిల్లీ ఒప్పందం అని కూడా; కరాచీ సమావేశంలో ఆమోదం (అధ్యక్షుడు పటేల్)."]],
["Communal Award","Communal Award","కమ్యూనల్ అవార్డ్|మత(?:పరమైన)? తీర్పు",
["Communal Award","16 August 1932","British PM Ramsay MacDonald","Indians did not agree on representation at the Round Table Conferences.","Separate electorates for minorities, extended to the Depressed Classes.","Gandhi began a fast in Yerwada jail, leading to the Poona Pact.","Do not mix up: Award (August) comes before the Pact (September)."],
["కమ్యూనల్ అవార్డు","1932 ఆగస్టు 16","బ్రిటిష్ ప్రధాని రామ్సే మెక్‌డొనాల్డ్","ప్రాతినిధ్యంపై భారతీయుల మధ్య ఒప్పందం కుదరలేదు.","అల్పసంఖ్యాకులకు ప్రత్యేక నియోజకవర్గాలు; అణగారిన వర్గాలకూ విస్తరణ.","యెరవాడ జైలులో గాంధీ నిరాహార దీక్ష, పూనా ఒప్పందం.","అవార్డు (ఆగస్టు) ముందు, ఒప్పందం (సెప్టెంబర్) తర్వాత."]],
["Poona Pact","Poona Pact|Pune Pact","(?:పూనా|పూణే|పుణె) (?:ఒప్పంద|ఒడంబడిక)",
["Poona Pact","24 September 1932 · Yerwada jail, Poona","Ambedkar and Gandhi's side; Madan Mohan Malaviya","Gandhi's fast against separate electorates for the Depressed Classes.","Separate electorates were given up; joint electorates with reserved seats were agreed.","Reserved seats in provincial legislatures rose from 71 to 148; 18% in the central legislature.","Gandhi did not sign it himself; Malaviya signed on behalf of caste Hindus."],
["పూనా ఒప్పందం","1932 సెప్టెంబర్ 24 · యెరవాడ జైలు, పూనా","అంబేద్కర్, గాంధీ పక్షం; మదన్ మోహన్ మాలవీయ","అణగారిన వర్గాల ప్రత్యేక నియోజకవర్గాలపై గాంధీ దీక్ష.","ప్రత్యేక నియోజకవర్గాలు వదిలి, రిజర్వుడు స్థానాలతో ఉమ్మడి నియోజకవర్గాలకు అంగీకారం.","రాష్ట్ర శాసనసభల్లో రిజర్వుడు స్థానాలు 71 నుంచి 148; కేంద్రంలో 18%.","గాంధీ స్వయంగా సంతకం చేయలేదు; హిందువుల తరఫున మాలవీయ చేశారు."]],
["Government of India Act 1935","Government of India Act,? (?:of )?1935|1935 Act","1935 (?:భారత ప్రభుత్వ )?చట్ట",
["Government of India Act, 1935","August 1935","British Parliament","Simon report, Round Table Conferences and the White Paper.","All-India federation (never came), provincial autonomy, dyarchy at the centre, three lists.","Federal Court (1937); Congress formed ministries in 1937.","A major source of the Indian Constitution."],
["భారత ప్రభుత్వ చట్టం, 1935","1935 ఆగస్టు","బ్రిటిష్ పార్లమెంట్","సైమన్ నివేదిక, రౌండ్ టేబుల్ సమావేశాలు, శ్వేతపత్రం.","అఖిల భారత సమాఖ్య (అమలు కాలేదు), రాష్ట్ర స్వయంప్రతిపత్తి, కేంద్రంలో ద్వంద్వ పాలన, మూడు జాబితాలు.","ఫెడరల్ కోర్టు (1937); 1937లో కాంగ్రెస్ మంత్రివర్గాలు.","భారత రాజ్యాంగానికి ప్రధాన మూలం."]],
["Sri Bagh Pact","Sri ?Bagh (?:Pact|Agreement)","శ్రీ ?బాగ్ (?:ఒప్పంద|ఒడంబడిక)",
["Sri Bagh Pact","16 November 1937 · Madras","Coastal Andhra and Rayalaseema leaders","Rayalaseema feared neglect in a separate Andhra state.","Agreed on priority in irrigation, more assembly seats by area, and the capital or High Court for Rayalaseema.","Basis for Kurnool capital and Guntur High Court in 1953.","Signed at Kasinadhuni Nageswara Rao's house, Sri Bagh."],
["శ్రీబాగ్ ఒప్పందం","1937 నవంబర్ 16 · మద్రాసు","కోస్తాంధ్ర, రాయలసీమ నాయకులు","ప్రత్యేక ఆంధ్రలో నిర్లక్ష్యమవుతామని రాయలసీమ భయం.","సాగునీటిలో ప్రాధాన్యం, విస్తీర్ణం ప్రకారం ఎక్కువ స్థానాలు, రాజధాని లేదా హైకోర్టు సీమకు.","1953లో కర్నూలు రాజధాని, గుంటూరు హైకోర్టుకు ఆధారం.","కాశీనాథుని నాగేశ్వరరావు ఇల్లు 'శ్రీబాగ్'లో సంతకాలు."]],
["August Offer","August Offer","ఆగస్టు (?:ప్రతిపాదన|ఆఫర్)",
["August Offer","8 August 1940","Viceroy Linlithgow","To get Indian support in the Second World War.","Offered dominion status later, a bigger Executive Council and a constituent body after the war.","Congress rejected it and began Individual Satyagraha.","First individual satyagrahi: Vinoba Bhave; second: Nehru."],
["ఆగస్టు ప్రతిపాదన","1940 ఆగస్టు 8","వైస్రాయ్ లిన్‌లిత్‌గో","రెండవ ప్రపంచ యుద్ధంలో భారత మద్దతు కోసం.","భవిష్యత్తులో డొమినియన్ హోదా, విస్తరించిన కార్యనిర్వాహక మండలి, యుద్ధం తర్వాత రాజ్యాంగ సంస్థ.","కాంగ్రెస్ తిరస్కరించి వ్యక్తి సత్యాగ్రహం ప్రారంభించింది.","తొలి వ్యక్తి సత్యాగ్రహి వినోబా భావే; రెండవ నెహ్రూ."]],
["Cripps Mission","Cripps Mission","క్రిప్స్ (?:రాయబారం|మిషన్)",
["Cripps Mission","March–April 1942","Sir Stafford Cripps","Japanese advance and Allied pressure.","Offered dominion status and a constituent assembly after the war; provinces could stay out.","Rejected by Congress and League.","Gandhi: 'a post-dated cheque'."],
["క్రిప్స్ రాయబారం","1942 మార్చి–ఏప్రిల్","సర్ స్టాఫర్డ్ క్రిప్స్","జపాన్ పురోగమనం, మిత్రరాజ్యాల ఒత్తిడి.","యుద్ధం తర్వాత డొమినియన్ హోదా, రాజ్యాంగ సభ; రాష్ట్రాలు చేరకుండా ఉండవచ్చు.","కాంగ్రెస్, లీగ్ తిరస్కరణ.","గాంధీ: 'ముందు తేదీ వేసిన చెక్కు'."]],
["Quit India Movement","Quit India(?: Movement)?","క్విట్ ఇండియా",
["Quit India Movement","8 August 1942 · Gowalia Tank, Bombay","Gandhi; Aruna Asaf Ali, J.P., Lohia","Failure of Cripps, war hardship and Japanese threat.","'Do or Die' call; leaders were arrested next morning and people led it themselves, with underground work.","Harshly crushed, but showed British rule could not last.","Parallel governments: Ballia, Tamluk, Satara. Usha Mehta ran a secret radio."],
["క్విట్ ఇండియా ఉద్యమం","1942 ఆగస్టు 8 · గోవాలియా ట్యాంక్, బొంబాయి","గాంధీ; అరుణా అసఫ్ అలీ, జె.పి., లోహియా","క్రిప్స్ వైఫల్యం, యుద్ధ కష్టాలు, జపాన్ ముప్పు.","'సాధించు లేదా మరణించు'; మరునాడే నాయకుల అరెస్టు, ప్రజలే నడిపారు, అజ్ఞాత కార్యక్రమాలు.","కఠినంగా అణచివేత; బ్రిటిష్ పాలన నిలవదని తేలింది.","సమాంతర ప్రభుత్వాలు: బలియా, తమ్లూక్, సతారా. ఉషా మెహతా రహస్య రేడియో."]],
["Indian National Army trials","INA Trials?","ఐ\\.?ఎన్\\.?ఎ\\.? విచారణ",
["INA Trials","November 1945 · Red Fort, Delhi","Prem Sehgal, G.S. Dhillon, Shah Nawaz Khan; defence by Bhulabhai Desai","Trial of Indian National Army officers for waging war.","Huge public protests across communities.","Sentences were remitted; unrest spread to the forces.","Nehru, Sapru joined the defence team."],
["ఐఎన్ఏ విచారణలు","1945 నవంబర్ · ఎర్రకోట, ఢిల్లీ","ప్రేమ్ సెహగల్, జి.ఎస్. ధిల్లాన్, షా నవాజ్ ఖాన్; భూలాభాయ్ దేశాయ్ వాదన","యుద్ధం చేశారని ఐఎన్ఏ అధికారులపై విచారణ.","అన్ని వర్గాల భారీ నిరసనలు.","శిక్షల రద్దు; సైన్యంలోనూ అసంతృప్తి.","నెహ్రూ, సప్రూ వాదన బృందంలో చేరారు."]],
["Royal Indian Navy mutiny","(?:RIN|Naval|Royal Indian Navy) Mutiny","నౌకా(?:దళ)? తిరుగుబాటు",
["Royal Indian Navy Mutiny","18 February 1946 · Bombay (HMIS Talwar)","Naval ratings; M.S. Khan","Bad food, racial insults, INA trials.","Ratings struck work; it spread to Karachi and other ports with public support.","Ended after Patel's intervention; hastened British exit.","Flags of Congress, League and Communists flew together."],
["రాయల్ ఇండియన్ నేవీ తిరుగుబాటు","1946 ఫిబ్రవరి 18 · బొంబాయి (HMIS తల్వార్)","నావికులు; ఎం.ఎస్. ఖాన్","నాసిరకం భోజనం, జాతి వివక్ష, ఐఎన్ఏ విచారణలు.","నావికుల సమ్మె; ప్రజా మద్దతుతో కరాచీ, ఇతర రేవులకు వ్యాప్తి.","పటేల్ జోక్యంతో ముగింపు; బ్రిటిష్ నిష్క్రమణ వేగవంతం.","కాంగ్రెస్, లీగ్, కమ్యూనిస్టు జెండాలు కలిసి ఎగిరాయి."]],
["1946 Cabinet Mission to India","Cabinet Mission(?: Plan)?","(?:కేబినెట్|క్యాబినెట్) (?:మిషన్|రాయబారం)",
["Cabinet Mission","March–June 1946","Pethick-Lawrence, Cripps, A.V. Alexander","To plan the transfer of power.","Weak centre, three groups of provinces, constituent assembly elected by provinces; Pakistan rejected.","Constituent Assembly formed; League later withdrew consent.","Direct Action Day: 16 August 1946."],
["కేబినెట్ మిషన్","1946 మార్చి–జూన్","పెథిక్-లారెన్స్, క్రిప్స్, ఎ.వి. అలెగ్జాండర్","అధికార బదిలీ ప్రణాళిక.","పరిమిత కేంద్రం, మూడు రాష్ట్ర గ్రూపులు, రాష్ట్రాలు ఎన్నుకునే రాజ్యాంగ సభ; పాకిస్థాన్ తిరస్కరణ.","రాజ్యాంగ సభ ఏర్పాటు; తర్వాత లీగ్ అంగీకారం ఉపసంహరణ.","ప్రత్యక్ష చర్య దినం: 1946 ఆగస్టు 16."]],
["Indian Independence Act 1947","Mountbatten Plan|Indian Independence Act","మౌంట్ ?బాటన్ (?:ప్రణాళిక|ప్లాన్)|భారత స్వాతంత్ర్య చట్ట",
["Mountbatten Plan and Independence Act","Plan: 3 June 1947; Act: 18 July 1947","Mountbatten; PM Attlee","Communal violence and deadlock between Congress and League.","India to be partitioned; Punjab and Bengal divided; princely states to choose.","India and Pakistan became dominions on 15 August 1947.","Boundary commissions: Cyril Radcliffe."],
["మౌంట్‌బాటన్ ప్రణాళిక, స్వాతంత్ర్య చట్టం","ప్రణాళిక: 1947 జూన్ 3; చట్టం: జూలై 18","మౌంట్‌బాటన్; ప్రధాని అట్లీ","మత హింస, కాంగ్రెస్-లీగ్ ప్రతిష్టంభన.","దేశ విభజన; పంజాబ్, బెంగాల్ విభజన; సంస్థానాలకు ఎంపిక.","1947 ఆగస్టు 15న భారత్, పాకిస్థాన్ డొమినియన్లు.","సరిహద్దు కమిషన్లు: సిరిల్ రాడ్‌క్లిఫ్."]]
];
const RX=D.map(d=>new RegExp('(?<![A-Za-z])(?:'+d[1]+')(?![A-Za-z])|'+d[2],'i'));
const ALL=new RegExp(D.map((d,i)=>'(?<t'+i+'>'+RX[i].source+')').join('|'),'gi');
const SKIP='button,a,input,select,textarea,label,summary,h1,h2,h3,svg,script,style,[onclick],.gl,.q,.opts';
const te=()=>{try{return typeof LANG!=='undefined'&&LANG==='te'}catch(e){return false}};
/* never link while an exam or quiz is on screen */
function roots(){
  if(document.getElementById('hn-body'))return [...document.querySelectorAll('#hn-body,#v-result')];
  const v=document.getElementById('view');let r='';try{r=String(R)}catch(e){}
  return v&&/^(ch:|cnote:|timeline|kings|mains|books|search)/.test(r)?[v]:[];
}
function mark(root){
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[];let n;
  while(n=w.nextNode())if(n.nodeValue.length>3&&!n.parentElement.closest(SKIP))nodes.push(n);
  const seen=new Map();
  nodes.forEach(node=>{
    const box=node.parentElement.closest('.card,table')||root;
    if(!seen.has(box))seen.set(box,new Set([...box.querySelectorAll('.gl')].map(e=>+e.dataset.g)));
    const done=seen.get(box),s=node.nodeValue;let last=0,f=null;ALL.lastIndex=0;let m;
    while(m=ALL.exec(s)){
      const i=+Object.keys(m.groups).find(k=>m.groups[k]!==undefined).slice(1);
      if(done.has(i))continue;done.add(i);
      f=f||document.createDocumentFragment();
      f.append(s.slice(last,m.index));
      const e=document.createElement('span');e.className='gl';e.dataset.g=i;e.textContent=m[0];f.append(e);last=m.index+m[0].length;
    }
    if(f){f.append(s.slice(last));node.replaceWith(f)}
  });
}
const H=[['When & where','When','ఎప్పుడు, ఎక్కడ'],['Who','Who','ఎవరు'],['Cause','Cause','కారణం'],['How it happened','How','ఎలా జరిగింది'],['Result','Result','ఫలితం'],['Exam point','Exam','పరీక్ష అంశం']];
function show(i,lang){
  document.getElementById('gl-pop')?.remove();
  const d=D[i],c=d[3+lang],o=document.createElement('div');o.id='gl-pop';
  const more=c.slice(1).map((x,j)=>'<div class="gl-h">'+H[j][lang?2:0]+'</div><div></div>').join('');
  o.innerHTML='<div class="gl-box" role="dialog" aria-modal="true"><div class="gl-top"><button data-a="l">'+(lang?'English':'తెలుగు')+'</button><button data-a="x" aria-label="Close">✕</button></div><div class="gl-n"></div>'+more+
    '<a target="_blank" rel="noopener" href="https://'+(lang?'te':'en')+'.wikipedia.org/w/index.php?go=Go&search='+encodeURIComponent(lang?c[0].split(',')[0]:d[0])+'">📖 '+(lang?'ఇంకా చదవండి':'Read more')+' (Wikipedia)</a></div>';
  o.querySelector('.gl-n').textContent=c[0];
  o.querySelectorAll('.gl-h').forEach((h,j)=>h.nextElementSibling.textContent=c[j+1]);
  o.onclick=e=>{const a=e.target.dataset&&e.target.dataset.a;if(a==='l')return show(i,1-lang);if(a==='x'||e.target===o)o.remove()};
  document.body.append(o);
}
document.addEventListener('click',e=>{const g=e.target.closest&&e.target.closest('.gl');if(g){e.preventDefault();e.stopPropagation();show(+g.dataset.g,te()?1:0)}},true);
const st=document.createElement('style');
st.textContent='.gl{color:#1e63d6;text-decoration:underline;text-underline-offset:3px;cursor:pointer;font-weight:600}#gl-pop{position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.55);display:flex;align-items:flex-end;justify-content:center}.gl-box{background:#fff;color:#1b1d33;width:100%;max-width:560px;max-height:85vh;overflow:auto;border-radius:18px 18px 0 0;padding:14px 18px 24px;font-size:15px;line-height:1.6;text-align:left;box-sizing:border-box}.gl-top{display:flex;justify-content:space-between}.gl-top button{border:1px solid #1e4fa0;background:#fff;color:#1e4fa0;border-radius:14px;padding:5px 12px;font-weight:700}.gl-n{font-size:19px;font-weight:800;margin:10px 0 4px}.gl-h{font-weight:800;color:#8a1f3d;margin-top:10px}.gl-box a{display:inline-block;margin-top:14px;color:#1e63d6;font-weight:700}';
document.head.append(st);
let t=0;const mo=new MutationObserver(()=>{clearTimeout(t);t=setTimeout(run,150)});
function run(){mo.disconnect();try{roots().forEach(mark)}finally{mo.observe(document.body,{childList:true,subtree:true})}}
run();
})();
