// 搜索验证 -> drpy_ocr自动过搜索验证失败
var rule={
    title:'\u9a9a\u706b\u7535\u5f71',
    // host:'https://shdy3.com',
    host:'http://shapp.us',
    hostJs:'print(HOST);let html=request(HOST,{headers:{"User-Agent":PC_UA}});let src=jsp.pdfh(html,"a:eq(2)&&href");print(src);HOST=src',
    // url:'/list/fyclass-fypage.html',
    url:'/list/fyfilter-fypage.html',
    filterable:1,//是否启用分类筛选,
    filter_url:'{{fl.cateId}}',
    filter: {
        "1":[{"key":"cateId","name":"\u7c7b\u578b","value":[{"v":"1","n":"\u5168\u90e8"},{"v":"6","n":"\u559c\u5267"},{"v":"7","n":"\u7231\u60c5"},{"v":"8","n":"\u6050\u6016"},{"v":"9","n":"\u52a8\u4f5c"},{"v":"10","n":"\u79d1\u5e7b"},{"v":"11","n":"\u6218\u4e89"},{"v":"12","n":"\u72af\u7f6a"},{"v":"13","n":"\u52a8\u753b"},{"v":"14","n":"\u5947\u5e7b"},{"v":"15","n":"\u5267\u60c5"},{"v":"16","n":"\u5192\u9669"},{"v":"17","n":"\u60ac\u7591"},{"v":"18","n":"\u60ca\u609a"},{"v":"19","n":"\u5176\u5b83"}]}],
        "2":[{"key":"cateId","name":"\u7c7b\u578b","value":[{"v":"2","n":"\u5168\u90e8"},{"v":"20","n":"\u5927\u9646"},{"v":"21","n":"TVB"},{"v":"22","n":"\u97e9\u5267"},{"v":"23","n":"\u7f8e\u5267"},{"v":"24","n":"\u65e5\u5267"},{"v":"25","n":"\u82f1\u5267"},{"v":"26","n":"\u53f0\u5267"},{"v":"27","n":"\u5176\u5b83"}]}],
        "4":[{"key":"cateId","name":"\u7c7b\u578b","value":[{"v":"4","n":"\u5168\u90e8"},{"v":"38","n":"\u641e\u7b11"},{"v":"39","n":"\u604b\u7231"},{"v":"40","n":"\u70ed\u8840"},{"v":"41","n":"\u683c\u6597"},{"v":"42","n":"\u7f8e\u5c11\u5973"},{"v":"43","n":"\u9b54\u6cd5"},{"v":"44","n":"\u673a\u6218"},{"v":"45","n":"\u6821\u56ed"},{"v":"46","n":"\u4eb2\u5b50"},{"v":"47","n":"\u7ae5\u8bdd"},{"v":"48","n":"\u5192\u9669"},{"v":"49","n":"\u771f\u4eba"},{"v":"50","n":"LOLI"},{"v":"51","n":"\u5176\u5b83"}]}],
        // "28":[{"key":"cateId","name":"\u7efc\u827a","value":[{"v":"28","n":"\u8131\u53e3\u79c0"},{"v":"29","n":"\u771f\u4eba\u79c0"},{"v":"30","n":"\u9009\u79c0"},{"v":"31","n":"\u7f8e\u98df"},{"v":"32","n":"\u65c5\u6e38"},{"v":"33","n":"\u6c7d\u8f66"},{"v":"34","n":"\u8bbf\u8c08"},{"v":"35","n":"\u7eaa\u5b9e"},{"v":"36","n":"\u641e\u7b11"},{"v":"37","n":"\u5176\u5b83"}]}]
    },
    filter_def:{
        1:{cateId:'1'},
        2:{cateId:'2'},
        4:{cateId:'4'}
        // 28:{cateId:'28'}
    },
    searchUrl:'/search.php?page=fypage&searchword=**&searchtype=',
    searchable:2,
    quickSearch:0,
    headers:{'User-Agent':'MOBILE_UA', },
    timeout:5000,//网站的全局请求超时,默认是3000毫秒
    class_name:'\u7535\u5f71&\u7535\u89c6\u5267&\u52a8\u6f2b',
    class_url:'1&2&4',
    play_parse:true,
    lazy:`js:
        pdfh = jsp.pdfh;pdfa = jsp.pdfa;pd = jsp.pd;
        var html = pd(request(input), 'iframe&&src');
        var apiurl = '';
        if (/api\\.hhplayer/.test(html)) {
            apiurl = 'https://api.hhplayer.com/api.php';
        } else if (/hkjx\\.hhplayer/.test(html)) {
            apiurl = 'https://hkjx.hhplayer.com/api.php';
        } else if (/hhjx\\.hhplayer/.test(html)) {
            apiurl = 'https://hhjx.hhplayer.com/api.php';
        } else if (/play\\.hhplayer/.test(html)) {
            apiurl = 'https://play.hhplayer.com/hhjx/api.php';
        }
        var url = '';
        var t = '';
        var key = '';
        eval(pdfh(request(html), 'body&&script,0&&Html').split('var act')[0].replaceAll('var ', ''));
        var purl = JSON.parse(request(apiurl, {
            headers: {
                'User-Agent': MOBILE_UA,
                'referer': html
            },
            body: 'url=' + url + '&t=' + t + '&key=' + key + '&act=0&play=1',
            method: 'POST'
        })).url;
        if (/obj\\/tos/.test(purl)) {
            input = {
                jx: 0,
                url: purl,
                parse: 0
            }
        } else {
            input = {
                jx: 0,
                url: /http/.test(purl) ? purl: 'https://api.hhplayer.com' + purl,
                parse: 0
            }
        }
    `,
    推荐:'.v_list,0&&li;*;*;*;*',
    一级:'.v_list li;a&&title;.lazyload&&data-original;.v_note&&Text;a&&href',
    二级:{
        "title":"h1&&Text;",
        "img":".m_background&&style",
        "desc":";;;.v_info_box&&p&&Text",
        "content":".p_txt.show_part&&Text",
        "tabs":".from_list&&li",
        "lists":"#play_link&&li:eq(#id)&&a"
    },
    搜索:'*',
}
