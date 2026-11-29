const $ = id => document.getElementById(id);
const status = message => { $('status').textContent = message || ''; };
async function refresh() {
  const profiles = await window.nexora.listProfiles();
  const root = $('profiles'); root.replaceChildren();
  if (!profiles.length) {
    const empty = document.createElement('div'); empty.className = 'empty';
    empty.textContent = 'No profiles yet. Create your first isolated browser profile above.';
    root.append(empty); return;
  }
  for (const p of profiles) {
    const row = document.createElement('div'); row.className = 'profile';
    const avatar = document.createElement('div'); avatar.className = 'avatar'; avatar.textContent = (p.name || 'N').slice(0,1).toUpperCase();
    const info = document.createElement('div'); info.className = 'info';
    const name = document.createElement('strong'); name.textContent = p.name;
    const meta = document.createElement('small'); meta.textContent = 'Persistent session · created ' + new Date(p.createdAt).toLocaleDateString();
    info.append(name, meta);
    const actions = document.createElement('div'); actions.className = 'actions';
    const open = document.createElement('button'); open.textContent = 'Open browser'; open.addEventListener('click', async () => { try { await window.nexora.openProfile(p.id); status('Opened ' + p.name); } catch(e) { status(e.message); } });
    const del = document.createElement('button'); del.className = 'danger'; del.textContent = 'Delete'; del.addEventListener('click', async () => { if (!confirm('Delete profile metadata for "' + p.name + '"? Its Chromium session data may remain on disk.')) return; await window.nexora.deleteProfile(p.id); await refresh(); status('Profile removed from the list.'); });
    actions.append(open, del); row.append(avatar, info, actions); root.append(row);
  }
}
$('create').addEventListener('click', async () => {
  try { await window.nexora.createProfile($('name').value); $('name').value=''; await refresh(); status('Profile created.'); }
  catch(e) { status(e.message); }
});
$('name').addEventListener('keydown', e => { if (e.key === 'Enter') $('create').click(); });
refresh().catch(e => status(e.message));
