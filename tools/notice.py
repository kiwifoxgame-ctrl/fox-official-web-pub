"""Maintenance notice shown at the top of the games (notice.js reads notice.json from this site).
  python tools/notice.py on  <game> [minutes=30] [--text "自訂訊息（繁中）"]   post + commit + push, then wait until it is live
  python tools/notice.py off <game>                                         remove + commit + push
  python tools/notice.py list
game: foxtd | foxsurvive | dualseal | foxrush | foxtower | all
Use: `on` right before a server deploy, deploy, check the server, then `off`. A notice also expires by itself
after <minutes>, so a forgotten `off` cannot leave the bar up for ever."""
import json, os, subprocess, sys, time, urllib.request
from datetime import datetime, timedelta, timezone
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); F = os.path.join(R, 'notice.json')
URL = 'https://kiwifoxgame-ctrl.github.io/fox-official-web-pub/notice.json'
GAMES = ['foxtd', 'foxsurvive', 'dualseal', 'foxrush', 'foxtower', 'all']
def git(*a): return subprocess.run(['git', '-C', R, *a], capture_output=True, text=True, encoding='utf-8')
def load():
    try: return json.load(open(F, encoding='utf-8'))
    except Exception: return {}
def live():
    try: return json.loads(urllib.request.urlopen(URL + '?t=%d' % time.time(), timeout=15).read().decode('utf-8'))
    except Exception: return None
def push(d, msg):
    now = datetime.now(timezone.utc)
    d = {k: v for k, v in d.items() if datetime.fromisoformat(v['until']) > now}          # drop expired ones
    open(F, 'w', encoding='utf-8', newline='\n').write(json.dumps(d, ensure_ascii=False, indent=1) + '\n')
    git('pull', '-q', '--rebase', '--autostash'); git('add', 'notice.json')
    if git('diff', '--cached', '--quiet').returncode == 0: return d
    git('commit', '-q', '-m', msg); r = git('push', '-q')
    if r.returncode != 0: sys.exit('push failed: ' + r.stderr.strip())
    return d
a = sys.argv[1:]
if not a or a[0] == 'list':
    print('local:', json.dumps(load(), ensure_ascii=False)); print('live: ', json.dumps(live(), ensure_ascii=False)); sys.exit(0)
if len(a) < 2 or a[0] not in ('on', 'off') or a[1] not in GAMES: sys.exit(__doc__)
cmd, game = a[0], a[1]; d = load()
if cmd == 'on':
    rest = [x for x in a[2:] if x != '--text' and (a.index(x) == 0 or a[a.index(x) - 1] != '--text')]
    mins = int(rest[0]) if rest else 30
    n = {'until': (datetime.now(timezone.utc) + timedelta(minutes=mins)).strftime('%Y-%m-%dT%H:%M:%SZ')}
    if '--text' in a: n['text'] = {'zh-TW': a[a.index('--text') + 1]}
    d[game] = n; want = push(d, '[更新] 維護公告：%s 開始' % game)
else:
    d.pop(game, None); want = push(d, '[更新] 維護公告：%s 結束' % game)
for i in range(40):                                                                     # GitHub Pages takes about a minute
    if live() == want: print('%s %s: live after %ds' % (cmd, game, i * 6)); sys.exit(0)
    time.sleep(6)
sys.exit('pushed, but the live notice.json did not change within 4 minutes; check GitHub Pages')
