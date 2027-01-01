import http from 'node:http';
import crypto from 'node:crypto';
import { WebSocketServer, WebSocket } from 'ws';
import { generateRoomCode } from '@turbo-swipe/shared';
import { GameRoomController } from './room.js';

const PORT = Number(process.env.PORT || 8787);
const rooms = new Map<string, GameRoomController>();

// Periodic cleanup of expired empty rooms
setInterval(() => {
  for (const [code, room] of rooms.entries()) {
    if (room.isExpired) {
      room.stopLoop();
      rooms.delete(code);
    }
  }
}, 15_000);

function setCors(res: http.ServerResponse): void {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
}

function readJson(req: http.IncomingMessage): Promise<Record<string, unknown>> {
  return new Promise((resolve) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
      if (body.length > 16_384) req.destroy();
    });
    req.on('end', () => {
      try {
        resolve(body ? (JSON.parse(body) as Record<string, unknown>) : {});
      } catch {
        resolve({});
      }
    });
  });
}

function getOrCreateRoom(
  code: string,
  opts?: { name?: string; mode?: '1v1' | '2v2'; isPublic?: boolean; fillBots?: boolean }
): GameRoomController {
  const norm = code.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6) || generateRoomCode();
  let room = rooms.get(norm);
  if (!room) {
    room = new GameRoomController(norm, opts);
    rooms.set(norm, room);
  }
  return room;
}

const server = http.createServer(async (req, res) => {
  setCors(res);
  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);

  if (req.method === 'GET' && url.pathname === '/health') {
    let totalPlayers = 0;
    for (const r of rooms.values()) totalPlayers += r.playerCount;
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(
      JSON.stringify({
        ok: true,
        runtime: 'node-cloudrun',
        rooms: rooms.size,
        players: totalPlayers,
        uptimeSec: Math.round(process.uptime()),
      })
    );
    return;
  }

  if (req.method === 'GET' && url.pathname === '/api/rooms') {
    const list = Array.from(rooms.values())
      .filter((r) => r.isPublic && r.playerCount > 0)
      .map((r) => r.getSummary());
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ rooms: list }));
    return;
  }

  if (req.method === 'POST' && url.pathname === '/api/rooms') {
    const body = await readJson(req);
    let code = generateRoomCode();
    while (rooms.has(code)) code = generateRoomCode();
    const mode = body.mode === '2v2' ? '2v2' : '1v1';
    const room = getOrCreateRoom(code, {
      name: typeof body.name === 'string' ? body.name : `Arena ${code}`,
      mode,
      isPublic: body.isPublic !== false,
      fillBots: body.fillBots !== false,
    });
    res.writeHead(201, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(room.getSummary()));
    return;
  }

  if (req.method === 'POST' && url.pathname === '/api/quickmatch') {
    const body = await readJson(req);
    const mode = body.mode === '2v2' ? '2v2' : '1v1';
    // Find open public room with space
    let target: GameRoomController | undefined;
    for (const r of rooms.values()) {
      if (r.isPublic && r.mode === mode && r.playerCount > 0 && r.playerCount < r.maxPlayers && r.state.phase === 'lobby') {
        target = r;
        break;
      }
    }
    if (!target) {
      let code = generateRoomCode();
      while (rooms.has(code)) code = generateRoomCode();
      target = getOrCreateRoom(code, { name: `Quick ${mode.toUpperCase()}`, mode, isPublic: true, fillBots: true });
    }
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(target.getSummary()));
    return;
  }

  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: 'Not found' }));
});

const wss = new WebSocketServer({ noServer: true });

server.on('upgrade', (req, socket, head) => {
  const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
  const match = url.pathname.match(/^\/ws\/([A-Za-z0-9_-]{2,12})$/);
  if (!match) {
    socket.destroy();
    return;
  }
  const code = match[1].toUpperCase();
  const modeParam = url.searchParams.get('mode') === '2v2' ? '2v2' : '1v1';

  wss.handleUpgrade(req, socket, head, (ws: WebSocket) => {
    const room = getOrCreateRoom(code, { mode: modeParam });
    const playerId = `p_${crypto.randomBytes(4).toString('hex')}`;

    room.addConnection(
      {
        send: (data) => {
          if (ws.readyState === WebSocket.OPEN) ws.send(data);
        },
        close: (closeCode) => ws.close(closeCode),
      },
      playerId,
      url.searchParams.get('sid')
    );

    ws.on('message', (buf) => {
      room.handleMessage(playerId, buf.toString());
    });

    ws.on('close', () => {
      room.removeConnection(playerId);
    });

    ws.on('error', () => {
      room.removeConnection(playerId);
    });
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`[Turbo Swipe Cloud Run Server] Listening on http://0.0.0.0:${PORT}`);
});
