const { reactive, ref, computed, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, Fragment, renderList, normalizeClass, toDisplayString, createTextVNode, createCommentVNode, withDirectives, vModelText, createVNode, unref, withModifiers, normalizeStyle, withCtx, createBlock  } = window.__HC_VUE__ || {};
const { useRoute  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "bq-page",
  "data-page-archetype": "A19"
};
const _hoisted_2 = { class: "bq-head" };
const _hoisted_3 = { class: "bq-head__row" };
const _hoisted_4 = { class: "bq-kpis" };
const _hoisted_5 = { class: "bq-kpi__label" };
const _hoisted_6 = { class: "bq-kpi__value" };
const _hoisted_7 = { class: "bq-kpi__unit" };
const _hoisted_8 = { class: "bq-head__ops" };
const _hoisted_9 = { class: "bq-updated" };
const _hoisted_10 = ["disabled"];
const _hoisted_11 = { class: "bq-gap__text" };
const _hoisted_12 = { class: "bq-gap__diff" };
const _hoisted_13 = {
  key: 0,
  class: "bq-preset"
};
const _hoisted_14 = {
  key: 1,
  class: "bq-progress"
};
const _hoisted_15 = { class: "bq-chain" };
const _hoisted_16 = { class: "bq-col bq-col--plan" };
const _hoisted_17 = { class: "bq-col__head" };
const _hoisted_18 = { class: "bq-col__title" };
const _hoisted_19 = {
  key: 0,
  class: "bq-skeleton"
};
const _hoisted_20 = {
  key: 1,
  class: "bq-state is-error"
};
const _hoisted_21 = { class: "bq-state__sub" };
const _hoisted_22 = {
  key: 2,
  class: "bq-state is-empty"
};
const _hoisted_23 = ["aria-selected", "onClick"];
const _hoisted_24 = { class: "bq-card__top" };
const _hoisted_25 = ["title"];
const _hoisted_26 = ["title"];
const _hoisted_27 = { class: "bq-card__no" };
const _hoisted_28 = { class: "bq-card__meta" };
const _hoisted_29 = { class: "bq-card__foot" };
const _hoisted_30 = { class: "bq-num" };
const _hoisted_31 = {
  key: 0,
  class: "bq-mini"
};
const _hoisted_32 = {
  key: 1,
  class: "bq-mini is-pending"
};
const _hoisted_33 = { class: "bq-col__foot" };
const _hoisted_34 = { class: "bq-col bq-col--team" };
const _hoisted_35 = { class: "bq-col__head" };
const _hoisted_36 = { class: "bq-col__title" };
const _hoisted_37 = { class: "bq-col__ops" };
const _hoisted_38 = {
  key: 0,
  class: "bq-mini"
};
const _hoisted_39 = ["disabled"];
const _hoisted_40 = {
  key: 0,
  class: "bq-skeleton"
};
const _hoisted_41 = {
  key: 1,
  class: "bq-state is-error"
};
const _hoisted_42 = { class: "bq-state__sub" };
const _hoisted_43 = {
  key: 2,
  class: "bq-state is-empty"
};
const _hoisted_44 = ["aria-selected", "onClick"];
const _hoisted_45 = { class: "bq-card__top" };
const _hoisted_46 = ["checked", "disabled", "title", "onChange"];
const _hoisted_47 = ["title"];
const _hoisted_48 = ["title"];
const _hoisted_49 = { class: "bq-card__nums" };
const _hoisted_50 = { class: "bq-rate" };
const _hoisted_51 = { class: "bq-rate__bar" };
const _hoisted_52 = { class: "bq-rate__val" };
const _hoisted_53 = { class: "bq-card__foot" };
const _hoisted_54 = { class: "bq-mini" };
const _hoisted_55 = {
  key: 0,
  class: "bq-mini is-pending"
};
const _hoisted_56 = { class: "bq-col__foot is-note" };
const _hoisted_57 = { class: "bq-col bq-col--roster" };
const _hoisted_58 = { class: "bq-col__head" };
const _hoisted_59 = { class: "bq-col__title" };
const _hoisted_60 = { class: "bq-col__ops" };
const _hoisted_61 = ["disabled", "title"];
const _hoisted_62 = ["disabled", "title"];
const _hoisted_63 = ["disabled"];
const _hoisted_64 = {
  key: 0,
  class: "bq-roster-note"
};
const _hoisted_65 = {
  key: 0,
  class: "bq-mini"
};
const _hoisted_66 = {
  key: 1,
  class: "bq-mini"
};
const _hoisted_67 = { class: "bq-roster-body" };
const _hoisted_68 = {
  key: 0,
  class: "bq-state is-empty"
};
const _hoisted_69 = {
  key: 1,
  class: "bq-skeleton"
};
const _hoisted_70 = {
  key: 2,
  class: "bq-state is-error"
};
const _hoisted_71 = { class: "bq-state__sub" };
const _hoisted_72 = {
  key: 3,
  class: "bq-state is-empty is-ok"
};
const _hoisted_73 = {
  key: 4,
  class: "bq-state is-empty"
};
const _hoisted_74 = { class: "bq-state__sub" };
const _hoisted_75 = {
  key: 0,
  class: "bq-roster-banner"
};
const _hoisted_76 = {
  key: 1,
  class: "bq-roster-banner is-warn"
};
const _hoisted_77 = { class: "bq-table" };
const _hoisted_78 = ["title", "onClick"];
const _hoisted_79 = ["title"];
const _hoisted_80 = ["title"];
const _hoisted_81 = ["title"];
const _hoisted_82 = ["title"];
const _hoisted_83 = ["title"];
const _hoisted_84 = { class: "bq-col__foot is-split" };
const _hoisted_85 = { class: "bq-mini" };
const _hoisted_86 = { class: "bq-dialog__body" };
const _hoisted_87 = { class: "bq-mini" };
const _hoisted_88 = { class: "bq-dialog__body" };
const _hoisted_89 = { class: "bq-dl" };
const _hoisted_90 = ["disabled"];
const _hoisted_91 = ["disabled"];
const _hoisted_92 = { class: "bq-dialog__body" };
const _hoisted_93 = { class: "bq-mini" };
const _hoisted_94 = ["disabled"];
const _hoisted_95 = ["disabled"];
const _hoisted_96 = { class: "bq-dialog__body" };
const _hoisted_97 = { class: "bq-ok" };
const _hoisted_98 = { class: "bq-bad" };
const _hoisted_99 = {
  key: 0,
  class: "bq-fail-list"
};
const _hoisted_100 = {
  key: 1,
  class: "bq-mini"
};
const _hoisted_101 = { class: "bq-dialog__body" };
const _hoisted_102 = { class: "bq-dl" };
const _hoisted_103 = ["disabled"];
const _hoisted_104 = ["disabled"];
const _hoisted_105 = { class: "bq-form-body" };
const TABLE_ROSTER = 'lc_kaoshi_baoming_safe_exam';
const PER_PAGE_PLAN = 8;
const PER_PAGE_ROSTER = 10;
const EXPORT_CAP = 2000;
const SEARCH_DEBOUNCE = 300;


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

/**
 * 本页 5 个专属数据服务（统一走 callService）：
 * /api/lc/data-service/banzu_quekao_cz_plans
 * /api/lc/data-service/banzu_quekao_cz_teams
 * /api/lc/data-service/banzu_quekao_cz_roster
 * /api/lc/data-service/banzu_quekao_cz_gap
 * /api/lc/data-service/banzu_quekao_cz_supervise（写：只改 M21 supervise_state）
 */
const SVC = {
  plans: 'banzu_quekao_cz_plans',
  teams: 'banzu_quekao_cz_teams',
  roster: 'banzu_quekao_cz_roster',
  gap: 'banzu_quekao_cz_gap',
  supervise: 'banzu_quekao_cz_supervise'
};
const route = useRoute();
const callService = (code, body) => request({ url: '/api/lc/data-service/' + code, method: 'post', data: body || {} });

const payloadOf = (res) => (res && res.data !== undefined ? res.data : res);
const rowsOf = (res) => {
  const d = payloadOf(res);
  if (Array.isArray(d)) return d
  if (d && Array.isArray(d.rows)) return d.rows
  if (d && d.data && Array.isArray(d.data.rows)) return d.data.rows
  return []
};
const num = (v) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0
};
const str = (v) => String(v === null || v === undefined ? '' : v);
const affectedOf = (res) => {
  const d = payloadOf(res);
  if (typeof d === 'number') return d
  if (d && typeof d.affected === 'number') return d.affected
  if (d && typeof d.affectedRows === 'number') return d.affectedRows
  if (d && typeof d.total === 'number') return d.total
  return 0
};
const msgOf = (err) => {
  if (!err) return '服务异常'
  if (typeof err === 'string') return err
  return err.msg || err.message || (err.response && err.response.data && err.response.data.msg) || '服务异常'
};
const fmtInt = (v) => {
  const n = num(v);
  return Number.isInteger(n) ? String(n) : n.toFixed(0)
};
const rateText = (v) => {
  const n = num(v);
  return n.toFixed(2).replace(/\.00$/, '').replace(/(\.\d)0$/, '$1')
};
const rateWidth = (v) => {
  const n = Math.max(0, Math.min(100, num(v)));
  return n.toFixed(1) + '%'
};
const signed = (v) => {
  const n = num(v);
  return (n > 0 ? '+' : '') + fmtInt(n)
};
const shortRange = (from, to) => {
  const f = str(from);
  const t = str(to);
  const cut = (s) => (s.length >= 16 ? s.slice(5, 16) : s);
  if (!f && !t) return '窗口未填'
  return cut(f) + ' ~ ' + (t ? cut(t).slice(5) : '')
};
const stamp = (v) => {
  const s = str(v);
  return s.length >= 16 ? s.slice(5, 16) : (s || '—')
};
const nowClock = () => {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return p(d.getHours()) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds())
};
const absentTone = (v) => (num(v) > 0 ? 'bq-bad' : 'bq-ok');
const planTone = (state) => {
  if (state === '进行中') return 'run'
  if (state === '已发布') return 'pub'
  if (state === '已终止') return 'stop'
  if (state === '已结束') return 'end'
  return 'draft'
};
const supTone = (state) => {
  if (state === '已补考') return 'done'
  if (state === '已督办') return 'doing'
  return 'todo'
};
const applyTone = (state) => (state === '已通过' ? 'pass' : 'wait');

/* ---------------- 状态 ---------------- */
const loading = reactive({ head: false });
const updatedAt = ref('—');
const presetBanner = ref('');
let bannerTimer = null;
const preset = { planId: str(route.query.planId), teamName: str(route.query.teamName) };
let presetTip = '';

const plan = reactive({ rows: [], total: 0, page: 1, perPage: PER_PAGE_PLAN, id: '', keyword: '', loading: false, error: '' });
const planRow = ref(null);
const team = reactive({ rows: [], id: '', loading: false, error: '', selectedIds: [] });
const teamRow = ref(null);
const roster = reactive({ rows: [], total: 0, page: 1, perPage: PER_PAGE_ROSTER, loading: false, error: '', teamFilter: '' });
const gapRow = ref({});
const gap = reactive({ loading: false, error: '' });

let seq2 = 0;
let seq3 = 0;
let searchTimer = null;

const planBody = ref(null);
const teamBody = ref(null);

const gapDlg = reactive({ open: false });
const supDlg = reactive({ open: false, title: '确认督办', cur: '', next: '', team: '', dept: '' });
const batchDlg = reactive({ open: false });
const batchResult = reactive({ open: false, ok: 0, fail: [] });
const exportDlg = reactive({ open: false, planNo: '', planTitle: '', team: '', scope: '', count: 0 });
const detailDlg = reactive({ open: false, id: '', path: '/app/' + appId + '/dynamic/' + TABLE_ROSTER + '/form' });
const acting = ref(false);
const exporting = ref(false);
const batch = reactive({ running: false });

/* ---------------- 计算 ---------------- */
const anyLoading = computed(() => plan.loading || team.loading || roster.loading || gap.loading);
const snapAbsent = computed(() => num(teamRow.value && teamRow.value.absent_count));
const rosterGapDiff = computed(() => roster.total - snapAbsent.value);
const teamNameMismatch = computed(() => {
  if (!teamRow.value || !roster.rows.length || roster.teamFilter) return false
  return !roster.rows.some((r) => r.team_name === teamRow.value.team_name)
});
const canSupervise = computed(() => !!teamRow.value && teamRow.value.supervise_state === '未督办');
const canRetake = computed(() => !!teamRow.value && teamRow.value.supervise_state === '已督办');
const isDone = computed(() => !!teamRow.value && teamRow.value.supervise_state === '已补考');
const batchNames = computed(() => {
  const picked = team.rows.filter((t) => team.selectedIds.indexOf(t.id) >= 0);
  const names = picked.slice(0, 5).map((t) => t.team_name);
  return names.join('、') + (picked.length > 5 ? ' 等 ' + picked.length + ' 个' : '')
});
const globalGapText = computed(() => {
  const diff = num(gapRow.value.roster_total) - num(gapRow.value.absent_sum);
  if (!num(gapRow.value.absent_sum) && !num(gapRow.value.roster_total)) return '暂无口径数据'
  return diff === 0 ? '口径一致' : '差 ' + signed(diff)
});
const gapTone = computed(() => {
  const diff = num(gapRow.value.roster_total) - num(gapRow.value.absent_sum);
  return diff === 0 ? 'is-even' : 'is-diff'
});
const rosterGapTone = computed(() => (rosterGapDiff.value === 0 ? 'is-even' : 'is-diff'));
const rosterGapText = computed(() => {
  if (!teamRow.value) return '未选班组'
  if (rosterGapDiff.value === 0) return '名单与快照一致'
  return '差 ' + signed(rosterGapDiff.value)
});
const kpiCards = computed(() => [
  { key: 'plans', label: '考试计划', value: fmtInt(gapRow.value.plans_total), unit: '场', tone: 'plan' },
  { key: 'snap', label: '参考快照', value: fmtInt(gapRow.value.snapshot_total), unit: '条 / ' + fmtInt(gapRow.value.team_total) + ' 班组', tone: 'snap' },
  { key: 'absent', label: '缺考合计', value: fmtInt(gapRow.value.absent_sum), unit: '人', tone: 'absent' },
  { key: 'pending', label: '待督办', value: fmtInt(gapRow.value.pending_cnt), unit: '个班组', tone: 'pending' }
]);

/* ---------------- 取数 ---------------- */
async function loadGap() {
  gap.loading = true;
  gap.error = '';
  try {
    const res = await callService(SVC.gap, { pPlanId: plan.id || '' });
    const d = payloadOf(res);
    gapRow.value = Array.isArray(d) ? (d[0] || {}) : (d || {});
  } catch (err) {
    gap.error = msgOf(err);
  } finally {
    gap.loading = false;
  }
}

async function locatePlanPage() {
  if (!preset.planId) return
  try {
    const res = await callService(SVC.plans, { pKeyword: plan.keyword.trim(), page: 1, perPage: 500 });
    const rows = rowsOf(res);
    const idx = rows.findIndex((r) => r.id === preset.planId);
    if (idx >= 0) {
      const need = Math.floor(idx / plan.perPage) + 1;
      if (need !== plan.page) plan.page = need;
    }
  } catch (err) {
    /* 定位失败不阻塞，回落默认规则 */
  }
}

async function loadPlans(opts) {
  const keep = !!(opts && opts.keep);
  plan.loading = true;
  plan.error = '';
  try {
    if (opts && opts.first && preset.planId) await locatePlanPage();
    const res = await callService(SVC.plans, { pKeyword: plan.keyword.trim(), page: plan.page, perPage: plan.perPage });
    const data = payloadOf(res) || {};
    const rows = data.rows || [];
    plan.rows = rows;
    plan.total = num(data.total !== undefined ? data.total : rows.length);
    if (!rows.length) {
      plan.id = '';
      planRow.value = null;
      resetTeam();
      return
    }
    const still = rows.find((r) => r.id === plan.id);
    if (still) {
      plan.id = still.id;
      planRow.value = still;
      await loadTeams(seq2);
      return
    }
    let target = rows[0];
    if (opts && opts.first && preset.planId) {
      const hit = rows.find((r) => r.id === preset.planId);
      if (hit) target = hit;
      else if (keep) presetTip = '来源计划不存在，已回落最近开始的计划';
    }
    await selectPlan(target, { first: !!(opts && opts.first) });
  } catch (err) {
    plan.error = msgOf(err);
  } finally {
    plan.loading = false;
  }
}

function resetTeam() {
  seq2 += 1;
  seq3 += 1;
  team.rows = [];
  team.id = '';
  team.selectedIds = [];
  team.error = '';
  teamRow.value = null;
  roster.rows = [];
  roster.total = 0;
  roster.page = 1;
  roster.error = '';
  roster.teamFilter = '';
}

async function selectPlan(row, opts) {
  if (!row) return
  plan.id = row.id;
  planRow.value = row;
  seq2 += 1;
  seq3 += 1;
  team.rows = [];
  team.id = '';
  team.selectedIds = [];
  team.error = '';
  teamRow.value = null;
  roster.rows = [];
  roster.total = 0;
  roster.page = 1;
  roster.error = '';
  roster.teamFilter = '';
  const wantTeam = opts && opts.first && preset.planId === row.id ? preset.teamName : '';
  await loadTeams(seq2, { presetTeam: wantTeam });
  if (planBody.value) {
    const active = planBody.value.querySelector('.bq-card.is-active');
    if (active && active.scrollIntoView) active.scrollIntoView({ block: 'nearest' });
  }
}

async function loadTeams(token, opts) {
  const my = token || seq2;
  const pid = plan.id;
  if (!pid) return
  team.loading = true;
  team.error = '';
  try {
    const res = await callService(SVC.teams, { pPlanId: pid });
    if (my !== seq2) return
    const rows = rowsOf(res);
    team.rows = rows;
    team.selectedIds = [];
    if (!rows.length) {
      team.id = '';
      teamRow.value = null;
      roster.rows = [];
      roster.total = 0;
      return
    }
    let target = rows[0];
    if (opts && opts.keepId) {
      const same = rows.find((r) => r.id === opts.keepId);
      if (same) target = same;
    }
    if (opts && opts.presetTeam) {
      const hit = rows.find((r) => r.team_name === opts.presetTeam);
      if (hit) target = hit;
      else presetTip = '来源班组未命中（' + opts.presetTeam + '），已选缺考最多的班组';
    }
    await selectTeam(target, { silentName: true });
  } catch (err) {
    if (my !== seq2) return
    team.error = msgOf(err);
  } finally {
    if (my === seq2) team.loading = false;
  }
}

async function selectTeam(row) {
  if (!row) return
  team.id = row.id;
  teamRow.value = row;
  seq3 += 1;
  roster.page = 1;
  roster.teamFilter = '';
  roster.rows = [];
  roster.total = 0;
  roster.error = '';
  await loadRoster(seq3);
  if (teamBody.value) {
    const active = teamBody.value.querySelector('.bq-card.is-active');
    if (active && active.scrollIntoView) active.scrollIntoView({ block: 'nearest' });
  }
}

async function loadRoster(token) {
  const my = token || seq3;
  const pid = plan.id;
  const tid = team.id;
  if (!pid || !tid) return
  roster.loading = true;
  roster.error = '';
  try {
    let res = await callService(SVC.roster, {
      pPlanId: pid,
      pTeam: roster.teamFilter,
      page: roster.page,
      perPage: roster.perPage
    });
    if (my !== seq3) return
    let data = payloadOf(res) || {};
    let rows = data.rows || [];
    if (!roster.teamFilter && rows.length && teamRow.value) {
      const names = rows.map((r) => r.team_name);
      if (names.indexOf(teamRow.value.team_name) >= 0) {
        roster.teamFilter = teamRow.value.team_name;
        res = await callService(SVC.roster, {
          pPlanId: pid,
          pTeam: roster.teamFilter,
          page: roster.page,
          perPage: roster.perPage
        });
        if (my !== seq3) return
        data = payloadOf(res) || {};
        rows = data.rows || [];
      }
    }
    roster.rows = rows;
    roster.total = num(data.total !== undefined ? data.total : rows.length);
  } catch (err) {
    if (my !== seq3) return
    roster.error = msgOf(err);
    roster.rows = [];
    roster.total = 0;
  } finally {
    if (my === seq3) roster.loading = false;
  }
}

function showPresetBanner(text) {
  presetBanner.value = text;
  if (bannerTimer) clearTimeout(bannerTimer);
  bannerTimer = setTimeout(() => {
    presetBanner.value = '';
  }, 5000);
}

async function refreshAll(opts) {
  loading.head = true;
  try {
    await loadPlans({ keep: true, first: !!(opts && opts.first) });
    await loadGap();
    updatedAt.value = nowClock();
    if (!preset.planId && !preset.teamName) return
    if (presetTip) {
      showPresetBanner(presetTip);
      presetTip = '';
      return
    }
    if (preset.planId && plan.id === preset.planId) {
      const teamHit = preset.teamName && teamRow.value && teamRow.value.team_name === preset.teamName;
      showPresetBanner(
        '已按来源页定位：' + (planRow.value ? planRow.value.title : '') + (teamHit ? '／' + teamRow.value.team_name : '')
      );
    }
  } finally {
    loading.head = false;
  }
}

/* ---------------- 交互 ---------------- */
function onPlanSearch() {
  if (searchTimer) clearTimeout(searchTimer);
  searchTimer = setTimeout(() => {
    plan.page = 1;
    loadPlans({ keep: false });
  }, SEARCH_DEBOUNCE);
}
function clearPlanSearch() {
  plan.keyword = '';
  plan.page = 1;
  loadPlans({ keep: false });
}
function onPlanPage(pageNo) {
  plan.page = pageNo;
  loadPlans({ keep: true });
}
function onRosterPage(pageNo) {
  roster.page = pageNo;
  loadRoster(seq3);
}
function onPlanKey(e) {
  if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
  e.preventDefault();
  moveSelection(plan.rows, plan.id, e.key === 'ArrowDown' ? 1 : -1, (row) => selectPlan(row));
}
function onTeamKey(e) {
  if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
  e.preventDefault();
  moveSelection(team.rows, team.id, e.key === 'ArrowDown' ? 1 : -1, (row) => selectTeam(row));
}
function moveSelection(rows, currentId, delta, pick) {
  if (!rows.length) return
  const idx = rows.findIndex((r) => r.id === currentId);
  const next = Math.max(0, Math.min(rows.length - 1, (idx < 0 ? 0 : idx + delta)));
  if (rows[next] && rows[next].id !== currentId) pick(rows[next]);
}
function toggleTeamSelect(row) {
  if (row.supervise_state !== '未督办') return
  const i = team.selectedIds.indexOf(row.id);
  if (i >= 0) team.selectedIds.splice(i, 1);
  else team.selectedIds.push(row.id);
}

/* ---------------- 督办写库 ---------------- */
function askSupervise(next) {
  if (!teamRow.value) return
  const cur = teamRow.value.supervise_state;
  if (next === '已督办' && cur !== '未督办') return
  if (next === '已补考' && cur !== '已督办') return
  supDlg.title = next === '已督办' ? '确认督办' : '确认已补考';
  supDlg.cur = cur;
  supDlg.next = next;
  supDlg.team = teamRow.value.team_name;
  supDlg.dept = teamRow.value.dept_name;
  supDlg.open = true;
}
async function confirmSupervise() {
  if (acting.value) return
  acting.value = true;
  const targetId = team.id;
  try {
    const res = await callService(SVC.supervise, { pId: targetId, pCur: supDlg.cur, pNext: supDlg.next });
    const affected = affectedOf(res);
    supDlg.open = false;
    if (!affected) {
      ElMessage.warning('未写入：该班组已是该状态或状态已变化，已为你刷新');
      await loadTeams(seq2, { keepId: targetId });
      await loadGap();
      return
    }
    const hit = team.rows.find((t) => t.id === targetId);
    if (hit) hit.supervise_state = supDlg.next;
    teamRow.value = hit || teamRow.value;
    ElMessage.success((hit ? hit.team_name : '该班组') + ' 已置为「' + supDlg.next + '」');
    await loadGap();
    updatedAt.value = nowClock();
  } catch (err) {
    ElMessage.error('督办失败：' + msgOf(err));
  } finally {
    acting.value = false;
  }
}

function askBatchSupervise() {
  if (!team.selectedIds.length) return
  batchDlg.open = true;
}
async function confirmBatchSupervise() {
  if (batch.running) return
  batch.running = true;
  const picked = team.rows.filter((t) => team.selectedIds.indexOf(t.id) >= 0);
  let ok = 0;
  const fail = [];
  for (let i = 0; i < picked.length; i += 1) {
    const row = picked[i];
    try {
      const res = await callService(SVC.supervise, { pId: row.id, pCur: '未督办', pNext: '已督办' });
      if (affectedOf(res) > 0) ok += 1;
      else fail.push({ name: row.team_name, reason: '已是该状态或状态已变化' });
    } catch (err) {
      fail.push({ name: row.team_name, reason: msgOf(err) });
    }
  }
  batch.running = false;
  batchDlg.open = false;
  batchResult.ok = ok;
  batchResult.fail = fail;
  batchResult.open = true;
  team.selectedIds = [];
  await loadTeams(seq2);
  await loadGap();
  updatedAt.value = nowClock();
}

/* ---------------- 详情 / 导出 ---------------- */
function openRoster(row) {
  detailDlg.id = row.id;
  detailDlg.open = true;
}
function askExport() {
  if (!roster.total) return
  exportDlg.planNo = planRow.value ? planRow.value.plan_no : '';
  exportDlg.planTitle = planRow.value ? planRow.value.title : '';
  exportDlg.team = teamRow.value ? teamRow.value.team_name : '';
  exportDlg.scope = roster.teamFilter ? '按报名班组过滤' : '按计划全量';
  exportDlg.count = roster.total;
  exportDlg.open = true;
}
function csvCell(v) {
  const s = v === null || v === undefined ? '' : String(v);
  return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s
}
function downloadCsv(rows) {
  const head = ['计划编号', '计划名称', '单位', '班组', '姓名', '工种', '联系方式', '报名编号', '报名状态', '提交时间'];
  const lines = [head.map(csvCell).join(',')];
  rows.forEach((r) => {
    lines.push([
      planRow.value ? planRow.value.plan_no : '',
      planRow.value ? planRow.value.title : '',
      r.dept_name,
      r.team_name,
      r.holder_name,
      r.work_type,
      r.phone,
      r.apply_no,
      r.state_name,
      r.submit_time
    ].map(csvCell).join(','));
  });
  const blob = new Blob(['\ufeff' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = '缺考名单_' + (planRow.value ? planRow.value.plan_no : 'all') + '_' + (teamRow.value ? teamRow.value.team_name : 'all') + '.csv';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
async function confirmExport() {
  if (exporting.value) return
  exporting.value = true;
  try {
    const res = await callService(SVC.roster, {
      pPlanId: plan.id,
      pTeam: roster.teamFilter,
      page: 1,
      perPage: EXPORT_CAP
    });
    const rows = rowsOf(res);
    if (!rows.length) {
      ElMessage.warning('当前名单没有可导出的行');
      return
    }
    const cut = rows.slice(0, EXPORT_CAP);
    downloadCsv(cut);
    exportDlg.open = false;
    ElMessage.success('已导出 ' + cut.length + ' 行' + (rows.length > EXPORT_CAP ? '（已截断至 ' + EXPORT_CAP + ' 行）' : ''));
  } catch (err) {
    ElMessage.error('导出失败：' + msgOf(err));
  } finally {
    exporting.value = false;
  }
}

onMounted(async () => {
  await refreshAll({ first: true });
});
onBeforeUnmount(() => {
  if (searchTimer) clearTimeout(searchTimer);
  if (bannerTimer) clearTimeout(bannerTimer);
});

return (_ctx, _cache) => {
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[25] || (_cache[25] = createElementVNode("div", { class: "bq-title" }, [
          createElementVNode("h1", null, "班组缺考督办台"),
          createElementVNode("p", null, "考试分析 · 计划 → 班组参考 → 缺考名单 · 督办三态只进不退")
        ], -1)),
        createElementVNode("div", _hoisted_4, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(kpiCards.value, (k) => {
            return (openBlock(), createElementBlock("div", {
              class: normalizeClass(["bq-kpi", 'is-' + k.tone]),
              key: k.key
            }, [
              createElementVNode("span", _hoisted_5, toDisplayString(k.label), 1),
              createElementVNode("b", _hoisted_6, toDisplayString(k.value), 1),
              createElementVNode("span", _hoisted_7, toDisplayString(k.unit), 1)
            ], 2))
          }), 128))
        ]),
        createElementVNode("div", _hoisted_8, [
          createElementVNode("span", _hoisted_9, "更新于 " + toDisplayString(updatedAt.value), 1),
          createElementVNode("button", {
            class: "bq-btn is-line",
            type: "button",
            disabled: loading.head,
            onClick: _cache[0] || (_cache[0] = $event => (refreshAll()))
          }, toDisplayString(loading.head ? '刷新中…' : '刷新'), 9, _hoisted_10)
        ])
      ]),
      createElementVNode("div", {
        class: normalizeClass(["bq-gap", gapTone.value])
      }, [
        _cache[28] || (_cache[28] = createElementVNode("span", { class: "bq-gap__tag" }, "名单口径", -1)),
        createElementVNode("span", _hoisted_11, [
          _cache[26] || (_cache[26] = createTextVNode(" 报名在册 ", -1)),
          createElementVNode("b", null, toDisplayString(fmtInt(gapRow.value.roster_total)), 1),
          _cache[27] || (_cache[27] = createTextVNode(" 人 · 快照缺考 ", -1)),
          createElementVNode("b", null, toDisplayString(fmtInt(gapRow.value.absent_sum)), 1),
          createTextVNode(" 人 · 覆盖计划 " + toDisplayString(fmtInt(gapRow.value.plan_with_roster)) + "/" + toDisplayString(fmtInt(gapRow.value.plans_total)), 1)
        ]),
        createElementVNode("span", _hoisted_12, toDisplayString(globalGapText.value), 1),
        createElementVNode("button", {
          class: "bq-link",
          type: "button",
          onClick: _cache[1] || (_cache[1] = $event => (gapDlg.open = true))
        }, "看原因")
      ], 2),
      (presetBanner.value)
        ? (openBlock(), createElementBlock("div", _hoisted_13, [
            _cache[29] || (_cache[29] = createElementVNode("i", { class: "bq-preset__dot" }, null, -1)),
            createElementVNode("span", null, toDisplayString(presetBanner.value), 1)
          ]))
        : createCommentVNode("", true),
      (anyLoading.value)
        ? (openBlock(), createElementBlock("div", _hoisted_14))
        : createCommentVNode("", true)
    ]),
    createElementVNode("div", _hoisted_15, [
      createElementVNode("section", _hoisted_16, [
        createElementVNode("div", _hoisted_17, [
          createElementVNode("div", _hoisted_18, [
            _cache[30] || (_cache[30] = createElementVNode("h2", null, "考试计划", -1)),
            createElementVNode("em", null, toDisplayString(fmtInt(plan.total)) + " 场", 1)
          ]),
          withDirectives(createElementVNode("input", {
            "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((plan.keyword) = $event)),
            class: "bq-input",
            type: "search",
            placeholder: "计划名 / 编号 / 单位",
            onInput: onPlanSearch
          }, null, 544), [
            [vModelText, plan.keyword]
          ])
        ]),
        createElementVNode("div", {
          ref_key: "planBody",
          ref: planBody,
          class: "bq-col__body",
          tabindex: "0",
          onKeydown: onPlanKey
        }, [
          (plan.loading)
            ? (openBlock(), createElementBlock("div", _hoisted_19, [
                (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                  return createElementVNode("span", {
                    class: "bq-skeleton__row",
                    key: 'ps' + n
                  })
                }), 64))
              ]))
            : (plan.error)
              ? (openBlock(), createElementBlock("div", _hoisted_20, [
                  _cache[31] || (_cache[31] = createElementVNode("i", { class: "bq-state__dot" }, null, -1)),
                  _cache[32] || (_cache[32] = createElementVNode("p", { class: "bq-state__main" }, "计划加载失败", -1)),
                  createElementVNode("p", _hoisted_21, toDisplayString(plan.error), 1),
                  createElementVNode("button", {
                    class: "bq-btn is-line",
                    type: "button",
                    onClick: _cache[3] || (_cache[3] = $event => (loadPlans({ keep: false })))
                  }, "重试")
                ]))
              : (!plan.rows.length)
                ? (openBlock(), createElementBlock("div", _hoisted_22, [
                    _cache[33] || (_cache[33] = createElementVNode("i", { class: "bq-state__dot" }, null, -1)),
                    _cache[34] || (_cache[34] = createElementVNode("p", { class: "bq-state__main" }, "没有匹配的考试计划", -1)),
                    _cache[35] || (_cache[35] = createElementVNode("p", { class: "bq-state__sub" }, "换个关键词，或清空搜索回到全部计划", -1)),
                    createElementVNode("button", {
                      class: "bq-btn is-line",
                      type: "button",
                      onClick: clearPlanSearch
                    }, "清空搜索")
                  ]))
                : (openBlock(true), createElementBlock(Fragment, { key: 3 }, renderList(plan.rows, (p) => {
                    return (openBlock(), createElementBlock("article", {
                      key: p.id,
                      class: normalizeClass(["bq-card bq-card--plan", { 'is-active': p.id === plan.id }]),
                      role: "option",
                      "aria-selected": p.id === plan.id ? 'true' : 'false',
                      onClick: $event => (selectPlan(p))
                    }, [
                      createElementVNode("div", _hoisted_24, [
                        createElementVNode("span", {
                          class: "bq-card__name",
                          title: p.title
                        }, toDisplayString(p.title), 9, _hoisted_25),
                        createElementVNode("span", {
                          class: normalizeClass(["bq-tag", 'is-plan-' + planTone(p.state_name)])
                        }, toDisplayString(p.state_name || '未知'), 3)
                      ]),
                      createElementVNode("div", {
                        class: "bq-card__meta",
                        title: p.plan_no + ' · ' + p.dept_name
                      }, [
                        createElementVNode("span", _hoisted_27, toDisplayString(p.plan_no), 1),
                        _cache[36] || (_cache[36] = createElementVNode("span", { class: "bq-dot" }, "·", -1)),
                        createElementVNode("span", null, toDisplayString(p.dept_name) + " / " + toDisplayString(p.work_type), 1)
                      ], 8, _hoisted_26),
                      createElementVNode("div", _hoisted_28, [
                        createElementVNode("span", null, toDisplayString(shortRange(p.exam_start, p.exam_end)), 1)
                      ]),
                      createElementVNode("div", _hoisted_29, [
                        createElementVNode("span", _hoisted_30, [
                          createTextVNode("应考 " + toDisplayString(fmtInt(p.should_sum)) + " · 缺考 ", 1),
                          createElementVNode("b", {
                            class: normalizeClass(absentTone(p.absent_sum))
                          }, toDisplayString(fmtInt(p.absent_sum)), 3)
                        ]),
                        (num(p.team_cnt) > 0)
                          ? (openBlock(), createElementBlock("span", _hoisted_31, toDisplayString(p.team_cnt) + " 个班组", 1))
                          : createCommentVNode("", true),
                        (num(p.pending_cnt) > 0)
                          ? (openBlock(), createElementBlock("span", _hoisted_32, "待督办 " + toDisplayString(p.pending_cnt), 1))
                          : createCommentVNode("", true)
                      ])
                    ], 10, _hoisted_23))
                  }), 128))
        ], 544),
        createElementVNode("div", _hoisted_33, [
          createVNode(_component_el_pagination, {
            small: "",
            background: "",
            layout: "prev, pager, next",
            total: plan.total,
            "page-size": plan.perPage,
            "current-page": plan.page,
            onCurrentChange: onPlanPage
          }, null, 8, ["total", "page-size", "current-page"])
        ])
      ]),
      createElementVNode("section", _hoisted_34, [
        createElementVNode("div", _hoisted_35, [
          createElementVNode("div", _hoisted_36, [
            _cache[37] || (_cache[37] = createElementVNode("h2", null, "班组参考情况", -1)),
            createElementVNode("em", null, toDisplayString(team.rows.length) + " 个班组", 1)
          ]),
          createElementVNode("div", _hoisted_37, [
            (team.selectedIds.length)
              ? (openBlock(), createElementBlock("span", _hoisted_38, "已选 " + toDisplayString(team.selectedIds.length), 1))
              : createCommentVNode("", true),
            createElementVNode("button", {
              class: "bq-btn is-primary is-small",
              type: "button",
              disabled: !team.selectedIds.length || batch.running,
              onClick: askBatchSupervise
            }, " 批量督办 ", 8, _hoisted_39)
          ])
        ]),
        createElementVNode("div", {
          ref_key: "teamBody",
          ref: teamBody,
          class: "bq-col__body",
          tabindex: "0",
          onKeydown: onTeamKey
        }, [
          (team.loading)
            ? (openBlock(), createElementBlock("div", _hoisted_40, [
                (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                  return createElementVNode("span", {
                    class: "bq-skeleton__row",
                    key: 'ts' + n
                  })
                }), 64))
              ]))
            : (team.error)
              ? (openBlock(), createElementBlock("div", _hoisted_41, [
                  _cache[38] || (_cache[38] = createElementVNode("i", { class: "bq-state__dot" }, null, -1)),
                  _cache[39] || (_cache[39] = createElementVNode("p", { class: "bq-state__main" }, "班组参考加载失败", -1)),
                  createElementVNode("p", _hoisted_42, toDisplayString(team.error), 1),
                  createElementVNode("button", {
                    class: "bq-btn is-line",
                    type: "button",
                    onClick: _cache[4] || (_cache[4] = $event => (loadTeams(unref(seq2))))
                  }, "重试")
                ]))
              : (!team.rows.length)
                ? (openBlock(), createElementBlock("div", _hoisted_43, [
                    _cache[40] || (_cache[40] = createElementVNode("i", { class: "bq-state__dot" }, null, -1)),
                    _cache[41] || (_cache[41] = createElementVNode("p", { class: "bq-state__main" }, "该计划暂无参考快照", -1)),
                    _cache[42] || (_cache[42] = createElementVNode("p", { class: "bq-state__sub" }, "先到「参考情况分析管理」录入该计划的应考、实考与缺考人数", -1)),
                    createElementVNode("button", {
                      class: "bq-btn is-line",
                      type: "button",
                      onClick: _cache[5] || (_cache[5] = $event => (loadTeams(unref(seq2))))
                    }, "刷新")
                  ]))
                : (openBlock(true), createElementBlock(Fragment, { key: 3 }, renderList(team.rows, (t) => {
                    return (openBlock(), createElementBlock("article", {
                      key: t.id,
                      class: normalizeClass(["bq-card bq-card--team", { 'is-active': t.id === team.id }]),
                      role: "option",
                      "aria-selected": t.id === team.id ? 'true' : 'false',
                      onClick: $event => (selectTeam(t))
                    }, [
                      createElementVNode("div", _hoisted_45, [
                        createElementVNode("label", {
                          class: "bq-check",
                          onClick: _cache[6] || (_cache[6] = withModifiers(() => {}, ["stop"]))
                        }, [
                          createElementVNode("input", {
                            type: "checkbox",
                            checked: team.selectedIds.indexOf(t.id) >= 0,
                            disabled: t.supervise_state !== '未督办',
                            title: t.supervise_state === '未督办' ? '加入批量督办' : '只有未督办班组可批量督办',
                            onChange: $event => (toggleTeamSelect(t))
                          }, null, 40, _hoisted_46)
                        ]),
                        createElementVNode("span", {
                          class: "bq-card__name",
                          title: t.team_name + ' · ' + t.dept_name
                        }, toDisplayString(t.team_name), 9, _hoisted_47),
                        createElementVNode("span", {
                          class: normalizeClass(["bq-tag", 'is-sup-' + supTone(t.supervise_state)])
                        }, toDisplayString(t.supervise_state), 3)
                      ]),
                      createElementVNode("div", {
                        class: "bq-card__meta",
                        title: t.dept_name
                      }, [
                        createElementVNode("span", null, toDisplayString(t.dept_name), 1),
                        _cache[43] || (_cache[43] = createElementVNode("span", { class: "bq-dot" }, "·", -1)),
                        createElementVNode("span", null, toDisplayString(t.start_md) + " ~ " + toDisplayString(t.end_md), 1)
                      ], 8, _hoisted_48),
                      createElementVNode("div", _hoisted_49, [
                        createElementVNode("span", null, [
                          _cache[44] || (_cache[44] = createTextVNode("应考 ", -1)),
                          createElementVNode("b", null, toDisplayString(fmtInt(t.should_count)), 1)
                        ]),
                        createElementVNode("span", null, [
                          _cache[45] || (_cache[45] = createTextVNode("实考 ", -1)),
                          createElementVNode("b", null, toDisplayString(fmtInt(t.actual_count)), 1)
                        ]),
                        createElementVNode("span", null, [
                          _cache[46] || (_cache[46] = createTextVNode("缺考 ", -1)),
                          createElementVNode("b", {
                            class: normalizeClass(absentTone(t.absent_count))
                          }, toDisplayString(fmtInt(t.absent_count)), 3)
                        ]),
                        createElementVNode("span", null, [
                          _cache[47] || (_cache[47] = createTextVNode("补考 ", -1)),
                          createElementVNode("b", null, toDisplayString(fmtInt(t.retake_count)), 1)
                        ])
                      ]),
                      createElementVNode("div", _hoisted_50, [
                        createElementVNode("div", _hoisted_51, [
                          createElementVNode("i", {
                            style: normalizeStyle({ width: rateWidth(t.finish_rate) })
                          }, null, 4)
                        ]),
                        createElementVNode("span", _hoisted_52, toDisplayString(rateText(t.finish_rate)) + "%", 1)
                      ]),
                      createElementVNode("div", _hoisted_53, [
                        createElementVNode("span", _hoisted_54, "在册 " + toDisplayString(fmtInt(t.roster_cnt)) + " 条", 1),
                        (t.supervise_state === '未督办')
                          ? (openBlock(), createElementBlock("span", _hoisted_55, "待督办"))
                          : createCommentVNode("", true)
                      ])
                    ], 10, _hoisted_44))
                  }), 128))
        ], 544),
        createElementVNode("div", _hoisted_56, [
          createElementVNode("span", null, "该计划 " + toDisplayString(team.rows.length) + " 条快照，不翻页；缺考最多的排在最前", 1)
        ])
      ]),
      createElementVNode("section", _hoisted_57, [
        createElementVNode("div", _hoisted_58, [
          createElementVNode("div", _hoisted_59, [
            _cache[48] || (_cache[48] = createElementVNode("h2", null, "缺考名单", -1)),
            createElementVNode("em", null, "名单 " + toDisplayString(fmtInt(roster.total)) + " 人 / 快照缺考 " + toDisplayString(fmtInt(snapAbsent.value)) + " 人", 1)
          ]),
          createElementVNode("div", _hoisted_60, [
            createElementVNode("span", {
              class: normalizeClass(["bq-gap-chip", rosterGapTone.value])
            }, toDisplayString(rosterGapText.value), 3),
            createElementVNode("button", {
              class: "bq-btn is-primary is-small",
              type: "button",
              disabled: !canSupervise.value || acting.value,
              title: canSupervise.value ? '把该班组置为已督办' : '仅未督办班组可督办',
              onClick: _cache[7] || (_cache[7] = $event => (askSupervise('已督办')))
            }, " 督办 ", 8, _hoisted_61),
            createElementVNode("button", {
              class: "bq-btn is-line is-small",
              type: "button",
              disabled: !canRetake.value || acting.value,
              title: canRetake.value ? '回填补考结果' : (isDone.value ? '已完成补考，无需再督办' : '先完成督办'),
              onClick: _cache[8] || (_cache[8] = $event => (askSupervise('已补考')))
            }, " 标记已补考 ", 8, _hoisted_62),
            createElementVNode("button", {
              class: "bq-btn is-line is-small",
              type: "button",
              disabled: !roster.total || exporting.value,
              onClick: askExport
            }, " 导出缺考名单 ", 8, _hoisted_63)
          ])
        ]),
        (teamRow.value)
          ? (openBlock(), createElementBlock("div", _hoisted_64, [
              createElementVNode("span", null, [
                _cache[49] || (_cache[49] = createTextVNode("计划 ", -1)),
                createElementVNode("b", null, toDisplayString(planRow.value ? planRow.value.plan_no : '—'), 1),
                _cache[50] || (_cache[50] = createTextVNode(" · 班组 ", -1)),
                createElementVNode("b", null, toDisplayString(teamRow.value.team_name), 1),
                createTextVNode(" · " + toDisplayString(teamRow.value.dept_name), 1)
              ]),
              (teamNameMismatch.value)
                ? (openBlock(), createElementBlock("span", _hoisted_65, "班组口径未对齐：快照班组「" + toDisplayString(teamRow.value.team_name) + "」不在报名班组内，名单按计划全量展示", 1))
                : (roster.teamFilter)
                  ? (openBlock(), createElementBlock("span", _hoisted_66, "已按报名班组「" + toDisplayString(roster.teamFilter) + "」过滤", 1))
                  : createCommentVNode("", true)
            ]))
          : createCommentVNode("", true),
        createElementVNode("div", _hoisted_67, [
          (!teamRow.value)
            ? (openBlock(), createElementBlock("div", _hoisted_68, [...(_cache[51] || (_cache[51] = [
                createElementVNode("i", { class: "bq-state__dot" }, null, -1),
                createElementVNode("p", { class: "bq-state__main" }, "先在第 2 栏选一个班组", -1),
                createElementVNode("p", { class: "bq-state__sub" }, "选中班组后这里显示缺考名单与督办动作", -1)
              ]))]))
            : (roster.loading)
              ? (openBlock(), createElementBlock("div", _hoisted_69, [
                  (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
                    return createElementVNode("span", {
                      class: "bq-skeleton__row",
                      key: 'rs' + n
                    })
                  }), 64))
                ]))
              : (roster.error)
                ? (openBlock(), createElementBlock("div", _hoisted_70, [
                    _cache[52] || (_cache[52] = createElementVNode("i", { class: "bq-state__dot" }, null, -1)),
                    _cache[53] || (_cache[53] = createElementVNode("p", { class: "bq-state__main" }, "名单加载失败", -1)),
                    createElementVNode("p", _hoisted_71, toDisplayString(roster.error), 1),
                    createElementVNode("button", {
                      class: "bq-btn is-line",
                      type: "button",
                      onClick: _cache[9] || (_cache[9] = $event => (loadRoster(unref(seq3))))
                    }, "重试")
                  ]))
                : (snapAbsent.value === 0 && !roster.total)
                  ? (openBlock(), createElementBlock("div", _hoisted_72, [
                      _cache[54] || (_cache[54] = createElementVNode("i", { class: "bq-state__dot" }, null, -1)),
                      _cache[55] || (_cache[55] = createElementVNode("p", { class: "bq-state__main" }, "本班组无缺考", -1)),
                      _cache[56] || (_cache[56] = createElementVNode("p", { class: "bq-state__sub" }, "快照缺考 0 人，无需督办；可切换其它班组继续", -1)),
                      createElementVNode("button", {
                        class: "bq-btn is-line",
                        type: "button",
                        onClick: _cache[10] || (_cache[10] = $event => (loadRoster(unref(seq3))))
                      }, "刷新")
                    ]))
                  : (snapAbsent.value > 0 && !roster.total)
                    ? (openBlock(), createElementBlock("div", _hoisted_73, [
                        _cache[57] || (_cache[57] = createElementVNode("i", { class: "bq-state__dot" }, null, -1)),
                        _cache[58] || (_cache[58] = createElementVNode("p", { class: "bq-state__main" }, "该计划无报名明细", -1)),
                        createElementVNode("p", _hoisted_74, "快照记缺考 " + toDisplayString(fmtInt(snapAbsent.value)) + " 人，但该计划没有报名在册记录，无法逐人核对", 1),
                        createElementVNode("button", {
                          class: "bq-btn is-line",
                          type: "button",
                          onClick: _cache[11] || (_cache[11] = $event => (loadRoster(unref(seq3))))
                        }, "刷新")
                      ]))
                    : (openBlock(), createElementBlock(Fragment, { key: 5 }, [
                        (snapAbsent.value === 0)
                          ? (openBlock(), createElementBlock("div", _hoisted_75, [
                              createElementVNode("span", null, [
                                _cache[59] || (_cache[59] = createTextVNode("快照记为", -1)),
                                _cache[60] || (_cache[60] = createElementVNode("b", null, "无缺考", -1)),
                                createTextVNode("；下列 " + toDisplayString(fmtInt(roster.total)) + " 条报名在册记录仅供核对，不计入缺考", 1)
                              ])
                            ]))
                          : (rosterGapDiff.value !== 0)
                            ? (openBlock(), createElementBlock("div", _hoisted_76, [
                                createElementVNode("span", null, "名单 " + toDisplayString(fmtInt(roster.total)) + " 人 / 快照缺考 " + toDisplayString(fmtInt(snapAbsent.value)) + " 人，差 " + toDisplayString(signed(rosterGapDiff.value)) + "：M21 无逐人明细、M12 无缺考状态，按报名在册真实行展示", 1)
                              ]))
                            : createCommentVNode("", true),
                        createElementVNode("table", _hoisted_77, [
                          _cache[61] || (_cache[61] = createElementVNode("colgroup", null, [
                            createElementVNode("col", { style: {"width":"19%"} }),
                            createElementVNode("col", { style: {"width":"11%"} }),
                            createElementVNode("col", { style: {"width":"11%"} }),
                            createElementVNode("col", { style: {"width":"15%"} }),
                            createElementVNode("col", { style: {"width":"17%"} }),
                            createElementVNode("col", { style: {"width":"12%"} }),
                            createElementVNode("col", {
                              class: "bq-col-time",
                              style: {"width":"15%"}
                            })
                          ], -1)),
                          _cache[62] || (_cache[62] = createElementVNode("thead", null, [
                            createElementVNode("tr", null, [
                              createElementVNode("th", null, "报名编号"),
                              createElementVNode("th", null, "姓名"),
                              createElementVNode("th", null, "工种"),
                              createElementVNode("th", null, "单位"),
                              createElementVNode("th", null, "联系方式"),
                              createElementVNode("th", null, "报名状态"),
                              createElementVNode("th", { class: "bq-col-time" }, "提交时间")
                            ])
                          ], -1)),
                          createElementVNode("tbody", null, [
                            (openBlock(true), createElementBlock(Fragment, null, renderList(roster.rows, (r) => {
                              return (openBlock(), createElementBlock("tr", {
                                key: r.id
                              }, [
                                createElementVNode("td", null, [
                                  createElementVNode("button", {
                                    class: "bq-link is-cell",
                                    type: "button",
                                    title: r.title,
                                    onClick: $event => (openRoster(r))
                                  }, toDisplayString(r.apply_no), 9, _hoisted_78)
                                ]),
                                createElementVNode("td", {
                                  title: r.holder_name
                                }, toDisplayString(r.holder_name), 9, _hoisted_79),
                                createElementVNode("td", {
                                  title: r.work_type
                                }, toDisplayString(r.work_type), 9, _hoisted_80),
                                createElementVNode("td", {
                                  title: r.dept_name
                                }, toDisplayString(r.dept_name), 9, _hoisted_81),
                                createElementVNode("td", {
                                  title: r.phone
                                }, toDisplayString(r.phone || '—'), 9, _hoisted_82),
                                createElementVNode("td", null, [
                                  createElementVNode("span", {
                                    class: normalizeClass(["bq-tag", 'is-apply-' + applyTone(r.state_name)])
                                  }, toDisplayString(r.state_name), 3)
                                ]),
                                createElementVNode("td", {
                                  class: "bq-col-time",
                                  title: r.submit_time
                                }, toDisplayString(stamp(r.submit_time)), 9, _hoisted_83)
                              ]))
                            }), 128))
                          ])
                        ])
                      ], 64))
        ]),
        createElementVNode("div", _hoisted_84, [
          createElementVNode("span", _hoisted_85, "每页 " + toDisplayString(roster.perPage) + " 条 · 共 " + toDisplayString(fmtInt(roster.total)) + " 条", 1),
          createVNode(_component_el_pagination, {
            small: "",
            background: "",
            layout: "prev, pager, next",
            total: roster.total,
            "page-size": roster.perPage,
            "current-page": roster.page,
            onCurrentChange: onRosterPage
          }, null, 8, ["total", "page-size", "current-page"])
        ])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: gapDlg.open,
      "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((gapDlg.open) = $event)),
      title: "名单口径差说明",
      width: "520px",
      "append-to-body": "",
      class: "bq-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "bq-btn is-line",
          type: "button",
          onClick: _cache[12] || (_cache[12] = $event => (gapDlg.open = false))
        }, "知道了")
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_86, [
          _cache[63] || (_cache[63] = createElementVNode("p", null, "本页的「缺考名单」不是 M21 存下来的逐人明细，而是按同一计划从 M12 报名在册（待审／已通过）取真实行：", -1)),
          _cache[64] || (_cache[64] = createElementVNode("ul", null, [
            createElementVNode("li", null, "M21 只存应考／实考／缺考人数，没有逐人明细，也没有督办人与督办时间列。"),
            createElementVNode("li", null, [
              createTextVNode("M12 没有「缺考」状态，也没有姓名与手机号列；姓名经 "),
              createElementVNode("code", null, "user_id"),
              createTextVNode(" 关联用户，单位取 "),
              createElementVNode("code", null, "dept_id"),
              createTextVNode("，工种取 "),
              createElementVNode("code", null, "category_id"),
              createTextVNode("。")
            ]),
            createElementVNode("li", null, "因此名单行数与快照缺考人数不等时，按真实行数展示并标出差值，不造数、不假称逐人对齐。")
          ], -1)),
          createElementVNode("p", _hoisted_87, "当前：报名在册 " + toDisplayString(fmtInt(gapRow.value.roster_total)) + " 行 · 快照缺考 " + toDisplayString(fmtInt(gapRow.value.absent_sum)) + " 人 · 有报名明细的计划 " + toDisplayString(fmtInt(gapRow.value.plan_with_roster)) + "/" + toDisplayString(fmtInt(gapRow.value.plans_total)) + "。", 1)
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: supDlg.open,
      "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((supDlg.open) = $event)),
      title: supDlg.title,
      width: "480px",
      "append-to-body": "",
      class: "bq-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "bq-btn is-line",
          type: "button",
          disabled: acting.value,
          onClick: _cache[14] || (_cache[14] = $event => (supDlg.open = false))
        }, "取消", 8, _hoisted_90),
        createElementVNode("button", {
          class: "bq-btn is-primary",
          type: "button",
          disabled: acting.value,
          onClick: confirmSupervise
        }, toDisplayString(acting.value ? '提交中…' : '确认' + supDlg.next), 9, _hoisted_91)
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_88, [
          createElementVNode("dl", _hoisted_89, [
            _cache[65] || (_cache[65] = createElementVNode("dt", null, "班组", -1)),
            createElementVNode("dd", null, toDisplayString(supDlg.team) + " · " + toDisplayString(supDlg.dept), 1),
            _cache[66] || (_cache[66] = createElementVNode("dt", null, "当前状态", -1)),
            createElementVNode("dd", null, toDisplayString(supDlg.cur), 1),
            _cache[67] || (_cache[67] = createElementVNode("dt", null, "目标状态", -1)),
            createElementVNode("dd", null, toDisplayString(supDlg.next), 1),
            _cache[68] || (_cache[68] = createElementVNode("dt", null, "影响", -1)),
            _cache[69] || (_cache[69] = createElementVNode("dd", null, "只写该快照的督办状态，不改应考／实考／缺考／补考与完成率", -1))
          ]),
          _cache[70] || (_cache[70] = createElementVNode("p", { class: "bq-mini" }, "督办只允许前进：未督办 → 已督办 → 已补考；提交后不可回退。", -1))
        ])
      ]),
      _: 1
    }, 8, ["modelValue", "title"]),
    createVNode(_component_el_dialog, {
      modelValue: batchDlg.open,
      "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => ((batchDlg.open) = $event)),
      title: "批量督办",
      width: "520px",
      "append-to-body": "",
      class: "bq-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "bq-btn is-line",
          type: "button",
          disabled: batch.running,
          onClick: _cache[16] || (_cache[16] = $event => (batchDlg.open = false))
        }, "取消", 8, _hoisted_94),
        createElementVNode("button", {
          class: "bq-btn is-primary",
          type: "button",
          disabled: batch.running,
          onClick: confirmBatchSupervise
        }, toDisplayString(batch.running ? '提交中…' : '确认批量督办'), 9, _hoisted_95)
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_92, [
          createElementVNode("p", null, [
            _cache[71] || (_cache[71] = createTextVNode("将选中的 ", -1)),
            createElementVNode("b", null, toDisplayString(team.selectedIds.length), 1),
            _cache[72] || (_cache[72] = createTextVNode(" 个未督办班组置为「已督办」：", -1))
          ]),
          createElementVNode("p", _hoisted_93, toDisplayString(batchNames.value), 1),
          _cache[73] || (_cache[73] = createElementVNode("p", { class: "bq-mini" }, "只允许未督办班组入批；成功与失败逐条汇总，不改人数列。", -1))
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: batchResult.open,
      "onUpdate:modelValue": _cache[19] || (_cache[19] = $event => ((batchResult.open) = $event)),
      title: "批量督办结果",
      width: "520px",
      "append-to-body": "",
      class: "bq-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "bq-btn is-line",
          type: "button",
          onClick: _cache[18] || (_cache[18] = $event => (batchResult.open = false))
        }, "关闭")
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_96, [
          createElementVNode("p", null, [
            _cache[74] || (_cache[74] = createTextVNode("成功 ", -1)),
            createElementVNode("b", _hoisted_97, toDisplayString(batchResult.ok), 1),
            _cache[75] || (_cache[75] = createTextVNode(" 个 · 失败 ", -1)),
            createElementVNode("b", _hoisted_98, toDisplayString(batchResult.fail.length), 1),
            _cache[76] || (_cache[76] = createTextVNode(" 个", -1))
          ]),
          (batchResult.fail.length)
            ? (openBlock(), createElementBlock("ul", _hoisted_99, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(batchResult.fail, (f, i) => {
                  return (openBlock(), createElementBlock("li", {
                    key: 'bf' + i
                  }, toDisplayString(f.name) + "：" + toDisplayString(f.reason), 1))
                }), 128))
              ]))
            : (openBlock(), createElementBlock("p", _hoisted_100, "全部成功，督办状态已刷新。"))
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: exportDlg.open,
      "onUpdate:modelValue": _cache[21] || (_cache[21] = $event => ((exportDlg.open) = $event)),
      title: "导出缺考名单",
      width: "480px",
      "append-to-body": "",
      class: "bq-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "bq-btn is-line",
          type: "button",
          disabled: exporting.value,
          onClick: _cache[20] || (_cache[20] = $event => (exportDlg.open = false))
        }, "取消", 8, _hoisted_103),
        createElementVNode("button", {
          class: "bq-btn is-primary",
          type: "button",
          disabled: exporting.value,
          onClick: confirmExport
        }, toDisplayString(exporting.value ? '导出中…' : '确认导出'), 9, _hoisted_104)
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_101, [
          createElementVNode("dl", _hoisted_102, [
            _cache[77] || (_cache[77] = createElementVNode("dt", null, "计划", -1)),
            createElementVNode("dd", null, toDisplayString(exportDlg.planNo) + " " + toDisplayString(exportDlg.planTitle), 1),
            _cache[78] || (_cache[78] = createElementVNode("dt", null, "班组", -1)),
            createElementVNode("dd", null, toDisplayString(exportDlg.team) + "（" + toDisplayString(exportDlg.scope) + "）", 1),
            _cache[79] || (_cache[79] = createElementVNode("dt", null, "行数", -1)),
            createElementVNode("dd", null, toDisplayString(exportDlg.count) + " 行", 1)
          ]),
          _cache[80] || (_cache[80] = createElementVNode("p", { class: "bq-mini" }, "导出不改督办状态、不重复计数；同一名单重复导出内容一致。", -1))
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: detailDlg.open,
      "onUpdate:modelValue": _cache[24] || (_cache[24] = $event => ((detailDlg.open) = $event)),
      title: "报名记录详情",
      width: "80%",
      top: "5vh",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "bq-dialog"
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_105, [
          (detailDlg.open && detailDlg.id)
            ? (openBlock(), createBlock(_component_dynamic_renderer, {
                key: 0,
                path: detailDlg.path,
                mode: "view",
                id: detailDlg.id,
                onSuccess: _cache[22] || (_cache[22] = $event => (detailDlg.open = false)),
                onSwitchMode: _cache[23] || (_cache[23] = $event => (detailDlg.open = false))
              }, null, 8, ["path", "id"]))
            : createCommentVNode("", true)
        ])
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-b2680210"]]);

export { Page, Page as default };
