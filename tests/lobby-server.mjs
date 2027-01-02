// Talks to the lobby server directly, including the ways a stranger might misuse it.
// Run it with: node tests/lobby-server.mjs   (or give the address of a running server to test that one)
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { startWorker } from './worker.mjs';

const given = process.argv[2];
const data = mkdtempSync(join(tmpdir(), 'turbo-swipe-'));
let worker = given ? { url: given, stop: async () => {} } : await startWorker(data);
const problems = [];
const check = (ok, what) => void (ok ? console.log('ok   ' + what) : problems.push(what));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const KEY = c => c.repeat(32);

const post = (path, body) => fetch(worker.url + path, { method: 'POST', body: JSON.stringify(body) }).then(r => r.json());
function connect(code, { sid = '', ...join } = {}) {
  const ws = new WebSocket(`${worker.url.replace('http', 'ws')}/ws/${code}?sid=${sid}`);
  const c = { ws, welcome: null, lobby: null, snap: null, closed: null, send: m => ws.send(typeof m === 'string' ? m : JSON.stringify(m)) };
  ws.onopen = () => c.send({ type: 'join', name: 'Pilot', ...join });
  ws.onclose = e => void (c.closed = e.code);
  ws.onmessage = e => {
    const m = JSON.parse(e.data);
    if (m.type === 'welcome') c.welcome = m;
    if (m.type === 'lobby_update') c.lobby = m;
    if (m.type === 'snapshot') c.snap = m;
  };
  c.me = () => c.lobby?.players.find(p => p.id === c.welcome.playerId);
  return c;
}
async function until(fn, what) {
  for (let i = 0; i < 400; i++) { if (fn()) return check(true, what); await sleep(50); }
  check(false, what);
}

try {
  const room = await post('/api/rooms', { name: '\u202eBad\u0000 name ' + 'x'.repeat(500), mode: '1v1', isPublic: true });
  check(/^[A-Z2-9]{6}$/.test(room.code), 'new lobbies get a 6-letter code');
  check(room.name.startsWith('Bad name x') && room.name.length <= 32, 'lobby names are cleaned and cut short');

  const a = connect(room.code, { sid: 'a', name: 'Jo', key: KEY('a') });
  await until(() => a.me()?.pid, 'a player gets a permanent id');
  const b = connect(room.code, {
    sid: 'b', name: '\u200bJo\u202e<img src=x>' + 'z'.repeat(900), key: KEY('b'),
    cosmetics: { modelId: '../../api/rooms?', wrapId: 'nope', paintHex: 'url(x)', accentHex: 1, boostColor: null, explosionStyle: {} }
  });
  await until(() => b.me()?.pid, 'a second player joins');
  check(b.me().pid !== a.me().pid, 'someone who copies a name still has a different id');
  check(b.me().name.startsWith('Jo<img') && b.me().name.length === 16, 'player names are cleaned and cut short');
  check(b.me().cosmetics.modelId === 'apex-gt' && /^#[0-9a-f]{6}$/.test(b.me().cosmetics.paintHex), 'made-up cars and colors are refused');
  check(!JSON.stringify([a.lobby, b.lobby, a.welcome, b.welcome]).includes(KEY('a')), "nobody is told another player's secret");

  for (const junk of ['null', '5', '[]', '{"type":"input"}', '{"type":"join","name":7,"cosmetics":4,"key":{}}', '{"type":"set_config","mode":"9v9"}']) b.send(junk);
  a.send({ type: 'set_config', mode: '9v9', botDifficulty: 'god' });
  await sleep(400);
  check(a.closed === null && b.closed === null && a.lobby.mode === '1v1' && a.lobby.botDifficulty === 'chill', 'broken messages change nothing');

  const c = connect(room.code, { sid: 'c' });
  await until(() => c.closed === 4002, 'a full lobby turns the next player away');

  b.send({ type: 'set_config', mode: '2v2' });
  await sleep(300);
  check(a.lobby.mode === '1v1', 'only the host changes the settings');
  a.send({ type: 'set_config', mode: '2v2', isPublic: false });
  await until(() => b.lobby.mode === '2v2' && b.lobby.isPublic === false, 'the host makes the lobby 2v2 and friends only');
  check(!(await fetch(worker.url + '/api/rooms').then(r => r.json())).rooms.some(r => r.code === room.code), 'a friends-only lobby is not listed');
  check((await post('/api/quickmatch', { mode: '2v2' })).code !== room.code, 'quick match never lands in a friends-only lobby');

  const d = connect(room.code, { sid: 'd' });
  await until(() => d.me(), 'a third player fits in 2v2');
  a.send({ type: 'set_config', mode: '1v1' });
  await sleep(300);
  check(a.lobby.mode === '2v2', 'three players cannot be squeezed into 1v1');

  const a2 = connect(room.code, { sid: 'a', name: 'Jo', key: KEY('a') });
  await until(() => a.closed === 4001 && a2.me()?.isHost && a2.lobby.players.length === 3, 'a returning tab gets its own seat and host role back');
  check(a2.lobby.players.filter(p => p.isHost).length === 1, 'there is one host');
  await until(() => a2.me().pid === a.me().pid, 'the permanent id stays the same');

  const own = a2.me().team;
  a2.send({ type: 'set_team', team: own });
  await sleep(300);
  check(a2.me().team === own, 'asking for the team you are on changes nothing');
  a2.send({ type: 'set_team', team: own === 'blue' ? 'orange' : 'blue' });
  a2.send({ type: 'start_match' });
  await until(() => d.snap?.state.cars.length === 4, 'the match starts');
  const late = connect(room.code, { sid: 'e', name: 'Late' });
  await until(() => late.snap?.state.cars.some(x => x.id === late.welcome.playerId && !x.isBot), "a friend who opens the link mid-match takes over a bot's car");

  // Losing the connection mid-match gives back the same car, not just any bot's
  const carOf = p => p.snap?.state.cars.findIndex(x => x.id === p.welcome.playerId);
  const seat = carOf(d);
  d.ws.close();
  await until(() => a2.snap.state.cars[seat].isBot, 'a bot drives for someone who drops out');
  const d2 = connect(room.code, { sid: 'd', name: 'Back' });
  await until(() => carOf(d2) === seat && !d2.snap.state.cars[seat].isBot, 'coming back gives them their own car');

  await until(() => a2.snap.state.phase === 'playing', 'play starts');
  d2.send({ type: 'input', input: { moveX: 1, moveY: 0, jump: false, jumpPressed: false, boost: true, airRoll: false } });
  await until(() => d2.snap.state.cars[seat].isBoosting, 'holding Boost boosts');
  d2.send({ type: 'input', input: { moveX: 'left', moveY: 7, boost: true, seq: 41, junk: 'x'.repeat(500) } });
  await until(() => a2.snap.inputs?.[d2.welcome.playerId]?.input.seq === 41, 'messages say which input the server is using');
  const used = a2.snap.inputs[d2.welcome.playerId];
  check(used.ticks > 0 && used.input.moveX === 0 && used.input.moveY === 1 && !('junk' in used.input), 'and for how long, without passing on made-up values');
  await sleep(1000);
  check(!d2.snap.state.cars[seat].isBoosting, 'the car stops when the phone goes quiet');

  for (const x of [a2, b, d2, late]) x.ws.close();

  const pair = await post('/api/rooms', { mode: '2v2', isPublic: false });
  const h = connect(pair.code, { sid: 'h' });
  await until(() => h.me(), 'a new 2v2 lobby opens');
  const g = connect(pair.code, { sid: 'g' });
  await until(() => h.lobby.players.length === 2, 'and a friend joins');
  await until(() => g.me(), 'who is told about it too');
  g.send({ type: 'set_team', team: h.me().team });
  await until(() => h.lobby.players[0].team === h.lobby.players[1].team, 'both pick the same team');
  h.send({ type: 'set_config', mode: '1v1' });
  await until(() => h.lobby.mode === '1v1' && h.lobby.players[0].team !== h.lobby.players[1].team, 'changing to 1v1 puts them on different teams');
  h.ws.close();
  g.ws.close();
  await sleep(500);
  if (!given) {
    await worker.stop();
    worker = await startWorker(data);
    const back = connect(room.code, { sid: 'z' });
    await until(() => back.welcome, 'a saved lobby opens again after the server restarts');
    check(back.welcome.mode === '2v2' && back.welcome.isPublic === false && back.welcome.state.phase === 'lobby', 'and it kept its settings');
    back.ws.close();
  }
  const unknown = connect('ZZZZ22', { sid: 'u' });
  await until(() => unknown.welcome?.isPublic === false, 'a code nobody set up is friends only');
  unknown.ws.close();
} catch (e) {
  problems.push(e.stack);
}
await worker.stop();
rmSync(data, { recursive: true, force: true });
for (const p of problems) console.error('FAIL ' + p);
process.exit(problems.length ? 1 : 0);
