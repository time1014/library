//도서조회 fetch 호출
fetch('http://localhost:3000/book')
      .then((resp) => resp.json())
      .then((data)=>{
        data.forEach((ele)=>{
          const tr = makeRow(ele)
          document.querySelector('#bookList tbody').appendChild(tr);
        });
      });

//도서 등록 행 추가 함수
function makeRow(ele ={}){
  const tr = document.createElement('tr');
        for (let prof of ['BOOK_ID','TITLE','AUTHOR','CREATED_AT']){
        const td = document.createElement('td');
          td.innerHTML = ele[prof];
          tr.appendChild(td);
  }
  //수정버튼 추가
  const udtd = document.createElement('td');
  const udbtn = document.createElement('button');
  udbtn.setAttribute('class', 'updateBtn');
  udbtn.innerHTML = '수정'
  udtd.appendChild(udbtn);
  tr.appendChild(udtd);

  //삭제버튼 추가
  const deltd = document.createElement('td');
  const btn = document.createElement('button'); 
  btn.setAttribute('class', 'delteBtn');
  btn.innerHTML = `삭제`;
  deltd.appendChild(btn);  
  tr.appendChild(deltd);
  btn.addEventListener('click', removeBook);

  return tr;
}

// 도서 추가 함수 fetch 호출
function addBook(){
        fetch('http://localhost:3000/book_insert',{
        method:'post',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({
          title: document.querySelector('#title').value,
          author:document.querySelector('#author').value,
        })
      })
      .then((resp)=>resp.json())
      .then((data)=>{
        if(data.ibook == "ADD"){
          let tr = makeRow(data);
          document.querySelector('#boardList tbody').appendChild(tr);
        }else{
          alert('등록중 예외발생');
        }
        
      })
      .catch((err)=>console.log(err))
      location.reload(true);
    }


// 수정 관리자만 가능
let selectBno = null; // 수정 버튼 2개중 첫번째 버튼에서 정의한 tr과 bno 변수를 두번째 버튼 함수에서 찾을수 없어서 전역변수 선언
const modal = document.querySelector('#modalcontainer');
const modalClose = document.querySelector('.closeBtn');
const modalComple = document.querySelector('#modalUpdateBtn');
  document.addEventListener('click', function (e) {
    if (e.target.classList.contains('updateBtn')) {
      if (jsonLogin.role == "USER") {
        alert('도서 정보 수정은 관리자만 가능합니다.')
        return;
      }
    const tr = e.target.closest('tr');
    selectBno = tr.children[0].innerText;
    document.querySelector('#titleupdate').value = tr.children[1].innerText;
    document.querySelector('#authorupdate').value = tr.children[2].innerText;
    modal.classList.add('on');

  }
});
modalClose.addEventListener('click',function(){
    modal.classList.remove('on');
});

//모달창 수정 버튼 이벤트 연결
modalComple.addEventListener('click', modalUpdate);

//모달창 수정 fetch호출
function modalUpdate() {

  const titleval = document.querySelector('#titleupdate').value;
  const authorval = document.querySelector('#authorupdate').value;

  fetch('http://localhost:3000/book_update', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      bno: selectBno,
      title: titleval,
      author: authorval
    })
  })
  .then((resp) => resp.json())
  .then((data) => {
    if (data.bookUpdate === "UPDATE") {
      location.reload();
    } else {
      alert('수정 중 예외 발생');
    }
  })
  .catch((err) => console.log(err));
}

//삭제함수
const removeBook = (e) => {
  if (jsonLogin.role == "USER") { //일반계정 삭제 제한
      alert('도서 삭제는 관리자만 가능합니다.')
      return;
    }
  const tr = e.target.parentElement.parentElement;
  const bno = tr.children[0].innerText;

  fetch('http://localhost:3000/book_delete/'+bno)
  .then((resp)=>resp.json())
  .then(()=>{
    if(ibook == "DELETE"){
      tr.remove();
      location.reload(true);
    }else{
      alert('삭제중 문제가 발생했습니다.');
    }
  });
  location.reload(true);
}

//로그인 안하고 조회페이지 접근시 예외처리
window.onload = ()=> {
  if (sessionStorage.getItem("loginkey") == null || sessionStorage.getItem("loginkey") == 'undefined') {
    alert('로그인 후 이용가능한 서비스입니다.')
    window.location.href = "login.html"
  }    
}

//대출 기록 페이지 이동
function loanPageMove(){
  window.location.href = "loan.html" 
}

//관리자만 등록 가능하도록 일반유저는 등록하는 부분 안보임
const jsonLogin = JSON.parse(sessionStorage.getItem("loginkey")); //role값에 접근하기 위해 객체로 변환
if (jsonLogin.role == "USER") {
  const inputForm = document.querySelector('#inputForm');
  inputForm.style.display = "none";

}

//로그아웃
function logout() {
  sessionStorage.removeItem("loginkey");
  window.location.href = "login.html";
}

