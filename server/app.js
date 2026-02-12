const express = require('express');
const getConnection = require('./db');
const app = express();
const cors = require('cors');
const bcrypt = require('bcryptjs');
require('dotenv').config();


app.use(cors());
app.use(express.json());

//로그인
app.post('/login', async (req, res) => {
  const {userid, password} = req.body;
  const conn = await getConnection();
  const result = await conn.execute(
  `SELECT * FROM bookusers WHERE user_id = :userid`,
    {userid: userid}
);

if (result.rows.length > 0) {
  const user = result.rows[0];
  if (await bcrypt.compare(password, user.USER_PW) == true) { //아이디가 있으며 비번도 같을때
    //권한과 대출 반납때 쓸 세션에 저장할 값
    res.status(200).json({
      user_no: user.USER_NO,
      role: user.ROLE
    },
      console.log('로그인성공')
    );
  } else { //아이디는 있으나 비밀번호가 틀릴때
    console.log('아이디 또는 비밀번호가 틀립니다');
  }
}else{
  res.status(401).json(
    console.log('아이디 또는 비밀번호가 틀렸습니다.')
  );
}
});

//회원가입
app.post('/signup',async(req,res)=>{
  const conn = await getConnection();
  const { userid, name } = req.body;
  const Encrypt = bcrypt.genSaltSync(10); //얼마나 복잡하게 할지
  const ePassword = bcrypt.hashSync(req.body.password,Encrypt) //입력된 값 암호화
  const result = await conn.execute(
    `insert into bookusers (user_id,user_pw,user_name)values(:userid,:userpw,:username)`,{
      userid : userid,
      userpw : ePassword,
      username : name
    },{autoCommit : true}
  )
  if(result.rowsAffected){
    res.json({signbook:"OKsign"})
  }else{
    res.json({signbook:"NOsign"})
  }
})

//조회
app.get('/book', async (req, res) => {
  const conn = await getConnection();
  const { rows } = await conn.execute(
    `
    SELECT *
    FROM book
    ORDER BY book_id
    `
  );
  const json = JSON.stringify(rows);
  res.send(json);
})

//도서 등록
app.post('/book_insert',async(req,res)=>{
  const {title,author} = req.body;
  const conn = await getConnection();
  const result  = await conn.execute(
    `insert into book(title,author) values (:title,:author)`,
    {title , author} , {autoCommit : true}
  );
  if(result.rowsAffected){
    res.json({ibook:"ADD" ,TITLE : result.title,  AUTHOR : author })
  }else{
    res.json({ibook:"NOADD"})
  }
})

//도서 수정
app.post('/book_update', async (req, res) => {
  const { bno, title, author } = req.body;
  const conn = await getConnection();
  const result = await conn.execute(
    `update book
      set title = :title
      ,author = :author
      where book_id = :bno`,
    {bno : bno , 
      title:title,
      author:author}
    ,{autoCommit : true}
    );
  if(result.rowsAffected){
    res.json({bookUpdate:"UPDATE"});
  }else{
    res.json({bookUpdate:"ERR"});
  }
})


//도서 삭제
app.get('/book_delete/:bno', async (req, res) => {
  const bno = req.params.bno;
  const conn = await getConnection();
  const result = await conn.execute(
    `DELETE FROM book WHERE BOOK_ID = :bno`,
    { bno: bno }, { autoCommit: true }
  );
  if (result.rowsAffected) {
    res.json({ ibook: "DELETE" })
  } else {
    res.json({ ibook: "NOTDELETE" })
  }
});



//도서 대출
app.get('/loan', async (req, res) => {
  const conn = await getConnection();
  const { rows } = await conn.execute(
    `SELECT l.loan_id,
            bs.user_name,
            b.title,
            b.author,
            l.status
    FROM loan l
    JOIN bookusers bs ON l.user_no = bs.user_no
    JOIN book b ON l.book_id = b.book_id`
  );
  const json = JSON.stringify(rows);
  res.send(json);
})

//서버실행
app.listen(3000,()=>{
  console.log('http://localhost:3000');
}); 