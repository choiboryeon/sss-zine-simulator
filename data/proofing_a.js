/* 영문 교정 A: P1 · P2 (SSS proofing - manual verification.docx). 항목 형식은 index.html의 applyProof 설명 참조 */
window.PROOF.push(
/* ── P1 ── */
/* P1-01, P1-07, P1-10, P1-12: 각주 3·14·21·23의 글은 데이터(foot.en)에 있으나 제목(h, h3)에 달린 번호라 쪽 아래로 모이지 않았습니다 → index.html bodyBlocks에서 고침(데이터 항목 없음) */
/* P1-02: 곧은 큰따옴표(")가 IM Fell 글꼴에서 닫는 따옴표 모양으로 찍힙니다 → 여는 것은 “, 닫는 것은 ”로. 태그 안의 속성 따옴표는 건드리지 않습니다 */
{id:'P1-02a', piece:'hangsi', re:true, find:'(^|[\\s(\\[—–>])"', repl:'$1“', n:15},
{id:'P1-02b', piece:'hangsi', re:true, find:'"(?![^<]*>)', repl:'”', n:15},
{id:'P1-02c', piece:'boryeon', re:true, find:'(^|[\\s(\\[—–>])"', repl:'$1“', n:15},
{id:'P1-02d', piece:'boryeon', re:true, find:'"(?![^<]*>)', repl:'”', n:15},
{id:'P1-02e', piece:'arc', path:'body.chunks.11.f.en', re:true, find:'(^|[\\s(\\[—–>])"', repl:'$1“', n:5},
{id:'P1-02f', piece:'arc', path:'body.chunks.11.f.en', re:true, find:'"(?![^<]*>)', repl:'”', n:5},
{id:'P1-03', piece:'hangsi', find:'When the filter will become how confident can be computed in advance', repl:'How confident the filter will become, and when, can be computed in advance'},
{id:'P1-04', piece:'hangsi', find:'the infinite past Wiener had hoped for.', repl:'the infinite past Wiener had relied on.'},
/* P1-05: 쪽 끝 하이픈 자리 → index.html lineStarts에서 고침 */
/* P1-06 (+P2-08): 기울임을 닫는 </i> 자리에 마크다운 별표가 남아 '*'가 찍히고 문단 전체가 기울었습니다 */
{id:'P1-06', piece:'hangsi', find:'<i>Accounting policies*<sup>11</sup>', repl:'<i>Accounting policies</i><sup>11</sup>'},
{id:'P1-08', piece:'hangsi', find:'Respectively, they set how far up and down', repl:'Each sets how far up and down'},
{id:'P1-09', piece:'hangsi', find:'bills it \\$399.29', repl:'bills it $399.29'},
{id:'P1-11', piece:'hangsi', find:'so it hears harmonies in the noise', repl:'so it hears harmonics in the noise'},
/* P1-13: 여는 작은따옴표 → ‘ … ’ (바르트 『증언의 믿음』과 아니킨 논문. 아니킨은 D.paper라 piece:'paper') */
{id:'P1-13a', piece:'arc', path:'body.chunks.11.f.en', re:true, find:"(^|[\\s(\\[—–>])'([^'<>]{1,40})'", repl:'$1‘$2’', n:9},
{id:'P1-13b', piece:'paper', re:true, find:"(^|[\\s(\\[—–>])'([^'<>]{1,40})'", repl:'$1‘$2’', n:8},

/* ── P2 ── */
{id:'P2-03', piece:'hangsi', path:'foot.en', find:'with a fixed face amount each year', repl:'by a fixed amount each year'},
{id:'P2-04', piece:'hangsi', find:'by the user. It measures the time between', repl:'by the user. The machine measures the time between'},
{id:'P2-05', piece:'hangsi', find:'the machine currently believes explains', repl:'the machine currently believes in explains'},
{id:'P2-06', piece:'hangsi', find:'half the frequency it currently believes.', repl:'half the frequency it currently believes in.'},
{id:'P2-07', piece:'hangsi', find:'the waveform the machine believes cannot explain', repl:'the waveform the machine believes in cannot explain'},
/* P2-08: P1-06에서 함께 고쳐짐(머리말과 마지막 문장만 기울임) */
{id:'P2-09', piece:'hangsi', find:'Lex I : Meaning', repl:'Lex I: Meaning'},
{id:'P2-10', piece:'hangsi', find:'end in u or an update Q and R', repl:'end in u or a update Q and R'},
{id:'P2-11', piece:'hangsi', find:'We call these characters.', repl:'We call these character.'},
{id:'P2-12', piece:'hangsi', find:'to correct an assumption that did not come from evidence by coherence or loudness.', repl:'to correct, by coherence or loudness, an assumption that did not come from evidence.'},
{id:'P2-13', piece:'hangsi', path:'bio.en', find:'VKHNC(/', repl:'VKHNC (/'},
{id:'P2-14', piece:'ghost2', find:'face of a dog we sense', repl:'face of a dog, we sense'},
{id:'P2-16', piece:'ghost2', find:'there are two practical directions forward', repl:'I see two practical directions forward'},
{id:'P2-17', piece:'paper', find:'All three of these NLP types,', repl:'All three NLP types (amplitude modulation, subharmonics and chaos),', n:3},
{id:'P2-18', piece:'aditya', find:'Unlike humans, an artificial cognitive prior', repl:'Unlike in humans, an artificial cognitive prior'},
{id:'P2-19', piece:'aditya', find:'I spot the ulvanas hiding there', repl:'I spot the Ulvanas hiding there'},
{id:'P2-20', piece:'boryeon', find:'When a grrrr… reaches us', repl:'When a deep, low grrrr… reaches us'},
{id:'P2-21', piece:'boryeon', find:'the shriek or roar of a huge beast.', repl:'the shriek of a huge beast or the roar of a howling middle-aged man.'},
{id:'P2-22', piece:'boryeon', find:'larger than it is required an evolution', repl:'larger than it is, required an evolution'},
{id:'P2-23', piece:'rohit', find:'apply to majority of musical works', repl:'apply to the majority of musical works'},
/* P2-24: 메모대로 쉼표만 지움(제목은 그대로) */
{id:'P2-24', piece:'rohit', find:'Sound Structure of Music</i> (1), describes', repl:'Sound Structure of Music</i> (1) describes'},
{id:'P2-25', piece:'rohit', find:'The changes in both of spectral envelope and fundamental frequency', repl:'The changes in both the spectral envelope and fundamental frequency.'},
{id:'P2-26', piece:'rohit', find:'how close the sound resembles a pure tone', repl:'how closely the sound resembles a pure tone'},
{id:'P2-27', piece:'rohit', find:'any analysis on timbre, is yet to be solved', repl:'any analysis on timbre is yet to be solved'},
{id:'P2-29', piece:'rohit', find:'In case of pink noise', repl:'In the case of pink noise'},
{id:'P2-30', piece:'rohit', find:'</i> (6), describes music and noise', repl:'</i> (6) describes music and noise'},
{id:'P2-31', piece:'rohit', find:'textures as their main component', repl:'textures as its main component'},
{id:'P2-32', piece:'rohit', find:'by the above factors causes', repl:'by the above factors, causes'},
{id:'P2-33', piece:'rohit', path:'body.en.43.num.4', find:'Emphasizing personal identity', repl:'Emphasizing personal identity.'},
/* P2-34: 메모의 문장으로 */
{id:'P2-34', piece:'arc', find:'as a whole, but means instead the techniques and perspectives for', repl:'as a whole, but instead, it really just surveys the techniques and perspectives for'},
{id:'P2-35', piece:'arc', find:'the whole process of doing it again as part of the film', repl:'the whole process of doing it again, as part of the film'},
{id:'P2-37', piece:'arc', find:'such as a peak: the cue score was made', repl:'such as a peak, the cue score was made'},
{id:'P2-38', piece:'arc', find:'both appear on these times.', repl:'both appear at those times.'},
{id:'P2-39', piece:'arc', find:'combining its knowledge with the LLM', repl:'combining their knowledge with the LLM'}
);
