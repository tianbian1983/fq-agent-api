/*
title: '\u6708\u5149\u5f71\u89c6', author: '\u5c0f\u53ef\u4e50/v5.12.1'
说明：可以不写ext，也可以写ext，ext支持的参数和格式参数如下
"ext": {
    "host": "xxxx", //站点网址
    "timeout": 6000  //请求超时，单位毫秒
}
*/
var HOST;
const MOBILE_UA = 'Mozilla/5.0 (Linux; Android 11; Pixel 5) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/90.0.4430.91 Mobile Safari/537.36';
const DefHeader = {'User-Agent': MOBILE_UA};
const KParams = {
    headers: {'User-Agent': MOBILE_UA},
    timeout: 5000
};

async function init(cfg) {
    try {
        let host = cfg.ext?.host?.trim() || 'https://www.dzwhs.com';
        HOST = host.replace(/\/$/, '');
        KParams.headers['Referer'] = HOST;
        let parseTimeout = parseInt(cfg.ext?.timeout?.trim(), 10);
        KParams.timeout = parseTimeout > 0 ? parseTimeout : 5000;
        KParams.resHtml = await request(HOST);
    } catch (e) {
        console.error('\u521d\u59cb\u5316\u53c2\u6570\u5931\u8d25\uff1a', e.message);
    }
}

async function home(filter) {
    try {
        let resHtml = KParams.resHtml;
        if (!resHtml) {throw new Error('\u6e90\u7801\u4e3a\u7a7a');}   
        let classes = cutStr(resHtml, '/zwhstp', '/a>', '', false, 1, true).map(it => {
            let cName = cutStr(it, '>', '<', '\u5206\u7c7b\u540d');
            let cId = cutStr(it, '/', '.', '\u5206\u7c7b\u503c');
            return {type_name: cName, type_id: cId};
        });
        let filters = {
            "1":[
                {"key":"cateId","name":"\u7c7b\u578b","value":[{"n":"\u5168\u90e8","v":"\u5168\u90e8"},{"n":"\u52a8\u4f5c\u7247","v":"6"},{"n":"\u559c\u5267\u7247","v":"7"},{"n":"\u7231\u60c5\u7247","v":"8"},{"n":"\u79d1\u5e7b\u7247","v":"9"},{"n":"\u6050\u6016\u7247","v":"10"},{"n":"\u5267\u60c5\u7247","v":"11"},{"n":"\u6218\u4e89\u7247","v":"12"},{"n":"\u7eaa\u5f55\u7247","v":"13"},{"n":"\u60ac\u7591\u7247","v":"14"},{"n":"\u72af\u7f6a\u7247","v":"15"},{"n":"\u5947\u5e7b\u7247","v":"16"},{"n":"\u52a8\u753b\u7247","v":"31"},{"n":"\u9884\u544a\u7247","v":"32"}]}
            ],
            "2":[
                {"key":"cateId","name":"\u7c7b\u578b","value":[{"n":"\u5168\u90e8","v":"\u5168\u90e8"},{"n":"\u56fd\u4ea7\u5267","v":"17"},{"n":"\u6e2f\u53f0\u5267","v":"18"},{"n":"\u65e5\u97e9\u5267","v":"20"},{"n":"\u6b27\u7f8e\u5267","v":"21"},{"n":"\u6d77\u5916\u5267","v":"22"}]}
            ],
            "3":[
                {"key":"cateId","name":"\u7c7b\u578b","value":[{"n":"\u5168\u90e8","v":"\u5168\u90e8"},{"n":"\u5927\u9646\u7efc\u827a","v":"23"},{"n":"\u65e5\u97e9\u7efc\u827a","v":"24"},{"n":"\u6b27\u7f8e\u7efc\u827a","v":"25"},{"n":"\u6e2f\u53f0\u7efc\u827a","v":"26"}]}
            ],
            "4":[
                {"key":"cateId","name":"\u7c7b\u578b","value":[{"n":"\u5168\u90e8","v":"\u5168\u90e8"},{"n":"\u56fd\u4ea7\u52a8\u6f2b","v":"27"},{"n":"\u65e5\u97e9\u52a8\u6f2b","v":"28"},{"n":"\u6b27\u7f8e\u52a8\u6f2b","v":"29"},{"n":"\u5176\u4ed6\u52a8\u6f2b","v":"30"}]}
            ]
        };
        return JSON.stringify({class: classes, filters: filters});
    } catch (e) {
        console.error('\u83b7\u53d6\u5206\u7c7b\u5931\u8d25\uff1a', e.message);
        return JSON.stringify({class: [], filters: {}});
    }
}

async function homeVod() {
    try {
        let resHtml = KParams.resHtml;
        let VODS = getVodList(resHtml);
        return JSON.stringify({list: VODS});
    } catch (e) {
        console.error('\u63a8\u8350\u9875\u83b7\u53d6\u5931\u8d25\uff1a', e.message);
        return JSON.stringify({list: []});
    }
}

async function category(tid, pg, filter, extend) {
    try {
        pg = parseInt(pg, 10);
        pg = pg > 0 ? pg : 1;
        let cateUrl = `${HOST}/zwhstp/${extend?.cateId ?? tid}-${pg}.html`;
        let resHtml = await request(cateUrl);
        let VODS = getVodList(resHtml);
        let pagecount = 999;
        return JSON.stringify({list: VODS, page: pg, pagecount: pagecount, limit: 30, total: 30*pagecount});
    } catch (e) {
        console.error('\u7c7b\u522b\u9875\u83b7\u53d6\u5931\u8d25\uff1a', e.message);
        return JSON.stringify({list: [], page: 1, pagecount: 0, limit: 30, total: 0});
    }
}

async function search(wd, quick, pg) {
    try {
        pg = parseInt(pg, 10);
        pg = pg > 0 ? pg : 1;
        let searchUrl = `${HOST}/zwhstp/id.html?wd=${wd}&page=${pg}`;
        let resHtml = await request(searchUrl);
        let VODS = getVodList(resHtml);
        return JSON.stringify({list: VODS, page: pg, pagecount: 10, limit: 30, total: 300});
    } catch (e) {
        console.error('\u641c\u7d22\u9875\u83b7\u53d6\u5931\u8d25\uff1a', e.message);
        return JSON.stringify({list: [], page: 1, pagecount: 0, limit: 30, total: 0});
    }
}

function getVodList(khtml) {
    try {
        if (!khtml) {throw new Error('\u6e90\u7801\u4e3a\u7a7a');}
        let kvods = [];
        let listArr = cutStr(khtml, 'lazyload"', '/a>', '', false, 1, true);
        for (let it of listArr) {
            let kname = cutStr(it, 'title="', '"', '\u540d\u79f0');
            let kpic = cutStr(it, 'data-original="', '"', '\u56fe\u7247');
            let kremarks = cutStr(it, 'text-right">', '<', '\u72b6\u6001');
            kvods.push({
                vod_name: kname,
                vod_pic: kpic,
                vod_remarks: kremarks,
                vod_id: `${cutStr(it, 'href="', '"', 'Id')}@${kname}@${kpic}@${kremarks}`
            });
        }
        return kvods;
    } catch (e) {
        console.error(`生成视频列表失败：`, e.message);
        return [];
    }
}

async function detail(ids) {
    try {
        let [id, kname, kpic, kremarks] = ids.split('@');
        let detailUrl = !/^http/.test(id) ? `${HOST}${id}` : id;
        let resHtml = await request(detailUrl);
        if (!resHtml) {throw new Error('\u6e90\u7801\u4e3a\u7a7a');}
        let intros = cutStr(resHtml, 'stui-content col-pd', 'play-btn', '', false);
        let ktabs = cutStr(resHtml, 'pull-right"></span>', '/h3>', '', false, 1, true).map((it,idx) => cutStr(it, 'title">', '<', `线-${idx+1}`));
        let kurls = cutStr(resHtml, '"stui-content__playlist', '</ul>', '', false, 1, true).map(item => {
            let kurl = cutStr(item, '<a', '/a>', '', false, 1, true).map(it => { return cutStr(it, '>', '<', 'noEpi')  + '$' + cutStr(it, 'href="', '"', 'noUrl'); });
            return kurl.join('#');
        });      
        let VOD = {
            vod_id: detailUrl,
            vod_name: kname,
            vod_pic: kpic,
            type_name: cutStr(intros, '\u7c7b\u578b\uff1a', '<span', '\u7c7b\u578b'),
            vod_remarks: kremarks,
            vod_year: cutStr(intros, '\u5e74\u4efd\uff1a', '</p>', '1000'),
            vod_area: cutStr(intros, '\u5730\u533a\uff1a', '<span', '\u5730\u533a'),
            vod_lang: '\u8bed\u8a00',
            vod_director: cutStr(intros, '\u5bfc\u6f14\uff1a', '</p>', '\u5bfc\u6f14'),
            vod_actor: cutStr(intros, '\u4e3b\u6f14\uff1a', '</p>', '\u4e3b\u6f14'),
            vod_content: cutStr(intros, 'detail-content\u00a3>', '</span>', '\u7b80\u4ecb'),
            vod_play_from: ktabs.join('$$$'),
            vod_play_url: kurls.join('$$$')
        };
        return JSON.stringify({list: [VOD]});
    } catch (e) {
        console.error('\u8be6\u60c5\u9875\u83b7\u53d6\u5931\u8d25\uff1a', e.message);
        return JSON.stringify({list: []});
    }
}

async function play(flag, ids, flags) {
    try {
        let playUrl = !/^http/.test(ids) ? `${HOST}${ids}` : ids;
        let kp = 0;
        let resHtml = await request(playUrl);
        let kcode = safeParseJSON(cutStr(resHtml, 'var player_\u00a3=', '<', '', false));        
        let kurl = kcode?.url ?? '';
        if (!/m3u8|mp4|mkv/.test(kurl)) {
            kp = 1;
            kurl = playUrl;
        }
        return JSON.stringify({jx: 0, parse: kp, url: kurl, header: DefHeader});
    } catch (e) {
        console.error('\u64ad\u653e\u5931\u8d25\uff1a', e.message);
        return JSON.stringify({jx: 0, parse: 0, url: '', header: {}});
    }
}

function cutStr(str, prefix = '', suffix = '', defaultVal = 'cutFaile', clean = true, i = 1, all = false) {
    try {
        if (!str || typeof str !== 'string') {throw new Error('\u88ab\u622a\u53d6\u5bf9\u8c61\u9700\u4e3a\u975e\u7a7a\u5b57\u7b26\u4e32');}
        const dealStr = ds => String(ds).replace(/<[^>]*?>/g, ' ').replace(/(&nbsp;|\u00A0|\s)+/g, ' ').trim().replace(/\s+/g, ' ');
        const esc = s => String(s).replace(/[.*+?${}()|[\]\\/^]/g, '\\$&');
        let pre = esc(prefix).replace(/£/g, '[^]*?');
        let end = esc(suffix);
        let regex = new RegExp(`${pre ? pre : '^'}([^]*?)${end ? end : '$'}`, 'g');
        let matchArr = [...str.matchAll(regex)];
        if (all) {
            return matchArr.map(it => {
                const val = it[1] ?? defaultVal;
                return clean && val !== defaultVal ? dealStr(val) : val;
            });
        }     
        i = parseInt(i, 10);
        if (isNaN(i) || i < 1) {throw new Error('\u5e8f\u53f7\u9700\u4e3a\u5927\u4e8e0\u7684\u6574\u6570');}
        i = i - 1;
        if (i >= matchArr.length) {throw new Error('\u5e8f\u53f7\u8d8a\u754c');}
        let result = matchArr[i][1] ?? defaultVal;
        return clean && result !== defaultVal ? dealStr(result) : result;
    } catch (e) {
        console.error(`字符串截取失败：`, e.message);
        return all ? ['cutErr'] : 'cutErr';
    }
}

function safeParseJSON(jStr){
    try {return JSON.parse(jStr);} catch(e) {return null;}
}

async function request(reqUrl, options = {}) {
    try {
        if (typeof reqUrl !== 'string' || !reqUrl.trim()) { throw new Error('reqUrl\u9700\u4e3a\u5b57\u7b26\u4e32\u4e14\u975e\u7a7a'); }
        if (typeof options !== 'object' || Array.isArray(options) || !options) { throw new Error('options\u7c7b\u578b\u9700\u4e3a\u975enull\u5bf9\u8c61'); }
        options.method = options.method?.toLowerCase() || 'get';
        if (['get', 'head'].includes(options.method)) {
            delete options.data;
            delete options.postType;
        } else {
            options.data = options.data ?? '';
            options.postType = options.postType?.toLowerCase() || 'form';
        }        
        let {headers, timeout, charset, toBase64 = false, ...restOpts } = options;
        const optObj = {
            headers: (typeof headers === 'object' && !Array.isArray(headers) && headers) ? headers : KParams.headers,
            timeout: parseInt(timeout, 10) > 0 ? parseInt(timeout, 10) : KParams.timeout,
            charset: charset?.toLowerCase() || 'utf-8',
            buffer: toBase64 ? 2 : 0,
            ...restOpts
        };
        const res = await req(reqUrl, optObj);
        if (options.withHeaders) {
            const resHeaders = typeof res.headers === 'object' && !Array.isArray(res.headers) && res.headers ? res.headers : {};
            const resWithHeaders = { ...resHeaders, body: res?.content ?? '' };
            return JSON.stringify(resWithHeaders);
        }
        return res?.content ?? '';
    } catch (e) {
        console.error(`${reqUrl}→请求失败：`, e.message);
        return options?.withHeaders ? JSON.stringify({ body: '' }) : '';
    }
}

export function __jsEvalReturn() {
    return {
        init: init,
        home: home,
        homeVod: homeVod,
        category: category,
        search: search,
        detail: detail,
        play: play,
        proxy: null
    };
}