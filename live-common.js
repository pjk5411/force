// Firebase 연결 공통 모듈 (수업 화면 · 학생 화면 · 리모컨이 함께 씀)
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import {
  getAuth, GoogleAuthProvider, signInWithPopup, signInAnonymously,
  onAuthStateChanged, signOut,
} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
import {
  getFirestore, doc, getDoc, setDoc, updateDoc, onSnapshot, collection,
  addDoc, query, where, getDocs, serverTimestamp, increment, deleteDoc, deleteField,
} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';
import { firebaseConfig } from './firebase-config.js';

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export {
  doc, getDoc, setDoc, updateDoc, onSnapshot, collection, addDoc, query, where,
  getDocs, serverTimestamp, increment, onAuthStateChanged, signOut, signInAnonymously, deleteDoc, deleteField,
};

// 학생 입장 주소 (QR 코드에 들어감)
export function studentUrl() {
  return new URL('student.html', import.meta.url).href.split('?')[0];
}

// 선생님 구글 로그인
export async function teacherLogin() {
  const p = new GoogleAuthProvider();
  p.setCustomParameters({ prompt: 'select_account' });
  const r = await signInWithPopup(auth, p);
  return r.user;
}

export function isTeacherUser(u) {
  return !!(u && !u.isAnonymous && u.email);
}

// 지금 로그인한 선생님이 연 수업 중 진행 중인 것 하나 찾기
export async function findMyActiveSession(uid) {
  const qs = await getDocs(query(collection(db, 'sessions'), where('owner', '==', uid), where('active', '==', true)));
  let best = null;
  qs.forEach((d) => {
    const v = d.data();
    const t = v.createdAt && v.createdAt.toMillis ? v.createdAt.toMillis() : 0;
    if (!best || t > best.t) best = { id: d.id, data: v, t };
  });
  return best;
}

// 4자리 입장 코드로 새 수업 열기
export async function createSession(uid, base) {
  for (let i = 0; i < 12; i++) {
    const code = String(Math.floor(1000 + Math.random() * 9000));
    const ref = doc(db, 'sessions', code);
    const old = await getDoc(ref);
    if (old.exists() && old.data().active) continue;
    await setDoc(ref, { ...base, owner: uid, active: true, push: null, cmd: null, createdAt: serverTimestamp() });
    return code;
  }
  throw new Error('입장 코드를 만들지 못했어요. 다시 눌러 주세요.');
}

// 글자를 화면에 안전하게 넣기
export function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

export function errMsg(e) {
  const c = (e && e.code) || '';
  if (c.includes('permission-denied')) return '권한이 없어요. 입장 코드나 선생님 계정을 확인해 주세요.';
  if (c.includes('popup-closed')) return '로그인 창이 닫혔어요. 다시 눌러 주세요.';
  if (c.includes('popup-blocked')) return '브라우저가 로그인 창을 막았어요. 팝업을 허용해 주세요.';
  if (c.includes('unauthorized-domain')) return '이 주소가 Firebase 승인된 도메인에 없어요.';
  if (c.includes('unavailable') || c.includes('network')) return '인터넷 연결을 확인해 주세요.';
  return (e && e.message) || '문제가 생겼어요.';
}
