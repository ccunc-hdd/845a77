const { ref, computed, reactive, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, createVNode, withCtx, Fragment, renderList, createBlock, createTextVNode, createCommentVNode, normalizeClass, withKeys, withModifiers, normalizeStyle, createStaticVNode  } = window.__HC_VUE__ || {};

const _hoisted_1 = {
  class: "wm-page",
  "data-page-archetype": "A6"
};
const _hoisted_2 = { class: "wm-head" };
const _hoisted_3 = { class: "wm-head-main" };
const _hoisted_4 = { class: "wm-sub" };
const _hoisted_5 = { class: "wm-head-ops" };
const _hoisted_6 = { class: "wm-field" };
const _hoisted_7 = { class: "wm-opt-title" };
const _hoisted_8 = { class: "wm-opt-meta" };
const _hoisted_9 = { class: "wm-mini-page" };
const _hoisted_10 = ["disabled"];
const _hoisted_11 = ["disabled"];
const _hoisted_12 = { class: "wm-field" };
const _hoisted_13 = {
  key: 0,
  class: "wm-hint"
};
const _hoisted_14 = { class: "wm-scroll" };
const _hoisted_15 = {
  class: "wm-cards",
  "aria-label": "概览对照"
};
const _hoisted_16 = ["title", "onClick"];
const _hoisted_17 = { class: "wm-card-top" };
const _hoisted_18 = { class: "wm-card-label" };
const _hoisted_19 = { class: "wm-card-unit" };
const _hoisted_20 = { class: "wm-card-pair" };
const _hoisted_21 = { class: "wm-card-mine" };
const _hoisted_22 = { class: "wm-card-base" };
const _hoisted_23 = { class: "wm-card-foot" };
const _hoisted_24 = { class: "wm-card-note" };
const _hoisted_25 = { class: "wm-bench-name" };
const _hoisted_26 = { class: "wm-bench-n" };
const _hoisted_27 = {
  key: 0,
  class: "wm-bench-tag"
};
const _hoisted_28 = { class: "wm-bench-rule" };
const _hoisted_29 = ["onKeydown"];
const _hoisted_30 = { class: "wm-slider" };
const _hoisted_31 = { class: "wm-tool-val" };
const _hoisted_32 = { class: "wm-tool-count" };
const _hoisted_33 = ["disabled"];
const _hoisted_34 = { class: "wm-cmp-head" };
const _hoisted_35 = { class: "wm-cmp-col wm-cmp-col--mine" };
const _hoisted_36 = ["title"];
const _hoisted_37 = { class: "wm-cmp-col wm-cmp-col--base" };
const _hoisted_38 = {
  key: 0,
  class: "wm-skeleton"
};
const _hoisted_39 = {
  key: 1,
  class: "wm-state wm-state--error"
};
const _hoisted_40 = {
  key: 2,
  class: "wm-state wm-empty"
};
const _hoisted_41 = {
  key: 3,
  class: "wm-cmp-body"
};
const _hoisted_42 = ["onMouseenter", "onClick"];
const _hoisted_43 = { class: "wm-cmp-side" };
const _hoisted_44 = { class: "wm-type" };
const _hoisted_45 = { class: "wm-num" };
const _hoisted_46 = { class: "wm-num" };
const _hoisted_47 = { class: "wm-track" };
const _hoisted_48 = { class: "wm-rate" };
const _hoisted_49 = { class: "wm-mid-pp" };
const _hoisted_50 = { class: "wm-mid-judge" };
const _hoisted_51 = { class: "wm-cmp-side wm-cmp-side--base" };
const _hoisted_52 = { class: "wm-type" };
const _hoisted_53 = { class: "wm-num" };
const _hoisted_54 = { class: "wm-num" };
const _hoisted_55 = { class: "wm-track" };
const _hoisted_56 = { class: "wm-rate" };
const _hoisted_57 = { class: "wm-cmp-total" };
const _hoisted_58 = { class: "wm-total-label" };
const _hoisted_59 = {
  class: "wm-diff",
  "aria-label": "差异表"
};
const _hoisted_60 = { class: "wm-sec-head" };
const _hoisted_61 = { class: "wm-sec-note" };
const _hoisted_62 = {
  key: 0,
  class: "wm-warn-note"
};
const _hoisted_63 = ["disabled"];
const _hoisted_64 = {
  key: 0,
  class: "wm-skeleton wm-skeleton--sm"
};
const _hoisted_65 = {
  key: 1,
  class: "wm-state wm-state--error"
};
const _hoisted_66 = {
  key: 2,
  class: "wm-state wm-empty"
};
const _hoisted_67 = ["onMouseenter", "onKeydown"];
const _hoisted_68 = ["title", "onClick"];
const _hoisted_69 = ["title"];
const _hoisted_70 = { class: "wm-num" };
const _hoisted_71 = { class: "wm-num" };
const _hoisted_72 = { class: "wm-num" };
const _hoisted_73 = { class: "wm-num" };
const _hoisted_74 = ["title"];
const _hoisted_75 = ["title", "onClick"];
const _hoisted_76 = { class: "wm-sec-foot" };
const _hoisted_77 = { class: "wm-foot-hint" };
const _hoisted_78 = {
  class: "wm-parts",
  "aria-label": "卷明细"
};
const _hoisted_79 = { class: "wm-sec-head" };
const _hoisted_80 = { class: "wm-sec-note" };
const _hoisted_81 = {
  key: 0,
  class: "wm-skeleton wm-skeleton--sm"
};
const _hoisted_82 = {
  key: 1,
  class: "wm-state wm-state--error"
};
const _hoisted_83 = {
  key: 2,
  class: "wm-state wm-empty"
};
const _hoisted_84 = ["onClick"];
const _hoisted_85 = { class: "wm-part-no" };
const _hoisted_86 = ["title"];
const _hoisted_87 = { class: "wm-tag wm-tag--type" };
const _hoisted_88 = { class: "wm-cell" };
const _hoisted_89 = { class: "wm-cell" };
const _hoisted_90 = { class: "wm-cell" };
const _hoisted_91 = {
  key: 0,
  class: "wm-part-body"
};
const _hoisted_92 = {
  key: 0,
  class: "wm-skeleton wm-skeleton--xs"
};
const _hoisted_93 = {
  key: 1,
  class: "wm-state wm-state--error wm-state--inline"
};
const _hoisted_94 = ["onClick"];
const _hoisted_95 = {
  key: 2,
  class: "wm-state wm-empty wm-state--inline"
};
const _hoisted_96 = {
  key: 3,
  class: "wm-item-grid"
};
const _hoisted_97 = { class: "wm-num" };
const _hoisted_98 = ["title"];
const _hoisted_99 = { class: "wm-num" };
const _hoisted_100 = { class: "wm-item-src" };
const _hoisted_101 = { class: "wm-sec-foot" };
const _hoisted_102 = { class: "wm-foot-hint" };
const COMPOSE_ROUTE = '/dynamic/lc_shijuan_dati_safe_exam/shijuan-bianpai-cz';
const PAGE_SIZE = 10;
const BENCH_MIN = 5;


const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const request = (window.__HC_REQUEST__ || function(){ return Promise.reject(new Error("request not injected")); });
// --- Browser Console & Prototype Safeguards ---
(function() {
  // Safeguard v-charts Vue 2 properties in Vue 3
  if (typeof Object !== 'undefined' && !Object.prototype.hasOwnProperty('_watchers')) {
    try {
      Object.defineProperty(Object.prototype, '_watchers', {
        get() { return []; },
        configurable: true
      });
    } catch (e) {}
  }

  const patchConsole = (method) => {
    const original = console[method];
    if (!original) return;
    console[method] = function(...args) {
      const safeArgs = args.map(arg => {
        if (arg && typeof arg === 'object') {
          try {
            String(arg);
            return arg;
          } catch (e) {
            return '[Unconvertible Object]';
          }
        }
        return arg;
      });
      try {
        original.apply(console, safeArgs);
      } catch (err) {}
    };
  };
  patchConsole('warn');
  patchConsole('error');
})();


const appId = (() => {
  if (window.__HC_APP_ID__) return window.__HC_APP_ID__
  const hit = String(location.pathname || '').match(/\/app\/([^/]+)\//);
  return hit ? hit[1] : '845a77'
})();

const callService = (code, body) => request({ url: '/api/lc/data-service/' + code, method: 'post', data: body || {} });
const unwrap = (res) => (res && res.data !== undefined ? res.data : res);
const rowList = (res) => {
  const body = unwrap(res);
  if (Array.isArray(body)) return body
  if (body && Array.isArray(body.rows)) return body.rows
  if (body && body.data && Array.isArray(body.data.rows)) return body.data.rows
  return []
};
const errText = (e) => {
  if (!e) return '服务异常'
  if (typeof e === 'string') return e
  return e.msg || e.message || (e.response && e.response.data && e.response.data.msg) || '服务异常'
};
const num = (v) => Number(v || 0);
const money = (v) => {
  const n = num(v);
  return Number.isInteger(n) ? String(n) : n.toFixed(1)
};
const num1 = (v) => {
  const n = num(v);
  return n ? n.toFixed(1) : '0'
};
const pct = (v) => (v === null || v === undefined || v === '' ? '—' : num(v).toFixed(1) + '%');
const signed = (v) => {
  const n = num(v);
  if (!n) return '0'
  return (n > 0 ? '+' : '') + money(n)
};
const ppText = (v) => {
  const n = num(v);
  if (!n) return '0.0 pp'
  return (n > 0 ? '+' : '') + n.toFixed(1) + ' pp'
};
const barWidth = (v) => {
  const n = Math.abs(num(v));
  return Math.max(2, Math.min(100, n)) + '%'
};
const deltaClass = (v) => {
  const n = num(v);
  if (n > 0) return 'wm-up'
  if (n < 0) return 'wm-down'
  return 'wm-flat'
};
const judgeText = (v) => {
  const n = num(v);
  if (n > 1) return '偏高'
  if (n < -1) return '偏低'
  return '持平'
};
const judgeTagClass = (v) => {
  const n = num(v);
  if (n > 1) return 'wm-tag--up'
  if (n < -1) return 'wm-tag--down'
  return 'wm-tag--flat'
};

const userId = ref('1');
const userName = ref('');
const scope = ref('mine');
const keyword = ref('');
const busy = ref(false);
const hint = ref('');
const lastRefresh = ref('');
const composeReady = ref(false);

const paperRows = ref([]);
const paperPage = ref(1);
const paperId = ref('');
const pickerLoading = ref(false);
const paperPages = computed(() => Math.max(1, Math.ceil(paperRows.value.length / PAGE_SIZE)));
const paperPageRows = computed(() => paperRows.value.slice((paperPage.value - 1) * PAGE_SIZE, paperPage.value * PAGE_SIZE));

const benchMode = ref('work');
const threshold = ref(0);
const ruleOpen = ref(false);

const myPaper = ref({});
const typeRowsRaw = ref([]);
const bench = ref({});
const benchTypes = ref({});
const diffRows = ref([]);
const partRows = ref([]);
const paperDiff = ref(0);

const compareState = ref('loading');
const compareError = ref('');
const diffState = ref('loading');
const diffError = ref('');
const partState = ref('loading');
const partError = ref('');

const expanded = reactive({});
const itemsMap = reactive({});
const itemState = reactive({});
const focusType = ref('');
const focusDiff = ref('');

const diffPage = ref(1);
const partPage = ref(1);

const formOpen = ref(false);
const formTitle = ref('试卷表单');
const formPath = ref('');
const formMode = ref('view');
const formId = ref('');
const listOpen = ref(false);
const listPath = ref('');
const listPreset = ref({});

const formPathOf = (table) => '/app/' + appId + '/dynamic/' + table + '/form';
const listPathOf = (table) => '/app/' + appId + '/dynamic/' + table + '/list';

const headSub = computed(() => {
  const who = userName.value ? userName.value + ' · ' : '';
  const paper = myPaper.value.title || '未选卷';
  const state = myPaper.value.state_name || '—';
  return who + paper + ' · ' + state + ' · 最近刷新 ' + (lastRefresh.value || '--:--')
});

const benchName = computed(() => {
  if (benchMode.value === 'std') return '标准结构（按本卷总分折算）'
  if (degraded.value) return '全公司基准均值'
  return benchMode.value === 'work' ? '同工种基准均值' : '全公司基准均值'
});

const degraded = computed(() => benchMode.value === 'work' && num(bench.value.work_n) < BENCH_MIN);
const benchEff = computed(() => (degraded.value ? 'all' : benchMode.value));

const stdScale = computed(() => {
  if (benchEff.value !== 'std' && benchMode.value !== 'std') return 1
  const avgTotal = num(bench.value.all_avg_total_score);
  const myTotal = num(bench.value.my_total_score);
  if (!avgTotal) return 1
  return myTotal / avgTotal
});

const base = computed(() => {
  const b = bench.value;
  const mode = benchEff.value;
  const work = mode === 'work';
  const k = benchMode.value === 'std' ? stdScale.value : 1;
  const pick = (w, a) => (work ? num(b[w]) : num(b[a]));
  return {
    n: work ? num(b.work_n) : num(b.all_n),
    part_cnt: pick('work_part_cnt', 'all_part_cnt'),
    item_cnt: pick('work_item_cnt', 'all_item_cnt'),
    total_score: benchMode.value === 'std' ? num(b.my_total_score) : pick('work_total_score', 'all_total_score'),
    avg_item_score: pick('work_avg_item_score', 'all_avg_item_score') * k,
    scoreScale: k
  }
});

const modeNote = computed(() => {
  if (benchMode.value === 'std') return '分值已按总分折算'
  return degraded.value ? '已降级' : '同口径'
});

const benchRule = computed(() => {
  if (degraded.value) return '同工种已发布卷仅 ' + num(bench.value.work_n) + ' 张，已改用全公司均值'
  if (benchMode.value === 'std') return '全公司均值按本卷总分折算，用于 100 分卷与 120 分卷互比'
  return '已发布卷按题型取均值，占比归一到 100%'
});

const myAvgItem = computed(() => {
  const n = num(myPaper.value.item_count);
  return n ? num(myPaper.value.score_sum) / n : 0
});

const cards = computed(() => {
  const b = base.value;
  const list = [
    { key: 'part', label: '大题数', unit: '个', mine: num(myPaper.value.part_count), base: b.part_cnt, type: '', tip: '本卷大题个数与基准均值' },
    { key: 'item', label: '题量', unit: '题', mine: num(myPaper.value.item_count), base: b.item_cnt, type: '', tip: '本卷试题行数与基准均值' },
    { key: 'score', label: '总分', unit: '分', mine: num(myPaper.value.total_score), base: b.total_score, type: '', tip: '本卷总分与基准平均总分' },
    { key: 'avg', label: '平均题分', unit: '分/题', mine: myAvgItem.value, base: b.avg_item_score, type: '', tip: '分值和 ÷ 题量，与基准同口径' }
  ];
  return list.map((card) => {
    const diff = num(card.mine) - num(card.base);
    return {
      ...card,
      mine: card.key === 'avg' ? num1(card.mine) : money(card.mine),
      base: card.key === 'avg' ? num1(card.base) : money(card.base),
      delta: diff,
      deltaText: signed(Math.round(diff * 10) / 10),
      note: num(card.base) ? '基准为已发布卷均值' : '基准缺值'
    }
  })
});

const typeRows = computed(() => {
  const map = {};
  typeRowsRaw.value.forEach((row) => {
    map[row.type_name] = {
      type_name: row.type_name,
      item_cnt: num(row.item_cnt),
      score_sum: num(row.score_sum),
      score_rate: row.score_rate === null ? null : num(row.score_rate),
      avg_item_score: num(row.avg_item_score),
      part_cnt: num(row.part_cnt)
    };
  });
  const bt = benchTypes.value;
  return Object.keys(map).map((name) => {
    const mine = map[name];
    const hit = bt[name] || {};
    const mode = benchEff.value;
    const rateSource = benchMode.value === 'std' ? num(hit.all_score_rate) : num(mode === 'work' ? hit.work_score_rate : hit.all_score_rate);
    const baseItem = num(mode === 'work' ? hit.work_item_cnt : hit.all_item_cnt);
    const baseScore = num(mode === 'work' ? hit.work_score_sum : hit.all_score_sum) * (benchMode.value === 'std' ? stdScale.value : 1);
    const baseRate = rateSource;
    return {
      ...mine,
      base_item_cnt: baseItem,
      base_score: baseScore,
      base_rate: baseRate,
      delta: num(mine.score_rate) - baseRate
    }
  })
});

const visibleTypes = computed(() => typeRows.value.filter((row) => Math.abs(num(row.delta)) >= num(threshold.value)));

const mineTotal = computed(() => {
  const acc = { cnt: 0, score: 0 };
  visibleTypes.value.forEach((row) => {
    acc.cnt += num(row.item_cnt);
    acc.score += num(row.score_sum);
  });
  return acc
});

const baseTotal = computed(() => {
  const acc = { cnt: 0, score: 0, rate: 0 };
  visibleTypes.value.forEach((row) => {
    acc.cnt += num(row.base_item_cnt);
    acc.score += num(row.base_score);
    acc.rate += num(row.base_rate);
  });
  const myRate = visibleTypes.value.reduce((sum, row) => sum + num(row.score_rate), 0);
  return { ...acc, delta: myRate - acc.rate }
});

const filteredDiff = computed(() => diffRows.value.filter((row) => Math.abs(num(row.delta)) >= num(threshold.value)));
const diffPageRows = computed(() => filteredDiff.value.slice((diffPage.value - 1) * PAGE_SIZE, diffPage.value * PAGE_SIZE));
const partPageRows = computed(() => partRows.value.slice((partPage.value - 1) * PAGE_SIZE, partPage.value * PAGE_SIZE));
const partPaperDiff = computed(() => {
  const first = partRows.value[0];
  return first ? num(first.paper_diff) : num(paperDiff.value)
});

const readUrl = () => {
  const search = new URLSearchParams(location.search || '');
  const pick = search.get('paperId');
  const benchArg = search.get('bench');
  const t = search.get('t');
  if (pick) paperId.value = String(pick);
  if (benchArg === 'work' || benchArg === 'all' || benchArg === 'std') benchMode.value = benchArg;
  if (t !== null && t !== '' && !Number.isNaN(Number(t))) threshold.value = Math.max(0, Math.min(10, Number(t)));
};

const writeUrl = () => {
  const search = new URLSearchParams(location.search || '');
  if (paperId.value) search.set('paperId', String(paperId.value));
  else search.delete('paperId');
  search.set('bench', benchMode.value);
  if (num(threshold.value)) search.set('t', String(threshold.value));
  else search.delete('t');
  const next = location.pathname + (search.toString() ? '?' + search.toString() : '');
  window.history.replaceState({}, '', next);
};

const checkCompose = async () => {
  try {
    const res = await request({ url: '/api/lowcode/page/registry', method: 'get', params: { route: COMPOSE_ROUTE } });
    const body = unwrap(res) || {};
    composeReady.value = Boolean(body && body.remoteUrl);
  } catch (e) {
    composeReady.value = false;
  }
};

const loadUser = async () => {
  try {
    const res = await request({ url: '/getInfo', method: 'get' });
    const body = unwrap(res) || {};
    const user = body.user || {};
    userId.value = String(user.userId || user.id || userId.value);
    userName.value = user.nickName || user.userName || '';
  } catch (e) {
    hint.value = '当前账号信息读取失败，按本人范围取数可能不准';
  }
};

const loadPapers = async (search) => {
  pickerLoading.value = true;
  keyword.value = search || '';
  try {
    const res = await callService('shijuan_my_paper_list', {
      authorId: String(userId.value || ''),
      scope: scope.value,
      keyword: keyword.value,
      page: 1,
      perPage: 200
    });
    paperRows.value = rowList(res);
    if (!paperRows.value.length && scope.value === 'mine') {
      scope.value = 'all';
      hint.value = '当前账号名下还没有卷，已切换为全部卷（只读对照）';
      pickerLoading.value = false;
      return loadPapers(search)
    }
    paperPage.value = 1;
    if (!paperId.value || !paperRows.value.some((row) => String(row.id) === String(paperId.value))) {
      paperId.value = paperRows.value.length ? String(paperRows.value[0].id) : '';
    }
  } catch (e) {
    hint.value = '卷清单加载失败：' + errText(e);
    paperRows.value = [];
  } finally {
    pickerLoading.value = false;
  }
};

const onPickSearch = (value) => {
  loadPapers(String(value || '').trim());
};

const turnPaper = (step) => {
  const next = paperPage.value + step;
  if (next < 1 || next > paperPages.value) return
  paperPage.value = next;
};

let compareSeq = 0;
let diffSeq = 0;
let partSeq = 0;

const loadHead = async () => {
  const seq = ++compareSeq;
  compareState.value = 'loading';
  compareError.value = '';
  if (!paperId.value) {
    compareState.value = 'empty';
    return
  }
  try {
    const [detailRes, typeRes, benchRes, benchTypeRes] = await Promise.all([
      callService('shijuan_my_paper_detail', { paperId: paperId.value }),
      callService('shijuan_my_type_stat', { paperId: paperId.value }),
      callService('shijuan_my_benchmark', { paperId: paperId.value }),
      callService('shijuan_my_bench_type', { paperId: paperId.value })
    ]);
    if (seq !== compareSeq) return
    myPaper.value = rowList(detailRes)[0] || {};
    typeRowsRaw.value = rowList(typeRes);
    bench.value = rowList(benchRes)[0] || {};
    const map = {};
    rowList(benchTypeRes).forEach((row) => {
      map[row.type_name] = row;
    });
    benchTypes.value = map;
    compareState.value = typeRowsRaw.value.length ? 'ready' : 'empty';
  } catch (e) {
    if (seq !== compareSeq) return
    compareState.value = 'error';
    compareError.value = errText(e);
  }
};

const loadDiff = async () => {
  const seq = ++diffSeq;
  diffState.value = 'loading';
  diffError.value = '';
  if (!paperId.value) {
    diffState.value = 'empty';
    return
  }
  try {
    const res = await callService('shijuan_my_diff_part', { paperId: paperId.value, page: 1, perPage: 50 });
    if (seq !== diffSeq) return
    const raw = rowList(res);
    diffRows.value = raw.map((row) => {
      const mode = benchEff.value;
      const hit = benchTypes.value[row.type_name] || {};
      const rateSource = benchMode.value === 'std' ? num(hit.all_score_rate) : num(mode === 'work' ? hit.work_score_rate : hit.all_score_rate);
      return {
        ...row,
        part_id: String(row.part_id || ''),
        base_rate: rateSource,
        delta: num(row.my_rate) - rateSource
      }
    });
    diffPage.value = 1;
    diffState.value = diffRows.value.length ? 'ready' : 'empty';
  } catch (e) {
    if (seq !== diffSeq) return
    diffState.value = 'error';
    diffError.value = errText(e);
  }
};

const loadParts = async () => {
  const seq = ++partSeq;
  partState.value = 'loading';
  partError.value = '';
  if (!paperId.value) {
    partState.value = 'empty';
    return
  }
  try {
    const res = await callService('shijuan_my_part_list', { paperId: paperId.value, page: 1, perPage: 50 });
    if (seq !== partSeq) return
    partRows.value = rowList(res).map((row) => ({ ...row, part_id: String(row.part_id || '') }));
    if (partRows.value.length) paperDiff.value = num(partRows.value[0].paper_diff);
    Object.keys(itemsMap).forEach((key) => delete itemsMap[key]);
    Object.keys(expanded).forEach((key) => delete expanded[key]);
    Object.keys(itemState).forEach((key) => delete itemState[key]);
    partPage.value = 1;
    partState.value = partRows.value.length ? 'ready' : 'empty';
  } catch (e) {
    if (seq !== partSeq) return
    partState.value = 'error';
    partError.value = errText(e);
  }
};

const loadItems = async (row) => {
  const key = String(row.part_id);
  itemState[key] = 'loading';
  try {
    const res = await callService('shijuan_my_part_items', { partId: row.part_id });
    itemsMap[key] = rowList(res);
    itemState[key] = 'ready';
  } catch (e) {
    itemState[key] = 'error';
    itemsMap[key] = [];
  }
};

const togglePart = (row) => {
  const key = String(row.part_id);
  if (expanded[key]) {
    expanded[key] = false;
    return
  }
  expanded[key] = true;
  if (!itemsMap[key]) loadItems(row);
};

const loadAll = async () => {
  busy.value = true;
  await loadHead();
  await loadDiff();
  await loadParts();
  lastRefresh.value = new Date().toTimeString().slice(0, 5);
  busy.value = false;
};

const reloadAll = () => {
  loadAll();
};

const onPaperChange = (value) => {
  paperId.value = String(value || '');
  writeUrl();
  loadAll();
};

const onBenchChange = () => {
  writeUrl();
  loadDiff();
};

const onThreshold = () => {
  diffPage.value = 1;
  writeUrl();
};

const stepThreshold = (step) => {
  const next = Math.max(0, Math.min(10, num(threshold.value) + step));
  if (next === num(threshold.value)) return
  threshold.value = next;
  onThreshold();
};

const resetThreshold = () => {
  threshold.value = 0;
  onThreshold();
};

const compareRef = ref(null);
const focusCard = (card) => {
  focusType.value = card.type || '';
  const el = compareRef.value;
  if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

const openForm = () => {
  if (!paperId.value) return
  formPath.value = formPathOf('lc_shijuan_safe_exam');
  formMode.value = 'view';
  formId.value = paperId.value;
  formTitle.value = '试卷详情（只读）';
  formOpen.value = true;
};

const onFormSuccess = () => {
  formOpen.value = false;
  loadAll();
};

const onSwitchMode = (mode) => {
  formMode.value = mode || 'view';
};

const openItems = (row) => {
  listPath.value = listPathOf('lc_dati_shiti_safe_exam');
  listPreset.value = {
    relateMainTable: 'lc_shijuan_dati_safe_exam',
    relateMainId: String(row.part_id),
    relateFieldName: 'items'
  };
  listOpen.value = true;
};

const goCompose = (row) => {
  if (!row || !row.part_id) {
    ElMessage.warning('该大题已不存在，请刷新后重试');
    return
  }
  if (!composeReady.value) {
    ElMessage.warning('编排台未就绪：试卷结构可视化编排台尚未发布，暂不能定位过去');
    return
  }
  const query = '?paperId=' + encodeURIComponent(paperId.value) + '&partId=' + encodeURIComponent(row.part_id);
  location.assign('/app/' + appId + COMPOSE_ROUTE + query);
};

onMounted(async () => {
  readUrl();
  await loadUser();
  await checkCompose();
  await loadPapers('');
  writeUrl();
  await loadAll();
});

return (_ctx, _cache) => {
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_radio_button = resolveComponent("el-radio-button");
  const _component_el_radio_group = resolveComponent("el-radio-group");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_slider = resolveComponent("el-slider");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[20] || (_cache[20] = createElementVNode("h2", { class: "wm-title" }, "我的命题试卷", -1)),
        createElementVNode("p", _hoisted_4, toDisplayString(headSub.value), 1)
      ]),
      createElementVNode("div", _hoisted_5, [
        createElementVNode("div", _hoisted_6, [
          _cache[21] || (_cache[21] = createElementVNode("span", { class: "wm-field-label" }, "我的卷", -1)),
          createVNode(_component_el_select, {
            modelValue: paperId.value,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((paperId).value = $event)),
            class: "wm-pick",
            size: "small",
            filterable: "",
            remote: "",
            "remote-method": onPickSearch,
            loading: pickerLoading.value,
            placeholder: "选一张卷",
            onChange: onPaperChange
          }, {
            default: withCtx(() => [
              (openBlock(true), createElementBlock(Fragment, null, renderList(paperPageRows.value, (row) => {
                return (openBlock(), createBlock(_component_el_option, {
                  key: 'pick-' + row.id,
                  label: row.title,
                  value: String(row.id)
                }, {
                  default: withCtx(() => [
                    createElementVNode("span", _hoisted_7, toDisplayString(row.title), 1),
                    createElementVNode("span", _hoisted_8, toDisplayString(row.paper_no) + " · " + toDisplayString(row.state_name) + " · " + toDisplayString(money(row.total_score)) + "分", 1)
                  ]),
                  _: 2
                }, 1032, ["label", "value"]))
              }), 128))
            ]),
            _: 1
          }, 8, ["modelValue", "loading"]),
          createElementVNode("span", _hoisted_9, [
            createElementVNode("button", {
              class: "wm-mini-btn",
              disabled: paperPage.value <= 1,
              onClick: _cache[1] || (_cache[1] = $event => (turnPaper(-1)))
            }, "‹", 8, _hoisted_10),
            createElementVNode("i", null, toDisplayString(paperPage.value) + "/" + toDisplayString(paperPages.value), 1),
            createElementVNode("button", {
              class: "wm-mini-btn",
              disabled: paperPage.value >= paperPages.value,
              onClick: _cache[2] || (_cache[2] = $event => (turnPaper(1)))
            }, "›", 8, _hoisted_11)
          ])
        ]),
        createElementVNode("div", _hoisted_12, [
          _cache[25] || (_cache[25] = createElementVNode("span", { class: "wm-field-label" }, "基准", -1)),
          createVNode(_component_el_radio_group, {
            modelValue: benchMode.value,
            "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((benchMode).value = $event)),
            size: "small",
            onChange: onBenchChange
          }, {
            default: withCtx(() => [
              createVNode(_component_el_radio_button, { label: "work" }, {
                default: withCtx(() => [...(_cache[22] || (_cache[22] = [
                  createTextVNode("同工种", -1)
                ]))]),
                _: 1
              }),
              createVNode(_component_el_radio_button, { label: "all" }, {
                default: withCtx(() => [...(_cache[23] || (_cache[23] = [
                  createTextVNode("全公司", -1)
                ]))]),
                _: 1
              }),
              createVNode(_component_el_radio_button, { label: "std" }, {
                default: withCtx(() => [...(_cache[24] || (_cache[24] = [
                  createTextVNode("标准结构", -1)
                ]))]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["modelValue"])
        ]),
        createVNode(_component_el_button, {
          class: "wm-ghost",
          size: "small",
          disabled: !paperId.value,
          onClick: openForm
        }, {
          default: withCtx(() => [...(_cache[26] || (_cache[26] = [
            createTextVNode("看卷表单", -1)
          ]))]),
          _: 1
        }, 8, ["disabled"]),
        createVNode(_component_el_button, {
          class: "wm-refresh",
          size: "small",
          loading: busy.value,
          disabled: busy.value,
          onClick: reloadAll
        }, {
          default: withCtx(() => [...(_cache[27] || (_cache[27] = [
            createTextVNode("刷新", -1)
          ]))]),
          _: 1
        }, 8, ["loading", "disabled"])
      ])
    ]),
    (hint.value)
      ? (openBlock(), createElementBlock("p", _hoisted_13, toDisplayString(hint.value), 1))
      : createCommentVNode("", true),
    createElementVNode("div", _hoisted_14, [
      createElementVNode("section", _hoisted_15, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(cards.value, (card) => {
          return (openBlock(), createElementBlock("article", {
            key: 'card-' + card.key,
            class: normalizeClass(["wm-card", 'wm-card--' + card.key]),
            title: card.tip,
            onClick: $event => (focusCard(card))
          }, [
            createElementVNode("div", _hoisted_17, [
              createElementVNode("span", _hoisted_18, toDisplayString(card.label), 1),
              createElementVNode("span", _hoisted_19, toDisplayString(card.unit), 1)
            ]),
            createElementVNode("div", _hoisted_20, [
              createElementVNode("span", _hoisted_21, toDisplayString(card.mine), 1),
              _cache[28] || (_cache[28] = createElementVNode("span", { class: "wm-card-vs" }, "基准", -1)),
              createElementVNode("span", _hoisted_22, toDisplayString(card.base), 1)
            ]),
            createElementVNode("div", _hoisted_23, [
              createElementVNode("span", {
                class: normalizeClass(["wm-delta", deltaClass(card.delta)])
              }, "较基准 " + toDisplayString(card.deltaText), 3),
              createElementVNode("span", _hoisted_24, toDisplayString(card.note), 1)
            ])
          ], 10, _hoisted_16))
        }), 128))
      ]),
      createElementVNode("section", {
        class: normalizeClass(["wm-bench", { 'is-degrade': degraded.value }]),
        "aria-label": "基准口径"
      }, [
        createElementVNode("span", _hoisted_25, "基准：" + toDisplayString(benchName.value), 1),
        createElementVNode("span", _hoisted_26, "样本 " + toDisplayString(base.value.n) + " 张已发布卷", 1),
        (degraded.value)
          ? (openBlock(), createElementBlock("span", _hoisted_27, "同工种样本不足 5 张，已降级"))
          : createCommentVNode("", true),
        createElementVNode("span", _hoisted_28, toDisplayString(benchRule.value), 1),
        createElementVNode("button", {
          class: "wm-link",
          onClick: _cache[4] || (_cache[4] = $event => (ruleOpen.value = true))
        }, "口径说明")
      ], 2),
      createElementVNode("section", {
        class: "wm-tool",
        "aria-label": "差异阈值",
        tabindex: "0",
        onKeydown: [
          _cache[6] || (_cache[6] = withKeys(withModifiers($event => (stepThreshold(-1)), ["prevent"]), ["left"])),
          _cache[7] || (_cache[7] = withKeys(withModifiers($event => (stepThreshold(1)), ["prevent"]), ["right"])),
          withKeys(withModifiers(resetThreshold, ["prevent"]), ["r"])
        ]
      }, [
        _cache[29] || (_cache[29] = createElementVNode("span", { class: "wm-tool-title" }, "差异阈值", -1)),
        createElementVNode("div", _hoisted_30, [
          createVNode(_component_el_slider, {
            modelValue: threshold.value,
            "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((threshold).value = $event)),
            min: 0,
            max: 10,
            step: 1,
            disabled: compareState.value !== 'ready',
            onChange: onThreshold
          }, null, 8, ["modelValue", "disabled"])
        ]),
        createElementVNode("span", _hoisted_31, toDisplayString(threshold.value) + " pp", 1),
        createElementVNode("span", _hoisted_32, " 可见题型 " + toDisplayString(visibleTypes.value.length) + "/" + toDisplayString(typeRows.value.length) + " · 可见差异项 " + toDisplayString(filteredDiff.value.length) + "/" + toDisplayString(diffRows.value.length), 1),
        createElementVNode("button", {
          class: "wm-link",
          disabled: threshold.value === 0,
          onClick: resetThreshold
        }, "重置阈值", 8, _hoisted_33)
      ], 40, _hoisted_29),
      createElementVNode("section", {
        ref_key: "compareRef",
        ref: compareRef,
        class: "wm-compare",
        "aria-label": "双栏对照"
      }, [
        createElementVNode("div", _hoisted_34, [
          createElementVNode("div", _hoisted_35, [
            _cache[30] || (_cache[30] = createElementVNode("b", null, "我的命题试卷", -1)),
            createElementVNode("span", {
              title: myPaper.value.title
            }, toDisplayString(myPaper.value.title || '—'), 9, _hoisted_36)
          ]),
          _cache[31] || (_cache[31] = createElementVNode("div", { class: "wm-cmp-head-mid" }, "差值", -1)),
          createElementVNode("div", _hoisted_37, [
            createElementVNode("b", null, toDisplayString(benchName.value), 1),
            createElementVNode("span", null, "n = " + toDisplayString(base.value.n) + " · " + toDisplayString(modeNote.value), 1)
          ])
        ]),
        (compareState.value === 'loading')
          ? (openBlock(), createElementBlock("div", _hoisted_38, [
              (openBlock(), createElementBlock(Fragment, null, renderList(4, (i) => {
                return createElementVNode("span", {
                  key: 'sk' + i,
                  class: "wm-skeleton-row"
                })
              }), 64))
            ]))
          : (compareState.value === 'error')
            ? (openBlock(), createElementBlock("div", _hoisted_39, [
                _cache[32] || (_cache[32] = createElementVNode("p", null, "对照数据加载失败", -1)),
                createElementVNode("span", null, toDisplayString(compareError.value), 1),
                createElementVNode("button", {
                  class: "wm-link",
                  onClick: _cache[8] || (_cache[8] = $event => (loadAll()))
                }, "重试")
              ]))
            : (compareState.value === 'empty')
              ? (openBlock(), createElementBlock("div", _hoisted_40, [
                  createElementVNode("p", null, toDisplayString(typeRows.value.length ? '当前阈值下没有可比的题型' : '本卷还没建大题'), 1),
                  createElementVNode("span", null, toDisplayString(typeRows.value.length ? '把阈值调小或点重置' : '到试卷编制页先建大题再回来对照'), 1),
                  (typeRows.value.length)
                    ? (openBlock(), createElementBlock("button", {
                        key: 0,
                        class: "wm-link",
                        onClick: resetThreshold
                      }, "重置阈值"))
                    : createCommentVNode("", true)
                ]))
              : (openBlock(), createElementBlock("div", _hoisted_41, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(visibleTypes.value, (row) => {
                    return (openBlock(), createElementBlock("div", {
                      key: 'cmp-' + row.type_name,
                      class: normalizeClass(["wm-cmp-row", { 'is-focus': focusType.value === row.type_name }]),
                      onMouseenter: $event => (focusType.value = row.type_name),
                      onMouseleave: _cache[9] || (_cache[9] = $event => (focusType.value = '')),
                      onClick: $event => (focusType.value = row.type_name)
                    }, [
                      createElementVNode("div", _hoisted_43, [
                        createElementVNode("span", _hoisted_44, toDisplayString(row.type_name), 1),
                        createElementVNode("span", _hoisted_45, toDisplayString(row.item_cnt) + " 题", 1),
                        createElementVNode("span", _hoisted_46, toDisplayString(money(row.score_sum)) + " 分", 1),
                        createElementVNode("span", _hoisted_47, [
                          createElementVNode("i", {
                            style: normalizeStyle({ width: barWidth(row.score_rate) })
                          }, null, 4)
                        ]),
                        createElementVNode("span", _hoisted_48, toDisplayString(pct(row.score_rate)), 1)
                      ]),
                      createElementVNode("div", {
                        class: normalizeClass(["wm-cmp-mid", deltaClass(row.delta)])
                      }, [
                        createElementVNode("span", _hoisted_49, toDisplayString(ppText(row.delta)), 1),
                        createElementVNode("em", _hoisted_50, toDisplayString(judgeText(row.delta)), 1)
                      ], 2),
                      createElementVNode("div", _hoisted_51, [
                        createElementVNode("span", _hoisted_52, toDisplayString(row.type_name), 1),
                        createElementVNode("span", _hoisted_53, toDisplayString(num1(row.base_item_cnt)) + " 题", 1),
                        createElementVNode("span", _hoisted_54, toDisplayString(money(row.base_score)) + " 分", 1),
                        createElementVNode("span", _hoisted_55, [
                          createElementVNode("i", {
                            style: normalizeStyle({ width: barWidth(row.base_rate) })
                          }, null, 4)
                        ]),
                        createElementVNode("span", _hoisted_56, toDisplayString(pct(row.base_rate)), 1)
                      ])
                    ], 42, _hoisted_42))
                  }), 128)),
                  createElementVNode("div", _hoisted_57, [
                    createElementVNode("span", _hoisted_58, "合计（可见 " + toDisplayString(visibleTypes.value.length) + " 个题型）", 1),
                    createElementVNode("span", null, "我的 " + toDisplayString(mineTotal.value.cnt) + " 题 / " + toDisplayString(money(mineTotal.value.score)) + " 分", 1),
                    createElementVNode("span", null, "基准 " + toDisplayString(num1(baseTotal.value.cnt)) + " 题 / " + toDisplayString(money(baseTotal.value.score)) + " 分", 1),
                    createElementVNode("span", {
                      class: normalizeClass(["wm-delta", deltaClass(baseTotal.value.delta)])
                    }, toDisplayString(ppText(baseTotal.value.delta)), 3)
                  ])
                ]))
      ], 512),
      createElementVNode("section", _hoisted_59, [
        createElementVNode("div", _hoisted_60, [
          _cache[33] || (_cache[33] = createElementVNode("span", { class: "wm-sec-title" }, "差异表 · 按大题", -1)),
          createElementVNode("span", _hoisted_61, "阈值 " + toDisplayString(threshold.value) + " pp · 可见 " + toDisplayString(filteredDiff.value.length) + " / " + toDisplayString(diffRows.value.length), 1),
          (!composeReady.value)
            ? (openBlock(), createElementBlock("span", _hoisted_62, "编排台未就绪：定位按钮会提示原因"))
            : createCommentVNode("", true),
          createElementVNode("button", {
            class: "wm-link",
            disabled: threshold.value === 0,
            onClick: resetThreshold
          }, "看全部差异", 8, _hoisted_63)
        ]),
        _cache[35] || (_cache[35] = createStaticVNode("<div class=\"wm-diff-grid wm-diff-grid--head\"><span>大题</span><span>题型</span><span>题量</span><span>分值和</span><span>我的占比</span><span>基准占比</span><span>差值</span><span>判定</span><span>成因</span><span>定位</span></div>", 1)),
        (diffState.value === 'loading')
          ? (openBlock(), createElementBlock("div", _hoisted_64, [
              (openBlock(), createElementBlock(Fragment, null, renderList(3, (i) => {
                return createElementVNode("span", {
                  key: 'dsk' + i,
                  class: "wm-skeleton-row"
                })
              }), 64))
            ]))
          : (diffState.value === 'error')
            ? (openBlock(), createElementBlock("div", _hoisted_65, [
                _cache[34] || (_cache[34] = createElementVNode("p", null, "差异表加载失败", -1)),
                createElementVNode("span", null, toDisplayString(diffError.value), 1),
                createElementVNode("button", {
                  class: "wm-link",
                  onClick: _cache[10] || (_cache[10] = $event => (loadDiff()))
                }, "重试")
              ]))
            : (!filteredDiff.value.length)
              ? (openBlock(), createElementBlock("div", _hoisted_66, [
                  createElementVNode("p", null, toDisplayString(diffRows.value.length ? '当前阈值下没有差异项' : '本卷没有可比的大题'), 1),
                  createElementVNode("span", null, toDisplayString(diffRows.value.length ? '把阈值调小，或点右侧看全部差异' : '到试卷编制页补大题'), 1),
                  (diffRows.value.length)
                    ? (openBlock(), createElementBlock("button", {
                        key: 0,
                        class: "wm-link",
                        onClick: resetThreshold
                      }, "重置阈值"))
                    : createCommentVNode("", true)
                ]))
              : (openBlock(true), createElementBlock(Fragment, { key: 3 }, renderList(diffPageRows.value, (row) => {
                  return (openBlock(), createElementBlock("div", {
                    key: 'diff-' + row.part_id,
                    class: normalizeClass(["wm-diff-grid wm-diff-row", { 'is-hot': focusDiff.value === String(row.part_id) }]),
                    tabindex: "0",
                    onMouseenter: $event => (focusDiff.value = String(row.part_id)),
                    onMouseleave: _cache[11] || (_cache[11] = $event => (focusDiff.value = '')),
                    onKeydown: withKeys($event => (goCompose(row)), ["enter"])
                  }, [
                    createElementVNode("button", {
                      class: "wm-part-link",
                      title: '第 ' + row.part_no + ' 大题 · 查看试题',
                      onClick: $event => (openItems(row))
                    }, [
                      createElementVNode("i", null, "第 " + toDisplayString(row.part_no) + " 大题", 1),
                      createElementVNode("em", {
                        title: row.part_title
                      }, toDisplayString(row.part_title), 9, _hoisted_69)
                    ], 8, _hoisted_68),
                    createElementVNode("span", {
                      class: normalizeClass(["wm-tag", 'wm-tag--type'])
                    }, toDisplayString(row.type_name), 1),
                    createElementVNode("span", _hoisted_70, toDisplayString(row.item_cnt), 1),
                    createElementVNode("span", _hoisted_71, toDisplayString(money(row.score_sum)), 1),
                    createElementVNode("span", _hoisted_72, toDisplayString(pct(row.my_rate)), 1),
                    createElementVNode("span", _hoisted_73, toDisplayString(pct(row.base_rate)), 1),
                    createElementVNode("span", {
                      class: normalizeClass(["wm-delta", deltaClass(row.delta)])
                    }, toDisplayString(ppText(row.delta)), 3),
                    createElementVNode("span", {
                      class: normalizeClass(["wm-tag", judgeTagClass(row.delta)])
                    }, toDisplayString(judgeText(row.delta)), 3),
                    createElementVNode("span", {
                      class: "wm-cause",
                      title: row.cause_text
                    }, toDisplayString(row.cause_text), 9, _hoisted_74),
                    createElementVNode("button", {
                      class: normalizeClass(["wm-go", { 'is-blocked': !composeReady.value }]),
                      title: composeReady.value ? '打开编排台并选中该大题' : '编排台未就绪，点击查看原因',
                      onClick: $event => (goCompose(row))
                    }, "去编排", 10, _hoisted_75)
                  ], 42, _hoisted_67))
                }), 128)),
        createElementVNode("div", _hoisted_76, [
          createElementVNode("span", _hoisted_77, "共 " + toDisplayString(filteredDiff.value.length) + " 行差异项 · 每页 10 条", 1),
          (filteredDiff.value.length)
            ? (openBlock(), createBlock(_component_el_pagination, {
                key: 0,
                "current-page": diffPage.value,
                "onUpdate:currentPage": _cache[12] || (_cache[12] = $event => ((diffPage).value = $event)),
                small: "",
                background: "",
                layout: "total, prev, pager, next",
                total: filteredDiff.value.length,
                "page-size": 10
              }, null, 8, ["current-page", "total"]))
            : createCommentVNode("", true)
        ])
      ]),
      createElementVNode("section", _hoisted_78, [
        createElementVNode("div", _hoisted_79, [
          _cache[36] || (_cache[36] = createElementVNode("span", { class: "wm-sec-title" }, "卷明细 · 按大题", -1)),
          createElementVNode("span", _hoisted_80, [
            createTextVNode(" 共 " + toDisplayString(partRows.value.length) + " 大题 · 分值和与总分差 ", 1),
            createElementVNode("b", {
              class: normalizeClass(deltaClass(partPaperDiff.value))
            }, toDisplayString(signed(partPaperDiff.value)), 3)
          ])
        ]),
        (partState.value === 'loading')
          ? (openBlock(), createElementBlock("div", _hoisted_81, [
              (openBlock(), createElementBlock(Fragment, null, renderList(3, (i) => {
                return createElementVNode("span", {
                  key: 'psk' + i,
                  class: "wm-skeleton-row"
                })
              }), 64))
            ]))
          : (partState.value === 'error')
            ? (openBlock(), createElementBlock("div", _hoisted_82, [
                _cache[37] || (_cache[37] = createElementVNode("p", null, "卷明细加载失败", -1)),
                createElementVNode("span", null, toDisplayString(partError.value), 1),
                createElementVNode("button", {
                  class: "wm-link",
                  onClick: _cache[13] || (_cache[13] = $event => (loadParts()))
                }, "重试")
              ]))
            : (!partRows.value.length)
              ? (openBlock(), createElementBlock("div", _hoisted_83, [...(_cache[38] || (_cache[38] = [
                  createElementVNode("p", null, "本卷还没有大题", -1),
                  createElementVNode("span", null, "到试卷编制页按题型建大题后回来核对账实", -1)
                ]))]))
              : (openBlock(true), createElementBlock(Fragment, { key: 3 }, renderList(partPageRows.value, (row) => {
                  return (openBlock(), createElementBlock("div", {
                    key: 'part-' + row.part_id,
                    class: normalizeClass(["wm-part", { 'is-bad': Number(row.row_diff) !== 0 }])
                  }, [
                    createElementVNode("button", {
                      class: "wm-part-head",
                      onClick: $event => (togglePart(row))
                    }, [
                      createElementVNode("span", {
                        class: normalizeClass(["wm-caret", { 'is-open': expanded[String(row.part_id)] }])
                      }, "▸", 2),
                      createElementVNode("span", _hoisted_85, "第 " + toDisplayString(row.part_no) + " 大题", 1),
                      createElementVNode("span", {
                        class: "wm-part-title",
                        title: row.part_title
                      }, toDisplayString(row.part_title), 9, _hoisted_86),
                      createElementVNode("span", _hoisted_87, toDisplayString(row.type_name), 1),
                      createElementVNode("span", _hoisted_88, [
                        _cache[39] || (_cache[39] = createTextVNode(" 题量 ", -1)),
                        createElementVNode("b", {
                          class: normalizeClass({ 'is-warn': Number(row.declared_count) !== Number(row.real_count) })
                        }, toDisplayString(row.declared_count) + " / " + toDisplayString(row.real_count), 3)
                      ]),
                      createElementVNode("span", _hoisted_89, "分值 " + toDisplayString(money(row.part_score)) + " / " + toDisplayString(money(row.score_sum)), 1),
                      createElementVNode("span", _hoisted_90, [
                        _cache[40] || (_cache[40] = createTextVNode("差 ", -1)),
                        createElementVNode("b", {
                          class: normalizeClass(deltaClass(Number(row.row_diff)))
                        }, toDisplayString(signed(row.row_diff)), 3)
                      ]),
                      _cache[41] || (_cache[41] = createElementVNode("span", { class: "wm-cell wm-cell--link" }, "展开", -1))
                    ], 8, _hoisted_84),
                    (expanded[String(row.part_id)])
                      ? (openBlock(), createElementBlock("div", _hoisted_91, [
                          (itemState[String(row.part_id)] === 'loading')
                            ? (openBlock(), createElementBlock("div", _hoisted_92, [
                                (openBlock(), createElementBlock(Fragment, null, renderList(2, (i) => {
                                  return createElementVNode("span", {
                                    key: 'isk' + i,
                                    class: "wm-skeleton-row"
                                  })
                                }), 64))
                              ]))
                            : (itemState[String(row.part_id)] === 'error')
                              ? (openBlock(), createElementBlock("div", _hoisted_93, [
                                  _cache[42] || (_cache[42] = createElementVNode("p", null, "该大题试题行加载失败", -1)),
                                  createElementVNode("button", {
                                    class: "wm-link",
                                    onClick: $event => (loadItems(row))
                                  }, "重试", 8, _hoisted_94)
                                ]))
                              : (!(itemsMap[String(row.part_id)] || []).length)
                                ? (openBlock(), createElementBlock("div", _hoisted_95, [...(_cache[43] || (_cache[43] = [
                                    createElementVNode("p", null, "该大题还没有试题", -1),
                                    createElementVNode("span", null, "到编排台逐题选题赋分", -1)
                                  ]))]))
                                : (openBlock(), createElementBlock("div", _hoisted_96, [
                                    _cache[44] || (_cache[44] = createStaticVNode("<span class=\"wm-item-head\">序号</span><span class=\"wm-item-head\">试题条目</span><span class=\"wm-item-head\">分值</span><span class=\"wm-item-head\">必答</span><span class=\"wm-item-head\">组卷来源</span>", 5)),
                                    (openBlock(true), createElementBlock(Fragment, null, renderList(itemsMap[String(row.part_id)], (item) => {
                                      return (openBlock(), createElementBlock(Fragment, {
                                        key: 'it-' + item.item_id
                                      }, [
                                        createElementVNode("span", _hoisted_97, toDisplayString(item.order_no), 1),
                                        createElementVNode("span", {
                                          class: "wm-item-title",
                                          title: item.item_title
                                        }, toDisplayString(item.item_title), 9, _hoisted_98),
                                        createElementVNode("span", _hoisted_99, toDisplayString(money(item.item_score)), 1),
                                        createElementVNode("span", {
                                          class: normalizeClass(["wm-tag", String(item.required_flag) === '1' ? 'wm-tag--ok' : 'wm-tag--off'])
                                        }, toDisplayString(String(item.required_flag) === '1' ? '必答' : '选答'), 3),
                                        createElementVNode("span", _hoisted_100, toDisplayString(item.source_name || '—'), 1)
                                      ], 64))
                                    }), 128))
                                  ]))
                        ]))
                      : createCommentVNode("", true)
                  ], 2))
                }), 128)),
        createElementVNode("div", _hoisted_101, [
          createElementVNode("span", _hoisted_102, "共 " + toDisplayString(partRows.value.length) + " 个大题 · 每页 10 条", 1),
          (partRows.value.length)
            ? (openBlock(), createBlock(_component_el_pagination, {
                key: 0,
                "current-page": partPage.value,
                "onUpdate:currentPage": _cache[14] || (_cache[14] = $event => ((partPage).value = $event)),
                small: "",
                background: "",
                layout: "total, prev, pager, next",
                total: partRows.value.length,
                "page-size": 10
              }, null, 8, ["current-page", "total"]))
            : createCommentVNode("", true)
        ])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: ruleOpen.value,
      "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((ruleOpen).value = $event)),
      title: "基准口径说明",
      width: "560px",
      class: "wm-dialog",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[15] || (_cache[15] = $event => (ruleOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[45] || (_cache[45] = [
            createTextVNode("知道了", -1)
          ]))]),
          _: 1
        })
      ]),
      default: withCtx(() => [
        _cache[46] || (_cache[46] = createElementVNode("ul", { class: "wm-rule" }, [
          createElementVNode("li", null, "样本：`biz_state`=已发布、未删除、排除本卷；同工种再限定 `category_id` 与本卷一致。"),
          createElementVNode("li", null, "题量/分值：按题型对样本卷取算术均值；平均题分 = 分值和 ÷ 题量。"),
          createElementVNode("li", null, "占比：该题型分值和 ÷ 四题型分值和，两边都归一到 100%，差值以百分点（pp）计。"),
          createElementVNode("li", null, "降级：同工种样本 < 5 张时自动改用全公司均值，页头基准条给出降级说明。"),
          createElementVNode("li", null, "标准结构：全公司均值按本卷总分折算（分值 × 本卷总分 ÷ 全公司平均总分），题量不折算。"),
          createElementVNode("li", null, "阈值滑块只过滤已取到的行，不重新请求服务；阈值、基准、卷写进 URL 便于分享。")
        ], -1))
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: formOpen.value,
      "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => ((formOpen).value = $event)),
      title: formTitle.value,
      width: "80%",
      class: "wm-dialog",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        (formOpen.value)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: formPath.value,
              mode: formMode.value,
              id: formId.value,
              onSuccess: onFormSuccess,
              onSwitchMode: onSwitchMode
            }, null, 8, ["path", "mode", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue", "title"]),
    createVNode(_component_el_dialog, {
      modelValue: listOpen.value,
      "onUpdate:modelValue": _cache[19] || (_cache[19] = $event => ((listOpen).value = $event)),
      title: "本卷大题清单（只读）",
      width: "90%",
      class: "wm-dialog",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        (listOpen.value)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: listPath.value,
              mode: "view",
              preset: listPreset.value,
              onSuccess: _cache[18] || (_cache[18] = $event => (listOpen.value = false))
            }, null, 8, ["path", "preset"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};

export { _sfc_main as Page, _sfc_main as default };
