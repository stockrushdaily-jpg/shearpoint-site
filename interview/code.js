/* Shearpoint code pad: original coding problems, a small editor, and a runner
   that checks answers in this browser. JavaScript runs in a Web Worker.
   Python runs with Pyodide, loaded from a public CDN on the first Python run.
   Nothing is sent to a server except the code note the AI interviewer reads. */
(function (root) {
  "use strict";

  /* All problems are written for Shearpoint. Tests: the first two are the examples shown. */
  const problems = [
    {id: "first-unique", title: "First one-time badge", level: "Easy",
      text: "A badge reader logs employee ID numbers in the order people tap in. Return the first ID that appears exactly once in the whole log. If every ID repeats, return -1.",
      say: "A badge reader logs employee IDs in the order people tap in. Return the first ID that shows up exactly once in the whole log, or minus one if every ID repeats.",
      fn: {py: "first_unique", js: "firstUnique"}, params: ["ids"],
      sig: {java: "class Solution {\n    public int firstUnique(int[] ids) {\n        \n    }\n}\n", cpp: "int firstUnique(vector<int>& ids) {\n    \n}\n"},
      tests: [[[4, 7, 4, 9, 7], 9], [[1, 1], -1], [[], -1], [[5], 5], [[2, 3, 2, 3, 8, 6, 8], 6], [[0, 0, 1], 1]],
      hints: ["Try counting how many times each ID shows up first.", "Once you have the counts, walk the log again in order and return the first ID with a count of one."],
      follow: ["What if the log never ends and you need the answer after every tap?"],
      big: "O(n) time and O(n) space",
      idea: "Count every ID with a hash map, then scan the log in order and return the first ID whose count is 1.",
      sol: {py: "from collections import Counter\n\ndef first_unique(ids):\n    count = Counter(ids)\n    for x in ids:\n        if count[x] == 1:\n            return x\n    return -1\n",
            js: "function firstUnique(ids) {\n  const count = new Map();\n  for (const x of ids) count.set(x, (count.get(x) || 0) + 1);\n  for (const x of ids) if (count.get(x) === 1) return x;\n  return -1;\n}\n"},
      k: ["hash map", "count", "two passes", "O(n)"]},
    {id: "merge-bookings", title: "Merge room bookings", level: "Medium",
      text: "Meeting room bookings come as [start, end] pairs in any order. Merge bookings that overlap or touch (one ends exactly when the next starts) and return the merged list sorted by start time.",
      say: "Meeting room bookings come as start and end pairs, in any order. Merge the ones that overlap or touch, and return the merged list sorted by start time.",
      fn: {py: "merge_bookings", js: "mergeBookings"}, params: ["bookings"],
      sig: {java: "class Solution {\n    public int[][] mergeBookings(int[][] bookings) {\n        \n    }\n}\n", cpp: "vector<vector<int>> mergeBookings(vector<vector<int>>& bookings) {\n    \n}\n"},
      tests: [[[[1, 3], [2, 6], [8, 10], [15, 18]], [[1, 6], [8, 10], [15, 18]]], [[[1, 4], [4, 5]], [[1, 5]]], [[], []], [[[5, 7], [1, 2]], [[1, 2], [5, 7]]], [[[1, 10], [2, 3], [4, 5]], [[1, 10]]], [[[6, 8], [1, 9], [2, 4]], [[1, 9]]]],
      hints: ["It gets much easier if the bookings are in order of start time.", "After sorting, compare each booking with the last merged one. If it starts before or when that one ends, stretch the end."],
      follow: ["How would you find the smallest number of rooms needed for all the bookings?"],
      big: "O(n log n) time for the sort, O(n) space for the output",
      idea: "Sort by start time. Keep a merged list; if the next booking starts at or before the last merged end, extend that end, otherwise add a new booking.",
      sol: {py: "def merge_bookings(bookings):\n    out = []\n    for s, e in sorted(bookings):\n        if out and s <= out[-1][1]:\n            out[-1][1] = max(out[-1][1], e)\n        else:\n            out.append([s, e])\n    return out\n",
            js: "function mergeBookings(bookings) {\n  const out = [];\n  for (const [s, e] of bookings.slice().sort((a, b) => a[0] - b[0])) {\n    if (out.length && s <= out[out.length - 1][1]) out[out.length - 1][1] = Math.max(out[out.length - 1][1], e);\n    else out.push([s, e]);\n  }\n  return out;\n}\n"},
      k: ["sort", "start time", "extend", "n log n"]},
    {id: "balanced", title: "Balanced brackets", level: "Easy",
      text: "A config line can contain the brackets ( ) [ ] { } mixed with other characters. Return true if every bracket is closed by the right kind, in the right order. Ignore all other characters.",
      say: "A config line has round, square and curly brackets mixed with other text. Return true if every bracket closes with the right kind, in the right order, and false otherwise.",
      fn: {py: "is_balanced", js: "isBalanced"}, params: ["s"],
      sig: {java: "class Solution {\n    public boolean isBalanced(String s) {\n        \n    }\n}\n", cpp: "bool isBalanced(string s) {\n    \n}\n"},
      tests: [["a(b[c]{d})", true], ["(]", false], ["((", false], ["", true], ["}{", false], ["x[y(z)]w", true], ["([)]", false]],
      hints: ["Think about which opening bracket needs to close first.", "Push opening brackets onto a stack. On a closing bracket, the top of the stack must be its match."],
      follow: ["What changes if the only bracket type is round brackets?"],
      big: "O(n) time and O(n) space",
      idea: "Use a stack. Push each opening bracket; for each closing bracket, pop and check it matches. The line is balanced if the stack ends empty.",
      sol: {py: "def is_balanced(s):\n    pairs = {')': '(', ']': '[', '}': '{'}\n    stack = []\n    for ch in s:\n        if ch in '([{':\n            stack.append(ch)\n        elif ch in pairs:\n            if not stack or stack.pop() != pairs[ch]:\n                return False\n    return not stack\n",
            js: "function isBalanced(s) {\n  const pairs = {')': '(', ']': '[', '}': '{'};\n  const stack = [];\n  for (const ch of s) {\n    if ('([{'.includes(ch)) stack.push(ch);\n    else if (pairs[ch]) { if (stack.pop() !== pairs[ch]) return false; }\n  }\n  return stack.length === 0;\n}\n"},
      k: ["stack", "push", "pop", "O(n)"]},
    {id: "longest-run", title: "Longest run of readings", level: "Medium",
      text: "You get unsorted integer sensor readings. Return the length of the longest group of consecutive integers you can make from them, like 4, 5, 6, 7. Duplicates count once. Aim for better than sorting.",
      say: "You get unsorted integer sensor readings. Return the length of the longest group of back-to-back integers you can build from them, like four, five, six, seven. Try to beat sorting.",
      fn: {py: "longest_run", js: "longestRun"}, params: ["nums"],
      sig: {java: "class Solution {\n    public int longestRun(int[] nums) {\n        \n    }\n}\n", cpp: "int longestRun(vector<int>& nums) {\n    \n}\n"},
      tests: [[[100, 4, 200, 1, 3, 2], 4], [[], 0], [[7, 7, 7], 1], [[0, -1, 1, 5, 6], 3], [[9, 1, 8, 2, 7, 3, 6], 4], [[10, 5, 12, 3, 55, 30, 4, 11, 2], 4]],
      hints: ["Sorting works in n log n. A set lets you check whether a number is present in constant time.", "Only start counting from a number whose number-minus-one isn't in the set, then count upward."],
      follow: ["Why is your loop still linear even though it has a while inside a for?"],
      big: "O(n) time and O(n) space",
      idea: "Put everything in a set. For each number that has no predecessor in the set, count upward while the next number exists, and keep the best length.",
      sol: {py: "def longest_run(nums):\n    have = set(nums)\n    best = 0\n    for x in have:\n        if x - 1 not in have:\n            y = x\n            while y + 1 in have:\n                y += 1\n            best = max(best, y - x + 1)\n    return best\n",
            js: "function longestRun(nums) {\n  const have = new Set(nums);\n  let best = 0;\n  for (const x of have) {\n    if (!have.has(x - 1)) {\n      let y = x;\n      while (have.has(y + 1)) y++;\n      best = Math.max(best, y - x + 1);\n    }\n  }\n  return best;\n}\n"},
      k: ["set", "predecessor", "linear", "O(n)"]},
    {id: "top-tags", title: "Top hashtags", level: "Medium",
      text: "Given a list of hashtags and a number k, return the k most used tags, most used first. Break ties alphabetically. k is never more than the number of different tags.",
      say: "Given a list of hashtags and a number k, return the k most used tags, most used first, with ties broken alphabetically.",
      fn: {py: "top_tags", js: "topTags"}, params: ["tags", "k"],
      sig: {java: "class Solution {\n    public List<String> topTags(String[] tags, int k) {\n        \n    }\n}\n", cpp: "vector<string> topTags(vector<string>& tags, int k) {\n    \n}\n"},
      tests: [[["ai", "ev", "ai", "chips", "ev", "ai"], 2, ["ai", "ev"]], [["b", "a", "c"], 2, ["a", "b"]], [["x"], 1, ["x"]], [["a", "b", "b", "a", "c"], 3, ["a", "b", "c"]], [["z", "y", "z", "y", "x", "x", "x"], 1, ["x"]]],
      hints: ["Start by counting each tag.", "Sort the tags by count from high to low, then by name, and take the first k. A heap of size k helps when the list is huge."],
      follow: ["How would you do this if the tags arrive as a live stream?"],
      big: "O(n + m log m) time with sorting, where m is the number of different tags; O(n log k) with a heap",
      idea: "Count tags in a hash map, sort by negative count and then name, and return the first k.",
      sol: {py: "from collections import Counter\n\ndef top_tags(tags, k):\n    count = Counter(tags)\n    return sorted(count, key=lambda t: (-count[t], t))[:k]\n",
            js: "function topTags(tags, k) {\n  const count = new Map();\n  for (const t of tags) count.set(t, (count.get(t) || 0) + 1);\n  return [...count.keys()].sort((a, b) => count.get(b) - count.get(a) || (a < b ? -1 : 1)).slice(0, k);\n}\n"},
      k: ["count", "sort", "heap", "tie"]},
    {id: "rotate", title: "Rotate an image", level: "Medium",
      text: "A square image is a grid of numbers. Return the image turned 90 degrees clockwise.",
      say: "A square image is stored as a grid of numbers. Return it turned ninety degrees clockwise.",
      fn: {py: "rotate", js: "rotate"}, params: ["grid"],
      sig: {java: "class Solution {\n    public int[][] rotate(int[][] grid) {\n        \n    }\n}\n", cpp: "vector<vector<int>> rotate(vector<vector<int>>& grid) {\n    \n}\n"},
      tests: [[[[1, 2], [3, 4]], [[3, 1], [4, 2]]], [[[1, 2, 3], [4, 5, 6], [7, 8, 9]], [[7, 4, 1], [8, 5, 2], [9, 6, 3]]], [[[5]], [[5]]], [[], []], [[[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12], [13, 14, 15, 16]], [[13, 9, 5, 1], [14, 10, 6, 2], [15, 11, 7, 3], [16, 12, 8, 4]]]],
      hints: ["Look at where the first row ends up after turning.", "The new row i is the old column i, read from bottom to top. Or: flip rows and columns, then reverse each row."],
      follow: ["Can you do it in place, with no second grid?"],
      big: "O(n²) time; O(n²) space for a new grid, O(1) extra in place",
      idea: "New row i is old column i read bottom to top. In place: transpose the grid, then reverse every row.",
      sol: {py: "def rotate(grid):\n    n = len(grid)\n    return [[grid[n - 1 - r][c] for r in range(n)] for c in range(n)]\n",
            js: "function rotate(grid) {\n  const n = grid.length;\n  return grid.map((_, c) => grid.map((__, r) => grid[n - 1 - r][c]));\n}\n"},
      k: ["column", "transpose", "reverse", "n squared"]},
    {id: "stamps", title: "Fewest stamps", level: "Medium",
      text: "You have stamps of some values, with as many of each as you want. Return the fewest stamps that add up to exactly the amount, or -1 if it can't be done.",
      say: "You have stamps of a few values, as many of each as you like. Return the fewest stamps that add up to exactly an amount, or minus one if it's impossible.",
      fn: {py: "fewest_stamps", js: "fewestStamps"}, params: ["values", "amount"],
      sig: {java: "class Solution {\n    public int fewestStamps(int[] values, int amount) {\n        \n    }\n}\n", cpp: "int fewestStamps(vector<int>& values, int amount) {\n    \n}\n"},
      tests: [[[1, 2, 5], 11, 3], [[2], 3, -1], [[1], 0, 0], [[1, 3, 4], 6, 2], [[5, 10, 25], 30, 2], [[4, 6], 7, -1], [[3, 7], 14, 2]],
      hints: ["Does always taking the biggest stamp work? Try values 1, 3 and 4 for an amount of 6.", "Build up the answer for every amount from 0 to the target: best[a] = 1 + the smallest best[a minus v]."],
      follow: ["How would you also return which stamps to use?"],
      big: "O(amount × number of values) time and O(amount) space",
      idea: "Dynamic programming: best[0] = 0, and best[a] = 1 + min(best[a - v]) over stamp values v. Greedy fails for values like 1, 3, 4.",
      sol: {py: "def fewest_stamps(values, amount):\n    INF = float('inf')\n    best = [0] + [INF] * amount\n    for a in range(1, amount + 1):\n        for v in values:\n            if v <= a and best[a - v] + 1 < best[a]:\n                best[a] = best[a - v] + 1\n    return best[amount] if best[amount] != INF else -1\n",
            js: "function fewestStamps(values, amount) {\n  const best = [0].concat(Array(amount).fill(Infinity));\n  for (let a = 1; a <= amount; a++) for (const v of values) if (v <= a) best[a] = Math.min(best[a], best[a - v] + 1);\n  return best[amount] === Infinity ? -1 : best[amount];\n}\n"},
      k: ["dynamic programming", "greedy", "subproblem", "table"]},
    {id: "islands", title: "Count the islands", level: "Medium",
      text: "A map is a list of strings where \"1\" is land and \"0\" is water. Land squares that touch up, down, left or right form one island. Return the number of islands.",
      say: "A map is a list of strings where one is land and zero is water. Land squares touching up, down, left or right form one island. Count the islands.",
      fn: {py: "count_islands", js: "countIslands"}, params: ["grid"],
      sig: {java: "class Solution {\n    public int countIslands(String[] grid) {\n        \n    }\n}\n", cpp: "int countIslands(vector<string>& grid) {\n    \n}\n"},
      tests: [[["11000", "11000", "00100", "00011"], 3], [["101", "010", "101"], 5], [[], 0], [["0"], 0], [["111", "010", "111"], 1], [["1"], 1]],
      hints: ["When you find a land square, how could you mark its whole island so you don't count it twice?", "Run a search, breadth-first or depth-first, from each unvisited land square, marking everything it reaches."],
      follow: ["What could go wrong with recursion on a very large map, and how would you avoid it?"],
      big: "O(rows × columns) time and space",
      idea: "Scan every square. Each unvisited land square starts a new island: count it and flood-fill its island with a queue or stack so it's marked visited.",
      sol: {py: "def count_islands(grid):\n    seen = set()\n    count = 0\n    for r in range(len(grid)):\n        for c in range(len(grid[r])):\n            if grid[r][c] == '1' and (r, c) not in seen:\n                count += 1\n                stack = [(r, c)]\n                seen.add((r, c))\n                while stack:\n                    y, x = stack.pop()\n                    for ny, nx in ((y+1, x), (y-1, x), (y, x+1), (y, x-1)):\n                        if 0 <= ny < len(grid) and 0 <= nx < len(grid[ny]) and grid[ny][nx] == '1' and (ny, nx) not in seen:\n                            seen.add((ny, nx))\n                            stack.append((ny, nx))\n    return count\n",
            js: "function countIslands(grid) {\n  const seen = new Set();\n  let count = 0;\n  for (let r = 0; r < grid.length; r++) for (let c = 0; c < grid[r].length; c++) {\n    if (grid[r][c] !== '1' || seen.has(r + ',' + c)) continue;\n    count++;\n    const stack = [[r, c]]; seen.add(r + ',' + c);\n    while (stack.length) {\n      const [y, x] = stack.pop();\n      for (const [ny, nx] of [[y + 1, x], [y - 1, x], [y, x + 1], [y, x - 1]]) {\n        if (grid[ny] && grid[ny][nx] === '1' && !seen.has(ny + ',' + nx)) { seen.add(ny + ',' + nx); stack.push([ny, nx]); }\n      }\n    }\n  }\n  return count;\n}\n"},
      k: ["breadth-first", "depth-first", "visited", "flood"]},
    {id: "window", title: "Best window of readings", level: "Easy",
      text: "Given a list of readings and a window size k, return the largest sum of any k readings in a row. The list always has at least k readings.",
      say: "Given a list of readings and a window size k, return the largest sum of any k readings in a row.",
      fn: {py: "max_window", js: "maxWindow"}, params: ["nums", "k"],
      sig: {java: "class Solution {\n    public int maxWindow(int[] nums, int k) {\n        \n    }\n}\n", cpp: "int maxWindow(vector<int>& nums, int k) {\n    \n}\n"},
      tests: [[[2, 1, 5, 1, 3, 2], 3, 9], [[5], 1, 5], [[-1, -2, -3], 2, -3], [[1, 2, 3, 4], 4, 10], [[4, -1, 2, 10, -5, 3], 2, 12]],
      hints: ["Adding up every window from scratch repeats a lot of work.", "Slide the window: add the reading that enters and subtract the one that leaves."],
      follow: ["What if k can change for each query? How would prefix sums help?"],
      big: "O(n) time and O(1) space",
      idea: "Sum the first k readings, then slide: add the new reading, subtract the one leaving, and keep the best sum.",
      sol: {py: "def max_window(nums, k):\n    cur = sum(nums[:k])\n    best = cur\n    for i in range(k, len(nums)):\n        cur += nums[i] - nums[i - k]\n        best = max(best, cur)\n    return best\n",
            js: "function maxWindow(nums, k) {\n  let cur = 0;\n  for (let i = 0; i < k; i++) cur += nums[i];\n  let best = cur;\n  for (let i = k; i < nums.length; i++) { cur += nums[i] - nums[i - k]; best = Math.max(best, cur); }\n  return best;\n}\n"},
      k: ["sliding window", "subtract", "O(n)", "running sum"]}
  ];
  problems.forEach(p => { p.cases = p.tests.map(t => ({args: t.slice(0, -1), want: t[t.length - 1]})); });

  const LANGS = {py: "Python", js: "JavaScript", java: "Java", cpp: "C++"};
  const runnable = lang => lang === "py" || lang === "js";
  const show = v => JSON.stringify(v);
  const callText = (p, lang, args) => `${p.fn[lang === "js" ? "js" : "py"]}(${args.map(show).join(", ")})`;

  function template(p, lang) {
    if (lang === "py") return `def ${p.fn.py}(${p.params.join(", ")}):\n    # Write your solution here\n    pass\n`;
    if (lang === "js") return `function ${p.fn.js}(${p.params.join(", ")}) {\n  // Write your solution here\n}\n`;
    return p.sig[lang] || "";
  }

  /* runners */
  const JS_WORKER = `self.onmessage = e => {
    const {code, fn, cases} = e.data; const logs = [];
    self.console = {log: (...a) => logs.push(a.map(x => typeof x === "string" ? x : JSON.stringify(x)).join(" ")), error: (...a) => logs.push(a.join(" ")), warn: (...a) => logs.push(a.join(" "))};
    let f;
    try { f = new Function(code + "\\n;return (typeof " + fn + " === 'function') ? " + fn + " : undefined;")(); }
    catch (err) { postMessage({error: (err && err.name ? err.name + ": " : "") + (err && err.message || err)}); return; }
    if (!f) { postMessage({error: "Couldn't find a function named " + fn + "."}); return; }
    const out = cases.map(args => { try { const v = f(...JSON.parse(JSON.stringify(args))); return {ok: true, v: v === undefined ? null : JSON.parse(JSON.stringify(v))}; } catch (err) { return {ok: false, err: (err && err.name ? err.name + ": " : "") + (err && err.message || err)}; } });
    postMessage({out, logs: logs.join("\\n").slice(-2000)});
  };`;
  const PY_VER = "0.27.2";
  const PY_RUN = [
    "import json, sys, io, traceback",
    "_out = io.StringIO()", "_old = sys.stdout", "sys.stdout = _out", "_res = {}",
    "try:",
    "    _ns = {}",
    "    exec(sp_code, _ns)",
    "    _f = _ns.get(sp_fn)",
    "    if not callable(_f):",
    "        _res = {'error': \"Couldn't find a function named \" + sp_fn + '.'}",
    "    else:",
    "        _rows = []",
    "        for _a in json.loads(sp_cases):",
    "            try:",
    "                _v = _f(*_a)",
    "                _rows.append({'ok': True, 'v': json.loads(json.dumps(_v))})",
    "            except Exception as _e:",
    "                _rows.append({'ok': False, 'err': type(_e).__name__ + ': ' + str(_e)})",
    "        _res = {'out': _rows}",
    "except Exception as _e:",
    "    _res = {'error': ''.join(traceback.format_exception_only(type(_e), _e)).strip()}",
    "finally:",
    "    sys.stdout = _old",
    "_res['logs'] = _out.getvalue()[-2000:]",
    "json.dumps(_res)"].join("\n");
  const PY_WORKER = `let py = null;
  self.onmessage = async e => {
    const {code, fn, cases} = e.data;
    try {
      if (!py) {
        importScripts("https://cdn.jsdelivr.net/pyodide/v${PY_VER}/full/pyodide.js");
        py = await loadPyodide({indexURL: "https://cdn.jsdelivr.net/pyodide/v${PY_VER}/full/"});
        postMessage({loaded: true});
      }
      py.globals.set("sp_code", code); py.globals.set("sp_fn", fn); py.globals.set("sp_cases", JSON.stringify(cases));
      const res = await py.runPythonAsync(${JSON.stringify(PY_RUN)});
      postMessage(JSON.parse(res));
    } catch (err) { postMessage({error: String(err && err.message || err).trim().split("\\n").slice(-3).join("\\n")}); }
  };`;
  const blobUrl = src => URL.createObjectURL(new Blob([src], {type: "application/javascript"}));
  let pyWorker = null, pyLoaded = false;

  function runIn(lang, code, fn, cases, onStatus) {
    return new Promise(resolve => {
      let w, timer, done = false;
      const finish = r => { if (done) return; done = true; clearTimeout(timer); if (lang === "js") w.terminate(); resolve(r); };
      const arm = ms => { clearTimeout(timer); timer = setTimeout(() => {
        if (lang === "py") { try { pyWorker.terminate(); } catch (_) {} pyWorker = null; pyLoaded = false; } else w.terminate();
        finish({error: pyLoaded || lang === "js" ? "Your code ran too long and was stopped. Check for an endless loop." : "Python didn't load. Check your connection and try again, or switch to JavaScript."});
      }, ms); };
      if (lang === "js") { w = new Worker(blobUrl(JS_WORKER)); arm(4000); }
      else {
        if (!pyWorker) pyWorker = new Worker(blobUrl(PY_WORKER));
        w = pyWorker;
        if (!pyLoaded && onStatus) onStatus("Loading Python. The first run takes a few seconds.");
        arm(pyLoaded ? 8000 : 45000);
      }
      w.onmessage = e => {
        if (e.data && e.data.loaded) { pyLoaded = true; onStatus && onStatus("Running…"); arm(8000); return; }
        finish(e.data || {error: "Something went wrong running your code."});
      };
      w.onerror = e => { e.preventDefault && e.preventDefault(); finish({error: e.message || "Something went wrong running your code."}); };
      w.postMessage({code, fn, cases});
    });
  }

  async function run(p, lang, code, all, onStatus) {
    const cases = all ? p.cases : p.cases.slice(0, 2);
    if (!runnable(lang)) return {skipped: true, total: p.cases.length, passed: 0, rows: []};
    const r = await runIn(lang, code, p.fn[lang], cases.map(c => c.args), onStatus);
    if (r.error) return {error: r.error, logs: r.logs || "", total: cases.length, passed: 0, rows: []};
    const rows = cases.map((c, i) => {
      const o = r.out[i] || {ok: false, err: "No result"};
      const ok = o.ok && show(o.v) === show(c.want);
      return {args: c.args, want: c.want, got: o.ok ? o.v : undefined, err: o.ok ? "" : o.err, ok};
    });
    return {rows, passed: rows.filter(x => x.ok).length, total: rows.length, logs: r.logs || "", all};
  }

  /* text for the AI interviewer to read */
  function note(p, lang, code, res, kind) {
    const head = kind === "submit" ? "The candidate pressed Submit on the coding problem." : kind === "run" ? "The candidate ran the examples." : "The candidate's code pad right now.";
    let t = `(${head} Language: ${LANGS[lang]}.\n\`\`\`\n${String(code).slice(0, 3500)}\n\`\`\``;
    if (res) {
      if (res.skipped) t += `\nRunning ${LANGS[lang]} isn't available in the pad, so read the code to judge it.`;
      else if (res.error) t += `\nIt didn't run: ${res.error}`;
      else {
        t += `\nTests: ${res.passed} of ${res.total} passed.`;
        const bad = res.rows.find(x => !x.ok);
        if (bad) t += ` First failure: ${callText(p, lang, bad.args)} should return ${show(bad.want)} but ${bad.err ? "raised " + bad.err : "returned " + show(bad.got)}.`;
      }
    }
    return t + ")";
  }

  /* the pad UI */
  function pad(o) {
    const $ = id => document.getElementById(id);
    const esc = t => String(t).replace(/[&<>"']/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]));
    const S = {p: null, lang: "py", bufs: {}, last: null, hints: 0, changedT: null, sentCode: ""};
    const ed = $("padCode"), gut = $("padGut");
    const lines = () => { const n = ed.value.split("\n").length; let s = ""; for (let i = 1; i <= n; i++) s += i + "\n"; gut.textContent = s; gut.scrollTop = ed.scrollTop; };
    const insert = text => {
      const a = ed.selectionStart, b = ed.selectionEnd;
      ed.setRangeText(text, a, b, "end");
      ed.dispatchEvent(new Event("input"));
    };
    ed.addEventListener("scroll", () => { gut.scrollTop = ed.scrollTop; });
    ed.addEventListener("keydown", e => {
      if (e.key === "Tab" && !e.shiftKey) { e.preventDefault(); insert(S.lang === "js" ? "  " : "    "); }
      else if (e.key === "Enter" && !e.isComposing) {
        e.preventDefault();
        const before = ed.value.slice(0, ed.selectionStart);
        const line = before.slice(before.lastIndexOf("\n") + 1);
        let ind = (line.match(/^\s*/) || [""])[0];
        if (/[:{[(]\s*$/.test(line)) ind += S.lang === "js" ? "  " : "    ";
        insert("\n" + ind);
      }
    });
    ed.addEventListener("input", () => {
      S.bufs[S.lang] = ed.value; lines();
      clearTimeout(S.changedT);
      S.changedT = setTimeout(() => { if (ed.value !== S.sentCode) { S.sentCode = ed.value; o.onCode && o.onCode(note(S.p, S.lang, ed.value, null, "live")); } }, 5000);
    });
    const setCode = v => { ed.value = v; S.bufs[S.lang] = v; lines(); };
    $("padLang").addEventListener("change", () => {
      S.lang = $("padLang").value;
      setCode(S.bufs[S.lang] != null ? S.bufs[S.lang] : template(S.p, S.lang));
      $("padRun").disabled = !runnable(S.lang);
      out(runnable(S.lang) ? "" : `${LANGS[S.lang]} can't run in the pad yet. Write it anyway: the interviewer reads your code. Python and JavaScript can run the tests.`);
    });
    const out = (html, cls) => { $("padOut").innerHTML = html; $("padOut").className = "padout" + (cls ? " " + cls : ""); };
    const fmt = res => {
      if (res.skipped) return `<p>${LANGS[S.lang]} can't run here yet, so the interviewer will read your code.</p>`;
      if (res.error) return `<p class="bad">It didn't run.</p><pre>${esc(res.error)}</pre>`;
      const rows = res.rows.map((x, i) => `<li class="${x.ok ? "ok" : "bad"}"><b>${x.ok ? "Passed" : "Failed"}</b> ${res.all && i >= 2 ? "Hidden test " + (i - 1) : "Example " + (i + 1)}${x.ok ? "" : `<br><code>${esc(callText(S.p, S.lang, x.args))}</code> should return <code>${esc(show(x.want))}</code>, ${x.err ? "but raised " + esc(x.err) : "got <code>" + esc(show(x.got)) + "</code>"}`}</li>`).join("");
      return `<p><b>${res.passed} of ${res.total}</b> ${res.all ? "tests" : "examples"} passed.</p><ul>${rows}</ul>${res.logs ? `<p class="small">Printed:</p><pre>${esc(res.logs)}</pre>` : ""}`;
    };
    const go = async all => {
      if (!S.p) return null;
      $("padRun").disabled = $("padSubmit").disabled = true;
      out("<p>Running…</p>");
      let res;
      try { res = await run(S.p, S.lang, ed.value, all, t => out(`<p>${esc(t)}</p>`)); }
      catch (err) { res = {error: String(err.message || err), rows: [], passed: 0, total: 0}; }
      $("padRun").disabled = !runnable(S.lang); $("padSubmit").disabled = false;
      out(fmt(res));
      return res;
    };
    $("padRun").addEventListener("click", async () => { const res = await go(false); if (res) { S.sentCode = ed.value; o.onRun && o.onRun(note(S.p, S.lang, ed.value, res, "run"), res); } });
    $("padSubmit").addEventListener("click", async () => {
      const res = await go(true); if (!res) return;
      S.last = {p: S.p, lang: S.lang, code: ed.value, res, hints: S.hints};
      S.sentCode = ed.value;
      o.onSubmit && o.onSubmit(note(S.p, S.lang, ed.value, res, "submit"), S.last);
    });
    $("padHint").addEventListener("click", () => { S.hints++; o.onHint && o.onHint(S.p.hints[Math.min(S.hints, S.p.hints.length) - 1], S.hints); });
    $("padTab").addEventListener("click", () => { ed.focus(); insert(S.lang === "js" ? "  " : "    "); });
    $("padHide").addEventListener("click", () => api.hide());

    const api = {
      open(p) {
        if (p && p !== S.p) {
          S.p = p; S.bufs = {}; S.hints = 0; S.last = null; S.sentCode = "";
          $("padTitle").textContent = p.title;
          $("padProb").innerHTML = `<p>${esc(p.text)}</p><p class="small">Examples</p>` + p.cases.slice(0, 2).map(c => `<pre>${esc(callText(p, S.lang === "js" ? "js" : "py", c.args))} → ${esc(show(c.want))}</pre>`).join("");
          setCode(template(p, S.lang)); out("");
          $("padRun").disabled = !runnable(S.lang);
        }
        $("pad").hidden = false; o.onToggle && o.onToggle(true);
      },
      hide() { $("pad").hidden = true; o.onToggle && o.onToggle(false); },
      reset() { S.p = null; S.last = null; S.bufs = {}; S.hints = 0; S.sentCode = ""; clearTimeout(S.changedT); out(""); api.hide(); },
      isOpen: () => !$("pad").hidden,
      problem: () => S.p,
      async final() {
        if (S.last || !S.p) return S.last;
        const code = ed.value;
        if (!code.trim() || code === template(S.p, S.lang)) return {p: S.p, lang: S.lang, code, res: null, hints: S.hints, empty: true};
        const res = await run(S.p, S.lang, code, true).catch(() => null);
        return (S.last = {p: S.p, lang: S.lang, code, res, hints: S.hints, unsent: true});
      }
    };
    return api;
  }

  root.SPCode = {problems, LANGS, template, run, note, pad, runnable};
})(typeof window !== "undefined" ? window : globalThis);
