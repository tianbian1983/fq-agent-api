// 地址发布页 https://subaibai.vip/
// 搜索数字验证
var rule = {
    title:'\u7d20\u767d\u767d',
    // host:'https://www.subaibaiys.com',
    host:'https://subaibai.vip',
    hostJs:'print(HOST);let html=request(HOST,{headers:{"User-Agent":PC_UA}});let src = jsp.pdfh(html,".go:eq(0)&&a&&href");print(src);HOST=src',//网页域名根动态抓取js代码。通过HOST=赋值
    // url:'/fyclass/page/fypage',
    url:'/fyclassfyfilter',
    filterable:1,//是否启用分类筛选,
    filter_url:'{{fl.area}}{{fl.year}}{{fl.class}}{{fl.cateId}}/page/fypage',
    filter:{
        "movie_bt":[{"key":"cateId","name":"\u5206\u7c7b","value":[{"n":"\u5168\u90e8","v":""},{"v":"/movie_bt_series/dongmanju","n":"\u52a8\u6f2b\u5267"},{"v":"/movie_bt_series/dongmandy","n":"\u52a8\u6f2b\u7535\u5f71"},{"v":"/movie_bt_series/yindudy","n":"\u5370\u5ea6\u7535\u5f71"},{"v":"/movie_bt_series/guochanju","n":"\u56fd\u4ea7\u5267"},{"v":"/movie_bt_series/guochandy","n":"\u56fd\u4ea7\u7535\u5f71"},{"v":"/movie_bt_series/riju","n":"\u65e5\u5267"},{"v":"/movie_bt_series/rihandy","n":"\u65e5\u97e9\u7535\u5f71"},{"v":"/movie_bt_series/oumeiju","n":"\u6b27\u7f8e\u5267"},{"v":"/movie_bt_series/oumeidy","n":"\u6b27\u7f8e\u7535\u5f71"},{"v":"/movie_bt_series/taiju","n":"\u6cf0\u5267"},{"v":"/movie_bt_series/thaidy","n":"\u6cf0\u56fd\u7535\u5f71"},{"v":"/movie_bt_series/gangju","n":"\u6e2f\u53f0\u5267"},{"v":"/movie_bt_series/gangtaidy","n":"\u6e2f\u53f0\u7535\u5f71"},{"v":"/movie_bt_series/documentary","n":"\u7eaa\u5f55\u7247"},{"v":"/movie_bt_series/zongyi","n":"\u7efc\u827a"},{"v":"/movie_bt_series/hanju","n":"\u97e9\u5267"},{"v":"/movie_bt_series/xianggangdy","n":"\u9999\u6e2f\u7ecf\u5178\u7535\u5f71"}]},{"key":"class","name":"\u7c7b\u578b","value":[{"n":"\u5168\u90e8","v":""},{"v":"/movie_bt_tags/pop-popular","n":"POP\u6d41\u884c"},{"v":"/movie_bt_tags/biography","n":"\u4f20\u8bb0"},{"v":"/movie_bt_tags/child","n":"\u513f\u7ae5"},{"v":"/movie_bt_tags/adventure","n":"\u5192\u9669"},{"v":"/movie_bt_tags/plot","n":"\u5267\u60c5"},{"v":"/movie_bt_tags/action","n":"\u52a8\u4f5c"},{"v":"/movie_bt_tags/anime","n":"\u52a8\u6f2b"},{"v":"/movie_bt_tags/animation","n":"\u52a8\u753b"},{"v":"/movie_bt_tags/history","n":"\u5386\u53f2"},{"v":"/movie_bt_tags/costume","n":"\u53e4\u88c5"},{"v":"/movie_bt_tags/antiquity","n":"\u53e4\u98ce"},{"v":"/movie_bt_tags/homosexual","n":"\u540c\u6027"},{"v":"/movie_bt_tags/comedy","n":"\u559c\u5267"},{"v":"/movie_bt_tags/fantasy","n":"\u5947\u5e7b"},{"v":"/movie_bt_tags/family","n":"\u5bb6\u5ead"},{"v":"/movie_bt_tags/terror","n":"\u6050\u6016"},{"v":"/movie_bt_tags/suspense","n":"\u60ac\u7591"},{"v":"/movie_bt_tags/erotic","n":"\u60c5\u8272"},{"v":"/movie_bt_tags/thriller","n":"\u60ca\u609a"},{"v":"/movie_bt_tags/drama","n":"\u620f\u66f2"},{"v":"/movie_bt_tags/war","n":"\u6218\u4e89"},{"v":"/movie_bt_tags/latin","n":"\u62c9\u4e01"},{"v":"/movie_bt_tags/funny","n":"\u641e\u7b11"},{"v":"/movie_bt_tags/campus","n":"\u6821\u56ed"},{"v":"/movie_bt_tags/song-and-dance","n":"\u6b4c\u821e"},{"v":"/movie_bt_tags/martial-arts","n":"\u6b66\u4fa0"},{"v":"/movie_bt_tags/disaster","n":"\u707e\u96be"},{"v":"/movie_bt_tags/love","n":"\u7231\u60c5"},{"v":"/movie_bt_tags/crime","n":"\u72af\u7f6a"},{"v":"/movie_bt_tags/fancy","n":"\u7384\u5e7b"},{"v":"/movie_bt_tags/reality-show","n":"\u771f\u4eba\u79c0"},{"v":"/movie_bt_tags/short-film","n":"\u77ed\u7247"},{"v":"/movie_bt_tags/kehuan","n":"\u79d1\u5e7b"},{"v":"/movie_bt_tags/documentary","n":"\u7eaa\u5f55\u7247"},{"v":"/movie_bt_tags/talkshow","n":"\u8131\u53e3\u79c0"},{"v":"/movie_bt_tags/stageart","n":"\u821e\u53f0\u827a\u672f"},{"v":"/movie_bt_tags/west","n":"\u897f\u90e8"},{"v":"/movie_bt_tags/sport","n":"\u8fd0\u52a8"},{"v":"/movie_bt_tags/youth","n":"\u9752\u6625"},{"v":"/movie_bt_tags/music","n":"\u97f3\u4e50"},{"v":"/movie_bt_tags/ghost","n":"\u9b3c\u602a"},{"v":"/movie_bt_tags/black-film","n":"\u9ed1\u8272\u7535\u5f71"}]},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"v":"/movie_bt_cat/bhutan","n":"\u4e0d\u4e39"},{"v":"/movie_bt_cat/china","n":"\u4e2d\u56fd"},{"v":"/movie_bt_cat/china-taiwan","n":"\u4e2d\u56fd\u53f0\u6e7e"},{"v":"/movie_bt_cat/china-mainland","n":"\u4e2d\u56fd\u5927\u9646"},{"v":"/movie_bt_cat/china-hongkong","n":"\u4e2d\u56fd\u9999\u6e2f"},{"v":"/movie_bt_cat/denmark","n":"\u4e39\u9ea6"},{"v":"/movie_bt_cat/ukraine","n":"\u4e4c\u514b\u5170"},{"v":"/movie_bt_cat/uruguay","n":"\u4e4c\u62c9\u572d"},{"v":"/movie_bt_cat/israel","n":"\u4ee5\u8272\u5217"},{"v":"/movie_bt_cat/iraq","n":"\u4f0a\u62c9\u514b"},{"v":"/movie_bt_cat/iran","n":"\u4f0a\u6717"},{"v":"/movie_bt_cat/russia","n":"\u4fc4\u7f57\u65af"},{"v":"/movie_bt_cat/bulgaria","n":"\u4fdd\u52a0\u5229\u4e9a"},{"v":"/movie_bt_cat/croatia","n":"\u514b\u7f57\u5730\u4e9a"},{"v":"/movie_bt_cat/iceland","n":"\u51b0\u5c9b"},{"v":"/movie_bt_cat/canada","n":"\u52a0\u62ff\u5927"},{"v":"/movie_bt_cat/hungary","n":"\u5308\u7259\u5229"},{"v":"/movie_bt_cat/south-africa","n":"\u5357\u975e"},{"v":"/movie_bt_cat/botswana","n":"\u535a\u8328\u74e6\u7eb3"},{"v":"/movie_bt_cat/qatar","n":"\u5361\u5854\u5c14"},{"v":"/movie_bt_cat/luxembourg","n":"\u5362\u68ee\u5821"},{"v":"/movie_bt_cat/india","n":"\u5370\u5ea6"},{"v":"/movie_bt_cat/indonesia","n":"\u5370\u5ea6\u5c3c\u897f\u4e9a"},{"v":"/movie_bt_cat/kazakhstan","n":"\u54c8\u8428\u514b\u65af\u5766"},{"v":"/movie_bt_cat/colombia","n":"\u54e5\u4f26\u6bd4\u4e9a"},{"v":"/movie_bt_cat/turkey","n":"\u571f\u8033\u5176"},{"v":"/movie_bt_cat/serbia","n":"\u585e\u5c14\u7ef4\u4e9a"},{"v":"/movie_bt_cat/cyprus","n":"\u585e\u6d66\u8def\u65af"},{"v":"/movie_bt_cat/mexico","n":"\u58a8\u897f\u54e5"},{"v":"/movie_bt_cat/dominica","n":"\u591a\u7c73\u5c3c\u52a0"},{"v":"/movie_bt_cat/austria","n":"\u5965\u5730\u5229"},{"v":"/movie_bt_cat/venezuela","n":"\u59d4\u5185\u745e\u62c9"},{"v":"/movie_bt_cat/nigeria","n":"\u5c3c\u65e5\u5229\u4e9a"},{"v":"/movie_bt_cat/\u5df4\u57fa\u65af\u5766","n":"\u5df4\u57fa\u65af\u5766"},{"v":"/movie_bt_cat/paraguay","n":"\u5df4\u62c9\u572d"},{"v":"/movie_bt_cat/brazil","n":"\u5df4\u897f"},{"v":"/movie_bt_cat/greece","n":"\u5e0c\u814a"},{"v":"/movie_bt_cat/germany","n":"\u5fb7\u56fd"},{"v":"/movie_bt_cat/italy","n":"\u610f\u5927\u5229"},{"v":"/movie_bt_cat/latvia","n":"\u62c9\u8131\u7ef4\u4e9a"},{"v":"/movie_bt_cat/norway","n":"\u632a\u5a01"},{"v":"/movie_bt_cat/chech","n":"\u6377\u514b"},{"v":"/movie_bt_cat/\u6469\u6d1b\u54e5","n":"\u6469\u6d1b\u54e5"},{"v":"/movie_bt_cat/\u65af\u6d1b\u4f10\u514b","n":"\u65af\u6d1b\u4f10\u514b"},{"v":"/movie_bt_cat/slovenia","n":"\u65af\u6d1b\u6587\u5c3c\u4e9a"},{"v":"/movie_bt_cat/singapore","n":"\u65b0\u52a0\u5761"},{"v":"/movie_bt_cat/zealand","n":"\u65b0\u897f\u5170"},{"v":"/movie_bt_cat/japan","n":"\u65e5\u672c"},{"v":"/movie_bt_cat/chile","n":"\u667a\u5229"},{"v":"/movie_bt_cat/north-korea","n":"\u671d\u9c9c"},{"v":"/movie_bt_cat/cambodia","n":"\u67ec\u57d4\u5be8"},{"v":"/movie_bt_cat/georgia","n":"\u683c\u9c81\u5409\u4e9a"},{"v":"/movie_bt_cat/belgium","n":"\u6bd4\u5229\u65f6"},{"v":"/movie_bt_cat/saudi-arabia","n":"\u6c99\u7279\u963f\u62c9\u4f2f"},{"v":"/movie_bt_cat/france","n":"\u6cd5\u56fd"},{"v":"/movie_bt_cat/poland","n":"\u6ce2\u5170"},{"v":"/movie_bt_cat/puertorco","n":"\u6ce2\u591a\u9ece\u5404"},{"v":"/movie_bt_cat/bohei","n":"\u6ce2\u9ed1"},{"v":"/movie_bt_cat/thailand","n":"\u6cf0\u56fd"},{"v":"/movie_bt_cat/australia","n":"\u6fb3\u5927\u5229\u4e9a"},{"v":"/movie_bt_cat/ireland","n":"\u7231\u5c14\u5170"},{"v":"/movie_bt_cat/estonia","n":"\u7231\u6c99\u5c3c\u4e9a"},{"v":"/movie_bt_cat/sweden","n":"\u745e\u5178"},{"v":"/movie_bt_cat/switzerland","n":"\u745e\u58eb"},{"v":"/movie_bt_cat/belarus","n":"\u767d\u4fc4\u7f57\u65af"},{"v":"/movie_bt_cat/peru","n":"\u79d8\u9c81"},{"v":"/movie_bt_cat/tunisia","n":"\u7a81\u5c3c\u65af"},{"v":"/movie_bt_cat/lithuania","n":"\u7acb\u9676\u5b9b"},{"v":"/movie_bt_cat/romania","n":"\u7f57\u9a6c\u5c3c\u4e9a"},{"v":"/movie_bt_cat/america","n":"\u7f8e\u56fd"},{"v":"/movie_bt_cat/finland","n":"\u82ac\u5170"},{"v":"/movie_bt_cat/sovietunion","n":"\u82cf\u8054"},{"v":"/movie_bt_cat/england","n":"\u82f1\u56fd"},{"v":"/movie_bt_cat/netherlands","n":"\u8377\u5170"},{"v":"/movie_bt_cat/philippines","n":"\u83f2\u5f8b\u5bbe"},{"v":"/movie_bt_cat/\u8461\u8404\u7259","n":"\u8461\u8404\u7259"},{"v":"/movie_bt_cat/west-germany","n":"\u897f\u5fb7"},{"v":"/movie_bt_cat/spain","n":"\u897f\u73ed\u7259"},{"v":"/movie_bt_cat/vietnam","n":"\u8d8a\u5357"},{"v":"/movie_bt_cat/argentina","n":"\u963f\u6839\u5ef7"},{"v":"/movie_bt_cat/korea","n":"\u97e9\u56fd"},{"v":"/movie_bt_cat/malaysia","n":"\u9a6c\u6765\u897f\u4e9a"},{"v":"/movie_bt_cat/\u9a6c\u8033\u4ed6","n":"\u9a6c\u8033\u4ed6"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"v":"/year/2024","n":"2024"},{"v":"/year/2023","n":"2023"},{"v":"/year/2022","n":"2022"},{"v":"/year/2021","n":"2021"},{"v":"/year/2020","n":"2020"},{"v":"/year/2019","n":"2019"},{"v":"/year/2018","n":"2018"},{"v":"/year/2017","n":"2017"},{"v":"/year/2016","n":"2016"},{"v":"/year/2015","n":"2015"},{"v":"/year/2014","n":"2014"},{"v":"/year/2013","n":"2013"},{"v":"/year/2012","n":"2012"},{"v":"/year/2011","n":"2011"},{"v":"/year/2010","n":"2010"},{"v":"/year/2009","n":"2009"},{"v":"/year/2008","n":"2008"},{"v":"/year/2007","n":"2007"},{"v":"/year/2006","n":"2006"},{"v":"/year/2005","n":"2005"},{"v":"/year/2004","n":"2004"},{"v":"/year/2003","n":"2003"},{"v":"/year/2002","n":"2002"},{"v":"/year/2001","n":"2001"},{"v":"/year/2000","n":"2000"},{"v":"/year/1999","n":"1999"},{"v":"/year/1998","n":"1998"},{"v":"/year/1997","n":"1997"},{"v":"/year/1996","n":"1996"},{"v":"/year/1995","n":"1995"},{"v":"/year/1994","n":"1994"},{"v":"/year/1993","n":"1993"},{"v":"/year/1992","n":"1992"},{"v":"/year/1991","n":"1991"},{"v":"/year/1990","n":"1990"},{"v":"/year/1989","n":"1989"},{"v":"/year/1988","n":"1988"},{"v":"/year/1987","n":"1987"},{"v":"/year/1986","n":"1986"},{"v":"/year/1985","n":"1985"},{"v":"/year/1984","n":"1984"},{"v":"/year/1983","n":"1983"},{"v":"/year/1982","n":"1982"},{"v":"/year/1981","n":"1981"},{"v":"/year/1980","n":"1980"},{"v":"/year/1979","n":"1979"},{"v":"/year/1978","n":"1978"},{"v":"/year/1977","n":"1977"},{"v":"/year/1976","n":"1976"},{"v":"/year/1975","n":"1975"},{"v":"/year/1974","n":"1974"},{"v":"/year/1973","n":"1973"},{"v":"/year/1972","n":"1972"},{"v":"/year/1971","n":"1971"},{"v":"/year/1970","n":"1970"},{"v":"/year/1969","n":"1969"},{"v":"/year/1968","n":"1968"},{"v":"/year/1967","n":"1967"},{"v":"/year/1966","n":"1966"},{"v":"/year/1965","n":"1965"},{"v":"/year/1964","n":"1964"},{"v":"/year/1963","n":"1963"},{"v":"/year/1962","n":"1962"},{"v":"/year/1960","n":"1960"},{"v":"/year/1959","n":"1959"},{"v":"/year/1954","n":"1954"},{"v":"/year/1952","n":"1952"},{"v":"/year/1950","n":"1950"},{"v":"/year/1949","n":"1949"},{"v":"/year/1948","n":"1948"},{"v":"/year/1940","n":"1940"},{"v":"/year/1939","n":"1939"},{"v":"/year/1925","n":"1925"}]}]
    },
    // searchUrl:'/search?q=**',
    searchUrl:'/page/fypage?s=**',
    searchable:2,//是否启用全局搜索,
    quickSearch:0,//是否启用快速搜索,
    headers:{
        'User-Agent':'UC_UA',
    },
    // class_parse:'.navlist&&li;a&&Text;a&&href;.*/(\\w+)',
    class_name:'\u5f71\u89c6\u7b5b\u9009&\u7535\u5f71&\u7535\u89c6\u5267&\u70ed\u95e8\u7535\u5f71&\u9ad8\u5206\u7535\u5f71&\u52a8\u6f2b\u7535\u5f71&\u9999\u6e2f\u7ecf\u5178\u7535\u5f71&\u56fd\u4ea7\u5267&\u6b27\u7f8e\u5267&\u97e9\u5267&\u52a8\u6f2b\u5267&\u6f2b\u5a01\u5b87\u5b99\u7535\u5f71\u7cfb\u5217&\u901f\u5ea6\u4e0e\u6fc0\u60c5\u7535\u5f71\u7cfb\u5217&007\u7cfb\u5217(25\u90e8\u6b63\u4f20+2\u90e8\u5916\u4f20)',//静态分类名称拼接
    class_url:'movie_bt&new-movie&tv-drama&hot-month&high-movie&cartoon-movie&hongkong-movie&domestic-drama&american-drama&korean-drama&anime-drama&marvel-movies&fastfurious&zero-zero-seven',//静态分类标识拼接
    play_parse:true,
    // lazy:'',
    lazy:`js:
        pdfh = jsp.pdfh;
        var html = request(input);
        var ohtml = pdfh(html, '.videoplay&&Html');
        var url = pdfh(ohtml, "body&&iframe&&src");
        if (/Cloud/.test(url)) {
            var ifrwy = request(url);
            let code = ifrwy.match(/var url = '(.*?)'/)[1].split('').reverse().join('');
            let temp = '';
            for (let i = 0x0; i < code.length; i = i + 0x2) {
                temp += String.fromCharCode(parseInt(code[i] + code[i + 0x1], 0x10))
            }
            input = {
                jx: 0,
                url: temp.substring(0x0, (temp.length - 0x7) / 0x2) + temp.substring((temp.length - 0x7) / 0x2 + 0x7),
                parse: 0
            }
        } else if (/decrypted/.test(ohtml)) {
            var phtml = pdfh(ohtml, "body&&script:not([src])&&Html");
            eval(getCryptoJS());
            var scrpt = phtml.match(/var.*?\\)\\);/g)[0];
            var data = [];
            eval(scrpt.replace(/md5/g, 'CryptoJS').replace('eval', 'data = '));
            input = {
                jx: 0,
                url: data.match(/url:.*?[\\'\\"](.*?)[\\'\\"]/)[1],
                parse: 0
            }
        } else {
            input
        }
	`,
    limit:6,
    \u63a8\u8350:'.leibox&&li;*;*;*;*',
    // double:true, // \u63a8\u8350\u5185\u5bb9\u662f\u5426\u53cc\u5c42\u5b9a\u4f4d
    \u4e00\u7ea7:'.mrb&&li;img&&alt;img&&data-original;.jidi&&Text;a&&href',
    \u4e8c\u7ea7:{
        "title":"h1&&Text;.moviedteail_list&&li:eq(0)&&Text",
        "img":".dyimg&&img&&src",
        "desc":".moviedteail_list&&li:eq(-1)&&Text;;;.moviedteail_list&&li:eq(7)&&Text;.moviedteail_list&&li:eq(5)&&Text",
        "content":".yp_context&&p&&Text",
        "tabs":".mi_paly_box .ypxingq_t",
        "lists":".paly_list_btn:eq(#id) a"
    },
    \u641c\u7d22:'.search_list&&li;*;*;*;*',
}