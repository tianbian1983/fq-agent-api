// 地址发布页 https://gfys.top

var rule = {
    title:'\u5e72\u996d\u5f71\u89c6',
    // host:'https://gfysys.com',
    host:'https://gfys.top',
    hostJs:'print(HOST);let html=request(HOST,{headers:{"User-Agent":PC_UA}});let src=jsp.pdfh(html,"li:eq(0)&&a:eq(0)&&Text");print(src);HOST=src',
    // url:'/vodshow/fyclass--------fypage---.html',
    url:'/vodshow/fyclassfyfilter.html',
    filterable:1,//是否启用分类筛选,
    filter_url:'-{{fl.area}}-{{fl.by}}-{{fl.class}}-----fypage---{{fl.year}}',
    filter: {
        "1":[{"key":"class","name":"\u5267\u60c5","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u559c\u5267","v":"\u559c\u5267"},{"n":"\u7231\u60c5","v":"\u7231\u60c5"},{"n":"\u6050\u6016","v":"\u6050\u6016"},{"n":"\u52a8\u4f5c","v":"\u52a8\u4f5c"},{"n":"\u79d1\u5e7b","v":"\u79d1\u5e7b"},{"n":"\u5267\u60c5","v":"\u5267\u60c5"},{"n":"\u6218\u4e89","v":"\u6218\u4e89"},{"n":"\u8b66\u532a","v":"\u8b66\u532a"},{"n":"\u72af\u7f6a","v":"\u72af\u7f6a"},{"n":"\u52a8\u753b","v":"\u52a8\u753b"},{"n":"\u5947\u5e7b","v":"\u5947\u5e7b"},{"n":"\u6b66\u4fa0","v":"\u6b66\u4fa0"},{"n":"\u5192\u9669","v":"\u5192\u9669"},{"n":"\u67aa\u6218","v":"\u67aa\u6218"},{"n":"\u6050\u6016","v":"\u6050\u6016"},{"n":"\u60ac\u7591","v":"\u60ac\u7591"},{"n":"\u60ca\u609a","v":"\u60ca\u609a"},{"n":"\u7ecf\u5178","v":"\u7ecf\u5178"},{"n":"\u9752\u6625","v":"\u9752\u6625"},{"n":"\u6587\u827a","v":"\u6587\u827a"},{"n":"\u5fae\u7535\u5f71","v":"\u5fae\u7535\u5f71"},{"n":"\u53e4\u88c5","v":"\u53e4\u88c5"},{"n":"\u5386\u53f2","v":"\u5386\u53f2"},{"n":"\u8fd0\u52a8","v":"\u8fd0\u52a8"},{"n":"\u519c\u6751","v":"\u519c\u6751"},{"n":"\u513f\u7ae5","v":"\u513f\u7ae5"},{"n":"\u7f51\u7edc\u7535\u5f71","v":"\u7f51\u7edc\u7535\u5f71"}]},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u5927\u9646","v":"\u5927\u9646"},{"n":"\u9999\u6e2f","v":"\u9999\u6e2f"},{"n":"\u53f0\u6e7e","v":"\u53f0\u6e7e"},{"n":"\u7f8e\u56fd","v":"\u7f8e\u56fd"},{"n":"\u6cd5\u56fd","v":"\u6cd5\u56fd"},{"n":"\u82f1\u56fd","v":"\u82f1\u56fd"},{"n":"\u65e5\u672c","v":"\u65e5\u672c"},{"n":"\u97e9\u56fd","v":"\u97e9\u56fd"},{"n":"\u5fb7\u56fd","v":"\u5fb7\u56fd"},{"n":"\u6cf0\u56fd","v":"\u6cf0\u56fd"},{"n":"\u5370\u5ea6","v":"\u5370\u5ea6"},{"n":"\u610f\u5927\u5229","v":"\u610f\u5927\u5229"},{"n":"\u897f\u73ed\u7259","v":"\u897f\u73ed\u7259"},{"n":"\u52a0\u62ff\u5927","v":"\u52a0\u62ff\u5927"},{"n":"\u5176\u4ed6","v":"\u5176\u4ed6"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"2024"},{"n":"2023","v":"2023"},{"n":"2022","v":"2022"},{"n":"2021","v":"2021"},{"n":"2020","v":"2020"},{"n":"2019","v":"2019"},{"n":"2018","v":"2018"},{"n":"2017","v":"2017"},{"n":"2016","v":"2016"},{"n":"2015","v":"2015"},{"n":"2014","v":"2014"},{"n":"2013","v":"2013"},{"n":"2012","v":"2012"},{"n":"2011","v":"2011"},{"n":"2010","v":"2010"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u65f6\u95f4","v":"time"},{"n":"\u4eba\u6c14","v":"hits"},{"n":"\u8bc4\u5206","v":"score"}]}],
        "2":[{"key":"class","name":"\u5267\u60c5","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u53e4\u88c5","v":"\u53e4\u88c5"},{"n":"\u6218\u4e89","v":"\u6218\u4e89"},{"n":"\u9752\u6625\u5076\u50cf","v":"\u9752\u6625\u5076\u50cf"},{"n":"\u559c\u5267","v":"\u559c\u5267"},{"n":"\u5bb6\u5ead","v":"\u5bb6\u5ead"},{"n":"\u72af\u7f6a","v":"\u72af\u7f6a"},{"n":"\u52a8\u4f5c","v":"\u52a8\u4f5c"},{"n":"\u5947\u5e7b","v":"\u5947\u5e7b"},{"n":"\u5267\u60c5","v":"\u5267\u60c5"},{"n":"\u5386\u53f2","v":"\u5386\u53f2"},{"n":"\u7ecf\u5178","v":"\u7ecf\u5178"},{"n":"\u4e61\u6751","v":"\u4e61\u6751"},{"n":"\u60c5\u666f","v":"\u60c5\u666f"},{"n":"\u5546\u6218","v":"\u5546\u6218"},{"n":"\u7f51\u5267","v":"\u7f51\u5267"},{"n":"\u5176\u4ed6","v":"\u5176\u4ed6"}]},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u5185\u5730","v":"\u5185\u5730"},{"n":"\u97e9\u56fd","v":"\u97e9\u56fd"},{"n":"\u9999\u6e2f","v":"\u9999\u6e2f"},{"n":"\u53f0\u6e7e","v":"\u53f0\u6e7e"},{"n":"\u65e5\u672c","v":"\u65e5\u672c"},{"n":"\u7f8e\u56fd","v":"\u7f8e\u56fd"},{"n":"\u6cf0\u56fd","v":"\u6cf0\u56fd"},{"n":"\u82f1\u56fd","v":"\u82f1\u56fd"},{"n":"\u65b0\u52a0\u5761","v":"\u65b0\u52a0\u5761"},{"n":"\u5176\u4ed6","v":"\u5176\u4ed6"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"2024"},{"n":"2023","v":"2023"},{"n":"2022","v":"2022"},{"n":"2021","v":"2021"},{"n":"2020","v":"2020"},{"n":"2019","v":"2019"},{"n":"2018","v":"2018"},{"n":"2017","v":"2017"},{"n":"2016","v":"2016"},{"n":"2015","v":"2015"},{"n":"2014","v":"2014"},{"n":"2013","v":"2013"},{"n":"2012","v":"2012"},{"n":"2011","v":"2011"},{"n":"2010","v":"2010"},{"n":"2009","v":"2009"},{"n":"2008","v":"2008"},{"n":"2006","v":"2006"},{"n":"2005","v":"2005"},{"n":"2004","v":"2004"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u65f6\u95f4","v":"time"},{"n":"\u4eba\u6c14","v":"hits"},{"n":"\u8bc4\u5206","v":"score"}]}],
        "3":[{"key":"class","name":"\u5267\u60c5","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u9009\u79c0","v":"\u9009\u79c0"},{"n":"\u60c5\u611f","v":"\u60c5\u611f"},{"n":"\u8bbf\u8c08","v":"\u8bbf\u8c08"},{"n":"\u64ad\u62a5","v":"\u64ad\u62a5"},{"n":"\u65c5\u6e38","v":"\u65c5\u6e38"},{"n":"\u97f3\u4e50","v":"\u97f3\u4e50"},{"n":"\u7f8e\u98df","v":"\u7f8e\u98df"},{"n":"\u7eaa\u5b9e","v":"\u7eaa\u5b9e"},{"n":"\u66f2\u827a","v":"\u66f2\u827a"},{"n":"\u751f\u6d3b","v":"\u751f\u6d3b"},{"n":"\u6e38\u620f\u4e92\u52a8","v":"\u6e38\u620f\u4e92\u52a8"},{"n":"\u8d22\u7ecf","v":"\u8d22\u7ecf"},{"n":"\u6c42\u804c","v":"\u6c42\u804c"}]},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u5185\u5730","v":"\u5185\u5730"},{"n":"\u6e2f\u53f0","v":"\u6e2f\u53f0"},{"n":"\u65e5\u97e9","v":"\u65e5\u97e9"},{"n":"\u6b27\u7f8e","v":"\u6b27\u7f8e"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"2024"},{"n":"2023","v":"2023"},{"n":"2022","v":"2022"},{"n":"2021","v":"2021"},{"n":"2020","v":"2020"},{"n":"2019","v":"2019"},{"n":"2018","v":"2018"},{"n":"2017","v":"2017"},{"n":"2016","v":"2016"},{"n":"2015","v":"2015"},{"n":"2014","v":"2014"},{"n":"2013","v":"2013"},{"n":"2012","v":"2012"},{"n":"2011","v":"2011"},{"n":"2010","v":"2010"},{"n":"2009","v":"2009"},{"n":"2008","v":"2008"},{"n":"2007","v":"2007"},{"n":"2006","v":"2006"},{"n":"2005","v":"2005"},{"n":"2004","v":"2004"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u65f6\u95f4","v":"time"},{"n":"\u4eba\u6c14","v":"hits"},{"n":"\u8bc4\u5206","v":"score"}]}],
        "4":[{"key":"class","name":"\u5267\u60c5","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u60c5\u611f","v":"\u60c5\u611f"},{"n":"\u79d1\u5e7b","v":"\u79d1\u5e7b"},{"n":"\u70ed\u8840","v":"\u70ed\u8840"},{"n":"\u63a8\u7406","v":"\u63a8\u7406"},{"n":"\u641e\u7b11","v":"\u641e\u7b11"},{"n":"\u5192\u9669","v":"\u5192\u9669"},{"n":"\u841d\u8389","v":"\u841d\u8389"},{"n":"\u6821\u56ed","v":"\u6821\u56ed"},{"n":"\u52a8\u4f5c","v":"\u52a8\u4f5c"},{"n":"\u673a\u6218","v":"\u673a\u6218"},{"n":"\u8fd0\u52a8","v":"\u8fd0\u52a8"},{"n":"\u6218\u4e89","v":"\u6218\u4e89"},{"n":"\u5c11\u5e74","v":"\u5c11\u5e74"},{"n":"\u5c11\u5973","v":"\u5c11\u5973"},{"n":"\u793e\u4f1a","v":"\u793e\u4f1a"},{"n":"\u539f\u521b","v":"\u539f\u521b"},{"n":"\u4eb2\u5b50","v":"\u4eb2\u5b50"},{"n":"\u76ca\u667a","v":"\u76ca\u667a"},{"n":"\u52b1\u5fd7","v":"\u52b1\u5fd7"},{"n":"\u5176\u4ed6","v":"\u5176\u4ed6"}]},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u56fd\u4ea7","v":"\u56fd\u4ea7"},{"n":"\u65e5\u672c","v":"\u65e5\u672c"},{"n":"\u6b27\u7f8e","v":"\u6b27\u7f8e"},{"n":"\u5176\u4ed6","v":"\u5176\u4ed6"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"2024"},{"n":"2023","v":"2023"},{"n":"2022","v":"2022"},{"n":"2021","v":"2021"},{"n":"2020","v":"2020"},{"n":"2019","v":"2019"},{"n":"2018","v":"2018"},{"n":"2017","v":"2017"},{"n":"2016","v":"2016"},{"n":"2015","v":"2015"},{"n":"2014","v":"2014"},{"n":"2013","v":"2013"},{"n":"2012","v":"2012"},{"n":"2011","v":"2011"},{"n":"2010","v":"2010"},{"n":"2009","v":"2009"},{"n":"2008","v":"2008"},{"n":"2007","v":"2007"},{"n":"2006","v":"2006"},{"n":"2005","v":"2005"},{"n":"2004","v":"2004"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u65f6\u95f4","v":"time"},{"n":"\u4eba\u6c14","v":"hits"},{"n":"\u8bc4\u5206","v":"score"}]}]
    },
    searchUrl: '/vodsearch/**-------------.html',
    searchable: 2,//是否启用全局搜索,
    headers: {
        'User-Agent': 'PC_UA',
    },
    class_parse: 'ul.swiper-wrapper&&li;a&&Text;a&&href;/(\\d+).html',
    play_parse: true,
    lazy:`js:
        var html = JSON.parse(request(input).match(/r player_.*?=(.*?)</)[1]);
        var url = html.url;
        var from = html.from;
        if (html.encrypt == '1') {
            url = unescape(url)
        } else if (html.encrypt == '2') {
            url = unescape(base64Decode(url))
        }
        if (/m3u8|mp4/.test(url)) {
            input = url
        } else {
            var MacPlayerConfig = {};
            eval(fetch(HOST + '/static/js/playerconfig.js').replace('var Mac', 'Mac'));
            var jx = MacPlayerConfig.player_list[from].parse;
            var pconfig = jsp.pdfh(request(jx + url), 'body&&script,0&&Html').match(/config = {[\\s\\S]*?}/)[0];
            var config = {};
            eval(pconfig);
            let apiurl = '';
            if (config.url.startsWith('http')) {
                apiurl = getHome(jx) + '/API.php';
            } else {
                apiurl = getHome(jx) + '/aqpqp/API.php';
            }
            let purl = JSON.parse(request(apiurl, {
                headers: {
                    'Origin': HOST
                },
                body: 'url=' + config.url,
                method: 'POST'
            })).url;
            input = {
                jx: 0,
                url: purl,
                parse: 0,
                header: JSON.stringify({
                    'Origin': HOST
                })
            }
        }
    `,
    double: true, // 推荐内容是否双层定位
    // 推荐: '.tab-content:gt(0)&&li;*;*;;*',
    推荐: '.ewave-vodlist;li;*;*;;*',
    一级: '.ewave-vodlist&&li;.lazyload&&title;.lazyload&&data-original;;a&&href',
    二级: {
        "title": "h1&&Text;.data--span:eq(0)&&Text",
        "img": ".lazyload&&data-original",
        "desc": ".data:eq(3)&&Text;;;.data--span:eq(1)&&Text;.data--span:eq(2)&&Text",
        "content": ".desc--a&&Text",
        "tabs": ".nav-tabs&&li",
        "lists": ".ewave-content__playlist:eq(#id)&&li"
    },
    搜索: '.ewave-vodlist__media&&li;*;*;;*',
}