//회원가입 함수 fetch호출
function signUp() {
      fetch('http://localhost:3000/signup',{
        method:'post',
        headers:{'Content-Type':'application/json'}, 
        body:JSON.stringify({ 
          userid: document.querySelector('#user_id').value,
          password:document.querySelector('#user_pw').value,
          name:document.querySelector('#user_name').value
        })
      })
      .then((resp)=>resp.json())
      .then((data)=>{
        if(data.signbook == "OKsign"){
          alert('회원가입이 완료되었습니다')
          window.location.href = "login.html"
        }else{
          alert('회원가입중 문제가 발생했습니다 다시 시도해주세요')
        }
      })
      .catch((err) => {
        console.log(err);
      })
} 

//회원가입 아이디 입력수 제한조건
let idInput = document.querySelector('#user_id');
let passInput = document.querySelector('#user_pw');
let passCheckInput = document.querySelector('#user_pw_check');
    
  idInput.addEventListener('change', function () {
    let inputV = idInput.value;
    if (inputV.length < 5 || inputV.length > 10) {
      alert('아이디는 5글자 이상 10자리 이하로 작성해주세요');
      idInput.select();
    }
  })

//회원가입 비밀번호 입력수 제한조건
passInput.addEventListener('change', function () {
  let painputV = passInput.value;
  if (painputV.length < 8) {
    alert('비밀번호는 8자리 이상으로 작성해주세요');
    passInput.value = '';
    passInput.focus();
  }
})

//비밀번호 확인 체크
passCheckInput.addEventListener('change', function () {
  let paCheckInputV = passCheckInput.value;
  let painputV = passInput.value;
  //비밀번호 길이 체크
  if (paCheckInputV != painputV) {
    alert('비밀번호가 일치하지 않습니다');
    passCheckInput.value = '';
    passCheckInput.focus();
  }
})
