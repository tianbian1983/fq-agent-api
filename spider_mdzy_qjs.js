// 魔都资源 · 影视仓 QuickJS (catvod 风格) 爬虫
// 接口: https://www.mdzyapi.com/api.php/provide/vod/
const API = 'https://www.mdzyapi.com/api.php/provide/vod/';
const UA = 'okhttp/3.12.1';
const BLOCK_IDS = { '6': 1, '39': 1 };

function readText(resp) {
    if (!resp) return '';
    if (typeof resp === 'string') return resp;
    return resp.content || resp.body || resp.text || resp.data || '';
}

function getJson(url) {
    try {
        console.log('MDZY_DIAG before ' + url);
        const resp = req(url);
        console.log('MDZY_DIAG after ' + typeof resp + ' ' + (resp ? Object.keys(resp).join(',') : 'null'));
        return JSON.parse(readText(resp));
    } catch (e) {
        console.log('MDZY_DIAG err=' + e + ' url=' + url);
        return {};
    }
}

function withPage(url, pg) {
    return url + (url.indexOf('?') < 0 ? '?' : '&') + 'pg=' + (pg || 1);
}

function toList(items) {
    const out = [];
    const arr = items || [];
    for (let i = 0; i < arr.length; i++) {
        const v = arr[i];
        out.push({
            vod_id: String(v.vod_id || ''),
            vod_name: v.vod_name || '',
            vod_pic: v.vod_pic || '',
            vod_remarks: v.vod_remarks || '',
            type_name: v.type_name || ''
        });
    }
    return out;
}

function pageCount(d) {
    const n = parseInt(d && d.pagecount, 10);
    return isNaN(n) || n < 1 ? 1 : n;
}

export function __jsEvalReturn() {
    throw new Error("MDZY_DIAG_MARKER_LOADED");
    return {
        init: function (ctx, extend) {
            // no init work needed
        },

        homeContent: function (filter) {
            const d = getJson(API + '?ac=list');
            const src = (d && d.class) || [];
            const cls = [];
            for (let i = 0; i < src.length; i++) {
                const c = src[i];
                const id = String(c.type_id);
                if (BLOCK_IDS[id]) continue;
                cls.push({ type_id: id, type_name: c.type_name });
            }
            return JSON.stringify({ class: cls });
        },

        homeVideoContent: function () {
            const d = getJson(withPage(API + '?ac=videolist', 1));
            return JSON.stringify({ list: toList(d && d.list) });
        },

        categoryContent: function (tid, pg, filter, extend) {
            const d = getJson(withPage(API + '?ac=videolist&t=' + tid, pg));
            return JSON.stringify({ list: toList(d && d.list), pagecount: pageCount(d) });
        },

        detailContent: function (ids) {
            const id = ids && ids.length ? ids[0] : '';
            const d = getJson(API + '?ac=detail&ids=' + encodeURIComponent(id));
            const raw = (d && d.list && d.list[0]) || {};
            const item = toList([raw])[0] || {};
            item.vod_year = raw.vod_year || '';
            item.vod_area = raw.vod_area || '';
            item.vod_actor = raw.vod_actor || '';
            item.vod_director = raw.vod_director || '';
            item.vod_content = raw.vod_content || '';
            item.vod_play_from = raw.vod_play_from || '';
            item.vod_play_url = raw.vod_play_url || '';
            return JSON.stringify({ list: [item] });
        },

        searchContent: function (key, quick, pg) {
            const d = getJson(withPage(API + '?ac=videolist&wd=' + encodeURIComponent(key || ''), pg));
            return JSON.stringify({ list: toList(d && d.list), pagecount: pageCount(d) });
        },

        playerContent: function (flag, id, vipFlags) {
            return JSON.stringify({
                parse: 0,
                url: id || '',
                header: { 'User-Agent': UA, 'Referer': 'https://www.mdzyapi.com/' }
            });
        }
    };
}
