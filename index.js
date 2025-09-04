const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const todoRoutes = require('./routes/todo');

const app = express();
const PORT = process.env.PORT || 5000;

// MongoDB 연결 - MONGO_URI 환경변수 사용
const MONGODB_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/todo-app';

mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('연결 성공~~~~~');
    console.log(`MongoDB 데이터베이스: ${MONGODB_URI}`);
  })
  .catch((error) => {
    console.error('MongoDB 연결 실패:', error);
  });

// 간단한 CORS 설정 - 모든 origin 허용
app.use(cors({
  origin: true, // 모든 origin 허용
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Accept']
}));

// 미들웨어
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// 보안 헤더 설정
app.use((req, res, next) => {
  res.header('X-Content-Type-Options', 'nosniff');
  res.header('X-Frame-Options', 'DENY');
  res.header('X-XSS-Protection', '1; mode=block');
  res.header('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

// 기본 라우트
app.get('/', (req, res) => {
  res.json({ message: 'Backend API 서버가 실행 중입니다!' });
});

// Todo 라우터 사용
app.use('/api/todos', todoRoutes);

// 404 에러 처리
app.use('*', (req, res) => {
  res.status(404).json({ error: '요청한 경로를 찾을 수 없습니다.' });
});

// 전역 에러 핸들러
app.use((error, req, res, next) => {
  console.error('에러 발생:', error);
  res.status(500).json({ 
    error: '서버 내부 오류가 발생했습니다.',
    message: process.env.NODE_ENV === 'development' ? error.message : '알 수 없는 오류'
  });
});

// 서버 시작
app.listen(PORT, () => {
  console.log(`서버가 포트 ${PORT}에서 실행 중입니다.`);
  console.log('CORS: 모든 origin 허용');
  console.log(`환경변수 MONGO_URI: ${process.env.MONGO_URI ? '설정됨' : '설정되지 않음'}`);
});
