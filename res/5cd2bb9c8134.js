muban.首图2.二级.desc = '.data:eq(0)&&Text;;;.data--span:eq(2)&&Text;.data--span:eq(1)&&Text';
muban.首图2.二级.tabs = '.stui-pannel__head h3';
var rule = {
    title:'\u661f\u8fb0',
    模板:'\u9996\u56fe2',
    host:'http://www.40yb.com',
    // url:'/fyclass/indexfypage.html[/fyclass/index.html]',
    url:'/fyfilter/indexfypage.html[/fyfilter/index.html]',
    filterable:1,//是否启用分类筛选,
    filter_url:'{{fl.cateId}}',
    filter:{
        "dianying":[{"key":"cateId","name":"\u5206\u7c7b","value":[{"n":"\u5168\u90e8","v":"dianying"},{"n":"\u52a8\u4f5c\u7247","v":"dongzuopian"},{"n":"\u7231\u60c5\u7247","v":"aiqingpian"},{"n":"\u79d1\u5e7b\u7247","v":"kehuanpian"},{"n":"\u6050\u6016\u7247","v":"kongbupian"},{"n":"\u559c\u5267\u7247","v":"xijupian"},{"n":"\u5267\u60c5\u7247","v":"juqingpian"}]}],
        "dianshiju":[{"key":"cateId","name":"\u5206\u7c7b","value":[{"n":"\u5168\u90e8","v":"dianshiju"},{"n":"\u56fd\u4ea7\u5267","v":"guochanju"},{"n":"\u6e2f\u53f0\u5267","v":"tangtaiju"},{"n":"\u6b27\u7f8e\u5267","v":"oumeiju"},{"n":"\u65e5\u97e9\u5267","v":"rihanju"}]}]
    },
    filter_def:{
        dianying:{cateId:'dianying'},
        dianshiju:{cateId:'dianshiju'},
        zongyi:{cateId:'zongyi'},
        dongman:{cateId:'dongman'}
    },
    // searchUrl:'/search.php?page=fypage&searchword=**&searchtype=',
    searchUrl:'/search.php#searchword=**;post',
    class_parse:'.stui-header__menu li:gt(0):lt(7);a&&Text;a&&href;.*/(.*?)/.*html',
}