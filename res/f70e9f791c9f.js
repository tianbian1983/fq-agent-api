var rule={
    title:'\u5b5c\u7136\u5f71\u89c6',
    host:'https://zrys1.top',
    homeUrl:'/index.php/vod/show/id/66.html',
    // url:'/index.php/vod/show/id/fyclass/page/fypage.html',
    url:'/index.php/vod/show/id/fyfilter.html',
    filterable:1,//是否启用分类筛选,
    filter_url:'{{fl.cateId}}{{fl.area}}{{fl.by or "/by/time"}}{{fl.lang}}{{fl.year}}/page/fypage{{fl.year}}',
    filter: {
        "1":[{"key":"cateId","name":"\u7c7b\u578b","value":[{"n":"\u5168\u90e8","v":"1"},{"n":"\u52a8\u4f5c\u7247","v":"6"},{"n":"\u559c\u5267\u7247","v":"7"},{"n":"\u7231\u60c5\u7247","v":"8"},{"n":"\u5267\u60c5\u7247","v":"11"},{"n":"\u79d1\u5e7b\u7247","v":"9"},{"n":"\u6050\u6016\u7247","v":"10"},{"n":"\u6218\u4e89\u7247","v":"12"},{"n":"\u52a8\u6f2b\u7535\u5f71","v":"33"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"/year/2024"},{"n":"2023","v":"/year/2023"},{"n":"2022","v":"/year/2022"},{"n":"2021","v":"/year/2021"},{"n":"2020","v":"/year/2020"},{"n":"2019","v":"/year/2019"},{"n":"2018","v":"/year/2018"},{"n":"2017","v":"/year/2017"},{"n":"2016","v":"/year/2016"},{"n":"2015","v":"/year/2015"},{"n":"2014","v":"/year/2014"},{"n":"2013","v":"/year/2013"},{"n":"2012","v":"/year/2012"},{"n":"2011","v":"/year/2011"},{"n":"2010","v":"/year/2010"}]},{"key":"lang","name":"\u8bed\u8a00","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u82f1\u8bed","v":"/lang/\u82f1\u8bed"},{"n":"\u6cd5\u8bed","v":"/lang/\u6cd5\u8bed"},{"n":"\u56fd\u8bed","v":"/lang/\u56fd\u8bed"},{"n":"\u7ca4\u8bed","v":"/lang/\u7ca4\u8bed"},{"n":"\u65e5\u8bed","v":"/lang/\u65e5\u8bed"},{"n":"\u97e9\u8bed","v":"/lang/\u97e9\u8bed"},{"n":"\u6cf0\u8bed","v":"/lang/\u6cf0\u8bed"},{"n":"\u5fb7\u8bed","v":"/lang/\u5fb7\u8bed"},{"n":"\u4fc4\u8bed","v":"/lang/\u4fc4\u8bed"},{"n":"\u95fd\u5357\u8bed","v":"/lang/\u95fd\u5357\u8bed"},{"n":"\u4e39\u9ea6\u8bed","v":"/lang/\u4e39\u9ea6\u8bed"},{"n":"\u6ce2\u5170\u8bed","v":"/lang/\u6ce2\u5170\u8bed"},{"n":"\u745e\u5178\u8bed","v":"/lang/\u745e\u5178\u8bed"},{"n":"\u5370\u5730\u8bed","v":"/lang/\u5370\u5730\u8bed"},{"n":"\u632a\u5a01\u8bed","v":"/lang/\u632a\u5a01\u8bed"},{"n":"\u610f\u5927\u5229\u8bed","v":"/lang/\u610f\u5927\u5229\u8bed"},{"n":"\u897f\u73ed\u7259\u8bed","v":"/lang/\u897f\u73ed\u7259\u8bed"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u65f6\u95f4","v":"/by/time"},{"n":"\u4eba\u6c14","v":"/by/hits"},{"n":"\u8bc4\u5206","v":"/by/score"}]}],
        "2":[{"key":"cateId","name":"\u7c7b\u578b","value":[{"n":"\u5168\u90e8","v":"2"},{"n":"\u56fd\u4ea7\u5267","v":"13"},{"n":"\u6e2f\u53f0\u5267","v":"14"},{"n":"\u6cf0\u56fd\u5267","v":"20"},{"n":"\u6d77\u5916\u5267","v":"21"},{"n":"\u65e5\u97e9\u5267","v":"15"},{"n":"\u6b27\u7f8e\u5267","v":"16"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"/year/2024"},{"n":"2023","v":"/year/2023"},{"n":"2022","v":"/year/2022"},{"n":"2021","v":"/year/2021"},{"n":"2020","v":"/year/2020"},{"n":"2019","v":"/year/2019"},{"n":"2018","v":"/year/2018"},{"n":"2017","v":"/year/2017"},{"n":"2016","v":"/year/2016"},{"n":"2015","v":"/year/2015"},{"n":"2014","v":"/year/2014"},{"n":"2013","v":"/year/2013"},{"n":"2012","v":"/year/2012"},{"n":"2011","v":"/year/2011"},{"n":"2010","v":"/year/2010"}]},{"key":"lang","name":"\u8bed\u8a00","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u56fd\u8bed","v":"/lang/\u56fd\u8bed"},{"n":"\u82f1\u8bed","v":"/lang/\u82f1\u8bed"},{"n":"\u7ca4\u8bed","v":"/lang/\u7ca4\u8bed"},{"n":"\u95fd\u5357\u8bed","v":"/lang/\u95fd\u5357\u8bed"},{"n":"\u97e9\u8bed","v":"/lang/\u97e9\u8bed"},{"n":"\u65e5\u8bed","v":"/lang/\u65e5\u8bed"},{"n":"\u5176\u5b83","v":"/lang/\u5176\u5b83"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u65f6\u95f4","v":"/by/time"},{"n":"\u4eba\u6c14","v":"/by/hits"},{"n":"\u8bc4\u5206","v":"/by/score"}]}],
        "14":[{"key":"cateId","name":"\u7c7b\u578b","value":[{"n":"\u5168\u90e8","v":"2"},{"n":"\u56fd\u4ea7\u5267","v":"13"},{"n":"\u6e2f\u53f0\u5267","v":"14"},{"n":"\u6cf0\u56fd\u5267","v":"20"},{"n":"\u6d77\u5916\u5267","v":"21"},{"n":"\u65e5\u97e9\u5267","v":"15"},{"n":"\u6b27\u7f8e\u5267","v":"16"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"/year/2024"},{"n":"2023","v":"/year/2023"},{"n":"2022","v":"/year/2022"},{"n":"2021","v":"/year/2021"},{"n":"2020","v":"/year/2020"},{"n":"2019","v":"/year/2019"},{"n":"2018","v":"/year/2018"},{"n":"2017","v":"/year/2017"},{"n":"2016","v":"/year/2016"},{"n":"2015","v":"/year/2015"},{"n":"2014","v":"/year/2014"},{"n":"2013","v":"/year/2013"},{"n":"2012","v":"/year/2012"},{"n":"2011","v":"/year/2011"},{"n":"2010","v":"/year/2010"}]},{"key":"lang","name":"\u8bed\u8a00","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u56fd\u8bed","v":"/lang/\u56fd\u8bed"},{"n":"\u82f1\u8bed","v":"/lang/\u82f1\u8bed"},{"n":"\u7ca4\u8bed","v":"/lang/\u7ca4\u8bed"},{"n":"\u95fd\u5357\u8bed","v":"/lang/\u95fd\u5357\u8bed"},{"n":"\u97e9\u8bed","v":"/lang/\u97e9\u8bed"},{"n":"\u65e5\u8bed","v":"/lang/\u65e5\u8bed"},{"n":"\u5176\u5b83","v":"/lang/\u5176\u5b83"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u65f6\u95f4","v":"/by/time"},{"n":"\u4eba\u6c14","v":"/by/hits"},{"n":"\u8bc4\u5206","v":"/by/score"}]}],
        "3":[{"key":"cateId","name":"\u7c7b\u578b","value":[{"n":"\u5168\u90e8","v":"3"},{"n":"\u56fd\u5185\u7efc\u827a","v":"27"},{"n":"\u6e2f\u53f0\u7efc\u827a","v":"26"},{"n":"\u97e9\u65e5\u7efc\u827a","v":"25"},{"n":"\u6b27\u7f8e\u7efc\u827a","v":"24"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"/year/2024"},{"n":"2023","v":"/year/2023"},{"n":"2022","v":"/year/2022"},{"n":"2021","v":"/year/2021"},{"n":"2020","v":"/year/2020"},{"n":"2019","v":"/year/2019"},{"n":"2018","v":"/year/2018"},{"n":"2017","v":"/year/2017"},{"n":"2016","v":"/year/2016"},{"n":"2015","v":"/year/2015"},{"n":"2014","v":"/year/2014"},{"n":"2013","v":"/year/2013"},{"n":"2012","v":"/year/2012"},{"n":"2011","v":"/year/2011"},{"n":"2010","v":"/year/2010"}]},{"key":"lang","name":"\u8bed\u8a00","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u56fd\u8bed","v":"/lang/\u56fd\u8bed"},{"n":"\u82f1\u8bed","v":"/lang/\u82f1\u8bed"},{"n":"\u7ca4\u8bed","v":"/lang/\u7ca4\u8bed"},{"n":"\u95fd\u5357\u8bed","v":"/lang/\u95fd\u5357\u8bed"},{"n":"\u97e9\u8bed","v":"/lang/\u97e9\u8bed"},{"n":"\u65e5\u8bed","v":"/lang/\u65e5\u8bed"},{"n":"\u5176\u5b83","v":"/lang/\u5176\u5b83"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u65f6\u95f4","v":"/by/time"},{"n":"\u4eba\u6c14","v":"/by/hits"},{"n":"\u8bc4\u5206","v":"/by/score"}]}],
        "4":[{"key":"cateId","name":"\u7c7b\u578b","value":[{"n":"\u5168\u90e8","v":"4"},{"n":"\u56fd\u5185\u52a8\u6f2b","v":"28"},{"n":"\u97e9\u65e5\u52a8\u6f2b","v":"29"},{"n":"\u6e2f\u53f0\u52a8\u6f2b","v":"30"},{"n":"\u6d77\u5916\u52a8\u6f2b","v":"61"},{"n":"\u6b27\u7f8e\u52a8\u6f2b","v":"32"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"/year/2024"},{"n":"2023","v":"/year/2023"},{"n":"2022","v":"/year/2022"},{"n":"2021","v":"/year/2021"},{"n":"2020","v":"/year/2020"},{"n":"2019","v":"/year/2019"},{"n":"2018","v":"/year/2018"},{"n":"2017","v":"/year/2017"},{"n":"2016","v":"/year/2016"},{"n":"2015","v":"/year/2015"},{"n":"2014","v":"/year/2014"},{"n":"2013","v":"/year/2013"},{"n":"2012","v":"/year/2012"},{"n":"2011","v":"/year/2011"},{"n":"2010","v":"/year/2010"}]},{"key":"lang","name":"\u8bed\u8a00","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u56fd\u8bed","v":"/lang/\u56fd\u8bed"},{"n":"\u82f1\u8bed","v":"/lang/\u82f1\u8bed"},{"n":"\u7ca4\u8bed","v":"/lang/\u7ca4\u8bed"},{"n":"\u95fd\u5357\u8bed","v":"/lang/\u95fd\u5357\u8bed"},{"n":"\u97e9\u8bed","v":"/lang/\u97e9\u8bed"},{"n":"\u65e5\u8bed","v":"/lang/\u65e5\u8bed"},{"n":"\u5176\u5b83","v":"/lang/\u5176\u5b83"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u65f6\u95f4","v":"/by/time"},{"n":"\u4eba\u6c14","v":"/by/hits"},{"n":"\u8bc4\u5206","v":"/by/score"}]}],
        "22":[{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u5927\u9646","v":"/index.php/vod/show/area/\u5927\u9646/id/22"},{"n":"\u97e9\u56fd","v":"/index.php/vod/show/area/\u97e9\u56fd/id/22"},{"n":"\u9999\u6e2f","v":"/index.php/vod/show/area/\u9999\u6e2f/id/22"},{"n":"\u53f0\u6e7e","v":"/index.php/vod/show/area/\u53f0\u6e7e/id/22"},{"n":"\u7f8e\u56fd","v":"/index.php/vod/show/area/\u7f8e\u56fd/id/22"},{"n":"\u5176\u5b83","v":"/index.php/vod/show/area/\u5176\u5b83/id/22"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"/year/2024"},{"n":"2023","v":"/year/2023"},{"n":"2022","v":"/year/2022"},{"n":"2021","v":"/year/2021"},{"n":"2020","v":"/year/2020"},{"n":"2019","v":"/year/2019"},{"n":"2018","v":"/year/2018"},{"n":"2017","v":"/year/2017"},{"n":"2016","v":"/year/2016"},{"n":"2015","v":"/year/2015"},{"n":"2014","v":"/year/2014"},{"n":"2013","v":"/year/2013"},{"n":"2012","v":"/year/2012"},{"n":"2011","v":"/year/2011"},{"n":"2010","v":"/year/2010"}]},{"key":"lang","name":"\u8bed\u8a00","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u56fd\u8bed","v":"/lang/\u56fd\u8bed"},{"n":"\u82f1\u8bed","v":"/lang/\u82f1\u8bed"},{"n":"\u7ca4\u8bed","v":"/lang/\u7ca4\u8bed"},{"n":"\u95fd\u5357\u8bed","v":"/lang/\u95fd\u5357\u8bed"},{"n":"\u97e9\u8bed","v":"/lang/\u97e9\u8bed"},{"n":"\u65e5\u8bed","v":"/lang/\u65e5\u8bed"},{"n":"\u5176\u5b83","v":"/lang/\u5176\u5b83"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u65f6\u95f4","v":"/by/time"},{"n":"\u4eba\u6c14","v":"/by/hits"},{"n":"\u8bc4\u5206","v":"/by/score"}]}]
    },
    filter_def:{
        1:{cateId:'1'},
        2:{cateId:'2'},
        14:{cateId:'14'},
        3:{cateId:'3'},
        4:{cateId:'4'},
        22:{cateId:'22'}
    },
    searchUrl:'/index.php/vod/search/page/fypage/wd/**.html',
    searchable: 2,//是否启用全局搜索,
    quickSearch: 0,//是否启用快速搜索,
    headers:{
        'User-Agent':'PC_UA',
    },
    class_parse: 'ul.menu li:gt(0):lt(7);a&&Text;a&&href;/(\\d+).html',
    play_parse: true,
    lazy:`js:
        var html = JSON.parse(request(input).match(/r player_.*?=(.*?)</)[1]);
        var url = html.url;
        if (html.encrypt == '1') {
            url = unescape(url)
        } else if (html.encrypt == '2') {
            url = unescape(base64Decode(url))
        }
        if (/\\.m3u8|\\.mp4/.test(url)) {
            input = {
                jx: 0,
                url: url,
                parse: 0
            }
        } else {
            input
        }
    `,
    limit: 6,
    推荐: '*',
    // double: true, // 推荐内容是否双层定位
    一级: '.shoutu-vodlist li;a&&title;.lazyload&&data-original;.text&&Text;a&&href',
    二级: {
        "title": "h1&&Text;.tag&&Text",
        "img": ".shadow&&img&&data-original",
        "desc": ".data:eq(2)&&Text;;;.data--span:eq(0)&&Text;.data--span:eq(1)&&Text",
        "content": ".desc--span&&Text",
        "tabs": ".panel-hd:eq(1) h3",
        "lists": ".shoutu-playlist:eq(#id) li"
    },
    搜索: '*',
}