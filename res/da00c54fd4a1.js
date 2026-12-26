muban.mxpro.二级.desc = '.module-info-item:eq(1)&&Text;.module-info-item:eq(2)&&Text;.module-info-item:eq(3)&&Text;.module-info-item:eq(2)&&.module-info-item-content&&Text;.module-info-item:eq(1)&&.module-info-item-content&&Text';
muban.mxpro.二级.tabs = '#y-playList .tab-item';
muban.mxpro.二级.tab_text = 'body--small&&Text';
var rule={
    title:'188\u5f71\u89c6',
    模板:'mxpro',
    // host:'https://188kan.com',
    host:'https://www.7k789.com',
    // url:'/vod-show{{fl.area}}{{fl.by}}-id-{{fl.cateId}}-page-fypage{{fl.year}}.html',
    url:'/vod-showfyfilter.html',
    filterable:1,//是否启用分类筛选,
    filter_url:'{{fl.area}}{{fl.by or "-by-time"}}-id-{{fl.cateId}}-page-fypage{{fl.year}}',
    filter: {
        "1":[{"key":"cateId","name":"\u7c7b\u578b","value":[{"n":"\u5168\u90e8","v":"1"},{"n":"\u52a8\u4f5c\u7247","v":"6"},{"n":"\u559c\u5267\u7247","v":"7"},{"n":"\u7231\u60c5\u7247","v":"8"},{"n":"\u6050\u6016\u7247","v":"10"},{"n":"\u72af\u7f6a\u7247","v":"21"},{"n":"\u79d1\u5e7b\u7247","v":"9"},{"n":"\u60ca\u609a\u7247","v":"32"},{"n":"\u6218\u4e89\u7247","v":"12"},{"n":"\u60ac\u7591\u7247","v":"27"},{"n":"\u707e\u96be\u7247","v":"33"},{"n":"\u8c0d\u6218\u7247","v":"34"},{"n":"\u5192\u9669\u7247","v":"28"},{"n":"\u5267\u60c5\u7247","v":"11"},{"n":"\u6b66\u4fa0\u7247","v":"45"},{"n":"\u5947\u5e7b\u7247","v":"17"},{"n":"\u52a8\u753b\u7247","v":"22"},{"n":"\u5386\u53f2\u7247","v":"40"},{"n":"\u4f20\u8bb0\u7247","v":"39"},{"n":"\u6b4c\u821e\u7247","v":"38"}]},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u5927\u9646","v":"-area-\u5927\u9646"},{"n":"\u9999\u6e2f","v":"-area-\u9999\u6e2f"},{"n":"\u53f0\u6e7e","v":"-area-\u53f0\u6e7e"},{"n":"\u7f8e\u56fd","v":"-area-\u7f8e\u56fd"},{"n":"\u6cd5\u56fd","v":"-area-\u6cd5\u56fd"},{"n":"\u82f1\u56fd","v":"-area-\u82f1\u56fd"},{"n":"\u65e5\u672c","v":"-area-\u65e5\u672c"},{"n":"\u97e9\u56fd","v":"-area-\u97e9\u56fd"},{"n":"\u5fb7\u56fd","v":"-area-\u5fb7\u56fd"},{"n":"\u6cf0\u56fd","v":"-area-\u6cf0\u56fd"},{"n":"\u5370\u5ea6","v":"-area-\u5370\u5ea6"},{"n":"\u610f\u5927\u5229","v":"-area-\u610f\u5927\u5229"},{"n":"\u897f\u73ed\u7259","v":"-area-\u897f\u73ed\u7259"},{"n":"\u52a0\u62ff\u5927","v":"-area-\u52a0\u62ff\u5927"},{"n":"\u5176\u4ed6","v":"-area-\u5176\u4ed6"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"-year-2024"},{"n":"2023","v":"-year-2023"},{"n":"2022","v":"-year-2022"},{"n":"2021","v":"-year-2021"},{"n":"2020","v":"-year-2020"},{"n":"2019","v":"-year-2019"},{"n":"2018","v":"-year-2018"},{"n":"2017","v":"-year-2017"},{"n":"2016","v":"-year-2016"},{"n":"2015","v":"-year-2015"},{"n":"2014","v":"-year-2014"},{"n":"2013","v":"-year-2013"},{"n":"2012","v":"-year-2012"},{"n":"2011","v":"-year-2011"},{"n":"2010","v":"-year-2010"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u65f6\u95f4","v":"-by-time"},{"n":"\u4eba\u6c14","v":"-by-hits"},{"n":"\u8bc4\u5206","v":"-by-score"}]}],
        "2":[{"key":"cateId","name":"\u7c7b\u578b","value":[{"n":"\u5168\u90e8","v":"2"},{"n":"\u56fd\u4ea7\u5267","v":"13"},{"n":"\u6e2f\u53f0\u5267","v":"14"},{"n":"\u65e5\u97e9\u5267","v":"15"},{"n":"\u6b27\u7f8e\u5267","v":"16"},{"n":"\u6d77\u5916\u5267","v":"35"},{"n":"\u6cf0\u56fd\u5267","v":"41"},{"n":"\u5176\u4ed6\u5267","v":"36"}]},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u5185\u5730","v":"-area-\u5185\u5730"},{"n":"\u97e9\u56fd","v":"-area-\u97e9\u56fd"},{"n":"\u9999\u6e2f","v":"-area-\u9999\u6e2f"},{"n":"\u53f0\u6e7e","v":"-area-\u53f0\u6e7e"},{"n":"\u65e5\u672c","v":"-area-\u65e5\u672c"},{"n":"\u7f8e\u56fd","v":"-area-\u7f8e\u56fd"},{"n":"\u6cf0\u56fd","v":"-area-\u6cf0\u56fd"},{"n":"\u82f1\u56fd","v":"-area-\u82f1\u56fd"},{"n":"\u65b0\u52a0\u5761","v":"-area-\u65b0\u52a0\u5761"},{"n":"\u5176\u4ed6","v":"-area-\u5176\u4ed6"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"-year-2024"},{"n":"2023","v":"-year-2023"},{"n":"2022","v":"-year-2022"},{"n":"2021","v":"-year-2021"},{"n":"2020","v":"-year-2020"},{"n":"2019","v":"-year-2019"},{"n":"2018","v":"-year-2018"},{"n":"2017","v":"-year-2017"},{"n":"2016","v":"-year-2016"},{"n":"2015","v":"-year-2015"},{"n":"2014","v":"-year-2014"},{"n":"2013","v":"-year-2013"},{"n":"2012","v":"-year-2012"},{"n":"2011","v":"-year-2011"},{"n":"2010","v":"-year-2010"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u65f6\u95f4","v":"-by-time"},{"n":"\u4eba\u6c14","v":"-by-hits"},{"n":"\u8bc4\u5206","v":"-by-score"}]}],
        "3":[{"key":"cateId","name":"\u7c7b\u578b","value":[{"n":"\u5168\u90e8","v":"3"},{"n":"\u5927\u9646\u7efc\u827a","v":"23"},{"n":"\u6e2f\u53f0\u7efc\u827a","v":"24"},{"n":"\u65e5\u97e9\u7efc\u827a","v":"25"},{"n":"\u5176\u4ed6\u7efc\u827a","v":"26"}]},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u5185\u5730","v":"-area-\u5185\u5730"},{"n":"\u6e2f\u53f0","v":"-area-\u6e2f\u53f0"},{"n":"\u65e5\u97e9","v":"-area-\u65e5\u97e9"},{"n":"\u6b27\u7f8e","v":"-area-\u6b27\u7f8e"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"-year-2024"},{"n":"2023","v":"-year-2023"},{"n":"2022","v":"-year-2022"},{"n":"2021","v":"-year-2021"},{"n":"2020","v":"-year-2020"},{"n":"2019","v":"-year-2019"},{"n":"2018","v":"-year-2018"},{"n":"2017","v":"-year-2017"},{"n":"2016","v":"-year-2016"},{"n":"2015","v":"-year-2015"},{"n":"2014","v":"-year-2014"},{"n":"2013","v":"-year-2013"},{"n":"2012","v":"-year-2012"},{"n":"2011","v":"-year-2011"},{"n":"2010","v":"-year-2010"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u65f6\u95f4","v":"-by-time"},{"n":"\u4eba\u6c14","v":"-by-hits"},{"n":"\u8bc4\u5206","v":"-by-score"}]}],
        "4":[{"key":"cateId","name":"\u7c7b\u578b","value":[{"n":"\u5168\u90e8","v":"4"},{"n":"\u56fd\u4ea7\u52a8\u6f2b","v":"42"},{"n":"\u65e5\u97e9\u52a8\u6f2b","v":"43"},{"n":"\u6b27\u7f8e\u52a8\u6f2b","v":"44"},{"n":"\u6e2f\u53f0\u52a8\u6f2b","v":"48"}]},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u56fd\u4ea7","v":"-area-\u56fd\u4ea7"},{"n":"\u65e5\u672c","v":"-area-\u65e5\u672c"},{"n":"\u6b27\u7f8e","v":"-area-\u6b27\u7f8e"},{"n":"\u5176\u4ed6","v":"-area-\u5176\u4ed6"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"-year-2024"},{"n":"2023","v":"-year-2023"},{"n":"2022","v":"-year-2022"},{"n":"2021","v":"-year-2021"},{"n":"2020","v":"-year-2020"},{"n":"2019","v":"-year-2019"},{"n":"2018","v":"-year-2018"},{"n":"2017","v":"-year-2017"},{"n":"2016","v":"-year-2016"},{"n":"2015","v":"-year-2015"},{"n":"2014","v":"-year-2014"},{"n":"2013","v":"-year-2013"},{"n":"2012","v":"-year-2012"},{"n":"2011","v":"-year-2011"},{"n":"2010","v":"-year-2010"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u65f6\u95f4","v":"-by-time"},{"n":"\u4eba\u6c14","v":"-by-hits"},{"n":"\u8bc4\u5206","v":"-by-score"}]}],
        "5":[{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"-year-2024"},{"n":"2023","v":"-year-2023"},{"n":"2022","v":"-year-2022"},{"n":"2021","v":"-year-2021"},{"n":"2020","v":"-year-2020"},{"n":"2019","v":"-year-2019"},{"n":"2018","v":"-year-2018"},{"n":"2017","v":"-year-2017"},{"n":"2016","v":"-year-2016"},{"n":"2015","v":"-year-2015"},{"n":"2014","v":"-year-2014"},{"n":"2013","v":"-year-2013"},{"n":"2012","v":"-year-2012"},{"n":"2011","v":"-year-2011"},{"n":"2010","v":"-year-2010"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u65f6\u95f4","v":"-by-time"},{"n":"\u4eba\u6c14","v":"-by-hits"},{"n":"\u8bc4\u5206","v":"-by-score"}]}]
    },
    filter_def:{
        1:{cateId:'1'},
        2:{cateId:'2'},
        3:{cateId:'3'},
        4:{cateId:'4'},
        5:{cateId:'5'}
    },
    searchUrl:'/vod-search-page-fypage-wd-**.html',
    class_parse:'.navbar-items li:gt(1):lt(7);a&&Text;a&&href;(\\d+).html',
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
}
