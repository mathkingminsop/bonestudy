# 골학 라이트박스

개·고양이·말·소 골격 용어(뼈 49 + 관절 13)를 그림·라틴어 어근·간격반복 카드·시험으로 외우는 수의 해부학 학습 웹앱.
빌드 과정 없는 정적 사이트예요. Firebase 구글 로그인으로 학습 기록을 기기 간에 동기화하고, Cloudflare Workers(정적 파일)로 배포해요.

## 파일
- `index.html` 앱 전체 (그림, 용어, 카드, 퀴즈, 시험)
- `auth.js` Firebase 구글 로그인 + Firestore 동기화
- `firebase-config.js` Firebase 웹 설정값 (비워두면 로그인 없이 동작)
- `firestore.rules` Firestore 보안 규칙 (자기 기록만 읽기/쓰기)
- `manifest.json`, 아이콘, `og.png` 홈 화면 추가·링크 미리보기용

## 1. Firebase 설정
1. https://console.firebase.google.com 에서 프로젝트 만들기
2. 빌드 > Authentication > 시작하기 > 로그인 방법에서 **Google** 사용 설정
3. 빌드 > Firestore Database > 데이터베이스 만들기 (위치: asia-northeast3 서울)
4. Firestore > 규칙 탭에 `firestore.rules` 내용을 붙여넣고 게시
5. 프로젝트 설정 > 내 앱 > 웹 앱 추가(</>) → 나오는 `firebaseConfig` 값을 `firebase-config.js`에 붙여넣기
6. Authentication > 설정 > 승인된 도메인에 Cloudflare 주소(예: `bonestudy.<계정>.workers.dev`) 추가

## 2. Cloudflare 배포 (독일어 단어장 앱과 같은 방식: Workers 정적 파일 업로드)
1. Cloudflare 대시보드 > Workers & Pages > 만들기 > 정적 파일 업로드로 Worker `bonestudy` 생성
2. 이 저장소의 파일 **전부**(index.html, auth.js, firebase-config.js, manifest.json, favicon.ico, apple-touch-icon.png, icon-192.png, icon-512.png, og.png, _headers)를 올리고 Deploy
3. 주소: `https://bonestudy.<계정>.workers.dev`
4. 수정 후에는 Production > New deployment 에서 같은 파일 전부를 다시 올리기 (index.html만 올리면 아이콘이 404)
5. 배포 후 폰·컴퓨터에 열려 있는 앱은 모두 새로고침

## 저장되는 데이터
- 로그인 시 Firestore `users/{uid}`: 카드 상자 단계, 동물·범위 설정, 최근 시험 기록
- "내 사진 추가" 사진은 용량 때문에 각 기기(브라우저)에만 저장

## 그림·용어 출처
골격 그림은 이 앱을 위해 직접 그린 도식이에요. 용어는 수의해부학 한글 용어와 Nomina Anatomica Veterinaria(NAV) 표기를 따랐어요.
