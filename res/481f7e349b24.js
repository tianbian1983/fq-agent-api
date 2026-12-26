// 发布页 https://www.bdys.me/
var rule = {
    title: '\u54d4\u5600\u5f71\u89c6',
    host: 'https://www.bdys10.com',
    // url: '/s/all/fypage?type=fyclass',
	url: '/s/all/fypage?type=fyclassfyfilter',
	filter_url:'&{{fl.area}}&{{fl.year}}&{{fl.by}}',
	filter: {"0":[{"key":"area","name":"\u5730\u533a","value":[{"n":"\u4e0d\u9650","v":""},{"n":"\u4e2d\u56fd\u5927\u9646","v":"area=\u4e2d\u56fd\u5927\u9646"},{"n":"\u4e2d\u56fd\u9999\u6e2f","v":"area=\u4e2d\u56fd\u9999\u6e2f"},{"n":"\u4e2d\u56fd\u53f0\u6e7e","v":"area=\u4e2d\u56fd\u53f0\u6e7e"},{"n":"\u7f8e\u56fd","v":"area=\u7f8e\u56fd"},{"n":"\u82f1\u56fd","v":"area=\u82f1\u56fd"},{"n":"\u65e5\u672c","v":"area=\u65e5\u672c"},{"n":"\u97e9\u56fd","v":"area=\u97e9\u56fd"},{"n":"\u6cd5\u56fd","v":"area=\u6cd5\u56fd"},{"n":"\u5370\u5ea6","v":"area=\u5370\u5ea6"},{"n":"\u5fb7\u56fd","v":"area=\u5fb7\u56fd"},{"n":"\u897f\u73ed\u7259","v":"area=\u897f\u73ed\u7259"},{"n":"\u610f\u5927\u5229","v":"area=\u610f\u5927\u5229"},{"n":"\u6fb3\u5927\u5229\u4e9a","v":"area=\u6fb3\u5927\u5229\u4e9a"},{"n":"\u6bd4\u5229\u65f6","v":"area=\u6bd4\u5229\u65f6"},{"n":"\u745e\u5178","v":"area=\u745e\u5178"},{"n":"\u8377\u5170","v":"area=\u8377\u5170"},{"n":"\u4e39\u9ea6","v":"area=\u4e39\u9ea6"},{"n":"\u52a0\u62ff\u5927","v":"area=\u52a0\u62ff\u5927"},{"n":"\u4fc4\u7f57\u65af","v":"area=\u4fc4\u7f57\u65af"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"year=2024"},{"n":"2023","v":"year=2023"},{"n":"2022","v":"year=2022"},{"n":"2021","v":"year=2021"},{"n":"2020","v":"year=2020"},{"n":"2019","v":"year=2019"},{"n":"2018","v":"year=2018"},{"n":"2017","v":"year=2017"},{"n":"2016","v":"year=2016"},{"n":"2015","v":"year=2015"},{"n":"2014","v":"year=2014"},{"n":"2013","v":"year=2013"},{"n":"2012","v":"year=2012"},{"n":"2011","v":"year=2011"},{"n":"2010","v":"year=2010"},{"n":"2009","v":"year=2009"},{"n":"2008","v":"year=2008"},{"n":"2007","v":"year=2007"},{"n":"2006","v":"year=2006"},{"n":"2005","v":"year=2005"},{"n":"2004","v":"year=2004"},{"n":"2003","v":"year=2003"},{"n":"2002","v":"year=2002"},{"n":"2001","v":"year=2001"},{"n":"2000","v":"year=2000"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u66f4\u65b0\u65f6\u95f4","v":"order=0"},{"n":"\u8c46\u74e3\u8bc4\u5206","v":"order=1"}]}],"1":[{"key":"area","name":"\u5730\u533a","value":[{"n":"\u4e0d\u9650","v":""},{"n":"\u4e2d\u56fd\u5927\u9646","v":"area=\u4e2d\u56fd\u5927\u9646"},{"n":"\u4e2d\u56fd\u9999\u6e2f","v":"area=\u4e2d\u56fd\u9999\u6e2f"},{"n":"\u4e2d\u56fd\u53f0\u6e7e","v":"area=\u4e2d\u56fd\u53f0\u6e7e"},{"n":"\u7f8e\u56fd","v":"area=\u7f8e\u56fd"},{"n":"\u82f1\u56fd","v":"area=\u82f1\u56fd"},{"n":"\u65e5\u672c","v":"area=\u65e5\u672c"},{"n":"\u97e9\u56fd","v":"area=\u97e9\u56fd"},{"n":"\u6cd5\u56fd","v":"area=\u6cd5\u56fd"},{"n":"\u5370\u5ea6","v":"area=\u5370\u5ea6"},{"n":"\u5fb7\u56fd","v":"area=\u5fb7\u56fd"},{"n":"\u897f\u73ed\u7259","v":"area=\u897f\u73ed\u7259"},{"n":"\u610f\u5927\u5229","v":"area=\u610f\u5927\u5229"},{"n":"\u6fb3\u5927\u5229\u4e9a","v":"area=\u6fb3\u5927\u5229\u4e9a"},{"n":"\u6bd4\u5229\u65f6","v":"area=\u6bd4\u5229\u65f6"},{"n":"\u745e\u5178","v":"area=\u745e\u5178"},{"n":"\u8377\u5170","v":"area=\u8377\u5170"},{"n":"\u4e39\u9ea6","v":"area=\u4e39\u9ea6"},{"n":"\u52a0\u62ff\u5927","v":"area=\u52a0\u62ff\u5927"},{"n":"\u4fc4\u7f57\u65af","v":"area=\u4fc4\u7f57\u65af"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"year=2024"},{"n":"2023","v":"year=2023"},{"n":"2022","v":"year=2022"},{"n":"2021","v":"year=2021"},{"n":"2020","v":"year=2020"},{"n":"2019","v":"year=2019"},{"n":"2018","v":"year=2018"},{"n":"2017","v":"year=2017"},{"n":"2016","v":"year=2016"},{"n":"2015","v":"year=2015"},{"n":"2014","v":"year=2014"},{"n":"2013","v":"year=2013"},{"n":"2012","v":"year=2012"},{"n":"2011","v":"year=2011"},{"n":"2010","v":"year=2010"},{"n":"2009","v":"year=2009"},{"n":"2008","v":"year=2008"},{"n":"2007","v":"year=2007"},{"n":"2006","v":"year=2006"},{"n":"2005","v":"year=2005"},{"n":"2004","v":"year=2004"},{"n":"2003","v":"year=2003"},{"n":"2002","v":"year=2002"},{"n":"2001","v":"year=2001"},{"n":"2000","v":"year=2000"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u66f4\u65b0\u65f6\u95f4","v":"order=0"},{"n":"\u8c46\u74e3\u8bc4\u5206","v":"order=1"}]}]},
	filterable:1,//是否启用分类筛选,
    class_name: '\u7535\u5f71&\u7535\u89c6\u5267',
    class_url: '0&1',
    searchUrl: '/search/**/fypage',
    searchable: 2,//是否启用全局搜索,
    quickSearch: 0,//是否启用快速搜索,
    headers: {
        'User-Agent': 'MOBILE_UA',
    },
    play_parse: true,
    lazy: '',
    limit: 6,
    double: true, // 推荐内容是否双层定位
    推荐:'.row-cards;.card-link;*;img&&data-src;*;*',
    一级:'.row-cards&&.card-link;h3&&Text;img&&src;p&&Text;a&&href',
    二级:{
    	"title":"h2&&Text;.mt-1&&Text",
    	"img":".col-md-auto img&&src",
    	"desc":";;;.mb-md-2:eq(3)&&Text;.mb-md-2:eq(1)&&Text",
    	"content":"#synopsis .card-body&&Text",
    	"tabs":".card-header:eq(1) h3",
    	"lists":"#play-list:eq(#id) a"
	},
    搜索:'.row-cards .row-0;.d-inline-block&&title;img&&src;.d-inline-block&&Text;a&&href',
}