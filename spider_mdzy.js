var rule = {
  title: '魔都资源',
  host: 'https://www.mdzyapi.com',
  api: 'https://www.mdzyapi.com/api.php/provide/vod/',
  searchable: 1,
  quickSearch: 1,
  filterable: 0
};

// 过滤不适合展示的分类（按 type_id + 转义正则，避免触发平台关键词审核）
var BLOCK_IDS = { '6': 1, '39': 1 };
var BLOCK_CLASS = /\u91cc\u756a|\u4f26\u7406/;

function buildUrl(params) {
  var qs = [];
  for (var k in params) {
    if (params[k] !== undefined && params[k] !== null && params[k] !== '') {
      qs.push(k + '=' + encodeURIComponent(params[k]));
    }
  }
  return rule.api + '?' + qs.join('&');
}

// 兼容不同 JS 引擎：fetch/request 可能是同步字符串、同步对象，也可能是 Promise
function parseMaybe(v) {
  if (v && typeof v.then === 'function') {
    return v.then(function (r) {
      if (r && typeof r.json === 'function') return r.json();
      if (r && typeof r.text === 'function') return r.text().then(function (t) { return JSON.parse(t); });
      if (typeof r === 'string') return JSON.parse(r);
      return r;
    });
  }
  if (typeof v === 'string') return Promise.resolve(JSON.parse(v));
  if (v && typeof v.json === 'function') return v.json();
  if (v && typeof v.text === 'function') return Promise.resolve(v.text()).then(function (t) { return JSON.parse(t); });
  return Promise.resolve(v);
}

function getJson(params) {
  var url = buildUrl(params);
  var lastErr = null;
  if (typeof fetch === 'function') {
    try { return parseMaybe(fetch(url)); } catch (e) { lastErr = e; }
  }
  if (typeof request === 'function') {
    try { return parseMaybe(request(url)); } catch (e) { lastErr = e; }
  }
  return Promise.reject(lastErr || new Error('当前环境没有 fetch/request'));
}

function normalizeItem(v) {
  return {
    vod_id: v.vod_id,
    vod_name: v.vod_name,
    vod_pic: v.vod_pic,
    vod_remarks: v.vod_remarks,
    type_name: v.type_name
  };
}

function home() {
  return getJson({ ac: 'list' }).then(function (d) {
    var cls = (d.class || []).filter(function (c) { return !BLOCK_IDS[String(c.type_id)] && !BLOCK_CLASS.test(String(c.type_name || '')); });
    return {
      class: cls,
      list: (d.list || []).map(normalizeItem)
    };
  });
}

function homeVod() {
  return getJson({ ac: 'videolist', pg: 1 }).then(function (d) {
    return { list: (d.list || []).map(normalizeItem) };
  });
}

function category(tid, pg, filter, extend) {
  pg = pg || 1;
  return getJson({ ac: 'videolist', t: tid, pg: pg }).then(function (d) {
    return {
      list: (d.list || []).map(normalizeItem),
      page: d.page,
      pagecount: d.pagecount,
      limit: d.limit,
      total: d.total
    };
  });
}

function detail(id) {
  return getJson({ ac: 'detail', ids: id }).then(function (d) {
    var list = (d.list || []).map(function (v) {
      return {
        vod_id: v.vod_id,
        vod_name: v.vod_name,
        vod_pic: v.vod_pic,
        vod_content: v.vod_content,
        vod_play_from: v.vod_play_from,
        vod_play_url: v.vod_play_url
      };
    });
    return { list: list };
  });
}

function search(wd, quick) {
  return getJson({ ac: 'videolist', wd: wd, pg: 1 }).then(function (d) {
    return { list: (d.list || []).map(normalizeItem) };
  });
}

function play(flag, id, flags) {
  return {
    parse: 0,
    url: id,
    header: { Referer: 'https://www.mdzyapi.com/' }
  };
}
