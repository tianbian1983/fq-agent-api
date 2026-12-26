var rule = {
    title:'\u70ed\u64ad\u5e93',
    host:'https://www.reboku.cc',
    url:'/s/fyfilter.html',
    filterable:1,//是否启用分类筛选,
    filter_url:'{{fl.cateId}}-{{fl.area}}-{{fl.by or "time"}}-{{fl.class}}-{{fl.lang}}-{{fl.letter}}---fypage---{{fl.year}}',
    filter: {
        "dy":[{"key":"cateId","name":"\u5206\u7c7b","value":[{"n":"\u5168\u90e8","v":"dy"},{"n":"\u52a8\u4f5c","v":"dzp"},{"n":"\u559c\u5267","v":"xjp"},{"n":"\u7231\u60c5","v":"aqp"},{"n":"\u79d1\u5e7b","v":"khp"},{"n":"\u6050\u6016","v":"kbp"},{"n":"\u5267\u60c5","v":"jqp"},{"n":"\u6218\u4e89","v":"zzp"},{"n":"\u707e\u96be","v":"zlp"},{"n":"\u5192\u9669","v":"mxp"},{"n":"\u5947\u5e7b","v":"qhp"},{"n":"\u60ac\u7591","v":"xyp"},{"n":"\u60ca\u609a","v":"jsp"},{"n":"\u72af\u7f6a","v":"fzp"},{"n":"\u52a8\u753b","v":"dhp"},{"n":"\u5176\u4ed6","v":"qita"}]},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u4e2d\u56fd\u5927\u9646","v":"\u4e2d\u56fd\u5927\u9646"},{"n":"\u4e2d\u56fd\u9999\u6e2f","v":"\u4e2d\u56fd\u9999\u6e2f"},{"n":"\u4e2d\u56fd\u53f0\u6e7e","v":"\u4e2d\u56fd\u53f0\u6e7e"},{"n":"\u7f8e\u56fd","v":"\u7f8e\u56fd"},{"n":"\u6cd5\u56fd","v":"\u6cd5\u56fd"},{"n":"\u82f1\u56fd","v":"\u82f1\u56fd"},{"n":"\u65e5\u672c","v":"\u65e5\u672c"},{"n":"\u97e9\u56fd","v":"\u97e9\u56fd"},{"n":"\u5fb7\u56fd","v":"\u5fb7\u56fd"},{"n":"\u6cf0\u56fd","v":"\u6cf0\u56fd"},{"n":"\u5370\u5ea6","v":"\u5370\u5ea6"},{"n":"\u610f\u5927\u5229","v":"\u610f\u5927\u5229"},{"n":"\u897f\u73ed\u7259","v":"\u897f\u73ed\u7259"},{"n":"\u52a0\u62ff\u5927","v":"\u52a0\u62ff\u5927"},{"n":"\u5176\u4ed6","v":"\u5176\u4ed6"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"2024"},{"n":"2023","v":"2023"},{"n":"2022","v":"2022"},{"n":"2021","v":"2021"},{"n":"2020","v":"2020"},{"n":"2019","v":"2019"},{"n":"2018","v":"2018"},{"n":"2017","v":"2017"},{"n":"2016","v":"2016"},{"n":"2015","v":"2015"},{"n":"2014","v":"2014"}]},{"key":"lang","name":"\u8bed\u8a00","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u56fd\u8bed","v":"\u56fd\u8bed"},{"n":"\u82f1\u8bed","v":"\u82f1\u8bed"},{"n":"\u7ca4\u8bed","v":"\u7ca4\u8bed"},{"n":"\u95fd\u5357\u8bed","v":"\u95fd\u5357\u8bed"},{"n":"\u97e9\u8bed","v":"\u97e9\u8bed"},{"n":" \u65e5\u8bed","v":"\u65e5\u8bed"},{"n":"\u6cd5\u8bed","v":"\u6cd5\u8bed"},{"n":"\u5fb7\u8bed","v":"\u5fb7\u8bed"},{"n":"\u5176\u5b83","v":"\u5176\u5b83"}]},{"key":"letter","name":"\u5b57\u6bcd","value":[{"n":"\u5168\u90e8","v":""},{"n":"A","v":"A"},{"n":"B","v":"B"},{"n":"C","v":"C"},{"n":"D","v":"D"},{"n":"E","v":"E"},{"n":"F","v":"F"},{"n":"G","v":"G"},{"n":"H","v":"H"},{"n":"I","v":"I"},{"n":"J","v":"J"},{"n":"K","v":"K"},{"n":"L","v":"L"},{"n":"M","v":"M"},{"n":"N","v":"N"},{"n":"O","v":"O"},{"n":"P","v":"P"},{"n":"Q","v":"Q"},{"n":"R","v":"R"},{"n":"S","v":"S"},{"n":"T","v":"T"},{"n":"U","v":"U"},{"n":"V","v":"V"},{"n":"W","v":"W"},{"n":"X","v":"X"},{"n":"Y","v":"Y"},{"n":"Z","v":"Z"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u65f6\u95f4","v":"time"},{"n":"\u4eba\u6c14","v":"hits"},{"n":"\u8bc4\u5206","v":"score"}]}],
        "tv":[{"key":"cateId","name":"\u5206\u7c7b","value":[{"n":"\u5168\u90e8","v":"tv"},{"n":"\u56fd\u4ea7\u5267","v":"gcj"},{"n":"\u6e2f\u5267","v":"xgj"},{"n":"\u53f0\u5267","v":"gtj"},{"n":"\u97e9\u5267","v":"rhj"},{"n":"\u65e5\u5267","v":"rbj"},{"n":"\u7f8e\u5267","v":"omj"},{"n":"\u5176\u4ed6\u5267","v":"qitaju"}]},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u4e2d\u56fd\u5927\u9646","v":"\u4e2d\u56fd\u5927\u9646"},{"n":"\u4e2d\u56fd\u9999\u6e2f","v":"\u4e2d\u56fd\u9999\u6e2f"},{"n":"\u4e2d\u56fd\u53f0\u6e7e","v":"\u4e2d\u56fd\u53f0\u6e7e"},{"n":"\u65e5\u672c","v":"\u65e5\u672c"},{"n":"\u97e9\u56fd","v":"\u97e9\u56fd"},{"n":"\u7f8e\u56fd","v":"\u7f8e\u56fd"},{"n":"\u5176\u4ed6","v":"\u5176\u4ed6"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"2024"},{"n":"2023","v":"2023"},{"n":"2022","v":"2022"},{"n":"2021","v":"2021"},{"n":"2020","v":"2020"},{"n":"2019","v":"2019"},{"n":"2018","v":"2018"},{"n":"2017","v":"2017"},{"n":"2016","v":"2016"},{"n":"2015","v":"2015"},{"n":"2014","v":"2014"}]},{"key":"lang","name":"\u8bed\u8a00","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u56fd\u8bed","v":"\u56fd\u8bed"},{"n":"\u82f1\u8bed","v":"\u82f1\u8bed"},{"n":"\u7ca4\u8bed","v":"\u7ca4\u8bed"},{"n":"\u95fd\u5357\u8bed","v":"\u95fd\u5357\u8bed"},{"n":"\u97e9\u8bed","v":"\u97e9\u8bed"},{"n":"\u65e5\u8bed","v":"\u65e5\u8bed"},{"n":"\u5176\u5b83","v":"\u5176\u5b83"}]},{"key":"letter","name":"\u5b57\u6bcd","value":[{"n":"\u5168\u90e8","v":""},{"n":"A","v":"A"},{"n":"B","v":"B"},{"n":"C","v":"C"},{"n":"D","v":"D"},{"n":"E","v":"E"},{"n":"F","v":"F"},{"n":"G","v":"G"},{"n":"H","v":"H"},{"n":"I","v":"I"},{"n":"J","v":"J"},{"n":"K","v":"K"},{"n":"L","v":"L"},{"n":"M","v":"M"},{"n":"N","v":"N"},{"n":"O","v":"O"},{"n":"P","v":"P"},{"n":"Q","v":"Q"},{"n":"R","v":"R"},{"n":"S","v":"S"},{"n":"T","v":"T"},{"n":"U","v":"U"},{"n":"V","v":"V"},{"n":"W","v":"W"},{"n":"X","v":"X"},{"n":"Y","v":"Y"},{"n":"Z","v":"Z"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u65f6\u95f4","v":"time"},{"n":"\u4eba\u6c14","v":"hits"},{"n":"\u8bc4\u5206","v":"score"}]}],
        "dm":[{"key":"cateId","name":"\u5206\u7c7b","value":[{"n":"\u5168\u90e8","v":"dm"},{"n":"\u56fd\u6f2b","v":"gm"},{"n":"\u65e5\u6f2b","v":"rm"},{"n":"\u5176\u4ed6","v":"qtdm"}]},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u56fd\u4ea7","v":"\u56fd\u4ea7"},{"n":"\u65e5\u672c","v":"\u65e5\u672c"},{"n":"\u6b27\u7f8e","v":"\u6b27\u7f8e"},{"n":"\u5176\u4ed6","v":"\u5176\u4ed6"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"2024"},{"n":"2023","v":"2023"},{"n":"2022","v":"2022"},{"n":"2021","v":"2021"},{"n":"2020","v":"2020"},{"n":"2019","v":"2019"},{"n":"2018","v":"2018"},{"n":"2017","v":"2017"},{"n":"2016","v":"2016"},{"n":"2015","v":"2015"},{"n":"2014","v":"2014"}]},{"key":"lang","name":"\u8bed\u8a00","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u56fd\u8bed","v":"\u56fd\u8bed"},{"n":"\u82f1\u8bed","v":"\u82f1\u8bed"},{"n":"\u7ca4\u8bed","v":"\u7ca4\u8bed"},{"n":"\u95fd\u5357\u8bed","v":"\u95fd\u5357\u8bed"},{"n":"\u97e9\u8bed","v":"\u97e9\u8bed"},{"n":"\u65e5\u8bed","v":"\u65e5\u8bed"},{"n":"\u5176\u5b83","v":"\u5176\u5b83"}]},{"key":"letter","name":"\u5b57\u6bcd","value":[{"n":"\u5168\u90e8","v":""},{"n":"A","v":"A"},{"n":"B","v":"B"},{"n":"C","v":"C"},{"n":"D","v":"D"},{"n":"E","v":"E"},{"n":"F","v":"F"},{"n":"G","v":"G"},{"n":"H","v":"H"},{"n":"I","v":"I"},{"n":"J","v":"J"},{"n":"K","v":"K"},{"n":"L","v":"L"},{"n":"M","v":"M"},{"n":"N","v":"N"},{"n":"O","v":"O"},{"n":"P","v":"P"},{"n":"Q","v":"Q"},{"n":"R","v":"R"},{"n":"S","v":"S"},{"n":"T","v":"T"},{"n":"U","v":"U"},{"n":"V","v":"V"},{"n":"W","v":"W"},{"n":"X","v":"X"},{"n":"Y","v":"Y"},{"n":"Z","v":"Z"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u65f6\u95f4","v":"time"},{"n":"\u4eba\u6c14","v":"hits"},{"n":"\u8bc4\u5206","v":"score"}]}]
    },
    filter_def:{
        dy:{cateId:'dy'},
        tv:{cateId:'tv'},
        dm:{cateId:'dm'}
    },
    searchable:2,//是否启用全局搜索,
    quickSearch:0,//是否启用快速搜索,
    headers:{
        'User-Agent':'PC_UA'
    },
    timeout:5000,
    class_parse:'.nav&&li:gt(0):lt(4);a&&Text;a&&href;.*/(.*).html',
    play_parse:true,
    lazy:`js:
        var html = JSON.parse(request(input).match(/r player_.*?=(.*?)</)[1]);
        var url = html.url;
        if (html.encrypt == '1') {
            url = unescape(url)
        } else if (html.encrypt == '2') {
            url = unescape(base64Decode(url))
        }
        if (/m3u8|mp4/.test(url)) {
            input = url
        } else {
            input
        }
    `,
    limit:6,
    推荐:'.foucebox&&.showDiv;h3&&Text;*;p&&Text;*',
    一级:'.content-list&&li;a&&title;img&&src;.bottom2&&Text;a&&href',
    二级:{
        "title":"h1--span&&Text;.main-ui-meta&&div--span:eq(4)&&Text",
        "img":".img&&img&&src",
        "desc":".otherbox&&em&&Text;;;.main-ui-meta&&div--span:eq(3)&&Text;.main-ui-meta&&div--span:eq(2)&&Text",
        "content":".sqjj_a--span&&Text",
        "tabs":".py-tabs&&li",
        "lists":".player:eq(#id)&&li"
    },
    searchUrl:'/index.php/ajax/suggest?mid=1&wd=**&limit=50',
    detailUrl:'/v/fyid.html', //非必填,二级详情拼接链接
    搜索:'json:list;name;pic;;id',
}