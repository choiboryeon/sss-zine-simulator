/* 1번 에디션: 0번 에디션(영문, 2026.12.15 인쇄, 20부) 뒤에 필자들이 보내온 수정사항. 한글과 영문을 함께 적습니다.
   data/proofing_*.js를 덮어쓴 글 위에 차례로 덮어씁니다. 0번 에디션을 볼 때는 쓰지 않습니다.
   형식은 index.html의 applyProof 설명 참조. 크레딧(2b)은 index.html의 credHTML에서 바꿉니다 */
window.EDITION_1=[
/* ── 주민경: 〈7〉 감독 노트 ── */
{id:'E1-7-ko', lang:'ko', piece:'arc', find:'포커스 아웃되며 하늘에서 마치는', repl:'포커스 아웃되며 하늘로 향하는'},
{id:'E1-7-en', piece:'arc', find:'goes out of focus and ends in the sky', repl:'goes out of focus and moves toward the sky'},

/* ── 박항시 ── */
/* 1) 수식: 왼쪽 정렬에 들여쓰기 */
{id:'E1-H1', op:'mark', piece:'hangsi', has:'f', key:'ind', value:1},
/* 들여쓴 폭에서 넘치는 식은 곱셈 앞에서 줄을 바꿉니다 */
{id:'E1-H1b-ko', lang:'ko', piece:'hangsi', find:'(Z[n] − X[n−1]) · ((P[n−1] + Q)', repl:'(Z[n] − X[n−1])<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;· ((P[n−1] + Q)'},
{id:'E1-H1b-en', piece:'hangsi', find:'(Z[n] − X[n−1]) · ((P[n−1] + Q)', repl:'(Z[n] − X[n−1])<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;· ((P[n−1] + Q)'},
/* 식 옆의 조건(n→∞ …)은 들여쓴 폭 안에 들어오도록 간격을 줄여 한 세로줄에 맞춥니다 */
{id:'E1-H1c-ko', lang:'ko', piece:'hangsi', find:'R/(m + n)&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(', repl:'R/(m + n)&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;('},
{id:'E1-H1d-ko', lang:'ko', piece:'hangsi', find:'1/(m + n)&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(', repl:'1/(m + n)&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;('},
{id:'E1-H1e-ko', lang:'ko', piece:'hangsi', find:'V[n]) / (m + n)&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(', repl:'V[n]) / (m + n)<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;('},
{id:'E1-H1f-ko', lang:'ko', piece:'hangsi', find:'→ Y[0]&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(', repl:'→ Y[0]&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;('},
{id:'E1-H1c-en', piece:'hangsi', find:'R/(m + n)&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(', repl:'R/(m + n)&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;('},
{id:'E1-H1d-en', piece:'hangsi', find:'1/(m + n)&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(', repl:'1/(m + n)&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;('},
{id:'E1-H1e-en', piece:'hangsi', find:'V[n]) / (m + n)&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(', repl:'V[n]) / (m + n)<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;('},
{id:'E1-H1f-en', piece:'hangsi', find:'→ Y[0]&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(', repl:'→ Y[0]&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;('},
{id:'E1-H1g-en', piece:'hangsi', find:'Since Q = 0, Y[n] = Y[0]', repl:'Since Q = 0,<br>Y[n] = Y[0]'},
/* 3) 용어 설명 앞의 변별 기호 */
{id:'E1-H3a-ko', lang:'ko', piece:'hangsi', re:true, find:'^이득\\(gain\\):$', repl:'◇ 이득(gain):'},
{id:'E1-H3b-ko', lang:'ko', piece:'hangsi', re:true, find:'^혁신\\(innovation\\):', repl:'◇ 혁신(innovation):'},
{id:'E1-H3a-en', piece:'hangsi', re:true, find:'^Gain:$', repl:'◇ Gain:'},
{id:'E1-H3b-en', piece:'hangsi', re:true, find:'^Innovation: measurement', repl:'◇ Innovation: measurement'},
/* 4) 각주 8, 5) 각주 10, 8) 각주 30 */
{id:'E1-H4', lang:'ko', piece:'hangsi', path:'foot.ko', find:'BF(bandpass filter)', repl:'BPF(bandpass filter)'},
{id:'E1-H5', lang:'ko', piece:'hangsi', path:'foot.ko', find:'假受金. ', repl:''},
{id:'E1-H8', lang:'ko', piece:'hangsi', path:'foot.ko', find:'視像, seeing.', repl:'seeing.'},
/* 6) 케플러 저서명: 긴 라틴어 낱말에 하이픈 자리(U+00AD)를 두어 앞 줄이 벌어지지 않게 */
{id:'E1-H6', lang:'ko', piece:'hangsi', find:'Mysterium Cosmographicum', repl:'Mysterium Cos\u00ADmo\u00ADgra\u00ADphi\u00ADcum'},
/* 7) 도판 묶음과 설명문은 index.html bodyBlocks에서 한 덩어리로 묶고, 제목은 앞 절의 묶음이 다 놓인 뒤에 옵니다. 음원 7–12는 바로 앞 문단으로 당겨 13–18과 마주 보게 합니다 */
{id:'E1-H7-ko', op:'move', piece:'hangsi', path:'body.ko', has:'"v7"', count:2, before:'에코는 반대로 듣는다'},
{id:'E1-H7-en', op:'move', piece:'hangsi', path:'body.en', has:'"v7"', count:2, before:'Echo listens the other way'},
/* 영문판의 이름은 VKHNC로만 */
{id:'E1-H9a', piece:'hangsi', path:'name.en', find:' <small>/ˈvɑ·kɑŋ·si/</small>', repl:''},
{id:'E1-H9b', piece:'hangsi', path:'bio.en', find:'VKHNC (/ˈvɑ·kɑŋ·si/)', repl:'VKHNC'},

/* ── 유령2: 발표 이미지 출처. HY울릉도는 둥근 따옴표가 전각 폭이라 벌어지므로 따옴표를 쓰지 않습니다 ── */
{id:'E1-G7-ko', op:'cap', lang:'ko', piece:'arc', img:'arc/g2i_07', add:'<br>출처: 고양시 일산동구 치매안심센터 마스코트 해마와 파이'},
{id:'E1-G7-en', op:'cap', piece:'arc', img:'arc/g2i_07', add:'<br>Source: Haema and Pai, mascots of the Ilsandong-gu Dementia Relief Center, Goyang'},
{id:'E1-G8-ko', op:'cap', lang:'ko', piece:'arc', img:'arc/g2i_08', add:'<br>출처: 위키피디아 Cupio dissolvi 문서, en.wikipedia.org/wiki/Cupio_dissolvi'},
{id:'E1-G8-en', op:'cap', piece:'arc', img:'arc/g2i_08', add:'<br>Source: Wikipedia, Cupio dissolvi, en.wikipedia.org/wiki/Cupio_dissolvi'},
{id:'E1-G9-ko', op:'cap', lang:'ko', piece:'arc', img:'arc/g2i_09', add:'<br>출처: 디멘시아뉴스, dementianews.co.kr/news/articleView.html?idxno=3574'},
{id:'E1-G9-en', op:'cap', piece:'arc', img:'arc/g2i_09', add:'<br>Source: Dementia News, dementianews.co.kr/news/articleView.html?idxno=3574'},
];
