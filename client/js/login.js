// 이미 로그인 중일때 로그인 화면으로 넘어갈때 예외처리
//로그인 안한 null도 아니고 잘못입력했을때의 undefined 도 아닐때만 정상 로그인으로 간주하고 조회페이지로
window.onload = ()=> {
  if (sessionStorage.getItem("loginkey") != null && sessionStorage.getItem("loginkey") != 'undefined') {
    alert('이미 로그인 중입니다.')
    window.location.href = "book.html"
  }
}

//로그인 함수 fetch호출
function Login() {
  fetch('http://localhost:3000/login', {
    method: 'post',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      userid: document.querySelector('#user_id').value,
      password: document.querySelector('#user_pw').value
    })
  })
    .then((resp) => {
      if (resp.status == 401) { //서버에서 쿼리 결과 없을때의 status
        alert('아이디 또는 비밀번호가 일치하지 않습니다');
        location.reload();
        return;
      }
      return resp.json(); 
    }) //return 한줄 함수로 암묵적 이런 아닐경우 return 반드시 있어야 다음 then 넘어감
    .then((data) => {
      if (data != null) {
        location.href = "book.html"
      }
      sessionStorage.setItem("loginkey", JSON.stringify(data));
      console.log(sessionStorage.getItem("loginkey"))
    })
    .catch((err) => console.log(err))
}



//엔터로도 로그인 가능하게
let id = document.querySelector('#user_id');
let pw = document.querySelector('#user_pw');
pw.addEventListener('keydown', enterKeyDown);
function enterKeyDown(e) {
  if (e.key == 'Enter') {
    e.preventDefault();
    Login();
  }
}


