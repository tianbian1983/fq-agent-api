/*
title: '\u661f\u8fb0\u5f71\u9662', author: '\u5c0f\u53ef\u4e50/v6.1.1'
说明：可以不写ext，也可以写ext，ext支持的参数和格式参数如下
"ext": {
    "host": "xxxx", //站点网址
    "timeout": 6000,  //请求超时，单位毫秒
    "catesSet": "\u7535\u89c6\u5267&\u7535\u5f71&\u7efc\u827a",  //指定分类和顺序
    "tabsSet": "\u571f\u661f&\u4e0b\u8f7d\u7ebf1"  //指定线路和顺序
}
*/

const MOBILE_UA = 'Mozilla/5.0 (Linux; Android 11; Pixel 5) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/90.0.4430.91 Mobile Safari/537.36';
const DefHeader = {'User-Agent': MOBILE_UA};
var HOST;
var KParams = {
    headers: {'User-Agent': MOBILE_UA},
    timeout: 5000
};

async function init(cfg) {
    try {
        HOST = (cfg.ext?.host?.trim() || 'https://www.xcyycn.com').replace(/\/$/, '');
        KParams.headers['Referer'] = HOST;
        let parseTimeout = parseInt(cfg.ext?.timeout?.trim(), 10);
        if (parseTimeout > 0) {KParams.timeout = parseTimeout;}
        KParams.catesSet = cfg.ext?.catesSet?.trim() || '';
        KParams.tabsSet = cfg.ext?.tabsSet?.trim() || '';
        KParams.resHtml = await request(HOST);
    } catch (e) {
        console.error('\u521d\u59cb\u5316\u53c2\u6570\u5931\u8d25\uff1a', e.message);
    }
}

async function home(filter) {
    try {
        let resHtml = KParams.resHtml;
        if (!resHtml) {throw new Error('\u6e90\u7801\u4e3a\u7a7a');}
        let typeArr = cutStr(resHtml, 'hl-nav-item\u00a3>', '</li>', '', false, 0, true).filter(flt => flt.includes('/v/'));
        let classes = typeArr.map((it,idx) => {
            let cName = cutStr(it, '>', '<', `分类${idx+1}`);
            let cId = cutStr(it, '/v/', '.', `值${idx+1}`);
            return {type_name: cName, type_id: cId};
        });
        if (KParams.catesSet) {classes = ctSet(classes, KParams.catesSet);}
        let filters = {};
        try {
            const nameObj = {class: 'class,\u5267\u60c5', area: 'area,\u5730\u533a', lang: 'lang,\u8bed\u8a00', year: 'year,\u5e74\u4efd', letter: 'letter,\u5b57\u6bcd', by: 'by,\u6392\u5e8f'};
            const regObj = {class: /\d+---([^-]+)-/, area: /\/\d+-([^-]+)-/, lang: /\d+----([^-]+)-/, year: /-([^-]+)\./, letter: /\d+-----([^-]+)-/, by: /\d+--([^-]+)-/};
            let resHtmlList = await Promise.all(
                classes.map(async (it) => {
                    try {return await request(`${HOST}/vs/${it.type_id}-----------.html`);} catch (sErr) {return '';}
                })
            );
            classes.forEach((it,idx) => {
                let resfHtml = resHtmlList[idx];
                if (resfHtml) {
                    let flValArr = cutStr(resfHtml, 'hl-filter-list', '</ul>', '', false, 0, true).slice(1);
                    filters[it.type_id] = Object.entries(nameObj).map(([nObjk, nObjv]) => {
                        let [kkey, kname] = nObjv.split(',');
                        let tgVal = flValArr.find(fv => regObj[kkey].test(fv)) ?? '';
                        if (kkey === 'by') {tgVal = cutStr(resfHtml, 'hl-rb-title', '</div>', '', false);}
                        let tgValArr = cutStr(tgVal, '<a', '/a>', '', false, 0, true);
                        let tValArr = kkey !== 'by' ? tgValArr.slice(1) : tgValArr;                        
                        let kvalue = tValArr.map(el => {
                            let n = cutStr(el, '>', '<', '\u7a7a\u767d');
                            let v = n;
                            if (kkey === 'by') {v = el.match(regObj[kkey])?.[1] ?? '';}
                            return {n: n, v: v}; 
                        });
                        if (kkey !== 'by') {kvalue.unshift({n: '\u5168\u90e8', v: ''});}
                        return {key: kkey, name: kname, value: kvalue};
                    }).filter(flt => flt.key && flt.value.length > 1);
                }
            });
        } catch (e) {
            filters = {}
        }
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
        pg = parseInt(pg, 10), pg = pg > 0 ? pg : 1;
        let fl = extend || {};
        let cateUrl = `${HOST}/vs/${fl.cateId || tid}-${fl.area ?? ''}-${fl.by ?? ''}-${fl.class ?? ''}-${fl.lang ?? ''}-${fl.letter ?? ''}---${pg}---${fl.year ?? ''}.html`;        
        let resHtml = await request(cateUrl);
        let VODS = getVodList(resHtml);
        let limit = VODS.length;
        let pagecount = cutStr(resHtml, 'hl-page-total\u00a3/', '\u9875', '1');
        pagecount = Number(pagecount);
        return JSON.stringify({list: VODS, page: pg, pagecount: pagecount, limit: limit, total: limit*pagecount});
    } catch (e) {
        console.error('\u7c7b\u522b\u9875\u83b7\u53d6\u5931\u8d25\uff1a', e.message);
        return JSON.stringify({list: [], page: 1, pagecount: 0, limit: 30, total: 0});
    }
}

async function search(wd, quick, pg) {
    try {
        pg = parseInt(pg, 10), pg = pg > 0 ? pg : 1;
        let searchUrl = `${HOST}/s${wd}/page/${pg}.html`;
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
        let listArr = cutStr(khtml, 'hl-lazy', '</a>', '', false, 0, true).filter(flt => flt.includes('remarks'));
        for (let it of listArr) {
            let kname = cutStr(it, 'title="', '"', '\u540d\u79f0');
            let kpic = cutStr(it, 'data-original="', '"', '\u56fe\u7247');
            let kremarks = cutStr(it, 'remarks">', '</', '\u72b6\u6001');
            let kid = cutStr(it, 'href="', '"');
            if (kid) {
                kvods.push({
                    vod_name: kname,
                    vod_pic: kpic,
                    vod_remarks: kremarks,
                    vod_id: `${kid}@${kname}@${kpic}@${kremarks}`
                });
            }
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
        let intros = cutStr(resHtml, '"clearfix">', '</ul>', '', false);
        let [ktabs, kurls] = [[], []];
        let zx_tabs = cutStr(resHtml, '<span class="hl-from', '/span>', '', false, 0, true).map((it,idx) => cutStr(it, '>', '<', `在线${idx+1}`) );
        ktabs.push(...zx_tabs);
        let zx_urls = cutStr(resHtml, 'hl-plays-list">', '</ul>', '', false, 0, true).map((item,idx) => cutStr(item, '<li', '</li>', '', false, 0, true).map(it => { return cutStr(it, '>', '</a>', 'noEpi')  + '$' + HOST + cutStr(it, 'href="', '"', 'noUrl'); }).join('#') );
        kurls.push(...zx_urls);
        let xzArr = cutStr(resHtml, 'hl-downs-list hl', '</ul>', '', false, 0, true);
        if (xzArr[0]) {
            xzArr.forEach((item,idx) => {
                let siglUrl = cutStr(item, 'down_url', '>', '', false, 0, true).map(it => `${cutStr(it, 'file_name="', '"', 'noEpi')}$${cutStr(it, 'value="', '"', 'noUrl')}` ).join('#');
                ktabs.push(`下载线${idx+1}`);
                kurls.push(siglUrl);
            });
        }
        if (KParams.tabsSet) {
            let ktus = ktabs.map((it, idx) => { return {type_name: it, type_value: kurls[idx]} });
            ktus = ctSet(ktus, KParams.tabsSet);
            ktabs = ktus.map(it => it.type_name);
            kurls = ktus.map(it => it.type_value);
        }
        let VOD = {
            vod_id: detailUrl,
            vod_name: kname,
            vod_pic: kpic,
            vod_remarks: kremarks,
            type_name: cutStr(intros, '\u7c7b\u578b\uff1a', '</li>', '\u7c7b\u578b'),
            vod_year: cutStr(intros, '\u5e74\u4efd\uff1a', '</li>', '1000'),
            vod_area: cutStr(intros, '\u5730\u533a\uff1a', '</li>', '\u5730\u533a'),
            vod_lang: cutStr(intros, '\u8bed\u8a00\uff1a', '</li>', '\u8bed\u8a00'),
            vod_director: cutStr(intros, '\u5bfc\u6f14\uff1a', '</li>', '\u5bfc\u6f14'),
            vod_actor: cutStr(intros, '\u4e3b\u6f14\uff1a', '</li>', '\u4e3b\u6f14'),
            vod_content: cutStr(intros, '\u7b80\u4ecb\uff1a', '</li>', kname),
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
        let kp = 0, kurl = '';
        if (/下载/.test(flag)) {
            kurl = ids;
        } else {
            let resHtml = await request(ids);
            let codeObj = safeParseJSON(cutStr(resHtml, 'var player_\u00a3=', '<', '', false));       
            kurl = codeObj?.url ?? '';
            if (!/^http/.test(kurl)) {
                kurl = ids;
                kp = 1;
            }
        }
        return JSON.stringify({jx: 0, parse: kp, url: kurl, header: DefHeader});
    } catch (e) {
        console.error('\u64ad\u653e\u5931\u8d25\uff1a', e.message);
        return JSON.stringify({jx: 0, parse: 0, url: '', header: {}});
    }
}

function ctSet(kArr, setStr) {
    try {
        if (!Array.isArray(kArr) || kArr.length === 0 || typeof setStr !== 'string' || !setStr) { throw new Error('\u7b2c\u4e00\u53c2\u6570\u9700\u4e3a\u975e\u7a7a\u6570\u7ec4\uff0c\u7b2c\u4e8c\u53c2\u6570\u9700\u4e3a\u975e\u7a7a\u5b57\u7b26\u4e32'); }
        const set_arr = [...kArr];
        const arrNames = setStr.split('&');
        const filtered_arr = arrNames.map(item => set_arr.find(it => it.type_name === item)).filter(Boolean);
        return filtered_arr.length? filtered_arr : [set_arr[0]];
    } catch (e) {
        console.error('ctSet \u6267\u884c\u5f02\u5e38\uff1a', e.message);
        return kArr;
    }
}

function safeParseJSON(jStr){
    try {return JSON.parse(jStr);} catch(e) {return null;}
}

function cutStr(str, prefix = '', suffix = '', defVal = '', clean = true, i = 0, all = false) {
    try {
        if (typeof str !== 'string') {throw new Error('\u88ab\u622a\u53d6\u5bf9\u8c61\u5fc5\u987b\u4e3a\u5b57\u7b26\u4e32');}
        const cleanStr = cs => String(cs).replace(/<[^>]*?>/g, ' ').replace(/(&nbsp;|[\u0020\u00A0\u3000\s])+/g, ' ').trim().replace(/\s+/g, ' ');
        const esc = s => String(s).replace(/[.*+?${}()|[\]\\/^]/g, '\\$&');
        let pre = esc(prefix).replace(/£/g, '[^]*?'), end = esc(suffix);
        const regex = new RegExp(`${pre || '^'}([^]*?)${end || '$'}`, 'g');
        const matchIter = str.matchAll(regex);
        if (all) {
            let matchArr = [...matchIter];
            if (!matchArr.length) {return [defVal];}
            return matchArr.map(ela => ela[1] !== undefined ? (clean ? cleanStr(ela[1]) : ela[1]) : defVal);
        }
        const idx = parseInt(i, 10);
        if (isNaN(idx)) {throw new Error('\u5e8f\u53f7\u5fc5\u987b\u4e3a\u6574\u6570');}
        let tgResult, matchIdx = 0;
        if (idx >= 0) {
            for (let elt of matchIter) {
                if (matchIdx++ === idx) {
                    tgResult = elt[1];
                    break;
                }
            }
        } else {
            let absI = Math.abs(idx), ringBuf = new Array(absI), ringPtr = 0, ringCnt = 0;
            for (let elt of matchIter) {
                ringBuf[ringPtr] = elt[1];
                ringPtr = (ringPtr + 1) % absI;
                ringCnt = Math.min(ringCnt + 1, absI);
                matchIdx++;
            }
            tgResult = (matchIdx >= absI && ringCnt > 0) ? ringBuf[ringPtr % ringCnt] : undefined;
        }
        return tgResult !== undefined ? (clean ? (cleanStr(tgResult) || defVal) : tgResult) : defVal;
    } catch (e) {
        console.error(`字符串截取错误：`, e.message);
        return all ? ['cutErr'] : 'cutErr';
    }
}

async function request(reqUrl, options = {}) {
    try {
        if (typeof reqUrl !== 'string' || !reqUrl.trim()) { throw new Error('reqUrl\u9700\u4e3a\u5b57\u7b26\u4e32\u4e14\u975e\u7a7a'); }
        if (typeof options !== 'object' || Array.isArray(options) || options === null) { throw new Error('options\u7c7b\u578b\u9700\u4e3a\u975enull\u5bf9\u8c61'); }
        options.method = options.method?.toUpperCase() || 'GET';
        if (['GET', 'HEAD'].includes(options.method)) {
            delete options.body;
            delete options.data;
            delete options.postType;
        }
        let {headers, timeout, ...restOpts} = options;
        const optObj = {
            headers: (typeof headers === 'object' && !Array.isArray(headers) && headers) ? headers : KParams.headers,
            timeout: parseInt(timeout, 10) > 0 ? parseInt(timeout, 10) : KParams.timeout,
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
        init,
        home,
        homeVod,
        category,
        search,
        detail,
        play,
        proxy: null
    };
}