// 导航站 https://www.chenluo.wang
var rule={
    title:'\u5c18\u843d\u5f71\u89c6',
    host:'https://www.chenluo.wang',
    hostJs:'print(HOST);let html=request(HOST,{headers:{"User-Agent":PC_UA}});let src=jsp.pdfh(html,"#good&&li:eq(0)&&a&&href");print(src);HOST=src',
    // url:'/whole/fyclass_______0_addtime_fypage.html',
    url:'/whole/fyclassfyfilter.html',
    filterable:1,//是否启用分类筛选,
    filter_url:'_{{fl.area}}_{{fl.class}}__{{fl.year}}___0_{{fl.by or "id"}}__fypage',
    filter:{
        "1":[{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"2024"},{"n":"2023","v":"2023"},{"n":"2022","v":"2022"},{"n":"2021","v":"2021"},{"n":"2020","v":"2020"},{"n":"2019","v":"2019"},{"n":"2018","v":"2018"},{"n":"2017","v":"2017"},{"n":"2016","v":"2016"},{"n":"2015","v":"2015"},{"n":"2014","v":"2014"},{"n":"2013","v":"2013"},{"n":"2012","v":"2012"},{"n":"2011","v":"2011"},{"n":"2010","v":"2010"},{"n":"2009","v":"2009"},{"n":"2008","v":"2008"},{"n":"\u66f4\u65e9","v":"\u66f4\u65e9"}]},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u5927\u9646","v":"\u5927\u9646"},{"n":"\u7f8e\u56fd","v":"\u7f8e\u56fd"},{"n":"\u65e5\u672c","v":"\u65e5\u672c"},{"n":"\u97e9\u56fd","v":"\u97e9\u56fd"},{"n":"\u5176\u4ed6","v":"\u5176\u4ed6"}]},{"key":"class","name":"\u5267\u60c5","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u8b66\u532a\u7247","v":"\u8b66\u532a\u7247"},{"n":"\u6050\u6016\u7247","v":"\u6050\u6016\u7247"},{"n":"\u60ca\u609a\u7247","v":"\u60ca\u609a\u7247"},{"n":"\u60ac\u7591\u7247","v":"\u60ac\u7591\u7247"},{"n":"\u79d1\u5e7b\u7247","v":"\u79d1\u5e7b\u7247"},{"n":"\u6218\u4e89\u7247","v":"\u6218\u4e89\u7247"},{"n":"\u52a8\u4f5c\u7247","v":"\u52a8\u4f5c\u7247"},{"n":"\u559c\u5267\u7247","v":"\u559c\u5267\u7247"},{"n":"\u7231\u60c5\u7247","v":"\u7231\u60c5\u7247"},{"n":"\u5fae\u7535\u5f71","v":"\u5fae\u7535\u5f71"},{"n":"\u7eaa\u5f55\u7247","v":"\u7eaa\u5f55\u7247"},{"n":"\u5267\u60c5\u7247","v":"\u5267\u60c5\u7247"},{"n":"\u5176\u4ed6\u7247","v":"\u5176\u4ed6\u7247"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u6700\u65b0","v":"id"},{"n":"\u65e5\u699c","v":"rhits"},{"n":"\u5468\u699c","v":"zhits"},{"n":"\u6708\u699c","v":"yhits"},{"n":"\u603b\u699c","v":"hits"}]}],
        "2":[{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"2024"},{"n":"2023","v":"2023"},{"n":"2022","v":"2022"},{"n":"2021","v":"2021"},{"n":"2020","v":"2020"},{"n":"2019","v":"2019"},{"n":"2018","v":"2018"},{"n":"2017","v":"2017"},{"n":"2016","v":"2016"},{"n":"2015","v":"2015"},{"n":"2014","v":"2014"},{"n":"2013","v":"2013"},{"n":"2012","v":"2012"},{"n":"2011","v":"2011"},{"n":"2010","v":"2010"},{"n":"2009","v":"2009"},{"n":"2008","v":"2008"},{"n":"\u66f4\u65e9","v":"\u66f4\u65e9"}]},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u5927\u9646","v":"\u5927\u9646"},{"n":"\u7f8e\u56fd","v":"\u7f8e\u56fd"},{"n":"\u65e5\u672c","v":"\u65e5\u672c"},{"n":"\u97e9\u56fd","v":"\u97e9\u56fd"},{"n":"\u5176\u4ed6","v":"\u5176\u4ed6"}]},{"key":"class","name":"\u5267\u60c5","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u56fd\u4ea7\u5267","v":"\u56fd\u4ea7\u5267"},{"n":"\u65e5\u97e9\u5267","v":"\u65e5\u97e9\u5267"},{"n":"\u6b27\u7f8e\u5267","v":"\u6b27\u7f8e\u5267"},{"n":"\u6d77\u5916\u5267","v":"\u6d77\u5916\u5267"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u6700\u65b0","v":"id"},{"n":"\u65e5\u699c","v":"rhits"},{"n":"\u5468\u699c","v":"zhits"},{"n":"\u6708\u699c","v":"yhits"},{"n":"\u603b\u699c","v":"hits"}]}],
        "3":[{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"2024"},{"n":"2023","v":"2023"},{"n":"2022","v":"2022"},{"n":"2021","v":"2021"},{"n":"2020","v":"2020"},{"n":"2019","v":"2019"},{"n":"2018","v":"2018"},{"n":"2017","v":"2017"},{"n":"2016","v":"2016"},{"n":"2015","v":"2015"},{"n":"2014","v":"2014"},{"n":"2013","v":"2013"},{"n":"2012","v":"2012"},{"n":"2011","v":"2011"},{"n":"2010","v":"2010"},{"n":"2009","v":"2009"},{"n":"2008","v":"2008"},{"n":"\u66f4\u65e9","v":"\u66f4\u65e9"}]},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u5927\u9646","v":"\u5927\u9646"},{"n":"\u7f8e\u56fd","v":"\u7f8e\u56fd"},{"n":"\u65e5\u672c","v":"\u65e5\u672c"},{"n":"\u97e9\u56fd","v":"\u97e9\u56fd"},{"n":"\u5176\u4ed6","v":"\u5176\u4ed6"}]},{"key":"class","name":"\u5267\u60c5","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u56fd\u4ea7\u52a8\u6f2b","v":"\u56fd\u4ea7\u52a8\u6f2b"},{"n":"\u65e5\u97e9\u52a8\u6f2b","v":"\u65e5\u97e9\u52a8\u6f2b"},{"n":"\u6b27\u7f8e\u52a8\u6f2b","v":"\u6b27\u7f8e\u52a8\u6f2b"},{"n":"\u52a8\u753b\u7247","v":"\u52a8\u753b\u7247"},{"n":"\u52a8\u6f2b\u7247","v":"\u52a8\u6f2b\u7247"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u6700\u65b0","v":"id"},{"n":"\u65e5\u699c","v":"rhits"},{"n":"\u5468\u699c","v":"zhits"},{"n":"\u6708\u699c","v":"yhits"},{"n":"\u603b\u699c","v":"hits"}]}],
        "4":[{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"2024"},{"n":"2023","v":"2023"},{"n":"2022","v":"2022"},{"n":"2021","v":"2021"},{"n":"2020","v":"2020"},{"n":"2019","v":"2019"},{"n":"2018","v":"2018"},{"n":"2017","v":"2017"},{"n":"2016","v":"2016"},{"n":"2015","v":"2015"},{"n":"2014","v":"2014"},{"n":"2013","v":"2013"},{"n":"2012","v":"2012"},{"n":"2011","v":"2011"},{"n":"2010","v":"2010"},{"n":"2009","v":"2009"},{"n":"2008","v":"2008"},{"n":"\u66f4\u65e9","v":"\u66f4\u65e9"}]},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u5927\u9646","v":"\u5927\u9646"},{"n":"\u7f8e\u56fd","v":"\u7f8e\u56fd"},{"n":"\u65e5\u672c","v":"\u65e5\u672c"},{"n":"\u97e9\u56fd","v":"\u97e9\u56fd"},{"n":"\u5176\u4ed6","v":"\u5176\u4ed6"}]},{"key":"class","name":"\u5267\u60c5","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u5927\u9646\u7efc\u827a","v":"\u5927\u9646\u7efc\u827a"},{"n":"\u65e5\u97e9\u7efc\u827a","v":"\u65e5\u97e9\u7efc\u827a"},{"n":"\u6b27\u7f8e\u7efc\u827a","v":"\u6b27\u7f8e\u7efc\u827a"},{"n":"\u6d77\u5916\u7efc\u827a","v":"\u6d77\u5916\u7efc\u827a"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u6700\u65b0","v":"id"},{"n":"\u65e5\u699c","v":"rhits"},{"n":"\u5468\u699c","v":"zhits"},{"n":"\u6708\u699c","v":"yhits"},{"n":"\u603b\u699c","v":"hits"}]}]
    },
    searchUrl:'/?c=search&cl=**&sort=addtime&order=desc&page=fypage',
    searchable:2,//是否启用全局搜索,
    quickSearch:0,//是否启用快速搜索,
    headers:{
        'User-Agent':'PC_UA'
    },
    class_parse: '.navbar-nav&&li;a&&Text;a&&href;/(\\d+).html',
    play_parse:true,
    // lazy:'js:let purl=jsp.pdfh(request(input),"iframe&&src");input={jx:0,url:purl,parse:1}',
	lazy:`js:
		input = jsp.pdfh(request(input), "iframe&&src").split('url=')[1];
        if (/youku|iqiyi|v\\.qq\\.com|pptv|sohu|le\\.com|1905\\.com|mgtv|bilibili|ixigua/.test(input)) {
			let play_Url = /bilibili/.test(input) ? 'https://jx.xmflv.com/?url=' : 'https://jx.777jiexi.com/player/?url='; // type0的parse
			input = {
				jx: 0,
				url: input,
				playUrl: play_Url,
				parse: 1,
				header: JSON.stringify({
					'user-agent': 'Mozilla/5.0',
				}),
			}
		} else {
			input
		}
	`,
    limit:6,
    推荐:'*',
    一级:'.movie-item-in;a&&title;img&&src;.qtag&&Text;a&&href',
    二级:{
        "title":"h1--span&&Text;tr:eq(2)&&a&&Text",
        "img":".img-thumbnail&&src",
        "desc":"tr:eq(6)&&a&&Text;;;#casts&&Text;tr:eq(0)&&a&&Text",
        "content":"#txtjs&&Text",
        "tabs":"#tvTabs li",
        "lists":".tv-js-list:eq(#id) a"
    },
    搜索:'*',
}