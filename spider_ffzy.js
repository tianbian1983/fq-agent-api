var rule = {
  title: '非凡资源',
  host: 'https://cj.ffzyapi.com',
  api: 'https://cj.ffzyapi.com/api.php/provide/vod/',
  searchable: 1,
  quickSearch: 1,
  filterable: 1
};

function buildUrl(params) {
  var qs = [];
  for (var k in params) {
    if (params[k] !== undefined && params[k] !== null && params[k] !== '') {
      qs.push(k + '=' + encodeURIComponent(params[k]));
    }
  }
  return rule.api + '?' + qs.join('&');
}

function getJson(params) {
  var url = buildUrl(params);
  var res;
  if (typeof fetch === 'function') {
    res = fetch(url);
    if (res && typeof res.then === 'function') {
      return res.then(function (r) { return r.json(); });
    }
    if (res && typeof res.text === 'function') {
      return Promise.resolve(res.text()).then(function (t) { return JSON.parse(t); });
    }
    if (typeof res === 'string') return Promise.resolve(JSON.parse(res));
  }
  var txt = request(url);
  return Promise.resolve(JSON.parse(txt));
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
    return {
      class: d.class || [],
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
  return getJson({ ac: 'videolist', wd: wd, pg: (quick ? 1 : 1) }).then(function (d) {
    return { list: (d.list || []).map(normalizeItem) };
  });
}

function play(flag, id, flags) {
  return {
    parse: 0,
    url: id,
    header: { Referer: 'https://cj.ffzyapi.com/' }
  };
}