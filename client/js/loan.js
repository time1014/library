fetch('http://localhost:3000/loan')
      .then((resp) => resp.json()) //return 없어도 됐던건 한줄이라 암묵적 리턴
      .then((data)=>{
        data.forEach((ele)=>{
          const tr = makeRow(ele)
          document.querySelector('#loanList tbody').appendChild(tr);
        });
      });



function makeRow(ele ={}){
  const tr = document.createElement('tr');
        for (let prof of ['LOAN_ID','USER_NAME','TITLE','AUTHOR','STATUS']){
        const td = document.createElement('td');
          td.innerHTML = ele[prof];
          tr.appendChild(td);
  }
  return tr;
}

const jsonLogin = JSON.parse(sessionStorage.getItem("loginkey")); //role값에 접근하기 위해 객체로 변환
window.onload = () => {
  if (jsonLogin == null ||jsonLogin.role == "USER"){
    alert('관리자만 접근할수 있습니다.');
    window.location.href = "book.html"
  }
}

//조회 페이지 이동 함수
function bookPageMove(){
  window.location.href = "book.html" 
}

//로그아웃함수
function logout() {
  sessionStorage.removeItem("loginkey");
  window.location.href = "login.html";
}