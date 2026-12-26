// 搜索验证
var rule = {
    title:'B\u7ad9\u5f71\u89c6',
    // host:'https://bzhanys.com',
    host:'https://bzhanyy.com',
    // url:'/index.php/vod/show/id/fyclass/page/fypage.html',
    // url:'/index.php/vod/show/id/fyfilter.html',
    url:'/api.php/xiao/vod?type=fyclass&page=fypage&limit=24',
    // filterable:1,//是否启用分类筛选,
    // filter_url:'{{fl.cateId}}{{fl.area}}{{fl.by}}{{fl.class}}/page/fypage{{fl.year}}',
    // filter:{
    //     "1":[{"key":"cateId","name":"\u7c7b\u578b","value":[{"n":"\u5168\u90e8","v":"1"},{"n":"\u559c\u5267","v":"6"},{"n":"\u7231\u60c5","v":"7"},{"n":"\u6050\u6016","v":"8"},{"n":"\u79d1\u5e7b","v":"9"},{"n":"\u5267\u60c5","v":"10"},{"n":"\u6218\u4e89","v":"11"},{"n":"\u72af\u7f6a","v":"12"},{"n":"\u6b66\u4fa0","v":"21"},{"n":"\u7eaa\u5f55","v":"20"},{"n":"\u7406\u8bba\u7247","v":"26"}]},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u5927\u9646","v":"/area/\u5927\u9646"},{"n":"\u9999\u6e2f","v":"/area/\u9999\u6e2f"},{"n":"\u53f0\u6e7e","v":"/area/\u53f0\u6e7e"},{"n":"\u7f8e\u56fd","v":"/area/\u7f8e\u56fd"},{"n":"\u6cd5\u56fd","v":"/area/\u6cd5\u56fd"},{"n":"\u82f1\u56fd","v":"/area/\u82f1\u56fd"},{"n":"\u65e5\u672c","v":"/area/\u65e5\u672c"},{"n":"\u97e9\u56fd","v":"/area/\u97e9\u56fd"},{"n":"\u5fb7\u56fd","v":"/area/\u5fb7\u56fd"},{"n":"\u6cf0\u56fd","v":"/area/\u6cf0\u56fd"},{"n":"\u5370\u5ea6","v":"/area/\u5370\u5ea6"},{"n":"\u610f\u5927\u5229","v":"/area/\u610f\u5927\u5229"},{"n":"\u897f\u73ed\u7259","v":"/area/\u897f\u73ed\u7259"},{"n":"\u52a0\u62ff\u5927","v":"/area/\u52a0\u62ff\u5927"},{"n":"\u5176\u4ed6","v":"/area/\u5176\u4ed6"}]},{"key":"year","name":"\u5e74\u4ee3","value":[{"n":"\u5168\u90e8","v":""},{"n":"2023","v":"/year/2023"},{"n":"2022","v":"/year/2022"},{"n":"2021","v":"/year/2021"},{"n":"2020","v":"/year/2020"},{"n":"2019","v":"/year/2019"},{"n":"2018","v":"/year/2018"},{"n":"2017","v":"/year/2017"},{"n":"2016","v":"/year/2016"},{"n":"2015","v":"/year/2015"},{"n":"2014","v":"/year/2014"},{"n":"2013","v":"/year/2013"},{"n":"2012","v":"/year/2012"},{"n":"2011","v":"/year/2011"},{"n":"2010","v":"/year/2010"},{"n":"2009","v":"/year/2009"},{"n":"2008","v":"/year/2008"},{"n":"2007","v":"/year/2007"},{"n":"2006","v":"/year/2006"},{"n":"2005","v":"/year/2005"},{"n":"2004","v":"/year/2004"},{"n":"2003","v":"/year/2003"},{"n":"2002","v":"/year/2002"},{"n":"2001","v":"/year/2001"},{"n":"2000","v":"/year/2000"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u6309\u65f6\u95f4","v":"/by/time"},{"n":"\u6309\u4eba\u6c14","v":"/by/hits"},{"n":"\u6309\u8bc4\u5206","v":"/by/score"}]}],
    //     "2":[{"key":"cateId","name":"\u7c7b\u578b","value":[{"n":"\u5168\u90e8","v":"2"},{"n":"\u56fd\u4ea7\u5267","v":"13"},{"n":"\u6e2f\u53f0\u5267","v":"14"},{"n":"\u65e5\u97e9\u5267","v":"15"},{"n":"\u6b27\u7f8e\u5267","v":"16"}]},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u5185\u5730","v":"/area/\u5185\u5730"},{"n":"\u97e9\u56fd","v":"/area/\u97e9\u56fd"},{"n":"\u9999\u6e2f","v":"/area/\u9999\u6e2f"},{"n":"\u53f0\u6e7e","v":"/area/\u53f0\u6e7e"},{"n":"\u65e5\u672c","v":"/area/\u65e5\u672c"},{"n":"\u7f8e\u56fd","v":"/area/\u7f8e\u56fd"},{"n":"\u6cf0\u56fd","v":"/area/\u6cf0\u56fd"},{"n":"\u82f1\u56fd","v":"/area/\u82f1\u56fd"},{"n":"\u65b0\u52a0\u5761","v":"/area/\u65b0\u52a0\u5761"},{"n":"\u5176\u4ed6","v":"/area/\u5176\u4ed6"}]},{"key":"year","name":"\u5e74\u4ee3","value":[{"n":"\u5168\u90e8","v":""},{"n":"2023","v":"/year/2023"},{"n":"2022","v":"/year/2022"},{"n":"2021","v":"/year/2021"},{"n":"2020","v":"/year/2020"},{"n":"2019","v":"/year/2019"},{"n":"2018","v":"/year/2018"},{"n":"2017","v":"/year/2017"},{"n":"2016","v":"/year/2016"},{"n":"2015","v":"/year/2015"},{"n":"2014","v":"/year/2014"},{"n":"2013","v":"/year/2013"},{"n":"2012","v":"/year/2012"},{"n":"2011","v":"/year/2011"},{"n":"2010","v":"/year/2010"},{"n":"2009","v":"/year/2009"},{"n":"2008","v":"/year/2008"},{"n":"2007","v":"/year/2007"},{"n":"2006","v":"/year/2006"},{"n":"2005","v":"/year/2005"},{"n":"2004","v":"/year/2004"},{"n":"2003","v":"/year/2003"},{"n":"2002","v":"/year/2002"},{"n":"2001","v":"/year/2001"},{"n":"2000","v":"/year/2000"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u6309\u65f6\u95f4","v":"/by/time"},{"n":"\u6309\u4eba\u6c14","v":"/by/hits"},{"n":"\u6309\u8bc4\u5206","v":"/by/score"}]}],
    //     "3":[{"key":"class","name":"\u5267\u60c5","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u9009\u79c0","v":"/class/\u9009\u79c0"},{"n":"\u60c5\u611f","v":"/class/\u60c5\u611f"},{"n":"\u8bbf\u8c08","v":"/class/\u8bbf\u8c08"},{"n":"\u64ad\u62a5","v":"/class/\u64ad\u62a5"},{"n":"\u65c5\u6e38","v":"/class/\u65c5\u6e38"},{"n":"\u97f3\u4e50","v":"/class/\u97f3\u4e50"},{"n":"\u7f8e\u98df","v":"/class/\u7f8e\u98df"},{"n":"\u7eaa\u5b9e","v":"/class/\u7eaa\u5b9e"},{"n":"\u66f2\u827a","v":"/class/\u66f2\u827a"},{"n":"\u751f\u6d3b","v":"/class/\u751f\u6d3b"},{"n":"\u6e38\u620f\u4e92\u52a8","v":"/class/\u6e38\u620f\u4e92\u52a8"},{"n":"\u8d22\u7ecf","v":"/class/\u8d22\u7ecf"},{"n":"\u6c42\u804c","v":"/class/\u6c42\u804c"}]},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u5185\u5730","v":"/area/\u5185\u5730"},{"n":"\u6e2f\u53f0","v":"/area/\u6e2f\u53f0"},{"n":"\u65e5\u97e9","v":"/area/\u65e5\u97e9"},{"n":"\u6b27\u7f8e","v":"/area/\u6b27\u7f8e"}]},{"key":"year","name":"\u5e74\u4ee3","value":[{"n":"\u5168\u90e8","v":""},{"n":"2023","v":"/year/2023"},{"n":"2022","v":"/year/2022"},{"n":"2021","v":"/year/2021"},{"n":"2020","v":"/year/2020"},{"n":"2019","v":"/year/2019"},{"n":"2018","v":"/year/2018"},{"n":"2017","v":"/year/2017"},{"n":"2016","v":"/year/2016"},{"n":"2015","v":"/year/2015"},{"n":"2014","v":"/year/2014"},{"n":"2013","v":"/year/2013"},{"n":"2012","v":"/year/2012"},{"n":"2011","v":"/year/2011"},{"n":"2010","v":"/year/2010"},{"n":"2009","v":"/year/2009"},{"n":"2008","v":"/year/2008"},{"n":"2007","v":"/year/2007"},{"n":"2006","v":"/year/2006"},{"n":"2005","v":"/year/2005"},{"n":"2004","v":"/year/2004"},{"n":"2003","v":"/year/2003"},{"n":"2002","v":"/year/2002"},{"n":"2001","v":"/year/2001"},{"n":"2000","v":"/year/2000"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u6309\u65f6\u95f4","v":"/by/time"},{"n":"\u6309\u4eba\u6c14","v":"/by/hits"},{"n":"\u6309\u8bc4\u5206","v":"/by/score"}]}],
    //     "4":[{"key":"class","name":"\u5267\u60c5","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u60c5\u611f","v":"/class/\u60c5\u611f"},{"n":"\u79d1\u5e7b","v":"/class/\u79d1\u5e7b"},{"n":"\u70ed\u8840","v":"/class/\u70ed\u8840"},{"n":"\u63a8\u7406","v":"/class/\u63a8\u7406"},{"n":"\u641e\u7b11","v":"/class/\u641e\u7b11"},{"n":"\u5192\u9669","v":"/class/\u5192\u9669"},{"n":"\u841d\u8389","v":"/class/\u841d\u8389"},{"n":"\u6821\u56ed","v":"/class/\u6821\u56ed"},{"n":"\u52a8\u4f5c","v":"/class/\u52a8\u4f5c"},{"n":"\u673a\u6218","v":"/class/\u673a\u6218"},{"n":"\u8fd0\u52a8","v":"/class/\u8fd0\u52a8"},{"n":"\u6218\u4e89","v":"/class/\u6218\u4e89"},{"n":"\u5c11\u5e74","v":"/class/\u5c11\u5e74"},{"n":"\u5c11\u5973","v":"/class/\u5c11\u5973"},{"n":"\u793e\u4f1a","v":"/class/\u793e\u4f1a"},{"n":"\u539f\u521b","v":"/class/\u539f\u521b"},{"n":"\u4eb2\u5b50","v":"/class/\u4eb2\u5b50"},{"n":"\u76ca\u667a","v":"/class/\u76ca\u667a"},{"n":"\u52b1\u5fd7","v":"/class/\u52b1\u5fd7"},{"n":"\u5176\u4ed6","v":"/class/\u5176\u4ed6"}]},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u56fd\u4ea7","v":"/area/\u56fd\u4ea7"},{"n":"\u65e5\u672c","v":"/area/\u65e5\u672c"},{"n":"\u6b27\u7f8e","v":"/area/\u6b27\u7f8e"},{"n":"\u5176\u4ed6","v":"/area/\u5176\u4ed6"}]},{"key":"year","name":"\u5e74\u4ee3","value":[{"n":"\u5168\u90e8","v":""},{"n":"2023","v":"/year/2023"},{"n":"2022","v":"/year/2022"},{"n":"2021","v":"/year/2021"},{"n":"2020","v":"/year/2020"},{"n":"2019","v":"/year/2019"},{"n":"2018","v":"/year/2018"},{"n":"2017","v":"/year/2017"},{"n":"2016","v":"/year/2016"},{"n":"2015","v":"/year/2015"},{"n":"2014","v":"/year/2014"},{"n":"2013","v":"/year/2013"},{"n":"2012","v":"/year/2012"},{"n":"2011","v":"/year/2011"},{"n":"2010","v":"/year/2010"},{"n":"2009","v":"/year/2009"},{"n":"2008","v":"/year/2008"},{"n":"2007","v":"/year/2007"},{"n":"2006","v":"/year/2006"},{"n":"2005","v":"/year/2005"},{"n":"2004","v":"/year/2004"},{"n":"2003","v":"/year/2003"},{"n":"2002","v":"/year/2002"},{"n":"2001","v":"/year/2001"},{"n":"2000","v":"/year/2000"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u6309\u65f6\u95f4","v":"/by/time"},{"n":"\u6309\u4eba\u6c14","v":"/by/hits"},{"n":"\u6309\u8bc4\u5206","v":"/by/score"}]}]
    // },
    // filter_def:{
    //     1:{cateId:'1'},
    //     2:{cateId:'2'},
    //     3:{cateId:'3'},
    //     4:{cateId:'4'}
    // },
    searchable:2,//是否启用全局搜索,
    quickSearch:0,//是否启用快速搜索,
    headers:{
        'User-Agent':'MOBILE_UA'
    },
    class_parse: '.fixed-nav&&.flex:lt(4);li&&Text;li&&data-id',
    play_parse:true,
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
            eval(fetch(HOST + "/static/js/playerconfig.js").replace('var Mac', 'Mac'));
            var jx = MacPlayerConfig.player_list[from].parse;
            if (jx == '') {
                jx = MacPlayerConfig.parse
            };
            if (jx.startsWith("/")) {
                jx = "https:" + jx;
            }
            input = {
                jx: 0,
                url: jx + url,
                parse: 1
            }
        }
    `,
    limit:6,
    // 推荐:'*',
    推荐:'.movie-list-body&&.movie-list-item;.movie-title&&Text;.Lazy&&data-original;.movie-rating&&Text;a&&href',
    // 一级:'.movie-list-body&&.movie-list-item;.movie-title&&Text;.Lazy&&data-original;.movie-rating&&Text;a&&href',
    一级:'json:list;vod_name;vod_pic;vod_score;vod_id',
    二级访问前:'log(MY_URL);MY_URL=MY_URL.replace("/play/","/detail/").replace("/sid/1/nid/1","");log(MY_URL)',
    二级:{
        "title":"h1&&title;.scroll-content&&Text",
        "img":".poster&&img&&src",
        "desc":";;;.starLink&&Text;.cr3:eq(0)&&Text",
        "content":".detailsTxt--div&&Text",
        "tabs":".swiper-wrapper&&a",
        "lists":".content_playlist:eq(#id)&&li"
    },

    // searchUrl:'/index.php/vod/search/page/fypage/wd/**.html',
	searchUrl:'/index.php/ajax/suggest?mid=1&wd=**&limit=50',
	detailUrl:'/index.php/vod/detail/id/fyid.html',
    // 搜索:'.movie-list-body&&.vod-search-list;*;*;.getop&&Text;*',
	搜索:'json:list;name;pic;;id',
}