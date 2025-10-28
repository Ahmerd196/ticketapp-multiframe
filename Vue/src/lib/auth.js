const STORAGE='ticketapp_users', SESSION='ticketapp_session'
export function registerUser(user){ const users=JSON.parse(localStorage.getItem(STORAGE)||'[]'); if(users.find(u=>u.email===user.email)) throw new Error('User exists'); users.push(user); localStorage.setItem(STORAGE,JSON.stringify(users)); localStorage.setItem(SESSION,JSON.stringify(user)); return user }
export function loginUser(email,password){ const users=JSON.parse(localStorage.getItem(STORAGE)||'[]'); const u=users.find(x=>x.email===email && x.password===password); if(!u) throw new Error('Incorrect email or password'); localStorage.setItem(SESSION,JSON.stringify(u)); return u }
export function getSession(){ const s=localStorage.getItem(SESSION); return s?JSON.parse(s):null }
export function clearSession(){ localStorage.removeItem(SESSION) }
