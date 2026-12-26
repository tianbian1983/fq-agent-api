muban.vfed.二级.title = 'h1&&Text;.fed-col-md3:eq(0)&&Text';
muban.vfed.二级.desc = '.fed-col-md3:eq(3)&&Text;;;.fed-col-md6--span:eq(0)&&Text;.fed-col-md6--span:eq(1)&&Text';
muban.vfed.二级.tabs = '.nav-tabs&&li';
muban.vfed.二级.lists = '.myui-content__list:eq(#id)&&li';
var rule = {
    title:'58\u52a8\u6f2b', // 原"\u5e7b\u542c\u7f51\u542c\u4e66"网站 已更名为 "58\u52a8\u6f2b"
    模板:'vfed',
    host:'http://www.ting38.com',
    // url:'/ting/fyclass-fypage.html',
    url:'/search.php?page=fypage&searchtype=5&tid=fyclassfyfilter',
    filterable:1,//是否启用分类筛选,
    filter_url:'&order={{fl.by}}&area={{fl.area}}&year={{fl.year}}',
    filter:{
        "1":[{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"2024"},{"n":"2023","v":"2023"},{"n":"2022","v":"2022"},{"n":"2021","v":"2021"},{"n":"2020","v":"2020"},{"n":"2019","v":"2019"},{"n":"2018","v":"2018"},{"n":"2017","v":"2017"},{"n":"2016","v":"2016"},{"n":"2015","v":"2015"},{"n":"2014","v":"2014"},{"n":"2013","v":"2013"},{"n":"2012","v":"2012"},{"n":"more","v":"more"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u65f6\u95f4","v":"time"},{"n":"\u4eba\u6c14","v":"hit"},{"n":"\u63a8\u8350","v":"commend"}]}],
        "2":[{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"2024"},{"n":"2023","v":"2023"},{"n":"2022","v":"2022"},{"n":"2021","v":"2021"},{"n":"2020","v":"2020"},{"n":"2019","v":"2019"},{"n":"2018","v":"2018"},{"n":"2017","v":"2017"},{"n":"2016","v":"2016"},{"n":"2015","v":"2015"},{"n":"2014","v":"2014"},{"n":"2013","v":"2013"},{"n":"2012","v":"2012"},{"n":"more","v":"more"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u65f6\u95f4","v":"time"},{"n":"\u4eba\u6c14","v":"hit"},{"n":"\u63a8\u8350","v":"commend"}]}],
        "3":[{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"2024"},{"n":"2023","v":"2023"},{"n":"2022","v":"2022"},{"n":"2021","v":"2021"},{"n":"2020","v":"2020"},{"n":"2019","v":"2019"},{"n":"2018","v":"2018"},{"n":"2017","v":"2017"},{"n":"2016","v":"2016"},{"n":"2015","v":"2015"},{"n":"2014","v":"2014"},{"n":"2013","v":"2013"},{"n":"2012","v":"2012"},{"n":"more","v":"more"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u65f6\u95f4","v":"time"},{"n":"\u4eba\u6c14","v":"hit"},{"n":"\u63a8\u8350","v":"commend"}]}],
        "4":[{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u5927\u9646","v":"\u5927\u9646"},{"n":"\u9999\u6e2f","v":"\u9999\u6e2f"},{"n":"\u53f0\u6e7e","v":"\u53f0\u6e7e"},{"n":"\u65e5\u672c","v":"\u65e5\u672c"},{"n":"\u97e9\u56fd","v":"\u97e9\u56fd"},{"n":"\u6b27\u7f8e","v":"\u6b27\u7f8e"},{"n":"\u6cf0\u56fd","v":"\u6cf0\u56fd"},{"n":"\u5176\u4ed6","v":"\u5176\u4ed6"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"2024"},{"n":"2023","v":"2023"},{"n":"2022","v":"2022"},{"n":"2021","v":"2021"},{"n":"2020","v":"2020"},{"n":"2019","v":"2019"},{"n":"2018","v":"2018"},{"n":"2017","v":"2017"},{"n":"2016","v":"2016"},{"n":"2015","v":"2015"},{"n":"2014","v":"2014"},{"n":"2013","v":"2013"},{"n":"2012","v":"2012"},{"n":"more","v":"more"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u65f6\u95f4","v":"time"},{"n":"\u4eba\u6c14","v":"hit"},{"n":"\u63a8\u8350","v":"commend"}]}]
    },
    filter_def:{
        1:{cateId:'1'},
        2:{cateId:'2'},
        3:{cateId:'3'},
        4:{cateId:'4'}
    },
    searchUrl:'/search.php?page=fypage&searchword=**&searchtype=',
    搜索: '.fed-list-item;a&&title;a&&data-original;.fed-list-remarks&&Text;a&&href',
    lazy:'`js:input = request(input).match(/var now="(.*?)"/)[1];',
}