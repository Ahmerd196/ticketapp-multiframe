const STORAGE='ticketapp_users', SESSION='ticketapp_session';
function register(user){ const u=JSON.parse(localStorage.getItem(STORAGE)||'[]'); if(u.find(x=>x.email===user.email)) throw 'User exists'; u.push(user); localStorage.setItem(STORAGE,JSON.stringify(u)); localStorage.setItem(SESSION,JSON.stringify(user)); }
function login(email,password){ const u=JSON.parse(localStorage.getItem(STORAGE)||'[]'); const user=u.find(x=>x.email===email && x.password===password); if(!user) throw 'Incorrect'; localStorage.setItem(SESSION,JSON.stringify(user)); }
function getSession(){ const s=localStorage.getItem(SESSION); return s?JSON.parse(s):null }
function clearSession(){ localStorage.removeItem(SESSION) }
function requireAuth(){ if(!getSession()){ location='/login'; return false } return true }
window.authLib={register,login,getSession,clearSession,requireAuth}
