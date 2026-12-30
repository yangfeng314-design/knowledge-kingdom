const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');

const html = fs.readFileSync('index.html', 'utf8');
const readme = fs.readFileSync('README.md', 'utf8');
assert.match(html, /<script src="data\/math-grade2\.js"><\/script>/, 'page must load the extracted question bank');
assert.ok(html.includes('<script src="data/math-grade2-olympiad.js"></script>'), 'page must load the olympiad challenge bank');
const appScript = html.match(/<script>([\s\S]*?)<\/script>/i);
assert.ok(appScript, 'index.html must contain the application script');
new Function(appScript[1]);
assert.match(appScript[1], /const bank = window\.KK_MATH_BANK/, 'application must use the external question bank');
assert.match(html, /id="topicPanel"/, 'the learner must be able to open a knowledge-point stage');
assert.match(html, /id="gradeSelect"/, 'the interface must allow selecting grades one through five');
assert.match(html, /id="termSelect"/, 'the interface must allow selecting upper or lower term');
assert.match(html, /三至五年级及一年级会按课程进度逐步开放/, 'unavailable grades must show an explicit in-development state');
assert.match(html, /grade\+"年级"\+term/, 'selected grade and term must be reflected in the unavailable state');
assert.match(html, /data-topic="全部知识点"/, 'the topic panel must provide an all-topics entry');
assert.match(appScript[1], /function renderTopics\(\)/, 'knowledge-point stage cards must be rendered from the current question bank');
assert.match(appScript[1], /selectedTopic/, 'selected knowledge point must filter the active question list');
assert.match(appScript[1], /const MAP_POSITION_KEY="kk-map-position-v1"/, 'map position must use a versioned local storage key');
assert.match(appScript[1], /savedMap\.grade===grade&&savedMap\.term===term&&Number\(savedMap\.level\)===level&&savedMap\.topic/, 'map restore must only apply to the matching grade, term and level');
assert.match(appScript[1], /function saveMapPosition\(topic=selectedTopic,fromTopic=null\)/, 'map position must retain the previous checkpoint for route animation');
assert.match(appScript[1], /saveMapPosition\(nextName,selectedTopic\)/, 'successful stage travel must persist the next checkpoint and its origin');
assert.match(appScript[1], /saveMapPosition\(\);renderAvatar\(\);renderTopics\(\)/, 'changing animal partner must update the map marker immediately and persist the choice');
assert.match(appScript[1], /animals\.find\(a=>a\.id===avatarState\.animal\)\|\|animals\[0\]\)\.emoji/, 'the stage travel companion must use the same selected animal as the avatar');
assert.match(appScript[1], /function saveMapPosition\(topic=selectedTopic,fromTopic=null\)/, 'map checkpoint persistence must retain the previous checkpoint for route animation');
assert.match(appScript[1], /saveMapPosition\(nextName,selectedTopic\);selectedTopic=nextName/, 'stage completion must store the origin before advancing the map checkpoint');
assert.match(appScript[1], /className="map-companion-runner"/, 'map must render a dedicated moving companion sprite');
assert.match(appScript[1], /getBoundingClientRect\(\)/, 'map companion animation must use measured origin and destination node positions');
assert.match(appScript[1], /saved\.fromTopic=null;localStorage\.setItem\(MAP_POSITION_KEY,JSON\.stringify\(saved\)\)/, 'map route animation must be consumed once rather than replaying on every render');
assert.match(html, /@keyframes mapCompanionTravel/, 'map companion route animation styles must be present');

assert.ok(!appScript[1].includes('kk-selected-animal'), 'the stage must not read an obsolete animal-selection storage key');

assert.match(appScript[1], /questionRecords=window\.KK_MATH_QUESTIONS/, 'topic labels must use explicit question metadata');
assert.equal((appScript[1].match(/function items\(\)/g)||[]).length, 1, 'question-list function must be defined only once');
assert.ok(appScript[1].includes('base.filter(x=>(recordFor(x.q)?.knowledgePoint||"未分类")===selectedTopic)'), 'selected knowledge point must filter questions after constructing the base list');
assert.match(html, /id="visualArea"/, 'geometry questions must have a dedicated visual area');
assert.ok(html.includes('<script src="data/math-grade2-interactions.js"></script>'), 'interactive geometry controls must be loaded before the application');
assert.ok(appScript[1].includes('KK_INTERACTION_MARKUP(q)'), 'question rendering must append interaction controls when metadata requests them');
assert.ok(appScript[1].includes('KK_BIND_INTERACTION(q,visual,()=>{visual.dataset.explorationComplete="true"'), 'question rendering must bind interactive controls and completion feedback');
assert.ok(appScript[1].includes('KK_BIND_INTERACTION(q,visual,()=>{visual.dataset.explorationComplete="true"'), "interaction completion must update the active stage");
assert.match(fs.readFileSync("data/math-grade2-interactions.js","utf8"), /function bind\(q,root,onComplete\)/, "interaction module must report completion to the stage");
assert.match(fs.readFileSync("data/math-grade2-interactions.js","utf8"), /picked.size===4&&whole/, "grid exploration must complete after all four cells and the whole square are marked");
assert.match(fs.readFileSync("data/math-grade2-interactions.js","utf8"), /found.size===6/, "route exploration must complete after all six routes are found");
assert.match(fs.readFileSync("data/math-grade2-interactions.js","utf8"), /if\(count===3\)complete\(\)/, "shape puzzle must report completion after all slots are filled");
assert.ok(appScript[1].includes('const interactionHtml=window.KK_INTERACTION_MARKUP?window.KK_INTERACTION_MARKUP(q):""'), 'interactive controls must be rendered even when a question has no static diagram');
assert.ok(appScript[1].includes('if(!visualHtml&&!interactionHtml)'), 'visual area must only be hidden when both diagram and interactive controls are absent');
assert.match(appScript[1], /function visualMarkup\(q\)/, 'geometry questions must render a visual diagram when available');
assert.ok(appScript[1].includes('aria-label="二行二列方格"'), 'geometry visual aids must include accessible SVG labels');

const dataScript = fs.readFileSync('data/math-grade2.js', 'utf8');
const sandbox = { window: {} };
vm.runInNewContext(dataScript, sandbox);
const contestScript = fs.readFileSync('data/math-grade2-contest.js', 'utf8');
vm.runInNewContext(contestScript, sandbox);
const olympiadScript = fs.readFileSync('data/math-grade2-olympiad.js', 'utf8');
vm.runInNewContext(olympiadScript, sandbox);
const geometryScript = fs.readFileSync('data/math-grade2-geometry.js', 'utf8');
vm.runInNewContext(geometryScript, sandbox);
const additionsScript = fs.readFileSync('data/math-grade2-upper-additions.js', 'utf8');
vm.runInNewContext(additionsScript, sandbox);
const unitQuestionsScript = fs.readFileSync('data/math-grade2-upper-units.js', 'utf8');
vm.runInNewContext(unitQuestionsScript, sandbox);
const foundationScript = fs.readFileSync('data/math-grade2-upper-foundation.js', 'utf8');
vm.runInNewContext(foundationScript, sandbox);
const foundationV2Script = fs.readFileSync('data/math-grade2-upper-foundation-v2.js', 'utf8');
vm.runInNewContext(foundationV2Script, sandbox);
const foundationV3Script = fs.readFileSync('data/math-grade2-upper-foundation-v3.js', 'utf8');
vm.runInNewContext(foundationV3Script, sandbox);
const skillsV1Script = fs.readFileSync('data/math-grade2-upper-skills-v1.js', 'utf8');
vm.runInNewContext(skillsV1Script, sandbox);
const multiplicationScript = fs.readFileSync('data/math-grade2-upper-multiplication.js', 'utf8');
vm.runInNewContext(multiplicationScript, sandbox);
const multiplicationPracticeScript = fs.readFileSync('data/math-grade2-upper-multiplication-practice.js', 'utf8');
vm.runInNewContext(multiplicationPracticeScript, sandbox);
const multiplicationV2Script = fs.readFileSync('data/math-grade2-upper-multiplication-v2.js', 'utf8');
vm.runInNewContext(multiplicationV2Script, sandbox);
const directionsScript = fs.readFileSync('data/math-grade2-upper-directions.js', 'utf8');
vm.runInNewContext(directionsScript, sandbox);
const classificationScript = fs.readFileSync('data/math-grade2-upper-classification.js', 'utf8');
vm.runInNewContext(classificationScript, sandbox);
const mathPlazaScript = fs.readFileSync('data/math-grade2-upper-math-plaza.js', 'utf8');
vm.runInNewContext(mathPlazaScript, sandbox);
const bank = sandbox.window.KK_MATH_BANK;
const records = sandbox.window.KK_MATH_QUESTIONS;

assert.deepEqual(Object.keys(bank).sort(), ['上册', '下册']);
assert.equal(records.length, 257, 'expected 237 prototype and supplemental question metadata records');
let total = 0;
const seenQuestions = new Set();
const expectedPoints = { '1': 10, '2': 15, '3': 25, '4': 40 };
for (const term of ['上册', '下册']) {
  assert.deepEqual(Object.keys(bank[term]).sort(), ['1', '2', '3', '4']);
  for (const level of ['1', '2', '3', '4']) {
    assert.ok(bank[term][level].length > 0, term + ' level ' + level + ' must not be empty');
    for (const [index, q] of bank[term][level].entries()) {
      total++;
      assert.equal(typeof q.q, 'string');
      assert.ok(q.q.trim().length > 0, 'question text must not be empty');
      assert.equal(q.a.length, 4, term + '/' + level + '/' + index + ' must have four options');
      assert.ok(q.a.every(option => typeof option === 'string' && option.trim()), 'all options must be non-empty strings');
      assert.equal(new Set(q.a).size, q.a.length, term + '/' + level + '/' + index + ' contains duplicate options');
      const normalizedQuestion = q.q.replace(/\s+/g, ' ').trim();
      assert.ok(!seenQuestions.has(normalizedQuestion), 'duplicate question prompt: ' + normalizedQuestion);
      seenQuestions.add(normalizedQuestion);
      assert.ok(Number.isInteger(q.c) && q.c >= 0 && q.c < q.a.length, 'answer index out of range');
      assert.ok(typeof q.h === 'string' && q.h.trim(), 'hint is required');
      assert.ok(typeof q.e === 'string' && q.e.trim(), 'explanation is required');
      assert.equal(q.p, expectedPoints[level], 'reward points must match the selected difficulty tier');
    }
  }
}
assert.equal(total, 257, 'expected 237 questions in the current prototype bank');
assert.equal(bank['上册']['1'].length + bank['上册']['2'].length + bank['上册']['3'].length + bank['上册']['4'].length, 235, 'upper-term demo bank count must remain accurate');
assert.match(readme, /257道.*上册235道、下册22道/, 'README demo-bank counts must match the validated question bank');
assert.match(readme, /第一阶段优先交付二年级数学上册/, 'README must reflect the upper-term-first delivery scope');
const expectedDistribution = { '上册': { '1': 103, '2': 63, '3': 35, '4': 34 }, '下册': { '1': 4, '2': 4, '3': 7, '4': 7 } };
for (const term of ['上册', '下册']) {
  for (const level of ['1', '2', '3', '4']) {
    assert.equal(bank[term][level].length, expectedDistribution[term][level], term + ' level ' + level + ' question count mismatch');
  }
}
assert.equal(records.length, total, 'metadata count must match the question bank');
assert.equal(sandbox.window.KK_MATH_UPPER_MULTIPLICATION_PRACTICE_QUESTIONS.length, 16, 'expected sixteen new upper-term multiplication practice questions');
assert.equal(sandbox.window.KK_MATH_UPPER_MULTIPLICATION_PRACTICE_QUESTIONS.filter(q => q.level === 1).length, 8, 'multiplication practice must contain eight level-1 questions');
assert.equal(sandbox.window.KK_MATH_UPPER_MULTIPLICATION_PRACTICE_QUESTIONS.filter(q => q.level === 2).length, 8, 'multiplication practice must contain eight level-2 questions');
const multiplicationPracticeAnswers = ['20个','18','35名','16','27颗','32','30块','21','19支','31颗','7','27盆','28把','6×6','28名','22块'];
assert.equal(JSON.stringify(sandbox.window.KK_MATH_UPPER_MULTIPLICATION_PRACTICE_QUESTIONS.map(q => q.a[q.c])), JSON.stringify(multiplicationPracticeAnswers), 'multiplication practice answer keys must match the manually reviewed expected answers');
assert.ok(html.includes('<script src="data/math-grade2-upper-multiplication-practice.js"></script>'), 'page must load the upper-term multiplication practice module');
assert.ok(html.includes('<script src="data/math-grade2-upper-multiplication-v2.js"></script>'), 'page must load the second upper-term multiplication practice module');
assert.equal(sandbox.window.KK_MATH_UPPER_MULTIPLICATION_V2_QUESTIONS.length, 20, 'expected twenty second-batch multiplication questions');
assert.equal(sandbox.window.KK_MATH_UPPER_MULTIPLICATION_V2_QUESTIONS.filter(q => q.level === 1).length, 10, 'multiplication v2 must contain ten level-1 questions');
assert.equal(sandbox.window.KK_MATH_UPPER_MULTIPLICATION_V2_QUESTIONS.filter(q => q.level === 2).length, 10, 'multiplication v2 must contain ten level-2 questions');
const multiplicationV2Answers = ['24个','56支','4×9','40','7','3×7=21','72','42','32枚','5×3','35支','29块','33个','8','46把','9个','7×8大，大2','59块','63盆','52名'];
assert.equal(JSON.stringify(sandbox.window.KK_MATH_UPPER_MULTIPLICATION_V2_QUESTIONS.map(q => q.a[q.c])), JSON.stringify(multiplicationV2Answers), 'multiplication v2 answer keys must match manually checked expected answers');
assert.equal(sandbox.window.KK_MATH_UPPER_FOUNDATION_QUESTIONS.length, 24, 'expected 24 new upper-term foundation and skill-building questions');
assert.equal(sandbox.window.KK_MATH_UPPER_FOUNDATION_QUESTIONS.filter(q => q.level === 1).length, 12, 'foundation batch must contain twelve level-1 questions');
assert.equal(sandbox.window.KK_MATH_UPPER_FOUNDATION_QUESTIONS.filter(q => q.level === 2).length, 12, 'foundation batch must contain twelve level-2 questions');

assert.equal(sandbox.window.KK_MATH_UPPER_FOUNDATION_V2_QUESTIONS.length, 20, 'expected twenty new upper-term foundation questions');
assert.equal(sandbox.window.KK_MATH_UPPER_FOUNDATION_V2_QUESTIONS.filter(q => q.level === 1).length, 20, 'foundation v2 batch must contain twenty level-1 questions');
const foundationV2Answers = ['55本','44个','70名','30块','43根','63本','35个','37厘米','68','45','32','42','50角','4元','6元','3元','18','28','20个','6×9'];
assert.equal(JSON.stringify(sandbox.window.KK_MATH_UPPER_FOUNDATION_V2_QUESTIONS.map(q => q.a[q.c])), JSON.stringify(foundationV2Answers), 'foundation v2 answer keys must match manually checked answers');
assert.ok(html.includes('<script src="data/math-grade2-upper-foundation-v2.js"></script>'), 'page must load the second upper-term foundation question module');
assert.equal(sandbox.window.KK_MATH_UPPER_FOUNDATION_V3_QUESTIONS.length, 20, 'expected twenty third-batch upper-term foundation questions');
assert.equal(sandbox.window.KK_MATH_UPPER_FOUNDATION_V3_QUESTIONS.filter(q => q.level === 1).length, 20, 'foundation v3 batch must contain twenty level-1 questions');
const foundationV3Answers = ['57朵','64本','45张','55个','80箱','60张','45','62','79','42','26角','7元5角','15元','7元5角','5元','30','24','24颗','18','28'];
assert.equal(JSON.stringify(sandbox.window.KK_MATH_UPPER_FOUNDATION_V3_QUESTIONS.map(q => q.a[q.c])), JSON.stringify(foundationV3Answers), 'foundation v3 answer keys must match manually checked answers');
assert.ok(html.includes('<script src="data/math-grade2-upper-foundation-v3.js"></script>'), 'page must load the third upper-term foundation question module');
assert.equal(sandbox.window.KK_MATH_UPPER_SKILLS_V1_QUESTIONS.length, 20, 'expected twenty upper-term skills practice questions');
assert.equal(sandbox.window.KK_MATH_UPPER_SKILLS_V1_QUESTIONS.filter(q => q.level === 1).length, 10, 'skills v1 batch must contain ten level-1 questions');
assert.equal(sandbox.window.KK_MATH_UPPER_SKILLS_V1_QUESTIONS.filter(q => q.level === 2).length, 10, 'skills v1 batch must contain ten level-2 questions');
const skillsV1Answers = ['42','36','32','24名','63角','8元2角','6元5角','75','33','45','25本','40个','31个','19元','30块','45张','35支','15元','34','24张'];
assert.equal(JSON.stringify(sandbox.window.KK_MATH_UPPER_SKILLS_V1_QUESTIONS.map(q => q.a[q.c])), JSON.stringify(skillsV1Answers), 'skills v1 answer keys must match manually checked answers');
assert.ok(html.includes('<script src="data/math-grade2-upper-skills-v1.js"></script>'), 'page must load the upper-term skills practice module');

assert.ok(html.includes('<script src="data/math-grade2-upper-foundation.js"></script>'), 'page must load the upper-term foundation question module');
assert.equal(sandbox.window.KK_MATH_UPPER_MATH_PLAZA_QUESTIONS.length, 12, 'expected twelve original upper-term math plaza questions');
for (let level = 1; level <= 4; level++) assert.equal(sandbox.window.KK_MATH_UPPER_MATH_PLAZA_QUESTIONS.filter(q => q.level === level).length, 3, 'math plaza must have three questions at each level');
assert.equal(sandbox.window.KK_MATH_UPPER_CLASSIFICATION_QUESTIONS.length, 12, 'expected twelve original upper-term classification questions');
assert.equal(sandbox.window.KK_MATH_UPPER_CLASSIFICATION_QUESTIONS.filter(q => q.level === 1).length, 3);
assert.equal(sandbox.window.KK_MATH_UPPER_CLASSIFICATION_QUESTIONS.filter(q => q.level === 2).length, 3);
assert.equal(sandbox.window.KK_MATH_UPPER_CLASSIFICATION_QUESTIONS.filter(q => q.level === 3).length, 3);
assert.equal(sandbox.window.KK_MATH_UPPER_CLASSIFICATION_QUESTIONS.filter(q => q.level === 4).length, 3);
const classificationGroupsQuestion = sandbox.window.KK_MATH_UPPER_CLASSIFICATION_QUESTIONS.find(q => q.id === 'G2-MATH-U-L4-F002');
assert.ok(classificationGroupsQuestion, 'classification group-count question must be present');
assert.equal(classificationGroupsQuestion.a[classificationGroupsQuestion.c], '3组', 'classification answer must match the worked explanation');
assert.match(classificationGroupsQuestion.e, /共3个非空小组/);
assert.equal(sandbox.window.KK_MATH_OLYMPIAD_QUESTIONS.length, 16, 'expected sixteen original olympiad-style questions');
assert.equal(sandbox.window.KK_MATH_OLYMPIAD_QUESTIONS.filter(q => q.level === 3).length, 8, 'olympiad bank must have eight level-3 questions');
assert.equal(sandbox.window.KK_MATH_OLYMPIAD_QUESTIONS.filter(q => q.level === 4).length, 8, 'olympiad bank must have eight level-4 questions');
for (const q of sandbox.window.KK_MATH_OLYMPIAD_QUESTIONS) {
  assert.match(q.id, /^G2-MATH-U-L[34]-O00[1-8]$/);
  assert.ok(q.q && q.h && q.e && q.v && q.skill);
  assert.ok(q.a.length === 4 && q.a.every(x => typeof x === 'string' && x.trim()));
  assert.ok(Number.isInteger(q.c) && q.c >= 0 && q.c < 4);
  assert.equal(q.a[q.c] !== undefined, true);
  const record = sandbox.window.KK_MATH_QUESTIONS.find(item => item.id === q.id);
  assert.ok(record, 'every olympiad question must have a metadata record');
  assert.match(record.reviewStatus, /原创奥数拓展题-待教师复核/);
  assert.match(record.originality, /不复制竞赛原题/);
  assert.equal(record.questionStyle, '奥数思维');
  assert.equal(record.olympiadSkill, q.skill);
}
assert.equal(sandbox.window.KK_MATH_CONTEST_QUESTIONS.length, 8, 'expected eight new original contest-style questions');
const equalSumQuestion = sandbox.window.KK_MATH_CONTEST_QUESTIONS.find(q => q.id === 'G2-MATH-L-L3-C002');
assert.ok(equalSumQuestion, 'equal-sum grouping question must be present');
assert.equal(equalSumQuestion.a[3], '1和4；2和2', 'the distractor must not duplicate a valid grouping with reversed pair order');
assert.match(equalSumQuestion.e, /每组应为5/);


assert.equal(sandbox.window.KK_MATH_GEOMETRY_QUESTIONS.length, 8, 'expected eight new original geometry and spatial questions');
assert.equal(sandbox.window.KK_MATH_UPPER_ADDITIONS.length, 12, 'expected twelve supplemental upper-term questions');
assert.equal(sandbox.window.KK_MATH_UPPER_UNIT_QUESTIONS.length, 16, 'expected sixteen textbook-aligned upper-term unit questions');
const changeQuestion = sandbox.window.KK_MATH_UPPER_UNIT_QUESTIONS.find(q => q.id === 'G2-MATH-U-L4-B004');
assert.ok(changeQuestion, 'shopping change question must be present');
assert.equal(changeQuestion.a[changeQuestion.c], '1元', 'shopping change answer must match its worked explanation');
assert.match(changeQuestion.e, /10-9=1元/);
const budgetQuestion = sandbox.window.KK_MATH_UPPER_UNIT_QUESTIONS.find(q => q.id === 'G2-MATH-U-L4-B003');
assert.ok(budgetQuestion, 'shopping budget question must be present');
assert.equal(budgetQuestion.a[budgetQuestion.c], '5元5角', 'shopping budget answer must match the yuan-jiao calculation');
assert.match(budgetQuestion.e, /20元-14元5角=5元5角/);
assert.equal(sandbox.window.KK_MATH_UPPER_MULTIPLICATION_QUESTIONS.length, 12, 'expected twelve original multiplication-unit questions');
assert.equal(sandbox.window.KK_MATH_UPPER_DIRECTIONS_QUESTIONS.length, 12, 'expected twelve original directions and position questions');
const kingMultiplication = sandbox.window.KK_MATH_UPPER_MULTIPLICATION_QUESTIONS.find(q => q.id === 'G2-MATH-U-L4-D001');
assert.ok(kingMultiplication);
assert.equal(kingMultiplication.a[kingMultiplication.c], '25把');
assert.match(kingMultiplication.e, /40-24=16把/);
assert.match(kingMultiplication.e, /16\+9=25把/);
const kingDirections = sandbox.window.KK_MATH_UPPER_DIRECTIONS_QUESTIONS.find(q => q.id === 'G2-MATH-U-L4-E001');
assert.ok(kingDirections);
assert.equal(kingDirections.a[kingDirections.c], '东面');
assert.match(kingDirections.e, /终点在起点东面/);
const kingPattern = sandbox.window.KK_MATH_UPPER_MATH_PLAZA_QUESTIONS.find(q => q.id === 'G2-MATH-U-L4-M002');
assert.ok(kingPattern);
assert.equal(kingPattern.a[kingPattern.c], '9，6');
assert.match(kingPattern.e, /奇数位置/);
const kingGeometry = sandbox.window.KK_MATH_GEOMETRY_QUESTIONS.find(q => q.id === 'G2-MATH-U-L4-G001');
assert.ok(kingGeometry);
assert.equal(kingGeometry.a[kingGeometry.c], '10厘米');
assert.match(kingGeometry.e, /周长不变/);
for (const q of sandbox.window.KK_MATH_UPPER_DIRECTIONS_QUESTIONS) {
  assert.match(q.id, /^G2-MATH-U-L[1-4]-E00[1-3]$/);
  assert.ok(q.q && q.h && q.e && q.v);
  const record = records.find(item => item.id === q.id && item.term === '上册');
  assert.ok(record && record.unit === '我的学校我的家' && record.variantDirection && record.reviewStatus && record.knowledgePointStatus);
}
const multiplicationIds = new Set();
for (const q of sandbox.window.KK_MATH_UPPER_MULTIPLICATION_QUESTIONS) {
  assert.match(q.id, /^G2-MATH-U-L[1-4]-D00[1-3]$/);
  assert.ok(!multiplicationIds.has(q.id), 'multiplication question IDs must be unique');
  multiplicationIds.add(q.id);
  assert.ok(q.q && q.h && q.e && q.v);
  const record = records.find(item => item.id === q.id && item.term === '上册');
  assert.ok(record && record.unit === '表内乘法' && record.variantDirection && record.reviewStatus && record.knowledgePointStatus);
}
const unitQuestionIds = new Set();
for (const q of sandbox.window.KK_MATH_UPPER_UNIT_QUESTIONS) {
  assert.match(q.id, /^G2-MATH-U-L[1-4]-B00[1-4]$/);
  assert.ok(!unitQuestionIds.has(q.id), 'unit question IDs must be unique');
  unitQuestionIds.add(q.id);
  assert.ok(q.unit === '100以内数的加减法（二）' || q.unit === '欢乐购物街', 'new questions must map to one of the first two textbook units');
  const record = sandbox.window.KK_MATH_QUESTIONS.find(item => item.id === q.id && item.term === '上册');
  assert.ok(record && record.unit === q.unit && record.variantDirection && record.reviewStatus && record.knowledgePointStatus, 'unit question metadata must be complete and mapped');
}

for (const q of sandbox.window.KK_MATH_UPPER_ADDITIONS) {
  assert.match(q.id, /^G2-MATH-U-L[1-4]-A00[1-3]$/);
  assert.ok(sandbox.window.KK_MATH_QUESTIONS.some(record => record.id === q.id && record.term === '上册'), 'supplemental question metadata must map to the upper term');
  const record = sandbox.window.KK_MATH_QUESTIONS.find(item => item.id === q.id);
  assert.ok(record && record.variantDirection && record.reviewStatus && record.knowledgePointStatus, 'supplemental question metadata must be complete');
}
assert.equal(sandbox.window.KK_MATH_GEOMETRY_QUESTIONS.find(q => q.id === 'G2-MATH-U-L3-G001').interactionType, 'grid-count');
assert.equal(sandbox.window.KK_MATH_GEOMETRY_QUESTIONS.find(q => q.id === 'G2-MATH-L-L3-G001').interactionType, 'rotate-arrow');
assert.equal(sandbox.window.KK_MATH_GEOMETRY_QUESTIONS.find(q => q.id === 'G2-MATH-U-L4-G001').interactionType, 'shape-arrange');
for (const q of sandbox.window.KK_MATH_GEOMETRY_QUESTIONS) {
  assert.ok(q.id && q.q && q.h && q.e && q.variantDirection && q.originality);
  assert.match(q.reviewStatus, /待.*复核/);
  assert.equal(q.knowledgePointStatus, '暂拟标签-待教材核验');
  assert.equal(q.p, expectedPoints[String(q.level)]);
  assert.ok(['图形观察','图形规律','空间与图形','图形推理','空间想象','对称观察','图形枚举'].includes(q.questionStyle));
}
for (const q of sandbox.window.KK_MATH_CONTEST_QUESTIONS) {
  assert.ok(q.id && q.q && q.h && q.e && q.variantDirection && q.originality);
  assert.match(q.reviewStatus, /待.*复核/);
  assert.equal(q.knowledgePointStatus, '暂拟标签-待教材核验');
  assert.equal(q.p, expectedPoints[String(q.level)]);
  assert.ok(['规律推理','路径计数','逻辑推理','条件推理','枚举计数','数感推理','逆向思考','逻辑排序'].includes(q.questionStyle));
}

const interactionScript = fs.readFileSync('data/math-grade2-interactions.js', 'utf8');
const interactionSandbox = { window: {}, document: { elementFromPoint: () => null } };
vm.runInNewContext(interactionScript, interactionSandbox);
const interaction = interactionSandbox.window;
const pathQuestion = sandbox.window.KK_MATH_CONTEST_QUESTIONS.find(q => q.id === 'G2-MATH-U-L3-C002');
assert.ok(pathQuestion, 'upper-term path-count question must be present');
assert.match(interaction.KK_INTERACTION_MARKUP(pathQuestion), /data-path-step="R"/, 'path exploration must provide right-step control');
assert.match(interaction.KK_INTERACTION_MARKUP(pathQuestion), /data-path-step="U"/, 'path exploration must provide up-step control');
const pathHandlers={};const pathCurrent={textContent:''},pathCount={textContent:''};
const pathButtons=['R','U'].map(step=>({getAttribute:()=>step,addEventListener:(event,fn)=>{pathHandlers[step]=fn;}}));
const pathReset={addEventListener:(event,fn)=>{pathHandlers.reset=fn;}};const pathClear={addEventListener:(event,fn)=>{pathHandlers.clear=fn;}};
const pathRoot={querySelectorAll:()=>pathButtons,querySelector:(selector)=>selector==='[data-path-current]'?pathCurrent:selector==='[data-path-count]'?pathCount:selector==='[data-path-reset]'?pathReset:pathClear};
interaction.KK_BIND_INTERACTION(pathQuestion,pathRoot);
for(const step of ['R','R','U','U'])pathHandlers[step]();
assert.match(pathCount.textContent,/已发现 1 \/ 6/, 'a valid two-right two-up route must be recorded');
pathHandlers.reset();for(const step of ['U','U','R','R'])pathHandlers[step]();
assert.match(pathCount.textContent,/已发现 2 \/ 6/, 'a different valid route must be counted only once');
pathHandlers.reset();for(const step of ['R','R','R'])pathHandlers[step]();
assert.match(pathCurrent.textContent,/超出目标方格/, 'the route builder must reject more than two steps in one direction');

const gridQuestion = sandbox.window.KK_MATH_GEOMETRY_QUESTIONS.find(q => q.interactionType === 'grid-count');
assert.match(interaction.KK_INTERACTION_MARKUP(gridQuestion), /data-cell="3"/, 'grid interaction must render four selectable cells');
assert.match(interaction.KK_INTERACTION_MARKUP(gridQuestion), /data-whole="true"/, 'grid interaction must allow marking the whole square');
const rotateQuestion = sandbox.window.KK_MATH_GEOMETRY_QUESTIONS.find(q => q.interactionType === 'rotate-arrow');
assert.match(interaction.KK_INTERACTION_MARKUP(rotateQuestion), /data-rotate-reset/, 'rotation interaction must provide reset');
const handlers = {};
const cells = Array.from({length:4}, (_,i) => ({attrs:{'data-cell':String(i)},style:{},textContent:'□',addEventListener:(event,fn)=>{handlers['cell'+i]=fn;},setAttribute(k,v){this.attrs[k]=v;},getAttribute(k){return this.attrs[k];}}));
const whole = {attrs:{},textContent:'',addEventListener:(event,fn)=>{handlers.whole=fn;},setAttribute(k,v){this.attrs[k]=v;}};
const status = {textContent:''};
const gridRoot = {querySelectorAll:()=>cells,querySelector:(selector)=>selector==='[data-interaction-status]'?status:whole};
interaction.KK_BIND_INTERACTION(gridQuestion,gridRoot);
handlers.cell0();handlers.cell1();handlers.whole();
assert.match(status.textContent,/2 个小方格和 1 个大图形/, 'grid selection must update live interaction status');
const shapeQuestion = sandbox.window.KK_MATH_GEOMETRY_QUESTIONS.find(q => q.interactionType === 'shape-arrange');
assert.match(interaction.KK_INTERACTION_MARKUP(shapeQuestion), /data-piece="2"/, 'L-shape puzzle must render three movable pieces');
assert.match(interaction.KK_INTERACTION_MARKUP(shapeQuestion), /data-slot="2"/, 'L-shape puzzle must render target slots');
const shapeHandlers={};
const pieces=Array.from({length:3},(_,i)=>({attrs:{'data-piece':String(i)},style:{},addEventListener:(event,fn)=>{shapeHandlers['piece'+i+event]=fn;},getAttribute(k){return this.attrs[k];}}));
const slots=Array.from({length:3},(_,i)=>({attrs:{'data-slot':String(i)},textContent:'＋',style:{},addEventListener:(event,fn)=>{shapeHandlers['slot'+i+event]=fn;},getAttribute(k){return this.attrs[k];}}));
const puzzleStatus={textContent:''};
const reset={addEventListener:(event,fn)=>{shapeHandlers.reset=fn;}};
const shapeRoot={querySelectorAll:(selector)=>selector==='[data-piece]'?pieces:slots,querySelector:(selector)=>selector==='[data-puzzle-status]'?puzzleStatus:reset,addEventListener:(event,fn)=>{shapeHandlers.rootPointerUp=fn;}};
interaction.KK_BIND_INTERACTION(shapeQuestion,shapeRoot);
for(let i=0;i<3;i++){shapeHandlers['piece'+i+'click']();shapeHandlers['slot'+i+'click']();}
assert.match(puzzleStatus.textContent,/拼好了/, 'placing identical pieces in any order must complete the L-shape puzzle');
shapeHandlers.reset();
assert.match(puzzleStatus.textContent,/0 \/ 3/, 'reset must clear all placed pieces');
for(const [piece,slot] of [[2,0],[0,1],[1,2]]){shapeHandlers['piece'+piece+'click']();shapeHandlers['slot'+slot+'click']();}
assert.match(puzzleStatus.textContent,/拼好了/, 'permuting identical piece identities must still complete the L-shape puzzle');
shapeHandlers.reset();
for(let i=0;i<3;i++){shapeHandlers['piece'+i+'pointerdown']();interactionSandbox.document.elementFromPoint=()=>({closest:()=>slots[i]});shapeHandlers.rootPointerUp({clientX:10,clientY:10});}
assert.match(puzzleStatus.textContent,/拼好了/, 'pointer drag and drop must complete the L-shape puzzle');

const rotateHandlers={};
const display={textContent:''},label={textContent:''};
const rotateButton={addEventListener:(event,fn)=>{rotateHandlers.rotate=fn;}};
const resetButton={addEventListener:(event,fn)=>{rotateHandlers.reset=fn;}};
const rotateRoot={querySelector:(selector)=>selector==='[data-rotate-display]'?display:selector==='[data-rotate-label]'?label:selector==='[data-rotate]'?rotateButton:resetButton};
interaction.KK_BIND_INTERACTION(rotateQuestion,rotateRoot);
rotateHandlers.rotate();assert.equal(display.textContent,'→','clockwise rotation must move the arrow from up to right');
rotateHandlers.reset();assert.equal(display.textContent,'↑','rotation reset must restore the initial direction');

for (const record of records) {
  assert.ok(
    bank[record.term][String(record.level)].some(q => q.q === record.q),
    'metadata must map to a question in the matching term and level: ' + record.id
  );
}
const ids = new Set();
for (const record of records) {
  assert.ok(record.id && !ids.has(record.id), 'question IDs must be present and unique');
  ids.add(record.id);
  assert.equal(record.grade, 2);
  assert.equal(record.subject, '数学');
  assert.ok(['上册', '下册'].includes(record.term));
  assert.ok(record.level >= 1 && record.level <= 4);
  assert.equal(record.type, '选择题');
  assert.ok(record.unit && record.knowledgePoint && record.variantDirection && record.reviewStatus && record.knowledgePointStatus, 'metadata fields must be explicit');
  assert.match(record.knowledgePointStatus, /待.*核验/, 'provisional topic mappings must remain marked for textbook verification');
  assert.notEqual(record.knowledgePoint, '待核验', 'each demo question should have a provisional topic label');
  assert.match(record.reviewStatus, /待.*复核/, 'prototype questions must remain visibly marked for review');
}
assert.match(html, /localStorage\.setItem\("kk-math-progress-v2"/, 'progress persistence must remain enabled');
assert.match(appScript[1], /const firstSolve=!solved\.has\(item\.key\)/, 'first-solve guard must prevent duplicate rewards');
const curriculumScript = fs.readFileSync('data/math-grade2-curriculum.js', 'utf8');
const curriculumSandbox = { window: {} };
vm.runInNewContext(curriculumScript, curriculumSandbox);
const curriculum = curriculumSandbox.window.KK_GRADE2_MATH_CURRICULUM;
assert.ok(curriculum, 'grade 2 curriculum framework must be exported');
assert.equal(curriculum.targetQuestionCount, 1200);
assert.equal(curriculum.topics.length, 51, 'expected 51 provisional curriculum topics including revised textbook topics');
assert.equal(curriculum.estimatedPlayableStages, 204, 'each topic should define four difficulty stages');
assert.equal(curriculum.version, '0.2.0');
assert.equal(curriculum.textbookUnits.length, 6, 'the upper-term textbook index must contain six core units');
const textbookUnitIds = new Set(curriculum.textbookUnits.map(unit => unit.id));
assert.equal(textbookUnitIds.size, 6, 'textbook unit IDs must be unique');
for (const unit of curriculum.textbookUnits) {
  assert.equal(unit.term, '上册');
  assert.ok(unit.name && unit.pages && unit.focus);
  assert.ok(unit.candidateTopicIds.length > 0);
  for (const topicId of unit.candidateTopicIds) assert.ok(curriculum.topics.some(topic => topic.id === topicId), 'textbook unit must reference an existing candidate topic: ' + topicId);
}
for (const id of ['G2-U-19','G2-U-20','G2-U-21','G2-U-22','G2-U-23','G2-U-24','G2-U-25']) assert.ok(curriculum.topics.some(topic => topic.id === id), 'revised textbook topic must be included: ' + id);
const topicIds = new Set();
for (const topic of curriculum.topics) {
  assert.ok(topic.id && !topicIds.has(topic.id), 'curriculum topic IDs must be unique');
  topicIds.add(topic.id);
  assert.equal(topic.grade, 2);
  assert.equal(topic.subject, '数学');
  assert.ok(topic.name && topic.domain && topic.contestSkill);
  assert.match(topic.textbookStatus, /待核验/, 'curriculum topics must not be presented as verified textbook units');
  assert.match(topic.originality, /不复制原题/);
  assert.deepEqual(Object.keys(topic.levels).sort(), ['1', '2', '3', '4']);
}
console.log('OK: application, demo bank, metadata, reward rules and 51-topic curriculum framework validated.');
