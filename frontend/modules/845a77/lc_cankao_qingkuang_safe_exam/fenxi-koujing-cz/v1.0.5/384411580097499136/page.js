const { ref, reactive, computed, watch, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, createStaticVNode, createTextVNode, toDisplayString, normalizeClass, Fragment, renderList, createCommentVNode, withDirectives, vModelSelect, vShow, withModifiers, withKeys, createVNode, vModelText, withCtx  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "kjc-page",
  "data-page-archetype": "A11"
};
const _hoisted_2 = { class: "kjc-head" };
const _hoisted_3 = {
  class: "kjc-head-mid",
  role: "group",
  "aria-label": "当前进度与草稿"
};
const _hoisted_4 = { class: "kjc-progress" };
const _hoisted_5 = { class: "kjc-head-side" };
const _hoisted_6 = {
  class: "kjc-updated",
  title: "底表刷新时刻"
};
const _hoisted_7 = {
  class: "kjc-steps",
  "aria-label": "配置步骤"
};
const _hoisted_8 = ["onClick"];
const _hoisted_9 = { class: "kjc-step-no" };
const _hoisted_10 = { class: "kjc-step-body" };
const _hoisted_11 = {
  key: 0,
  class: "kjc-banner",
  role: "status"
};
const _hoisted_12 = { class: "kjc-body" };
const _hoisted_13 = { class: "kjc-pane" };
const _hoisted_14 = {
  class: "kjc-topic-row",
  role: "radiogroup",
  "aria-label": "分析主题"
};
const _hoisted_15 = ["aria-checked", "onClick"];
const _hoisted_16 = {
  class: "kjc-topic-ico",
  "aria-hidden": "true"
};
const _hoisted_17 = { class: "kjc-topic-note" };
const _hoisted_18 = { class: "kjc-topic-meta" };
const _hoisted_19 = {
  key: 0,
  class: "kjc-confirm",
  role: "alert"
};
const _hoisted_20 = { class: "kjc-range" };
const _hoisted_21 = { class: "kjc-field" };
const _hoisted_22 = ["value"];
const _hoisted_23 = { class: "kjc-field" };
const _hoisted_24 = ["value"];
const _hoisted_25 = {
  key: 0,
  class: "kjc-err"
};
const _hoisted_26 = { class: "kjc-units" };
const _hoisted_27 = { class: "kjc-chips" };
const _hoisted_28 = ["onClick"];
const _hoisted_29 = { class: "kjc-chip-name" };
const _hoisted_30 = { class: "kjc-chip-unit" };
const _hoisted_31 = {
  key: 0,
  class: "kjc-empty-inline"
};
const _hoisted_32 = { class: "kjc-summary" };
const _hoisted_33 = { class: "kjc-stat" };
const _hoisted_34 = { class: "kjc-stat" };
const _hoisted_35 = { class: "kjc-stat" };
const _hoisted_36 = { class: "kjc-stat" };
const _hoisted_37 = { class: "kjc-stat-note" };
const _hoisted_38 = {
  key: 1,
  class: "kjc-state is-loading"
};
const _hoisted_39 = {
  key: 2,
  class: "kjc-state is-error"
};
const _hoisted_40 = { class: "kjc-pane" };
const _hoisted_41 = { class: "kjc-pool" };
const _hoisted_42 = { class: "kjc-pool-group" };
const _hoisted_43 = { class: "kjc-pool-list" };
const _hoisted_44 = ["draggable", "title", "onDragstart", "onClick"];
const _hoisted_45 = { class: "kjc-chip-name" };
const _hoisted_46 = { class: "kjc-chip-unit" };
const _hoisted_47 = { class: "kjc-pool-group" };
const _hoisted_48 = { class: "kjc-pool-list" };
const _hoisted_49 = ["draggable", "title", "onDragstart", "onClick"];
const _hoisted_50 = { class: "kjc-chip-name" };
const _hoisted_51 = { class: "kjc-chip-unit" };
const _hoisted_52 = { class: "kjc-built-head" };
const _hoisted_53 = {
  key: 0,
  class: "kjc-state is-empty"
};
const _hoisted_54 = ["disabled"];
const _hoisted_55 = ["onDragstart", "onDrop", "onKeydown"];
const _hoisted_56 = { class: "kjc-row-idx" };
const _hoisted_57 = { class: "kjc-row-name" };
const _hoisted_58 = { class: "kjc-row-unit" };
const _hoisted_59 = ["title"];
const _hoisted_60 = ["onClick"];
const _hoisted_61 = { class: "kjc-pane" };
const _hoisted_62 = { class: "kjc-check-head" };
const _hoisted_63 = {
  key: 0,
  class: "kjc-check-list"
};
const _hoisted_64 = { class: "kjc-check-text" };
const _hoisted_65 = { class: "kjc-check-fix" };
const _hoisted_66 = ["onClick"];
const _hoisted_67 = {
  key: 1,
  class: "kjc-check-ok"
};
const _hoisted_68 = { class: "kjc-trial" };
const _hoisted_69 = { class: "kjc-trial-head" };
const _hoisted_70 = { class: "kjc-table-wrap" };
const _hoisted_71 = {
  key: 0,
  class: "kjc-table"
};
const _hoisted_72 = ["onClick"];
const _hoisted_73 = ["title"];
const _hoisted_74 = {
  key: 1,
  class: "kjc-state is-empty"
};
const _hoisted_75 = { class: "kjc-pager" };
const _hoisted_76 = { class: "kjc-pane" };
const _hoisted_77 = { class: "kjc-save" };
const _hoisted_78 = { class: "kjc-save-form" };
const _hoisted_79 = { class: "kjc-field" };
const _hoisted_80 = ["value"];
const _hoisted_81 = { class: "kjc-field" };
const _hoisted_82 = { class: "kjc-field" };
const _hoisted_83 = { class: "kjc-field-em" };
const _hoisted_84 = {
  key: 0,
  class: "kjc-err"
};
const _hoisted_85 = {
  key: 1,
  class: "kjc-ok"
};
const _hoisted_86 = { class: "kjc-save-actions" };
const _hoisted_87 = ["disabled"];
const _hoisted_88 = {
  key: 0,
  class: "kjc-saved"
};
const _hoisted_89 = { class: "kjc-summary is-save" };
const _hoisted_90 = { class: "kjc-stat" };
const _hoisted_91 = { class: "kjc-stat" };
const _hoisted_92 = { class: "kjc-stat" };
const _hoisted_93 = { class: "kjc-stat" };
const _hoisted_94 = { class: "kjc-history" };
const _hoisted_95 = {
  key: 0,
  class: "kjc-state is-loading"
};
const _hoisted_96 = {
  key: 1,
  class: "kjc-state is-error"
};
const _hoisted_97 = {
  key: 2,
  class: "kjc-state is-empty"
};
const _hoisted_98 = {
  key: 3,
  class: "kjc-snap-list"
};
const _hoisted_99 = { class: "kjc-snap-no" };
const _hoisted_100 = { class: "kjc-snap-period" };
const _hoisted_101 = { class: "kjc-snap-hit" };
const _hoisted_102 = { class: "kjc-snap-time" };
const _hoisted_103 = ["onClick"];
const _hoisted_104 = { class: "kjc-foot" };
const _hoisted_105 = ["disabled"];
const _hoisted_106 = ["disabled"];
const _hoisted_107 = ["disabled"];
const _hoisted_108 = { class: "kjc-dlg-body" };
const _hoisted_109 = { class: "kjc-dl" };
const _hoisted_110 = ["disabled"];
const _hoisted_111 = {
  key: 0,
  class: "kjc-dlg-body"
};
const _hoisted_112 = { class: "kjc-table is-detail" };
const TABLE = 'lc_cankao_qingkuang_safe_exam';
const PAGE_SIZE = 20;
const DRAFT_KEY = 'fenxi_koujing_draft_v1';
const DRAFT_TTL = 7 * 24 * 3600 * 1000;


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

// 本页数据服务（均以 page_id 绑定本页）：
// /api/lc/data-service/fenxi_koujing_cz_catalog
// /api/lc/data-service/fenxi_koujing_cz_units
// /api/lc/data-service/fenxi_koujing_cz_periods
// /api/lc/data-service/fenxi_koujing_cz_rows
// /api/lc/data-service/fenxi_koujing_cz_next_no
// /api/lc/data-service/fenxi_koujing_cz_history

const appId = (() => {
  if (window.__HC_APP_ID__) return window.__HC_APP_ID__
  const hit = String(location.pathname || '').match(/\/app\/([^/]+)\//);
  return hit ? hit[1] : '845a77'
})();

const SVC = {
  catalog: 'fenxi_koujing_cz_catalog',
  units: 'fenxi_koujing_cz_units',
  periods: 'fenxi_koujing_cz_periods',
  rows: 'fenxi_koujing_cz_rows',
  nextNo: 'fenxi_koujing_cz_next_no',
  history: 'fenxi_koujing_cz_history'
};

const TOPICS = [
  { key: '参考', label: '参考情况', icon: '参', table: 'M21 参考情况', board: 'bumen-cankao-kb', note: '应考 / 实考 / 缺考与完成率' },
  { key: '成绩', label: '考试成绩', icon: '成', table: 'M19 成绩分析', board: 'quangongsi-kb', note: '合格率 / 平均分 / 参考率' },
  { key: '试题', label: '试题质量', icon: '题', table: 'M20 试题质量', board: 'shiti-zhiliang-kb', note: '正确率 / 难度 / 区分度' }
];

const STEPS = [
  { no: 1, label: '选主题', hint: '主题 / 周期 / 单位' },
  { no: 2, label: '装配维度指标', hint: '拖拽排序' },
  { no: 3, label: '试算校验', hint: '命中数与冲突' },
  { no: 4, label: '保存口径', hint: '取号 + 快照' }
];

const callService = (code, body) => request({ url: '/api/lc/data-service/' + code, method: 'post', data: body || {} });
const payloadOf = (res) => (res && res.data !== undefined ? res.data : res);
const rowsOf = (res) => {
  const d = payloadOf(res);
  if (Array.isArray(d)) return d
  if (d && Array.isArray(d.rows)) return d.rows
  if (d && d.data && Array.isArray(d.data.rows)) return d.data.rows
  return []
};
const firstOf = (res) => {
  const list = rowsOf(res);
  if (list.length) return list[0]
  const d = payloadOf(res);
  return d && typeof d === 'object' && !Array.isArray(d) ? d : null
};
const idOf = (res) => {
  const d = payloadOf(res);
  if (d && typeof d === 'object') return d.id === undefined || d.id === null ? '' : String(d.id)
  return d === undefined || d === null || d === '' ? '' : String(d)
};
const errText = (err) => {
  if (!err) return '服务异常'
  if (typeof err === 'string') return err
  return err.msg || err.message || (err.response && err.response.data && err.response.data.msg) || '服务异常'
};
const num = (v) => (v === null || v === undefined || v === '' ? 0 : Number(v));
const fmtInt = (v) => String(Math.round(num(v)));
const fmtPct = (v) => (v === null || v === undefined || v === '' ? '—' : num(v).toFixed(2) + '%');
const fmtNum2 = (v) => (v === null || v === undefined || v === '' ? '—' : num(v).toFixed(2));
const pad2 = (v) => String(v).padStart(2, '0');
const clock = () => {
  const d = new Date();
  return pad2(d.getHours()) + ':' + pad2(d.getMinutes())
};
const todayCode = () => {
  const d = new Date();
  return String(d.getFullYear()) + pad2(d.getMonth() + 1) + pad2(d.getDate())
};
const monthEnd = (month) => {
  const parts = String(month || '').split('-');
  if (parts.length !== 2) return ''
  const y = Number(parts[0]);
  const m = Number(parts[1]);
  if (!y || !m) return ''
  return month + '-' + pad2(new Date(y, m, 0).getDate())
};

const step = ref(1);
const topic = ref('参考');
const pendingTopic = ref('');
const fromMonth = ref('');
const toMonth = ref('');
const deptIds = ref([]);
const units = ref([]);
const periods = ref([]);
const catalog = ref([]);
const dims = ref([]);
const metrics = ref([]);
const rawRows = ref([]);
const rawStamp = ref('');
const trialStamp = ref('');
const trialRows = ref([]);
const trialPage = ref(1);
const updatedAt = ref('');
const history = ref([]);
const savedTip = ref('');
const generatingId = ref('');
const saving = ref(false);
const rowDetail = ref(null);
const saveForm = reactive({ statNo: '', title: '' });
const noDay = ref(todayCode());
const loading = reactive({ rows: false, history: false });
const errors = reactive({ rows: '', history: '' });
const draft = reactive({ restored: false, at: '' });
const dlg = reactive({ help: false, save: false, reset: false, row: false });
const seq = { rows: 0, history: 0 };
let booting = true;
let dragItem = null;
let rowDragIndex = -1;
let scopeTimer = null;

const curTopic = computed(() => TOPICS.find((t) => t.key === topic.value) || TOPICS[0]);
const dimOptions = computed(() => catalog.value.filter((it) => it.kind === 'dim'));
const metricOptions = computed(() => catalog.value.filter((it) => it.kind === 'metric'));

const itemOf = (code) => catalog.value.find((it) => it.code === code) || null;
const nameOf = (code) => (itemOf(code) ? itemOf(code).name : code);
const isAllowed = (it) => String(it.topics || '').split(',').includes(topic.value);
const poolTitle = (it) => {
  if (!isAllowed(it)) return it.name + ' 只服务「' + it.topics + '」主题，本主题不可用'
  return it.name + '：' + (it.formula || '‘分组’') + (it.unit ? '（' + it.unit + '）' : '')
};
const dimCount = computed(() => dimOptions.value.filter((it) => isAllowed(it)).length);
const dimNames = computed(() => dims.value.map((c) => nameOf(c)));
const metricNames = computed(() => metrics.value.map((c) => nameOf(c)));

const monthOptions = computed(() => {
  const seen = [];
  periods.value.forEach((p) => {
    if (p.period_month && !seen.includes(p.period_month)) seen.push(p.period_month);
  });
  return seen.sort()
});

const configured = computed(() => {
  const out = [];
  dims.value.forEach((code) => {
    const it = itemOf(code);
    if (it) out.push({ type: 'dim', code, name: it.name, unit: it.unit, formula: it.formula });
  });
  metrics.value.forEach((code) => {
    const it = itemOf(code);
    if (it) out.push({ type: 'metric', code, name: it.name, unit: it.unit, formula: it.formula });
  });
  return out
});

const periodError = computed(() => {
  if (!fromMonth.value || !toMonth.value) return '统计周期起止都要选'
  if (fromMonth.value > toMonth.value) return '起始月不得晚于结束月'
  return ''
});

const scopeSig = () => [topic.value, fromMonth.value, toMonth.value, deptIds.value.slice().sort().join(',')].join('|');
const configSig = () => [scopeSig(), dims.value.join(','), metrics.value.join(',')].join('|');
const trialFresh = computed(() => !!trialStamp.value && trialStamp.value === configSig());

const ACC_KEYS = ['n', 'should', 'actual', 'absent', 'retake', 'exam', 'pass', 'scoreW', 'attendW', 'answer', 'correctW', 'difficultyW', 'discrimW'];
const emptyAcc = () => {
  const acc = {};
  ACC_KEYS.forEach((k) => { acc[k] = 0; });
  return acc
};
const accumulate = (acc, r) => {
  acc.n += 1;
  acc.should += num(r.should_cnt);
  acc.actual += num(r.actual_cnt);
  acc.absent += num(r.absent_cnt);
  acc.retake += num(r.retake_cnt);
  acc.exam += num(r.exam_cnt);
  acc.pass += num(r.pass_cnt);
  acc.scoreW += num(r.score_w);
  acc.attendW += num(r.attend_w);
  acc.answer += num(r.answer_cnt);
  acc.correctW += num(r.correct_w);
  acc.difficultyW += num(r.difficulty_w);
  acc.discrimW += num(r.discrim_w);
};
const metricValues = (acc) => {
  const rate = (a, b) => (b ? (a / b) * 100 : null);
  return {
    should: acc.should,
    actual: acc.actual,
    absent: acc.absent,
    retake: acc.retake,
    finish: rate(acc.actual, acc.should),
    complete: rate(acc.actual + acc.retake, acc.should),
    pass: rate(acc.pass, acc.exam),
    avg: acc.exam ? acc.scoreW / acc.exam : null,
    attend: acc.exam ? acc.attendW / acc.exam : null,
    correct: rate(acc.correctW, acc.answer),
    difficulty: rate(acc.difficultyW, acc.answer),
    discrim: rate(acc.discrimW, acc.answer),
    answer: acc.answer
  }
};
const fmtMetric = (code, acc) => {
  const v = metricValues(acc)[code];
  const it = itemOf(code);
  const unit = it ? it.unit : '';
  if (unit === '%') return fmtPct(v)
  if (unit === '分') return fmtNum2(v)
  if (unit === '人' || unit === '次') return fmtInt(v)
  return v === null || v === undefined ? '—' : String(v)
};

const dimCell = (r, code) => {
  if (code === 'dept') return { key: r.dept_id || '', text: r.dept_name ? r.dept_name + '（' + r.dept_id + '）' : (r.dept_id || '—') }
  if (code === 'period') return { key: r.dim_period || '', text: r.dim_period || '未标注' }
  if (code === 'team') return { key: r.dim_team || '', text: r.dim_team || '未标注班组' }
  if (code === 'worktype') return { key: r.dim_worktype || '', text: r.dim_worktype || '未标注工种' }
  if (code === 'paper') {
    return { key: r.dim_paper || '', text: r.dim_paper ? '试卷 ' + r.dim_paper : '未绑定试卷' }
  }
  if (code === 'shiti') {
    return { key: r.dim_shiti || '', text: r.dim_shiti ? '试题 ' + r.dim_shiti : '未绑定试题' }
  }
  return { key: '', text: '—' }
};

const dimHasValue = (code) => rawRows.value.some((r) => {
  const c = dimCell(r, code);
  return String(c.key) !== ''
});

const conflicts = computed(() => {
  const list = [];
  const rowsLen = rawRows.value.length;
  if (!fromMonth.value || !toMonth.value) {
    list.push({ level: 'block', code: 'period-required', text: '统计周期没有选全', fix: '回到第 1 步选起止月', target: 1 });
  } else if (fromMonth.value > toMonth.value) {
    list.push({ level: 'block', code: 'period-order', text: '起始月晚于结束月', fix: '把起始月调到结束月之前', target: 1 });
  }
  if (!dims.value.length) {
    list.push({ level: 'block', code: 'no-dim', text: '还没有配维度', fix: '从候选池拖入至少 1 个维度', target: 2 });
  }
  if (!metrics.value.length) {
    list.push({ level: 'block', code: 'no-metric', text: '还没有配指标', fix: '从候选池拖入至少 1 个指标', target: 2 });
  }
  dims.value.forEach((code) => {
    const it = itemOf(code);
    if (it && !isAllowed(it)) {
      list.push({ level: 'block', code: 'combo-dim-' + code, text: '「' + it.name + '」不支持' + topic.value + '主题', fix: '移除该维度或换主题', target: 2 });
    }
    if (rawRows.value.length && !dimHasValue(code)) {
      list.push({ level: 'block', code: 'empty-dim-' + code, text: '维度「' + nameOf(code) + '」在本应用没有取值', fix: '改选单位、周期、工种或班组', target: 2 });
    }
  });
  metrics.value.forEach((code) => {
    const it = itemOf(code);
    if (it && !isAllowed(it)) {
      list.push({ level: 'block', code: 'combo-metric-' + code, text: '「' + it.name + '」不支持' + topic.value + '主题', fix: '移除该指标或换主题', target: 2 });
    }
  });
  if (!rowsLen) {
    list.push({ level: 'block', code: 'no-rows', text: '当前主题与范围没有底表数据', fix: '放宽周期或把单位改回全部', target: 1 });
  }
  if (metrics.value.includes('finish') && metrics.value.includes('complete')) {
    list.push({ level: 'info', code: 'ratio-include', text: '参考率与完成率(含补考)是包含关系', fix: '同时展示可以，但别把两者相加' });
  }
  if (topic.value === '试题' && metrics.value.some((m) => ['correct', 'difficulty', 'discrim'].includes(m))) {
    list.push({ level: 'info', code: 'unit-scale', text: 'M20 存 0~1 系数，已按 ×100 统一成百分比两位小数', fix: '无需处理，导出与看板同口径' });
  }
  if (dims.value.length + metrics.value.length > 8) {
    list.push({ level: 'info', code: 'too-many-col', text: '输出列已有 ' + (dims.value.length + metrics.value.length) + ' 列', fix: '建议压到 8 列以内便于阅读' });
  }
  return list
});
const blockCount = computed(() => conflicts.value.filter((c) => c.level === 'block').length);
const infoCount = computed(() => conflicts.value.filter((c) => c.level === 'info').length);

const canLeave = computed(() => {
  if (step.value === 1) return !periodError.value && rawRows.value.length > 0 && !loading.rows
  if (step.value === 2) return dims.value.length > 0 && metrics.value.length > 0
  if (step.value === 3) return trialFresh.value && blockCount.value === 0 && rawRows.value.length > 0
  return true
});
const canSave = computed(() => trialFresh.value && blockCount.value === 0 && rawRows.value.length > 0 && !periodError.value);
const gateOk = computed(() => (step.value === 3 ? canSave.value : canLeave.value));
const saveBlockReason = computed(() => {
  if (periodError.value) return '周期不合规：' + periodError.value
  if (!trialFresh.value) return '配置已变更或还没试算，先到第 3 步重新试算'
  if (blockCount.value) return '还有 ' + blockCount.value + ' 条阻断项未清零'
  if (!rawRows.value.length) return '当前范围没有底表数据'
  return ''
});
const gateText = computed(() => {
  if (step.value === 1) {
    return periodError.value || ('命中 ' + rawRows.value.length + ' 行 · 选好周期与单位后继续')
  }
  if (step.value === 2) {
    return '已配 ' + dims.value.length + ' 个维度 / ' + metrics.value.length + ' 个指标（顺序即列序）'
  }
  if (step.value === 3) {
    if (!trialFresh.value) return '配置已变更：先点「重新试算」'
    return blockCount.value ? '阻断 ' + blockCount.value + ' 条：清零后才能保存' : '试算通过：命中 ' + rawRows.value.length + ' 条 / ' + trialRows.value.length + ' 组'
  }
  return canSave.value ? '闸门已开：可以保存口径' : saveBlockReason.value
});
const checkHeadline = computed(() => {
  if (blockCount.value) return '阻断 ' + blockCount.value + ' 条：先清零'
  if (!trialFresh.value) return '配置已变更，请重新试算'
  return '校验清零，可进入保存'
});
const trialColumns = computed(() => dimNames.value.concat(metricNames.value));
const trialPages = computed(() => Math.max(1, Math.ceil(trialRows.value.length / PAGE_SIZE)));
const trialPaged = computed(() => trialRows.value.slice((trialPage.value - 1) * PAGE_SIZE, trialPage.value * PAGE_SIZE));
const trialCells = (row) => row.cells.concat(metrics.value.map((code) => fmtMetric(code, row.acc)));
const historyRows = computed(() => history.value.map((h) => {
  const title = String(h.title || '');
  const pm = /(\d{4}-\d{2})~(\d{4}-\d{2})/.exec(title);
  const hm = /命中(\d+)行/.exec(title);
  const byCol = h.from_month && h.to_month ? String(h.from_month) + '~' + String(h.to_month) : '';
  return {
    id: h.id,
    stat_no: h.stat_no || '—',
    state_name: h.state_name || '',
    saved_at: h.saved_at || '—',
    periodText: byCol || (pm ? pm[1] + '~' + pm[2] : '—'),
    hitText: hm ? hm[1] : '—'
  }
}));

const summaryNote = computed(() => {
  if (loading.rows) return '正在读取底表…'
  if (errors.rows) return '底表读取失败，可点重试'
  if (!rawRows.value.length) return '当前范围 0 行：把周期放宽或清空单位'
  const t = curTopic.value;
  return t.table + ' · ' + (deptIds.value.length ? deptIds.value.length + ' 个单位' : '全部单位') + ' · ' + fromMonth.value + '~' + toMonth.value
});

async function loadCatalog() {
  try {
    catalog.value = rowsOf(await callService(SVC.catalog, {}));
  } catch (err) {
    ElMessage.error('口径目录读取失败：' + errText(err));
  }
}

async function loadScope() {
  const pTopic = topic.value;
  const [u, p] = await Promise.allSettled([
    callService(SVC.units, { pTopic }),
    callService(SVC.periods, { pTopic })
  ]);
  units.value = u.status === 'fulfilled' ? rowsOf(u.value) : [];
  periods.value = p.status === 'fulfilled' ? rowsOf(p.value) : [];
  if (deptIds.value.length && units.value.length) {
    const alive = units.value.map((x) => String(x.dept_id));
    deptIds.value = deptIds.value.filter((id) => alive.includes(String(id)));
  }
  if (u.status !== 'fulfilled') ElMessage.warning('单位范围读取失败，可稍后重试');
  if (p.status !== 'fulfilled') ElMessage.warning('统计周期读取失败，可稍后重试');
  if (!fromMonth.value || !toMonth.value) applyRecent();
}

function applyRecent() {
  const months = monthOptions.value;
  if (!months.length) {
    fromMonth.value = '';
    toMonth.value = '';
    return
  }
  const last = months.slice(-3);
  fromMonth.value = last[0];
  toMonth.value = last[last.length - 1];
}

function applyRecentNow() {
  applyRecent();
  onScopeChange();
}

async function loadRows() {
  const token = ++seq.rows;
  loading.rows = true;
  errors.rows = '';
  const sig = scopeSig();
  try {
    const rows = rowsOf(await callService(SVC.rows, {
      pTopic: topic.value,
      pFromMonth: fromMonth.value,
      pToMonth: toMonth.value,
      pDeptIds: deptIds.value.join(',')
    }));
    if (token !== seq.rows) return
    rawRows.value = rows;
    rawStamp.value = sig;
    trialStamp.value = '';
    trialRows.value = [];
    updatedAt.value = clock();
  } catch (err) {
    if (token !== seq.rows) return
    rawRows.value = [];
    rawStamp.value = '';
    errors.rows = '底表读取失败：' + errText(err);
  } finally {
    if (token === seq.rows) loading.rows = false;
  }
}

async function loadHistory() {
  const token = ++seq.history;
  loading.history = true;
  errors.history = '';
  try {
    const rows = rowsOf(await callService(SVC.history, {}));
    if (token !== seq.history) return
    history.value = rows;
  } catch (err) {
    if (token !== seq.history) return
    errors.history = '口径快照读取失败：' + errText(err);
  } finally {
    if (token === seq.history) loading.history = false;
  }
}

function onScopeChange() {
  trialStamp.value = '';
  trialRows.value = [];
  saveDraft();
  if (fromMonth.value && toMonth.value && fromMonth.value > toMonth.value) return
  if (scopeTimer) clearTimeout(scopeTimer);
  scopeTimer = setTimeout(() => { loadRows(); }, 250);
}

function toggleDept(id) {
  const list = deptIds.value.slice();
  const at = list.indexOf(id);
  if (at >= 0) {
    list.splice(at, 1);
  } else {
    if (list.length >= 10) {
      ElMessage.warning('单位最多选 10 个，先取消一个再选');
      return
    }
    list.push(id);
  }
  deptIds.value = list;
  onScopeChange();
}

function clearDepts() {
  if (!deptIds.value.length) return
  deptIds.value = [];
  onScopeChange();
}

function selectTopic(key) {
  if (key === topic.value) return
  pendingTopic.value = key;
}

async function confirmTopic() {
  const key = pendingTopic.value;
  if (!key) return
  pendingTopic.value = '';
  topic.value = key;
  dims.value = [];
  metrics.value = [];
  deptIds.value = [];
  fromMonth.value = '';
  toMonth.value = '';
  trialStamp.value = '';
  trialRows.value = [];
  rawRows.value = [];
  saveForm.statNo = '';
  saveForm.title = '';
  savedTip.value = '';
  await loadScope();
  await loadRows();
  saveDraft();
}

function onDragStart(type, it, ev) {
  if (!isAllowed(it)) {
    ev.preventDefault();
    ElMessage.warning(it.name + ' 只服务「' + it.topics + '」主题，本主题不可用');
    return
  }
  dragItem = { type, code: it.code };
  rowDragIndex = -1;
  if (ev.dataTransfer) {
    ev.dataTransfer.effectAllowed = 'copy';
    try { ev.dataTransfer.setData('text/plain', type + ':' + it.code); } catch (e) { /* 忽略 */ }
  }
}

function addItem(type, it) {
  if (!it) return
  if (!isAllowed(it)) {
    ElMessage.warning(it.name + ' 只服务「' + it.topics + '」主题，本主题不可用');
    return
  }
  const list = type === 'dim' ? dims.value.slice() : metrics.value.slice();
  if (list.includes(it.code)) {
    ElMessage.info(it.name + ' 已在已配清单里');
    return
  }
  list.push(it.code);
  if (type === 'dim') dims.value = list;
  else metrics.value = list;
  invalidateTrial();
}

function insertItem(item, index) {
  const type = item.type;
  const list = type === 'dim' ? dims.value.slice() : metrics.value.slice();
  if (list.includes(item.code)) {
    ElMessage.info(nameOf(item.code) + ' 已在已配清单里');
    return
  }
  const at = index < 0 || index > configured.value.length ? configured.value.length : index;
  const dimsCount = dims.value.length;
  if (type === 'dim') {
    const dimIndex = Math.min(at, dimsCount);
    list.splice(dimIndex, 0, item.code);
    dims.value = list;
  } else {
    const metricIndex = Math.max(0, at - dimsCount);
    list.splice(metricIndex, 0, item.code);
    metrics.value = list;
  }
  invalidateTrial();
}

function onPoolDrop(index) {
  if (!dragItem) return
  insertItem(dragItem, index);
  dragItem = null;
}

function onRowDragStart(index) {
  rowDragIndex = index;
  dragItem = null;
}

function onRowDrop(index) {
  if (rowDragIndex < 0 || rowDragIndex === index) return
  const all = configured.value.slice();
  const moved = all.splice(rowDragIndex, 1)[0];
  all.splice(index, 0, moved);
  dims.value = all.filter((x) => x.type === 'dim').map((x) => x.code);
  metrics.value = all.filter((x) => x.type === 'metric').map((x) => x.code);
  rowDragIndex = -1;
  invalidateTrial();
}

function moveItem(index, delta) {
  const all = configured.value.slice();
  const target = index + delta;
  if (target < 0 || target >= all.length) return
  const moved = all.splice(index, 1)[0];
  all.splice(target, 0, moved);
  dims.value = all.filter((x) => x.type === 'dim').map((x) => x.code);
  metrics.value = all.filter((x) => x.type === 'metric').map((x) => x.code);
  invalidateTrial();
}

function removeAt(index) {
  const row = configured.value[index];
  if (!row) return
  if (row.type === 'dim') dims.value = dims.value.filter((c) => c !== row.code);
  else metrics.value = metrics.value.filter((c) => c !== row.code);
  invalidateTrial();
}

function clearConfig() {
  if (!dims.value.length && !metrics.value.length) return
  dims.value = [];
  metrics.value = [];
  invalidateTrial();
}

function invalidateTrial() {
  trialStamp.value = '';
  trialRows.value = [];
  saveDraft();
}

function buildTrial() {
  const dimCodes = dims.value.slice();
  const map = new Map();
  rawRows.value.forEach((r) => {
    const cells = dimCodes.map((code) => dimCell(r, code));
    const key = cells.map((c) => c.key).join('\u0001');
    let g = map.get(key);
    if (!g) {
      g = { key, cells: cells.map((c) => c.text), lastId: String(r.row_id || ''), acc: emptyAcc() };
      map.set(key, g);
    }
    accumulate(g.acc, r);
    if (String(r.row_id || '') > String(g.lastId)) g.lastId = String(r.row_id || '');
  });
  const list = Array.from(map.values());
  list.sort((a, b) => {
    for (let i = 0; i < a.cells.length; i += 1) {
      const x = String(a.cells[i]);
      const y = String(b.cells[i]);
      if (x !== y) return x.localeCompare(y, 'zh')
    }
    return a.lastId.localeCompare(b.lastId)
  });
  trialRows.value = list;
  trialPage.value = 1;
  trialStamp.value = configSig();
}

async function doTrial() {
  if (!fromMonth.value || !toMonth.value || fromMonth.value > toMonth.value) {
    ElMessage.warning('先在第 1 步把统计周期选对');
    step.value = 1;
    return false
  }
  if (!dims.value.length || !metrics.value.length) {
    ElMessage.warning('至少配 1 个维度和 1 个指标');
    step.value = 2;
    return false
  }
  if (!rawStamp.value || rawStamp.value !== scopeSig()) {
    await loadRows();
  }
  const blocks = conflicts.value.filter((c) => c.level === 'block');
  if (blocks.length) {
    trialStamp.value = '';
    trialRows.value = [];
    ElMessage.warning('试算未通过：' + blocks[0].text);
    return false
  }
  buildTrial();
  return true
}

async function next() {
  if (!gateOk.value) {
    ElMessage.warning(gateText.value);
    return
  }
  if (step.value === 1) {
    step.value = 2;
    return
  }
  if (step.value === 2) {
    step.value = 3;
    await doTrial();
    return
  }
  if (step.value === 3) {
    const ok = await doTrial();
    if (!ok) return
    step.value = 4;
    await prepareSave(true);
  }
}

function prev() {
  if (step.value > 1) step.value -= 1;
}

async function jumpStep(no) {
  if (no === step.value) return
  if (no < step.value) {
    step.value = no;
    return
  }
  if (!gateOk.value) {
    ElMessage.warning(gateText.value);
    return
  }
  if (no === 2) {
    step.value = 2;
    return
  }
  if (no === 3) {
    step.value = 3;
    await doTrial();
    return
  }
  if (no === 4) {
    step.value = 3;
    const ok = await doTrial();
    if (!ok) return
    step.value = 4;
    await prepareSave(true);
  }
}

function gotoConflict(c) {
  if (c.target) step.value = c.target;
}

function onTrialPage(page) {
  trialPage.value = page;
}

function truncate(text, max) {
  return text.length > max ? text.slice(0, max) : text
}

function defaultTitle() {
  const periodText = fromMonth.value && toMonth.value ? fromMonth.value + '~' + toMonth.value : '未选周期';
  const dimText = dimNames.value.join('×') || '无维度';
  const metricText = metricNames.value.join('/') || '无指标';
  return truncate('分析口径·' + topic.value + '·' + periodText + '·命中' + rawRows.value.length + '行·' + dimText + '·' + metricText, 150)
}

const noPrefix = () => 'KJ-' + topic.value + '-' + noDay.value + '-';

async function prepareSave(force) {
  try {
    const probe = firstOf(await callService(SVC.nextNo, { pPrefix: 'KJ-' + topic.value + '-', pStatNo: '' })) || {};
    if (probe.server_date) noDay.value = String(probe.server_date);
    const res = await callService(SVC.nextNo, { pPrefix: noPrefix(), pStatNo: force ? '' : saveForm.statNo });
    const d = firstOf(res) || {};
    if (d.generating_id) generatingId.value = String(d.generating_id);
    if (d.next_no) saveForm.statNo = String(d.next_no);
    if (force || !saveForm.title) saveForm.title = defaultTitle();
    savedTip.value = '';
  } catch (err) {
    ElMessage.warning('取号失败：' + errText(err));
  }
}

function saveCaliber() {
  if (!canSave.value) {
    ElMessage.warning(saveBlockReason.value || '闸门未开');
    return
  }
  if (!saveForm.title.trim()) {
    ElMessage.warning('请填口径名称');
    return
  }
  if (!saveForm.statNo) {
    prepareSave(true);
    ElMessage.info('正在取号，请稍后点保存');
    return
  }
  dlg.save = true;
}

async function confirmSave() {
  if (saving.value) return
  saving.value = true;
  try {
    const check = firstOf(await callService(SVC.nextNo, { pPrefix: noPrefix(), pStatNo: saveForm.statNo })) || {};
    if (check.existing_id) {
      savedTip.value = '编号 ' + saveForm.statNo + ' 已保存过，本次不重复插入';
      ElMessage.info(savedTip.value);
      dlg.save = false;
      await loadHistory();
      return
    }
    if (check.generating_id) generatingId.value = String(check.generating_id);
    if (!generatingId.value) throw new Error('取不到「生成中」字典节点 id')
    const title = truncate(saveForm.title.trim(), 150);
    const body = {
      stat_no: saveForm.statNo,
      title,
      biz_state: generatingId.value,
      dept_id: deptIds.value.length === 1 ? String(deptIds.value[0]) : '0',
      start_date: fromMonth.value ? fromMonth.value + '-01' : '',
      end_date: monthEnd(toMonth.value),
      plan_id: 0
    };
    const res = await request({ url: '/lowCode/data/' + TABLE, method: 'post', data: body });
    if (res && res.code && res.code !== 200) throw new Error(res.msg || '写入失败')
    const newId = idOf(res);
    if (!newId) throw new Error('保存未返回记录 id')
    const back = firstOf(await request({ url: '/lowCode/data/' + TABLE + '/' + newId, method: 'get' })) || {};
    if (String(back.stat_no || '') !== body.stat_no) throw new Error('已提交但回读编号不符')
    dlg.save = false;
    await loadHistory();
    saveForm.statNo = '';
    await prepareSave(true);
    savedTip.value = '已保存口径 ' + body.stat_no;
    ElMessage.success(savedTip.value);
  } catch (err) {
    ElMessage.error('保存失败：' + errText(err));
    await loadHistory();
  } finally {
    saving.value = false;
  }
}

function baseText(code, acc) {
  if (code === 'finish') return fmtInt(acc.actual) + ' / ' + fmtInt(acc.should)
  if (code === 'complete') return fmtInt(acc.actual + acc.retake) + ' / ' + fmtInt(acc.should)
  if (code === 'pass') return fmtInt(acc.pass) + ' / ' + fmtInt(acc.exam)
  if (code === 'avg') return fmtNum2(acc.scoreW) + ' / ' + fmtInt(acc.exam)
  if (code === 'attend') return fmtNum2(acc.attendW) + ' / ' + fmtInt(acc.exam)
  if (code === 'correct') return fmtNum2(acc.correctW) + ' / ' + fmtInt(acc.answer)
  if (code === 'difficulty') return fmtNum2(acc.difficultyW) + ' / ' + fmtInt(acc.answer)
  if (code === 'discrim') return fmtNum2(acc.discrimW) + ' / ' + fmtInt(acc.answer)
  return '—'
}

function openRowDetail(row) {
  rowDetail.value = {
    dims: dims.value.map((code, i) => ({ name: nameOf(code), text: row.cells[i] })),
    metrics: metrics.value.map((code) => ({
      name: nameOf(code),
      text: fmtMetric(code, row.acc),
      base: baseText(code, row.acc)
    }))
  };
  dlg.row = true;
}

function openBoard(row) {
  const hit = /^KJ-([^-\s]+)-/.exec(String(row.stat_no || ''));
  const key = hit ? hit[1] : topic.value;
  const t = TOPICS.find((x) => x.key === key) || curTopic.value;
  const path = '/dynamic/' + t.table + '/' + t.board;
  try {
    const target = '/app/' + appId + path;
    location.assign(target);
  } catch (err) {
    ElMessage.warning('打开看板失败：' + errText(err));
  }
}

function copyScope() {
  const text = [topic.value, fromMonth.value, toMonth.value, deptIds.value.join(','), dims.value.join(','), metrics.value.join(',')].join('|');
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text);
      ElMessage.success('口径串已复制：' + truncate(text, 48));
      return
    }
  } catch (err) { /* 走降级 */ }
  ElMessage.info('口径串：' + text);
}

function resetAll() {
  dlg.reset = false;
  dropDraft();
  step.value = 1;
  topic.value = '参考';
  pendingTopic.value = '';
  fromMonth.value = '';
  toMonth.value = '';
  deptIds.value = [];
  dims.value = [];
  metrics.value = [];
  rawRows.value = [];
  rawStamp.value = '';
  trialStamp.value = '';
  trialRows.value = [];
  saveForm.statNo = '';
  saveForm.title = '';
  savedTip.value = '';
  loadScope().then(loadRows);
}

function saveDraft() {
  if (booting) return
  const payload = {
    step: step.value,
    topic: topic.value,
    fromMonth: fromMonth.value,
    toMonth: toMonth.value,
    deptIds: deptIds.value,
    dims: dims.value,
    metrics: metrics.value,
    title: saveForm.title,
    ts: Date.now()
  };
  try {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(payload));
    draft.at = clock();
  } catch (err) { /* 本地存储不可用时静默降级 */ }
}

function restoreDraft() {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (!raw) return false
    const d = JSON.parse(raw);
    if (!d || !d.ts || Date.now() - d.ts > DRAFT_TTL) return false
    step.value = Math.min(4, Math.max(1, Number(d.step) || 1));
    topic.value = TOPICS.some((t) => t.key === d.topic) ? d.topic : '参考';
    fromMonth.value = d.fromMonth || '';
    toMonth.value = d.toMonth || '';
    deptIds.value = Array.isArray(d.deptIds) ? d.deptIds.map(String) : [];
    dims.value = Array.isArray(d.dims) ? d.dims : [];
    metrics.value = Array.isArray(d.metrics) ? d.metrics : [];
    saveForm.title = d.title || '';
    draft.restored = true;
    draft.at = d.ts ? new Date(d.ts).toTimeString().slice(0, 5) : '';
    return true
  } catch (err) {
    return false
  }
}

function dropDraft() {
  try { localStorage.removeItem(DRAFT_KEY); } catch (err) { /* 忽略 */ }
  draft.restored = false;
  draft.at = '';
}

watch(
  [step, topic, fromMonth, toMonth, deptIds, dims, metrics, () => saveForm.title],
  () => { saveDraft(); },
  { deep: true }
);

onMounted(async () => {
  rowDetail.value = null;
  await loadCatalog();
  restoreDraft();
  await loadScope();
  await loadRows();
  await loadHistory();
  booting = false;
  if (!draft.at) draft.at = '';
});

onBeforeUnmount(() => {
  saveDraft();
});

return (_ctx, _cache) => {
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      _cache[22] || (_cache[22] = createStaticVNode("<div class=\"kjc-brand\" data-v-2d821421><span class=\"kjc-seal\" aria-hidden=\"true\" data-v-2d821421>径</span><div class=\"kjc-brand-text\" data-v-2d821421><h1 class=\"kjc-title\" data-v-2d821421>分析口径配置台</h1><p class=\"kjc-sub\" data-v-2d821421>四步配口径 · 维度指标拖拽装配 · 试算清零才可存</p></div></div>", 1)),
      createElementVNode("div", _hoisted_3, [
        createElementVNode("span", _hoisted_4, [
          _cache[21] || (_cache[21] = createTextVNode("第 ", -1)),
          createElementVNode("b", null, toDisplayString(step.value), 1),
          createTextVNode("/4 步 · " + toDisplayString(STEPS[step.value - 1].label), 1)
        ]),
        createElementVNode("span", {
          class: normalizeClass(["kjc-draft", { 'is-dirty': !draft.at }])
        }, "草稿 " + toDisplayString(draft.at || '未暂存'), 3)
      ]),
      createElementVNode("div", _hoisted_5, [
        createElementVNode("span", _hoisted_6, "更新 " + toDisplayString(updatedAt.value || '—'), 1),
        createElementVNode("button", {
          class: "kjc-btn is-line",
          type: "button",
          onClick: _cache[0] || (_cache[0] = $event => (dlg.help = true))
        }, "口径说明"),
        createElementVNode("button", {
          class: "kjc-btn is-line",
          type: "button",
          onClick: _cache[1] || (_cache[1] = $event => (dlg.reset = true))
        }, "重置")
      ])
    ]),
    createElementVNode("nav", _hoisted_7, [
      (openBlock(), createElementBlock(Fragment, null, renderList(STEPS, (s) => {
        return createElementVNode("button", {
          key: s.no,
          type: "button",
          class: normalizeClass(["kjc-step", { 'is-done': step.value > s.no, 'is-now': step.value === s.no }]),
          onClick: $event => (jumpStep(s.no))
        }, [
          createElementVNode("span", _hoisted_9, toDisplayString(step.value > s.no ? '✓' : s.no), 1),
          createElementVNode("span", _hoisted_10, [
            createElementVNode("b", null, toDisplayString(s.label), 1),
            createElementVNode("em", null, toDisplayString(s.hint), 1)
          ])
        ], 10, _hoisted_8)
      }), 64))
    ]),
    (draft.restored)
      ? (openBlock(), createElementBlock("div", _hoisted_11, [
          _cache[23] || (_cache[23] = createElementVNode("span", {
            class: "kjc-banner-dot",
            "aria-hidden": "true"
          }, null, -1)),
          createElementVNode("span", null, "已恢复 " + toDisplayString(draft.at) + " 的本地草稿：第 " + toDisplayString(step.value) + " 步 · " + toDisplayString(topic.value) + " · " + toDisplayString(fromMonth.value || '—') + "~" + toDisplayString(toMonth.value || '—'), 1),
          createElementVNode("button", {
            class: "kjc-btn is-line",
            type: "button",
            onClick: dropDraft
          }, "丢弃草稿")
        ]))
      : createCommentVNode("", true),
    createElementVNode("main", _hoisted_12, [
      withDirectives(createElementVNode("section", _hoisted_13, [
        _cache[34] || (_cache[34] = createElementVNode("div", { class: "kjc-pane-head" }, [
          createElementVNode("h2", null, "第 1 步 · 选分析主题与统计范围"),
          createElementVNode("span", null, "主题决定可用维度与指标；周期必填且起≤止")
        ], -1)),
        createElementVNode("div", _hoisted_14, [
          (openBlock(), createElementBlock(Fragment, null, renderList(TOPICS, (t) => {
            return createElementVNode("button", {
              key: t.key,
              type: "button",
              role: "radio",
              "aria-checked": topic.value === t.key,
              class: normalizeClass(["kjc-topic", { 'is-on': topic.value === t.key, 'is-pending': pendingTopic.value === t.key }]),
              onClick: $event => (selectTopic(t.key))
            }, [
              createElementVNode("span", _hoisted_16, toDisplayString(t.icon), 1),
              createElementVNode("b", null, toDisplayString(t.label), 1),
              createElementVNode("span", _hoisted_17, toDisplayString(t.note), 1),
              createElementVNode("span", _hoisted_18, toDisplayString(t.table), 1)
            ], 10, _hoisted_15)
          }), 64))
        ]),
        (pendingTopic.value)
          ? (openBlock(), createElementBlock("div", _hoisted_19, [
              createElementVNode("span", null, "切到「" + toDisplayString(pendingTopic.value) + "」会清空已配维度、指标与试算结果，确认切换？", 1),
              createElementVNode("button", {
                class: "kjc-btn is-primary",
                type: "button",
                onClick: confirmTopic
              }, "确认切换"),
              createElementVNode("button", {
                class: "kjc-btn is-line",
                type: "button",
                onClick: _cache[2] || (_cache[2] = $event => (pendingTopic.value = ''))
              }, "取消")
            ]))
          : createCommentVNode("", true),
        createElementVNode("div", _hoisted_20, [
          createElementVNode("label", _hoisted_21, [
            _cache[25] || (_cache[25] = createElementVNode("span", null, "统计周期起", -1)),
            withDirectives(createElementVNode("select", {
              "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((fromMonth).value = $event)),
              onChange: onScopeChange
            }, [
              _cache[24] || (_cache[24] = createElementVNode("option", { value: "" }, "请选择", -1)),
              (openBlock(true), createElementBlock(Fragment, null, renderList(monthOptions.value, (m) => {
                return (openBlock(), createElementBlock("option", {
                  key: 'f' + m,
                  value: m
                }, toDisplayString(m), 9, _hoisted_22))
              }), 128))
            ], 544), [
              [vModelSelect, fromMonth.value]
            ])
          ]),
          createElementVNode("label", _hoisted_23, [
            _cache[27] || (_cache[27] = createElementVNode("span", null, "统计周期止", -1)),
            withDirectives(createElementVNode("select", {
              "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((toMonth).value = $event)),
              onChange: onScopeChange
            }, [
              _cache[26] || (_cache[26] = createElementVNode("option", { value: "" }, "请选择", -1)),
              (openBlock(true), createElementBlock(Fragment, null, renderList(monthOptions.value, (m) => {
                return (openBlock(), createElementBlock("option", {
                  key: 't' + m,
                  value: m
                }, toDisplayString(m), 9, _hoisted_24))
              }), 128))
            ], 544), [
              [vModelSelect, toMonth.value]
            ])
          ]),
          createElementVNode("button", {
            class: "kjc-btn is-line",
            type: "button",
            onClick: applyRecentNow
          }, "近三期"),
          (periodError.value)
            ? (openBlock(), createElementBlock("span", _hoisted_25, toDisplayString(periodError.value), 1))
            : createCommentVNode("", true)
        ]),
        createElementVNode("div", _hoisted_26, [
          createElementVNode("div", { class: "kjc-units-head" }, [
            _cache[28] || (_cache[28] = createElementVNode("b", null, "单位范围", -1)),
            _cache[29] || (_cache[29] = createElementVNode("span", null, "不选＝全部单位，最多 10 个", -1)),
            createElementVNode("button", {
              class: "kjc-mini",
              type: "button",
              onClick: clearDepts
            }, "清空")
          ]),
          createElementVNode("div", _hoisted_27, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(units.value, (u) => {
              return (openBlock(), createElementBlock("button", {
                key: u.dept_id,
                type: "button",
                class: normalizeClass(["kjc-chip", { 'is-on': deptIds.value.includes(u.dept_id) }]),
                onClick: $event => (toggleDept(u.dept_id))
              }, [
                createElementVNode("span", _hoisted_29, toDisplayString(u.dept_name), 1),
                createElementVNode("span", _hoisted_30, toDisplayString(u.row_cnt) + " 行", 1)
              ], 10, _hoisted_28))
            }), 128)),
            (!units.value.length)
              ? (openBlock(), createElementBlock("span", _hoisted_31, "该主题没有可选单位"))
              : createCommentVNode("", true)
          ])
        ]),
        createElementVNode("div", _hoisted_32, [
          createElementVNode("div", _hoisted_33, [
            createElementVNode("b", null, toDisplayString(rawRows.value.length), 1),
            _cache[30] || (_cache[30] = createElementVNode("span", null, "命中底表行", -1))
          ]),
          createElementVNode("div", _hoisted_34, [
            createElementVNode("b", null, toDisplayString(units.value.length), 1),
            _cache[31] || (_cache[31] = createElementVNode("span", null, "可选单位", -1))
          ]),
          createElementVNode("div", _hoisted_35, [
            createElementVNode("b", null, toDisplayString(monthOptions.value.length), 1),
            _cache[32] || (_cache[32] = createElementVNode("span", null, "可选月桶", -1))
          ]),
          createElementVNode("div", _hoisted_36, [
            createElementVNode("b", null, toDisplayString(dimCount.value), 1),
            _cache[33] || (_cache[33] = createElementVNode("span", null, "可用维度", -1))
          ]),
          createElementVNode("p", _hoisted_37, toDisplayString(summaryNote.value), 1)
        ]),
        (loading.rows)
          ? (openBlock(), createElementBlock("div", _hoisted_38, "正在读取「" + toDisplayString(topic.value) + "」底表行…", 1))
          : (errors.rows)
            ? (openBlock(), createElementBlock("div", _hoisted_39, [
                createElementVNode("span", null, toDisplayString(errors.rows), 1),
                createElementVNode("button", {
                  class: "kjc-btn is-line",
                  type: "button",
                  onClick: loadRows
                }, "重试")
              ]))
            : createCommentVNode("", true)
      ], 512), [
        [vShow, step.value === 1]
      ]),
      withDirectives(createElementVNode("section", _hoisted_40, [
        _cache[40] || (_cache[40] = createElementVNode("div", { class: "kjc-pane-head" }, [
          createElementVNode("h2", null, "第 2 步 · 装配维度与指标"),
          createElementVNode("span", null, "拖入已配清单，清单顺序即输出列序；至少 1 维度 1 指标")
        ], -1)),
        createElementVNode("div", _hoisted_41, [
          createElementVNode("div", _hoisted_42, [
            createElementVNode("h3", null, [
              _cache[35] || (_cache[35] = createTextVNode("维度 ", -1)),
              createElementVNode("em", null, toDisplayString(dimOptions.value.length), 1)
            ]),
            createElementVNode("div", _hoisted_43, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(dimOptions.value, (it) => {
                return (openBlock(), createElementBlock("button", {
                  key: 'd-' + it.code,
                  type: "button",
                  class: normalizeClass(["kjc-chip is-pool", { 'is-on': dims.value.includes(it.code), 'is-off': !isAllowed(it) }]),
                  draggable: isAllowed(it),
                  title: poolTitle(it),
                  onDragstart: $event => (onDragStart('dim', it, $event)),
                  onClick: $event => (addItem('dim', it))
                }, [
                  createElementVNode("span", _hoisted_45, toDisplayString(it.name), 1),
                  createElementVNode("span", _hoisted_46, toDisplayString(it.unit || '分组'), 1)
                ], 42, _hoisted_44))
              }), 128))
            ])
          ]),
          createElementVNode("div", _hoisted_47, [
            createElementVNode("h3", null, [
              _cache[36] || (_cache[36] = createTextVNode("指标 ", -1)),
              createElementVNode("em", null, toDisplayString(metricOptions.value.length), 1)
            ]),
            createElementVNode("div", _hoisted_48, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(metricOptions.value, (it) => {
                return (openBlock(), createElementBlock("button", {
                  key: 'm-' + it.code,
                  type: "button",
                  class: normalizeClass(["kjc-chip is-pool", { 'is-on': metrics.value.includes(it.code), 'is-off': !isAllowed(it) }]),
                  draggable: isAllowed(it),
                  title: poolTitle(it),
                  onDragstart: $event => (onDragStart('metric', it, $event)),
                  onClick: $event => (addItem('metric', it))
                }, [
                  createElementVNode("span", _hoisted_50, toDisplayString(it.name), 1),
                  createElementVNode("span", _hoisted_51, toDisplayString(it.unit || '—'), 1)
                ], 42, _hoisted_49))
              }), 128))
            ])
          ])
        ]),
        createElementVNode("div", {
          class: "kjc-built",
          onDragover: _cache[9] || (_cache[9] = withModifiers(() => {}, ["prevent"])),
          onDrop: _cache[10] || (_cache[10] = withModifiers($event => (onPoolDrop(configured.value.length)), ["prevent"]))
        }, [
          createElementVNode("div", _hoisted_52, [
            createElementVNode("b", null, [
              _cache[37] || (_cache[37] = createTextVNode("已配清单 ", -1)),
              createElementVNode("em", null, toDisplayString(configured.value.length), 1)
            ]),
            _cache[38] || (_cache[38] = createElementVNode("span", null, "顺序即列序 · 拖拽排序 / 行尾移除", -1)),
            createElementVNode("button", {
              class: "kjc-btn is-line",
              type: "button",
              onClick: clearConfig
            }, "清空")
          ]),
          (!configured.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_53, [
                _cache[39] || (_cache[39] = createElementVNode("span", null, "还没有配置项：从上方候选池拖入，或点候选 chip 追加", -1)),
                createElementVNode("button", {
                  class: "kjc-btn is-line",
                  type: "button",
                  disabled: !dimOptions.value.length,
                  onClick: _cache[5] || (_cache[5] = $event => (addItem('dim', dimOptions.value[0])))
                }, " 加一个维度 ", 8, _hoisted_54)
              ]))
            : (openBlock(), createElementBlock("div", {
                key: 1,
                class: "kjc-built-list",
                role: "list",
                onDragover: _cache[7] || (_cache[7] = withModifiers(() => {}, ["prevent"])),
                onDrop: _cache[8] || (_cache[8] = withModifiers($event => (onPoolDrop(configured.value.length)), ["prevent"]))
              }, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(configured.value, (row, i) => {
                  return (openBlock(), createElementBlock("div", {
                    key: row.type + '-' + row.code,
                    class: "kjc-row",
                    role: "listitem",
                    tabindex: "0",
                    draggable: "true",
                    onDragstart: $event => (onRowDragStart(i)),
                    onDragover: _cache[6] || (_cache[6] = withModifiers(() => {}, ["stop","prevent"])),
                    onDrop: withModifiers($event => (onRowDrop(i)), ["stop","prevent"]),
                    onKeydown: [
                      withKeys(withModifiers($event => (moveItem(i, -1)), ["alt","prevent"]), ["up"]),
                      withKeys(withModifiers($event => (moveItem(i, 1)), ["alt","prevent"]), ["down"]),
                      withKeys(withModifiers($event => (removeAt(i)), ["prevent"]), ["delete"])
                    ]
                  }, [
                    createElementVNode("span", _hoisted_56, toDisplayString(i + 1), 1),
                    createElementVNode("span", {
                      class: normalizeClass(["kjc-row-tag", 'is-' + row.type])
                    }, toDisplayString(row.type === 'dim' ? '维度' : '指标'), 3),
                    createElementVNode("span", _hoisted_57, toDisplayString(row.name), 1),
                    createElementVNode("span", _hoisted_58, toDisplayString(row.unit || (row.type === 'dim' ? '分组' : '—')), 1),
                    createElementVNode("span", {
                      class: "kjc-row-formula",
                      title: row.formula
                    }, toDisplayString(row.formula), 9, _hoisted_59),
                    createElementVNode("button", {
                      class: "kjc-row-del",
                      type: "button",
                      title: "移除",
                      onClick: $event => (removeAt(i))
                    }, "×", 8, _hoisted_60)
                  ], 40, _hoisted_55))
                }), 128))
              ], 32))
        ], 32)
      ], 512), [
        [vShow, step.value === 2]
      ]),
      withDirectives(createElementVNode("section", _hoisted_61, [
        _cache[43] || (_cache[43] = createElementVNode("div", { class: "kjc-pane-head" }, [
          createElementVNode("h2", null, "第 3 步 · 试算与口径校验"),
          createElementVNode("span", null, "阻断项清零才能保存；结果与当前配置不一致要重算")
        ], -1)),
        createElementVNode("div", {
          class: normalizeClass(["kjc-check", { 'is-pass': blockCount.value === 0 && trialFresh.value }])
        }, [
          createElementVNode("div", _hoisted_62, [
            createElementVNode("b", null, toDisplayString(checkHeadline.value), 1),
            createElementVNode("span", null, "提示 " + toDisplayString(infoCount.value) + " 条", 1),
            createElementVNode("button", {
              class: "kjc-btn is-primary",
              type: "button",
              onClick: doTrial
            }, "重新试算"),
            createElementVNode("button", {
              class: "kjc-btn is-line",
              type: "button",
              onClick: copyScope
            }, "复制口径串")
          ]),
          (conflicts.value.length)
            ? (openBlock(), createElementBlock("ul", _hoisted_63, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(conflicts.value, (c) => {
                  return (openBlock(), createElementBlock("li", {
                    key: c.code + '|' + c.text,
                    class: normalizeClass('is-' + c.level)
                  }, [
                    _cache[41] || (_cache[41] = createElementVNode("span", {
                      class: "kjc-check-dot",
                      "aria-hidden": "true"
                    }, null, -1)),
                    createElementVNode("b", null, toDisplayString(c.level === 'block' ? '阻断' : '提示'), 1),
                    createElementVNode("span", _hoisted_64, toDisplayString(c.text), 1),
                    createElementVNode("span", _hoisted_65, toDisplayString(c.fix), 1),
                    (c.target)
                      ? (openBlock(), createElementBlock("button", {
                          key: 0,
                          class: "kjc-check-go",
                          type: "button",
                          onClick: $event => (gotoConflict(c))
                        }, "定位", 8, _hoisted_66))
                      : createCommentVNode("", true)
                  ], 2))
                }), 128))
              ]))
            : (openBlock(), createElementBlock("p", _hoisted_67, "无阻断项、无提示项：维度、指标、周期与量纲全部一致。"))
        ], 2),
        createElementVNode("div", _hoisted_68, [
          createElementVNode("div", _hoisted_69, [
            _cache[42] || (_cache[42] = createElementVNode("b", null, "试算结果", -1)),
            createElementVNode("span", null, "命中 " + toDisplayString(rawRows.value.length) + " 条 / 分组 " + toDisplayString(trialRows.value.length) + " 组 / 本页 " + toDisplayString(trialPaged.value.length) + " 行", 1),
            createElementVNode("span", {
              class: normalizeClass(["kjc-trial-tag", { 'is-warn': !trialFresh.value }])
            }, toDisplayString(trialFresh.value ? '结果与当前配置一致' : '结果已过期'), 3)
          ]),
          createElementVNode("div", _hoisted_70, [
            (trialFresh.value && trialRows.value.length)
              ? (openBlock(), createElementBlock("table", _hoisted_71, [
                  createElementVNode("thead", null, [
                    createElementVNode("tr", null, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(trialColumns.value, (c) => {
                        return (openBlock(), createElementBlock("th", { key: c }, toDisplayString(c), 1))
                      }), 128))
                    ])
                  ]),
                  createElementVNode("tbody", null, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(trialPaged.value, (row) => {
                      return (openBlock(), createElementBlock("tr", {
                        key: row.key,
                        class: "is-clickable",
                        onClick: $event => (openRowDetail(row))
                      }, [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(trialCells(row), (cell, ci) => {
                          return (openBlock(), createElementBlock("td", {
                            key: ci,
                            title: String(cell)
                          }, toDisplayString(cell), 9, _hoisted_73))
                        }), 128))
                      ], 8, _hoisted_72))
                    }), 128))
                  ])
                ]))
              : (openBlock(), createElementBlock("div", _hoisted_74, [
                  createElementVNode("span", null, toDisplayString(trialFresh.value ? '该范围没有可试算的分组' : '先点「重新试算」再查看结果'), 1),
                  createElementVNode("button", {
                    class: "kjc-btn is-line",
                    type: "button",
                    onClick: doTrial
                  }, toDisplayString(trialFresh.value ? '放宽范围' : '重新试算'), 1)
                ]))
          ]),
          createElementVNode("div", _hoisted_75, [
            createElementVNode("span", null, "第 " + toDisplayString(trialPage.value) + " / " + toDisplayString(trialPages.value) + " 页 · 每页 " + toDisplayString(PAGE_SIZE) + " 条", 1),
            createVNode(_component_el_pagination, {
              layout: "prev, pager, next",
              "current-page": trialPage.value,
              "page-size": PAGE_SIZE,
              total: trialRows.value.length,
              onCurrentChange: onTrialPage
            }, null, 8, ["current-page", "total"])
          ])
        ])
      ], 512), [
        [vShow, step.value === 3]
      ]),
      withDirectives(createElementVNode("section", _hoisted_76, [
        _cache[55] || (_cache[55] = createElementVNode("div", { class: "kjc-pane-head" }, [
          createElementVNode("h2", null, "第 4 步 · 保存口径"),
          createElementVNode("span", null, "业务只写编号 / 名称 / 状态，必填列带平台占位，不改底表数据")
        ], -1)),
        createElementVNode("div", _hoisted_77, [
          createElementVNode("div", _hoisted_78, [
            createElementVNode("label", _hoisted_79, [
              _cache[44] || (_cache[44] = createElementVNode("span", null, "口径编号", -1)),
              createElementVNode("input", {
                value: saveForm.statNo,
                readonly: "",
                "aria-label": "口径编号"
              }, null, 8, _hoisted_80),
              createElementVNode("button", {
                class: "kjc-btn is-line",
                type: "button",
                onClick: _cache[11] || (_cache[11] = $event => (prepareSave(true)))
              }, "重新取号")
            ]),
            createElementVNode("label", _hoisted_81, [
              _cache[45] || (_cache[45] = createElementVNode("span", null, "口径名称", -1)),
              withDirectives(createElementVNode("input", {
                "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((saveForm.title) = $event)),
                maxlength: "150",
                placeholder: "默认按主题与周期生成",
                "aria-label": "口径名称"
              }, null, 512), [
                [vModelText, saveForm.title]
              ])
            ]),
            createElementVNode("div", _hoisted_82, [
              _cache[46] || (_cache[46] = createElementVNode("span", null, "落库状态", -1)),
              _cache[47] || (_cache[47] = createElementVNode("span", { class: "kjc-tag is-run" }, "生成中", -1)),
              createElementVNode("em", _hoisted_83, "字典节点 " + toDisplayString(generatingId.value || '读取中'), 1)
            ]),
            (saveBlockReason.value)
              ? (openBlock(), createElementBlock("p", _hoisted_84, toDisplayString(saveBlockReason.value), 1))
              : (openBlock(), createElementBlock("p", _hoisted_85, "闸门通过：阻断 0 条、试算命中 " + toDisplayString(rawRows.value.length) + " 行（" + toDisplayString(trialRows.value.length) + " 组）", 1)),
            createElementVNode("div", _hoisted_86, [
              createElementVNode("button", {
                class: "kjc-btn is-primary",
                type: "button",
                disabled: !canSave.value || saving.value,
                onClick: saveCaliber
              }, toDisplayString(saving.value ? '保存中…' : '保存口径'), 9, _hoisted_87),
              (savedTip.value)
                ? (openBlock(), createElementBlock("span", _hoisted_88, toDisplayString(savedTip.value), 1))
                : createCommentVNode("", true)
            ])
          ]),
          createElementVNode("div", _hoisted_89, [
            createElementVNode("div", _hoisted_90, [
              createElementVNode("b", null, toDisplayString(topic.value), 1),
              _cache[48] || (_cache[48] = createElementVNode("span", null, "分析主题", -1))
            ]),
            createElementVNode("div", _hoisted_91, [
              createElementVNode("b", null, toDisplayString(fromMonth.value || '—') + "~" + toDisplayString(toMonth.value || '—'), 1),
              _cache[49] || (_cache[49] = createElementVNode("span", null, "统计周期", -1))
            ]),
            createElementVNode("div", _hoisted_92, [
              createElementVNode("b", null, toDisplayString(deptIds.value.length || units.value.length), 1),
              createElementVNode("span", null, toDisplayString(deptIds.value.length ? '限定单位' : '全部单位'), 1)
            ]),
            createElementVNode("div", _hoisted_93, [
              createElementVNode("b", null, toDisplayString(dims.value.length) + " / " + toDisplayString(metrics.value.length), 1),
              _cache[50] || (_cache[50] = createElementVNode("span", null, "维度 / 指标", -1))
            ]),
            _cache[51] || (_cache[51] = createElementVNode("p", { class: "kjc-stat-note" }, "编号规则 KJ-{主题}-{YYYYMMDD}-{两位序号}；同号重复提交不新增行，同主题同周期再存自动换号。", -1))
          ])
        ]),
        createElementVNode("div", _hoisted_94, [
          createElementVNode("div", { class: "kjc-history-head" }, [
            _cache[52] || (_cache[52] = createElementVNode("b", null, "最近口径快照", -1)),
            _cache[53] || (_cache[53] = createElementVNode("span", null, "最多 10 条 · 编号前缀 KJ-", -1)),
            createElementVNode("button", {
              class: "kjc-btn is-line",
              type: "button",
              onClick: loadHistory
            }, "刷新")
          ]),
          (loading.history)
            ? (openBlock(), createElementBlock("div", _hoisted_95, "正在读取口径快照…"))
            : (errors.history)
              ? (openBlock(), createElementBlock("div", _hoisted_96, [
                  createElementVNode("span", null, toDisplayString(errors.history), 1),
                  createElementVNode("button", {
                    class: "kjc-btn is-line",
                    type: "button",
                    onClick: loadHistory
                  }, "重试")
                ]))
              : (!historyRows.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_97, [
                    _cache[54] || (_cache[54] = createElementVNode("span", null, "还没有保存过口径：完成第 1～3 步后点「保存口径」", -1)),
                    createElementVNode("button", {
                      class: "kjc-btn is-line",
                      type: "button",
                      onClick: _cache[13] || (_cache[13] = $event => (step.value = 1))
                    }, "回第 1 步")
                  ]))
                : (openBlock(), createElementBlock("ul", _hoisted_98, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(historyRows.value, (h) => {
                      return (openBlock(), createElementBlock("li", {
                        key: h.id,
                        class: "kjc-snap"
                      }, [
                        createElementVNode("span", _hoisted_99, toDisplayString(h.stat_no), 1),
                        createElementVNode("span", _hoisted_100, toDisplayString(h.periodText), 1),
                        createElementVNode("span", _hoisted_101, "命中 " + toDisplayString(h.hitText), 1),
                        createElementVNode("span", {
                          class: normalizeClass(["kjc-tag", h.state_name === '生成中' ? 'is-run' : 'is-done'])
                        }, toDisplayString(h.state_name || '—'), 3),
                        createElementVNode("span", _hoisted_102, toDisplayString(h.saved_at), 1),
                        createElementVNode("button", {
                          class: "kjc-btn is-line",
                          type: "button",
                          onClick: $event => (openBoard(h))
                        }, "打开看板", 8, _hoisted_103)
                      ]))
                    }), 128))
                  ]))
        ])
      ], 512), [
        [vShow, step.value === 4]
      ])
    ]),
    createElementVNode("footer", _hoisted_104, [
      createElementVNode("button", {
        class: "kjc-btn is-line",
        type: "button",
        disabled: step.value === 1,
        onClick: prev
      }, "上一步", 8, _hoisted_105),
      createElementVNode("span", {
        class: normalizeClass(["kjc-gate", { 'is-warn': !gateOk.value }])
      }, toDisplayString(gateText.value), 3),
      (step.value < 4)
        ? (openBlock(), createElementBlock("button", {
            key: 0,
            class: "kjc-btn is-primary",
            type: "button",
            disabled: !gateOk.value,
            onClick: next
          }, " 下一步：" + toDisplayString(STEPS[step.value].label), 9, _hoisted_106))
        : (openBlock(), createElementBlock("button", {
            key: 1,
            class: "kjc-btn is-primary",
            type: "button",
            disabled: !canSave.value || saving.value,
            onClick: saveCaliber
          }, toDisplayString(saving.value ? '保存中…' : '保存口径'), 9, _hoisted_107))
    ]),
    createVNode(_component_el_dialog, {
      modelValue: dlg.help,
      "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((dlg.help) = $event)),
      title: "口径说明",
      width: "560px",
      "append-to-body": "",
      class: "kjc-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "kjc-btn is-line",
          type: "button",
          onClick: _cache[14] || (_cache[14] = $event => (dlg.help = false))
        }, "关闭")
      ]),
      default: withCtx(() => [
        _cache[56] || (_cache[56] = createElementVNode("dl", { class: "kjc-dl" }, [
          createElementVNode("div", null, [
            createElementVNode("dt", null, "主题来源"),
            createElementVNode("dd", null, "参考＝M21 参考情况快照（剔除「生成中」）；成绩＝M19 成绩分析；试题＝M20 试题质量。三个主题各自一套可用维度与指标，跨主题混配即时拦。")
          ]),
          createElementVNode("div", null, [
            createElementVNode("dt", null, "指标口径"),
            createElementVNode("dd", null, "参考率＝Σ实考／Σ应考；完成率（含补考）＝Σ(实考+补考)／Σ应考；合格率＝Σ合格／Σ应考；平均分与成绩参考率按应考量加权；试题正确率/难度/区分度按样本量加权。")
          ]),
          createElementVNode("div", null, [
            createElementVNode("dt", null, "量纲"),
            createElementVNode("dd", null, [
              createTextVNode("M20 的 "),
              createElementVNode("code", null, "correct_rate"),
              createTextVNode("／"),
              createElementVNode("code", null, "difficulty_index"),
              createTextVNode("／"),
              createElementVNode("code", null, "discrimination"),
              createTextVNode(" 存 0～1 系数，展示统一 ×100 百分比两位小数；M19／M21 本身是百分数，不重复换算。")
            ])
          ]),
          createElementVNode("div", null, [
            createElementVNode("dt", null, "空维度"),
            createElementVNode("dd", null, "试卷、试题两个维度在 M19／M20 没有取值（关联列全空），选中即阻断并给原因，不补 0、不伪造分组。")
          ]),
          createElementVNode("div", null, [
            createElementVNode("dt", null, "编号与落库"),
            createElementVNode("dd", null, [
              createTextVNode("编号 KJ-{主题}-{YYYYMMDD}-{两位序号}；业务只写 "),
              createElementVNode("code", null, "stat_no"),
              createTextVNode("／"),
              createElementVNode("code", null, "title"),
              createTextVNode("／"),
              createElementVNode("code", null, "biz_state"),
              createTextVNode("（生成中），模型必填的统计单位／周期／关联计划带 0 值与所选月首末日占位，人数与比率不写。")
            ])
          ])
        ], -1))
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: dlg.save,
      "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => ((dlg.save) = $event)),
      title: "保存口径",
      width: "520px",
      "append-to-body": "",
      class: "kjc-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "kjc-btn is-line",
          type: "button",
          onClick: _cache[16] || (_cache[16] = $event => (dlg.save = false))
        }, "取消"),
        createElementVNode("button", {
          class: "kjc-btn is-primary",
          type: "button",
          disabled: saving.value,
          onClick: confirmSave
        }, toDisplayString(saving.value ? '提交中…' : '确认保存'), 9, _hoisted_110)
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_108, [
          _cache[63] || (_cache[63] = createElementVNode("p", { class: "kjc-dlg-lead" }, "将写入 1 条 M21 口径记录，只改编号、名称、状态三列。", -1)),
          createElementVNode("dl", _hoisted_109, [
            createElementVNode("div", null, [
              _cache[57] || (_cache[57] = createElementVNode("dt", null, "编号", -1)),
              createElementVNode("dd", null, toDisplayString(saveForm.statNo), 1)
            ]),
            createElementVNode("div", null, [
              _cache[58] || (_cache[58] = createElementVNode("dt", null, "名称", -1)),
              createElementVNode("dd", null, toDisplayString(saveForm.title), 1)
            ]),
            createElementVNode("div", null, [
              _cache[59] || (_cache[59] = createElementVNode("dt", null, "主题 / 周期", -1)),
              createElementVNode("dd", null, toDisplayString(topic.value) + " · " + toDisplayString(fromMonth.value) + "~" + toDisplayString(toMonth.value), 1)
            ]),
            createElementVNode("div", null, [
              _cache[60] || (_cache[60] = createElementVNode("dt", null, "维度", -1)),
              createElementVNode("dd", null, toDisplayString(dimNames.value.join(' × ') || '—'), 1)
            ]),
            createElementVNode("div", null, [
              _cache[61] || (_cache[61] = createElementVNode("dt", null, "指标", -1)),
              createElementVNode("dd", null, toDisplayString(metricNames.value.join(' / ') || '—'), 1)
            ]),
            createElementVNode("div", null, [
              _cache[62] || (_cache[62] = createElementVNode("dt", null, "命中", -1)),
              createElementVNode("dd", null, toDisplayString(rawRows.value.length) + " 条 / " + toDisplayString(trialRows.value.length) + " 组", 1)
            ])
          ])
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: dlg.reset,
      "onUpdate:modelValue": _cache[19] || (_cache[19] = $event => ((dlg.reset) = $event)),
      title: "重置配置台",
      width: "520px",
      "append-to-body": "",
      class: "kjc-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "kjc-btn is-line",
          type: "button",
          onClick: _cache[18] || (_cache[18] = $event => (dlg.reset = false))
        }, "取消"),
        createElementVNode("button", {
          class: "kjc-btn is-primary",
          type: "button",
          onClick: resetAll
        }, "确认重置")
      ]),
      default: withCtx(() => [
        _cache[64] || (_cache[64] = createElementVNode("p", { class: "kjc-dlg-lead" }, "将清空主题、周期、单位、已配维度与指标、试算结果和本地草稿，回到第 1 步。已保存的口径快照不受影响。", -1))
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: dlg.row,
      "onUpdate:modelValue": _cache[20] || (_cache[20] = $event => ((dlg.row) = $event)),
      title: "试算分组明细",
      width: "90%",
      top: "5vh",
      "append-to-body": "",
      class: "kjc-dialog"
    }, {
      default: withCtx(() => [
        (rowDetail.value)
          ? (openBlock(), createElementBlock("div", _hoisted_111, [
              createElementVNode("table", _hoisted_112, [
                _cache[66] || (_cache[66] = createElementVNode("thead", null, [
                  createElementVNode("tr", null, [
                    createElementVNode("th", null, "维度 / 指标"),
                    createElementVNode("th", null, "取值"),
                    createElementVNode("th", null, "分子 / 分母")
                  ])
                ], -1)),
                createElementVNode("tbody", null, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(rowDetail.value.dims, (d, i) => {
                    return (openBlock(), createElementBlock("tr", {
                      key: 'rd' + i
                    }, [
                      createElementVNode("td", null, toDisplayString(d.name), 1),
                      createElementVNode("td", null, toDisplayString(d.text), 1),
                      _cache[65] || (_cache[65] = createElementVNode("td", null, "—", -1))
                    ]))
                  }), 128)),
                  (openBlock(true), createElementBlock(Fragment, null, renderList(rowDetail.value.metrics, (m, i) => {
                    return (openBlock(), createElementBlock("tr", {
                      key: 'rm' + i
                    }, [
                      createElementVNode("td", null, toDisplayString(m.name), 1),
                      createElementVNode("td", null, toDisplayString(m.text), 1),
                      createElementVNode("td", null, toDisplayString(m.base), 1)
                    ]))
                  }), 128))
                ])
              ])
            ]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-2d821421"]]);

export { Page, Page as default };
