async function startup() {
  try {
    await ensureFreshTabLogout();
    let dashboard;
    try {
      dashboard = await request('/api/dashboard');
    } catch (error) {
      if (error.status !== 401) throw error;
    }
    if (!dashboard) return authView();
    applyDashboard(dashboard);
    go(isAdmin() ? 'admin' : 'overview', { focus: false });
  } catch (error) {
    auth.innerHTML = `<section class="auth-card"><h1>${bankName}</h1><p role="alert">${escapeHtml(error.message)}</p>${btn('Try again', 'data-retry-startup', 'reset', 'primary')}</section>`;
  }
}

startup();
