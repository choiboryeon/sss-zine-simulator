/* 한국어판 A: 영문 교정 P1 · P2에 대응. 항목마다 lang:'ko'. 형식은 index.html의 applyProof 설명 참조 */
window.PROOF.push(
/* ── P1 ── */
/* K-P1-01, 07, 10, 12: 제목에 달린 각주 3·14·21·23 → index.html에서 한국어판도 이미 고침(데이터 항목 없음) */
/* K-P1-02: 영문에서 곧은 따옴표를 둥근 따옴표로 바꾼 자리의 한국어 대응부. 한국어판은 곧은 따옴표(" ')가 그대로 찍혀
   같은 글 안의 “ ” ‘ ’와 섞였습니다(“이 신호는 무작위다" 처럼 한 쌍 안에서 섞인 곳도). 큰따옴표는 큰따옴표로, 작은따옴표는 작은따옴표로만 둥글게. 태그 속성과 아포스트로피(Venus', planet's)는 그대로 */
{id:'K-P1-02a', lang:'ko', piece:'hangsi', re:true, find:'(^|[\\s(\\[—–>])"', repl:'$1“', n:3},   /* 여는 큰따옴표: "진폭이 0이다 / "이런 방송이다 / 주27 "Will we talk */
{id:'K-P1-02b', lang:'ko', piece:'hangsi', re:true, find:'"(?![^<]*>)', repl:'”', n:4},   /* 닫는 큰따옴표(“이 신호는 무작위다" 포함) */
{id:'K-P1-02c', lang:'ko', piece:'hangsi', re:true, find:"(^|[\\s(\\[—–>])'([^'<>]{1,40})'", repl:'$1‘$2’', n:5},   /* '이만큼 … 있는' '보수적' '안전하다' '없음' '라디오 카메라' */
{id:'K-P1-02d', lang:'ko', piece:'boryeon', re:true, find:"(^|[\\s(\\[—–>])'([^'<>]{1,40})'", repl:'$1‘$2’', n:2},   /* '신성한 소음(Sacred Noise)' '유령 부대(Ghost Army)' */
{id:'K-P1-02e', lang:'ko', piece:'arc', path:'body.chunks.11.f.ko', re:true, find:'(^|[\\s(\\[—–>])"', repl:'$1“', n:5},   /* 『증언의 믿음』 주석의 글 제목 */
{id:'K-P1-02f', lang:'ko', piece:'arc', path:'body.chunks.11.f.ko', re:true, find:'"(?![^<]*>)', repl:'”', n:5},
/* K-P1-13: 여는 작은따옴표. 『증언의 믿음』 한국어 본문의 '…'(영문 ‘allusive sonification’ ‘atoms’ ‘heard’ ‘appearing’ 등의 대응부)와
   아니킨 논문 한국어판 참고문헌(영문 그대로 실린 'dist' 'annoying' 'leaked') */
{id:'K-P1-13a', lang:'ko', piece:'arc', path:'body.chunks.11.f.ko', re:true, find:"(^|[\\s(\\[—–>])'([^'<>]{1,40})'", repl:'$1‘$2’', n:10},
{id:'K-P1-13b', lang:'ko', piece:'paper', re:true, find:"'(dist|annoying|leaked)'", repl:'‘$1’', n:8},   /* ko, ko_short, ko_quarter 참고문헌 */

/* ── P2 ── */
/* K-P2-17: 축약본(ko_quarter 인쇄본, ko_short)에서 '세 NLP 유형'이 무엇인지 앞에 나열되지 않음 → 영문처럼 괄호로 밝힘.
   전문(ko)은 바로 앞 문장에서 셋을 들고 '이 세 NLP 유형'이라 하므로 그대로 */
{id:'K-P2-17', lang:'ko', piece:'paper', re:true, find:'(?<!이 )세 NLP 유형 모두 실험적으로', repl:'세 NLP 유형(진폭 변조, 서브하모닉스, 카오스) 모두 실험적으로', n:2}
/* ── 목록 확장: 따옴표 일관 ── K-P1-13b 뒤 아니킨 한국어 본문·설문 문구와 아카이브 발표 소개에 남은 곧은 따옴표도 둥근 따옴표로
   (영문판의 같은 자리는 원래 둥근 따옴표라 목록에 없던 곳. 한 글 안에서 섞이지 않게). 아포스트로피와 태그 속성은 건드리지 않음 */
,{id:'K-P1-13c', lang:'ko', piece:'paper', re:true, find:"(^|[\\s(\\[—–>])'([^'<>]{1,40})'", repl:'$1‘$2’', n:16},
{id:'K-P1-13d', lang:'ko', piece:'paper', re:true, find:'(^|[\\s(\\[—–>])"', repl:'$1“', n:8},
{id:'K-P1-13e', lang:'ko', piece:'paper', re:true, find:'"(?![^<]*>)', repl:'”', n:8},
{id:'K-P1-13f', lang:'ko', piece:'arc', path:'body.chunks.5.t.ko', re:true, find:"(^|[\\s(\\[—–>])'([^'<>]{1,40})'", repl:'$1‘$2’', n:4},
{id:'K-P1-13g', lang:'ko', piece:'arc', path:'body.chunks.7.t.ko', re:true, find:"(^|[\\s(\\[—–>])'([^'<>]{1,40})'", repl:'$1‘$2’', n:3}
);
