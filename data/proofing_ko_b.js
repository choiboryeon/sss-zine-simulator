/* 한국어판 B: 영문 교정 P3 · P4 · P5에 대응. 항목마다 lang:'ko'. 형식은 index.html의 applyProof 설명 참조 */
window.PROOF.push(
  /* ── P3 · 글 안의 일관성 ── */
  /* [다이얼] 문단 → 「다이얼」: 같은 글 ko.110의 「다이얼」에 맞춤 (영문 P3-04와 같은 문제) */
  {id:'K-P3-04', lang:'ko', piece:'hangsi', path:'body.ko.72', find:'앞서 [다이얼] 문단에서', repl:'앞서 「다이얼」에서'},
  /* 12000 → 12,000: 천 단위 쉼표 */
  {id:'K-P3-14', lang:'ko', piece:'aditya', path:'body.ko.31', find:'12000 Hz', repl:'12,000 Hz'},
  /* 참고문헌 1의 제목: 본문 『음악의 소리 구조(Sound Structure in Music)』와 같게 in 소문자 */
  {id:'K-P3-17', lang:'ko', piece:'rohit', path:'body.ko.57.ol.0', find:'Sound Structure In Music', repl:'Sound Structure in Music'},
  /* 참고문헌 4 끝 마침표 누락 */
  {id:'K-P3-20', lang:'ko', piece:'rohit', path:'body.ko.57.ol.3', find:'doi: 10.3389/fpsyg.2018.02118', repl:'doi: 10.3389/fpsyg.2018.02118.'},
  /* 편집자 각주 6: 본문에 표시 6, 캡션의 각주는 영문 P3-22b와 같은 내어쓰기 꼴로 '6.' */
  {id:'K-P3-22a', lang:'ko', piece:'arc', path:'body.chunks.6.f.ko.56', find:'『앨저논에게 꽃을』이라는', repl:'『앨저논에게 꽃을』<sup>6</sup>이라는'},
  {id:'K-P3-22b', lang:'ko', piece:'arc', path:'body.chunks.6.f.ko.57.cap', re:true, find:'^(\\[편집자 각주\\] 『앨저논에게 꽃을[\\s\\S]*)$',
    repl:'<span style="display:block;padding-left:1.6em;text-indent:-1.6em"><b style="font-weight:400;display:inline-block;width:1.6em;text-indent:0">6.</b>$1</span>'},
  /* 영화 제목 7: 이 글의 다른 자리처럼 〈7〉 */
  {id:'K-P3-24', lang:'ko', piece:'arc', path:'body.chunks.9.t.ko.1', find:'영화의 제목인 7에', repl:'영화의 제목인 〈7〉에'},
  /* 팟캐스트 이름은 〈Unexplainable〉(주 1)처럼 〈 〉, 에피소드는 주 1·6처럼 따옴표 */
  {id:'K-P3-26', lang:'ko', piece:'arc', path:'body.chunks.11.f.ko.28', find:'팟캐스트 Radiolab이 2026년 11월에 공개한 에피소드 〈Terminal Delirium〉이', repl:'팟캐스트 〈Radiolab〉이 2026년 11월에 공개한 에피소드 “Terminal Delirium”이'},
  {id:'K-P3-28', lang:'ko', piece:'arc', path:'body.chunks.11.f.ko.66.ol.5', find:'Radiolab, ', repl:'〈Radiolab〉, '},

  /* ── P5 · 질의 / 선택 ── */
  /* 들머리 제목 '빈 서판'만 굵게: 다른 들머리(옥타브 검산, 첫 믿음 등)처럼 기울임 */
  {id:'K-P5-13', lang:'ko', piece:'hangsi', path:'body.ko.134', find:'<b>빈 서판</b>', repl:'<i>빈 서판</i>'},
  /* 산의 포먼트를 나무·대상 프로필처럼 낮은 것부터 */
  {id:'K-P5-25', lang:'ko', piece:'aditya', path:'body.ko.52.dl.1.1', find:'5625, 2245, 1994, 1025 Hz', repl:'1025, 1994, 2245, 5625 Hz'},
  /* 한국어판에는 한국어 풀이만 실림 (영문판 P5-28의 거울) */
  {id:'K-P5-28', lang:'ko', piece:'aditya', path:'body.ko.71', find:'한국어와 영어는 개념을 옮긴 풀이이지', repl:'한국어는 개념을 옮긴 풀이이지'},
  /* 발성관은 팔이 아니라 팔입에 있음 */
  {id:'K-P5-31', lang:'ko', piece:'aditya', path:'body.ko.93', find:'팔 속 관들의 층', repl:'팔입 속 관들의 층'},
  /* 주 10에 연도 2022 */
  {id:'K-P5-39', lang:'ko', piece:'boryeon', path:'body.ko.28.ol.9', find:'Proc. R. Soc. B 289: 20220429.', repl:'Proc. R. Soc. B 289: 20220429, 2022.'},
  /* 편집자 각주 4와 어긋남: 고아는 폴레트뿐 */
  /* K-P5-62는 유령2 발표 원문이라 적용하지 않음(확인 필요): '폐허 속에서 고아 아이들이,' */
);
