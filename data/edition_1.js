/* 1번 에디션: 0번 에디션(영문, 2026.12.15 인쇄, 20부) 뒤에 필자들이 보내온 수정사항. 한글과 영문을 함께 적습니다.
   data/proofing_*.js를 덮어쓴 글 위에 차례로 덮어씁니다. 0번 에디션을 볼 때는 쓰지 않습니다.
   형식은 index.html의 applyProof 설명 참조. 크레딧(2b)은 index.html의 credHTML에서 바꿉니다 */
window.EDITION_1=[
/* ── 주민경: 〈7〉 감독 노트 ── */
{id:'E1-7-ko', lang:'ko', piece:'arc', find:'포커스 아웃되며 하늘에서 마치는', repl:'포커스 아웃되며 하늘로 향하는'},
{id:'E1-7-en', piece:'arc', find:'goes out of focus and ends in the sky', repl:'goes out of focus and moves toward the sky'},
/* 한글판 《7》 소개: 세션 3은 새 쪽에서(두 줄만 다음 쪽으로 넘어가지 않게) */
{id:'E1-7-pb-ko', op:'insert', lang:'ko', piece:'arc', path:'body.chunks.7.t.ko', at:7, value:{pb:1}},
/* 차례: 유령2의 토크 원고를 발간회 소개, 사진과 따로 찾아갈 수 있게 */
{id:'E1-toc-g2a', op:'set', piece:'arc', path:'events.1', key:'subs', value:[{tk:'arc2a', tag:1, ko:'유령2, 〈알고 싶은 것들이 많이 있어〉', en:'ghost2, <i>There Are Many Things I Want to Know</i>', sko:'토크', sen:'Talk'}]},
{id:'E1-toc-g2b', op:'set', piece:'arc', path:'body.chunks.6', key:'tks', value:'arc2a'},
/* 차례: 《7》의 갈래 이름 */
{id:'E1-toc7-ko', lang:'ko', piece:'arc', path:'events.2.tko', find:'영화', repl:'상영, 발표, 연주'},
{id:'E1-toc7-en', piece:'arc', path:'events.2.ten', find:'Film', repl:'Screening, presentations, performance'},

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

/* ── 유령2: 발표 이미지 출처. 편집자 각주에 이어 6~8번 각주로 ── */
/* 그림 설명에는 번호만 달고, 글은 다른 각주처럼 쪽 아래에 놓습니다. 한 쪽을 채우는 사진(7, 8번)의 각주는 마주 보는 본문 쪽 아래로 갑니다(index.html paginate의 XN) */
{id:'E1-G7-ko', op:'cap', lang:'ko', piece:'arc', img:'arc/g2i_07', add:'<sup>6</sup>'},
{id:'E1-G7-en', op:'cap', piece:'arc', img:'arc/g2i_07', add:'<sup>6</sup>'},
{id:'E1-G8-ko', op:'cap', lang:'ko', piece:'arc', img:'arc/g2i_08', add:'<sup>7</sup>'},
{id:'E1-G8-en', op:'cap', piece:'arc', img:'arc/g2i_08', add:'<sup>7</sup>'},
{id:'E1-G9-ko', op:'cap', lang:'ko', piece:'arc', img:'arc/g2i_09', add:'<sup>8</sup>'},
{id:'E1-G9-en', op:'cap', piece:'arc', img:'arc/g2i_09', add:'<sup>8</sup>'},
{id:'E1-G6n-ko', op:'insert', piece:'arc', path:'body.chunks.6.fn.ko', after:'<sup>5</sup>', value:"<sup>6</sup> 우리 자신의 동료와 소외감. 이미지 출처: 고양시 일산동구 치매안심센터 마스코트 '해마와 파이'."},
{id:'E1-G7n-ko', op:'insert', piece:'arc', path:'body.chunks.6.fn.ko', after:'<sup>6</sup>', value:"<sup>7</sup> 함께 해산되고 싶은 마음. 쿠피오 디솔비(Cupio dissolvi)는 '나는 해산되기를 바란다'는 뜻의 라틴어 구절로, 신약성경 「빌립보서」 1장 23절에서 왔다. 지상의 삶을 떠나 그리스도와 함께 있고 싶다는 바람을 가리켰으나, 이후 존재를 거부하거나 스스로 소멸하고 싶은 욕망을 뜻하는 말로도 쓰였다. 이미지는 독일 회히슈테트 안 데어 도나우의 존더하임 성 베드로와 바오로 성당 천장화(1756년경)의 일부다. 이미지 출처: <span class=\"nh\">https://en.wikipedia.org/wiki/Cupio_dissolvi</span> (사진: GFreihalter, CC BY-SA 3.0)."},
{id:'E1-G8n-ko', op:'insert', piece:'arc', path:'body.chunks.6.fn.ko', after:'<sup>7</sup>', value:"<sup>8</sup> 치매기술. 이미지 출처: <span class=\"nh\">https://www.dementianews.co.kr/news/articleView.html?idxno=3574</span>"},
{id:'E1-G6n-en', op:'insert', piece:'arc', path:'body.chunks.6.fn.en', after:'<sup>5</sup>', value:"<sup>6</sup> Our own colleagues and alienation. Image source: 'Haema and Pai', mascots of the Ilsandong-gu Dementia Relief Center, Goyang."},
{id:'E1-G7n-en', op:'insert', piece:'arc', path:'body.chunks.6.fn.en', after:'<sup>6</sup>', value:"<sup>7</sup> The wish to be dissolved together. <i>Cupio dissolvi</i>, 'I wish to be dissolved', is a Latin phrase from Philippians 1:23 in the New Testament. It expressed the wish to leave earthly life and be with Christ, and later also came to mean a rejection of existence or a desire for self-destruction. The image shows part of the painted ceiling (c. 1756) of the church of St Peter and Paul in Sonderheim, Höchstädt an der Donau, Germany. Image source: <span class=\"nh\">https://en.wikipedia.org/wiki/Cupio_dissolvi</span> (photo: GFreihalter, CC BY-SA 3.0)."},
{id:'E1-G8n-en', op:'insert', piece:'arc', path:'body.chunks.6.fn.en', after:'<sup>7</sup>', value:"<sup>8</sup> Dementia technology. Image source: <span class=\"nh\">https://www.dementianews.co.kr/news/articleView.html?idxno=3574</span>"},
/* 세 각주가 앞에 들어왔으므로 『앨저논에게 꽃을』 편집자 각주는 6번에서 9번으로 */
{id:'E1-G10a-ko', lang:'ko', piece:'arc', path:'body.chunks.6.f.ko.56', find:'<sup>6</sup>', repl:'<sup>9</sup>'},
{id:'E1-G10b-ko', lang:'ko', piece:'arc', path:'body.chunks.6.f.ko.57.cap', find:'>6.</b>', repl:'>9.</b>'},
{id:'E1-G10a-en', piece:'arc', path:'body.chunks.6.f.en.56', find:'<sup>6</sup>', repl:'<sup>9</sup>'},
{id:'E1-G10b-en', piece:'arc', path:'body.chunks.6.f.en.57.cap', find:'>6.</b>', repl:'>9.</b>'},

/* ── 주민경: 감독 노트를 〈7〉 스틸컷이 끝나는 곳, 부산 행사 사진 앞으로. 묶음 번호가 바뀌므로 맨 끝에 둡니다 ── */
{id:'E1-7-split', op:'split', piece:'arc', path:'body.chunks', img:'arc/gv_both'},
{id:'E1-7-move', op:'move', piece:'arc', path:'body.chunks', has:'〈7〉 감독 노트', before:'arc/gv_both'},
];
