export async function initAuth() {
  const authenticated = await keycloak.init({ onLoad: 'login-required' });
  if (!authenticated) return keycloak.login();

  const name =
    keycloak.tokenParsed?.name ||
    keycloak.tokenParsed?.preferred_username;

  const el =
    document.querySelector('.ecors-fullname') ||
    document.querySelector('[data-testid="ecors-fullname"]');

  if (el) el.textContent = name || '';

  // set studentId
  window.currentStudentId = keycloak.tokenParsed?.preferred_username;

  // ใช้ redirect ไปหน้า home หลัง logout
  window.ecorsLogout = logout;
}


export function logout() {
  let redirectURL;

  // dev (localhost)
  if (window.location.hostname === "localhost") {
    redirectURL = "http://localhost:5173/";
  }

  // production 
  else {
    redirectURL = window.location.origin + "/intproj25/cs3/itb-ecors/";
  }

  return keycloak.logout({
    redirectUri: redirectURL
  });
}


export function getStudentId() {
  return keycloak.tokenParsed?.preferred_username || null;
}

export function getToken() {
  return keycloak.token;
}