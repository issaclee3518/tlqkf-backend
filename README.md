# Backend API Server

Node.js와 Express.js를 사용한 백엔드 API 서버입니다.

## 설치 및 실행

### 1. 의존성 설치
```bash
npm install
```

### 2. 환경 변수 설정
프로젝트 루트에 `.env` 파일을 생성하고 다음 내용을 추가하세요:
```
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb+srv://issaclee6320_db_user:VOF1FQMpq06gU0aE@cluster0.lp1ajav.mongodb.net/
```

**중요**: `.env` 파일은 `.gitignore`에 포함되어 있어 Git에 커밋되지 않습니다.

### 3. MongoDB 설정
- **MongoDB Atlas 클라우드 서비스 사용**
- 연결 문자열: `mongodb+srv://issaclee6320_db_user:VOF1FQMpq06gU0aE@cluster0.lp1ajav.mongodb.net/`
- 데이터베이스: `todo-app` (자동 생성됨)

### 4. 개발 서버 실행
```bash
npm run dev
```

### 5. 프로덕션 서버 실행
```bash
npm start
```

## 사용 가능한 스크립트

- `npm start`: 프로덕션 모드로 서버 실행
- `npm run dev`: 개발 모드로 서버 실행 (nodemon 사용)
- `npm test`: 테스트 실행

## API 엔드포인트

- `GET /`: 서버 상태 확인
- `GET /api/todos`: 모든 할일 조회
- `POST /api/todos`: 할일 생성
- `GET /api/todos/:id`: 특정 할일 조회
- `PUT /api/todos/:id`: 할일 수정
- `DELETE /api/todos/:id`: 할일 삭제
- `PATCH /api/todos/:id/toggle`: 완료 상태 토글
- `GET /api/todos/stats/summary`: 할일 통계

## 포트

기본 포트는 5000입니다. `.env` 파일에서 PORT 환경 변수를 설정하여 변경할 수 있습니다.

## 데이터베이스

MongoDB Atlas 클라우드 서비스를 사용하며, 서버 시작 시 MongoDB 연결 상태를 콘솔에 출력합니다.

## CORS 및 보안 설정

### CORS 정책
- **개발 모드**: 모든 origin 허용
- **프로덕션 모드**: 허용된 origin만 접근 가능

### 보안 헤더
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `X-XSS-Protection: 1; mode=block`
- `Referrer-Policy: strict-origin-when-cross-origin`

### 허용된 HTTP 메서드
- GET, POST, PUT, DELETE, PATCH, OPTIONS

### 요청 크기 제한
- JSON: 10MB
- URL-encoded: 10MB

## 프론트엔드 연동

프론트엔드에서 API를 호출할 때는 다음 헤더를 포함하세요:
```javascript
headers: {
  'Content-Type': 'application/json',
  'Accept': 'application/json'
}
```

## 문제 해결

### CORS 오류가 발생하는 경우
1. `.env` 파일에서 `NODE_ENV=development`로 설정
2. 프론트엔드 origin이 허용 목록에 포함되어 있는지 확인
3. 브라우저 개발자 도구에서 네트워크 탭 확인

### MongoDB 연결 오류가 발생하는 경우
1. `.env` 파일에 올바른 `MONGO_URI`가 설정되어 있는지 확인
2. MongoDB Atlas 네트워크 액세스 설정 확인
3. 사용자명과 비밀번호가 올바른지 확인

### 환경변수가 읽어와지지 않는 경우
1. `.env` 파일이 프로젝트 루트에 있는지 확인
2. 파일명이 정확히 `.env`인지 확인 (확장자 없음)
3. 서버 재시작 후 환경변수 상태 확인
