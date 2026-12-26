var rule = {
	title: '348\u7535\u5f71\u7f51',
	host: 'https://www.348z.com',
	// url:'/vodshow/id/fyclass/page/fypage.html',
	url: '/vodshow/id/fyfilter.html',
	filterable: 1,//是否启用分类筛选,
	filter_url: '{{fl.cateId}}{{fl.area}}/page/fypage{{fl.year}}',
	filter: 
	{
		"37":[{"key":"cateId","name":"\u5206\u7c7b","value":[{"n":"\u5168\u90e8","v":"37"},{"n":"4K\u7535\u5f71","v":"38"},{"n":"4K\u7535\u89c6\u5267","v":"39"}]},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u5927\u9646","v":"/area/\u5927\u9646"},{"n":"\u9999\u6e2f","v":"/area/\u9999\u6e2f"},{"n":"\u53f0\u6e7e","v":"/area/\u53f0\u6e7e"},{"n":"\u7f8e\u56fd","v":"/area/\u7f8e\u56fd"},{"n":"\u6cd5\u56fd","v":"/area/\u6cd5\u56fd"},{"n":"\u82f1\u56fd","v":"/area/\u82f1\u56fd"},{"n":"\u65e5\u672c","v":"/area/\u65e5\u672c"},{"n":"\u97e9\u56fd","v":"/area/\u97e9\u56fd"},{"n":"\u5fb7\u56fd","v":"/area/\u5fb7\u56fd"},{"n":"\u6cf0\u56fd","v":"/area/\u6cf0\u56fd"},{"n":"\u5370\u5ea6","v":"/area/\u5370\u5ea6"},{"n":"\u610f\u5927\u5229","v":"/area/\u610f\u5927\u5229"},{"n":"\u897f\u73ed\u7259","v":"/area/\u897f\u73ed\u7259"},{"n":"\u52a0\u62ff\u5927","v":"/area/\u52a0\u62ff\u5927"},{"n":"\u5176\u4ed6","v":"/area/\u5176\u4ed6"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"/year/2024"},{"n":"2023","v":"/year/2023"},{"n":"2022","v":"/year/2022"},{"n":"2021","v":"/year/2021"},{"n":"2020","v":"/year/2020"},{"n":"2019","v":"/year/2019"},{"n":"2018","v":"/year/2018"},{"n":"2017","v":"/year/2017"},{"n":"2016","v":"/year/2016"},{"n":"2015","v":"/year/2015"},{"n":"2014","v":"/year/2014"},{"n":"2013","v":"/year/2013"},{"n":"2012","v":"/year/2012"},{"n":"2011","v":"/year/2011"},{"n":"2010","v":"/year/2010"}]}],
		"1":[{"key":"cateId","name":"\u5206\u7c7b","value":[{"n":"\u5168\u90e8","v":"1"},{"n":"\u52a8\u4f5c\u7247","v":"6"},{"n":"\u559c\u5267\u7247","v":"7"},{"n":"\u7231\u60c5\u7247","v":"8"},{"n":"\u79d1\u5e7b\u7247","v":"9"},{"n":"\u6050\u6016\u7247","v":"10"},{"n":"\u5267\u60c5\u7247","v":"11"},{"n":"\u6218\u4e89\u7247","v":"12"},{"n":"\u7eaa\u5f55\u7247","v":"20"},{"n":"\u707e\u96be\u7247","v":"21"},{"n":"\u9b54\u5e7b\u7247","v":"22"},{"n":"\u9752\u6625\u7247","v":"23"},{"n":"\u72af\u7f6a\u7247","v":"24"},{"n":"\u60ac\u7591\u7247","v":"25"},{"n":"\u5fae\u7535\u5f71","v":"26"},{"n":"\u97f3\u4e50\u7247","v":"27"},{"n":"B\u7ad9\u7535\u5f71","v":"29"}]},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u5927\u9646","v":"/area/\u5927\u9646"},{"n":"\u9999\u6e2f","v":"/area/\u9999\u6e2f"},{"n":"\u53f0\u6e7e","v":"/area/\u53f0\u6e7e"},{"n":"\u7f8e\u56fd","v":"/area/\u7f8e\u56fd"},{"n":"\u6cd5\u56fd","v":"/area/\u6cd5\u56fd"},{"n":"\u82f1\u56fd","v":"/area/\u82f1\u56fd"},{"n":"\u65e5\u672c","v":"/area/\u65e5\u672c"},{"n":"\u97e9\u56fd","v":"/area/\u97e9\u56fd"},{"n":"\u5fb7\u56fd","v":"/area/\u5fb7\u56fd"},{"n":"\u6cf0\u56fd","v":"/area/\u6cf0\u56fd"},{"n":"\u5370\u5ea6","v":"/area/\u5370\u5ea6"},{"n":"\u610f\u5927\u5229","v":"/area/\u610f\u5927\u5229"},{"n":"\u897f\u73ed\u7259","v":"/area/\u897f\u73ed\u7259"},{"n":"\u52a0\u62ff\u5927","v":"/area/\u52a0\u62ff\u5927"},{"n":"\u5176\u4ed6","v":"/area/\u5176\u4ed6"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"/year/2024"},{"n":"2023","v":"/year/2023"},{"n":"2022","v":"/year/2022"},{"n":"2021","v":"/year/2021"},{"n":"2020","v":"/year/2020"},{"n":"2019","v":"/year/2019"},{"n":"2018","v":"/year/2018"},{"n":"2017","v":"/year/2017"},{"n":"2016","v":"/year/2016"},{"n":"2015","v":"/year/2015"},{"n":"2014","v":"/year/2014"},{"n":"2013","v":"/year/2013"},{"n":"2012","v":"/year/2012"},{"n":"2011","v":"/year/2011"},{"n":"2010","v":"/year/2010"}]}],
		"2":[{"key":"cateId","name":"\u5206\u7c7b","value":[{"n":"\u5168\u90e8","v":"2"},{"n":"\u56fd\u4ea7\u5267","v":"13"},{"n":"\u6e2f\u53f0\u5267","v":"14"},{"n":"\u65e5\u97e9\u5267","v":"15"},{"n":"\u6b27\u7f8e\u5267","v":"16"},{"n":"B\u7ad9\u5267\u96c6","v":"49"},{"n":"\u5176\u4ed6\u5267","v":"50"}]},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u5185\u5730","v":"/area/\u5185\u5730"},{"n":"\u97e9\u56fd","v":"/area/\u97e9\u56fd"},{"n":"\u9999\u6e2f","v":"/area/\u9999\u6e2f"},{"n":"\u53f0\u6e7e","v":"/area/\u53f0\u6e7e"},{"n":"\u65e5\u672c","v":"/area/\u65e5\u672c"},{"n":"\u7f8e\u56fd","v":"/area/\u7f8e\u56fd"},{"n":"\u6cf0\u56fd","v":"/area/\u6cf0\u56fd"},{"n":"\u82f1\u56fd","v":"/area/\u82f1\u56fd"},{"n":"\u65b0\u52a0\u5761","v":"/area/\u65b0\u52a0\u5761"},{"n":"\u5176\u4ed6","v":"/area/\u5176\u4ed6"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"/year/2024"},{"n":"2023","v":"/year/2023"},{"n":"2022","v":"/year/2022"},{"n":"2021","v":"/year/2021"},{"n":"2020","v":"/year/2020"},{"n":"2019","v":"/year/2019"},{"n":"2018","v":"/year/2018"},{"n":"2017","v":"/year/2017"},{"n":"2016","v":"/year/2016"},{"n":"2015","v":"/year/2015"},{"n":"2014","v":"/year/2014"},{"n":"2013","v":"/year/2013"},{"n":"2012","v":"/year/2012"},{"n":"2011","v":"/year/2011"},{"n":"2010","v":"/year/2010"}]}],
		"3":[{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u5185\u5730","v":"/area/\u5185\u5730"},{"n":"\u6e2f\u53f0","v":"/area/\u6e2f\u53f0"},{"n":"\u65e5\u97e9","v":"/area/\u65e5\u97e9"},{"n":"\u6b27\u7f8e","v":"/area/\u6b27\u7f8e"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"/year/2024"},{"n":"2023","v":"/year/2023"},{"n":"2022","v":"/year/2022"},{"n":"2021","v":"/year/2021"},{"n":"2020","v":"/year/2020"},{"n":"2019","v":"/year/2019"},{"n":"2018","v":"/year/2018"},{"n":"2017","v":"/year/2017"},{"n":"2016","v":"/year/2016"},{"n":"2015","v":"/year/2015"},{"n":"2014","v":"/year/2014"},{"n":"2013","v":"/year/2013"},{"n":"2012","v":"/year/2012"},{"n":"2011","v":"/year/2011"},{"n":"2010","v":"/year/2010"}]}],
		"4":[{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u56fd\u4ea7","v":"/area/\u56fd\u4ea7"},{"n":"\u65e5\u672c","v":"/area/\u65e5\u672c"},{"n":"\u6b27\u7f8e","v":"/area/\u6b27\u7f8e"},{"n":"\u5176\u4ed6","v":"/area/\u5176\u4ed6"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"/year/2024"},{"n":"2023","v":"/year/2023"},{"n":"2022","v":"/year/2022"},{"n":"2021","v":"/year/2021"},{"n":"2020","v":"/year/2020"},{"n":"2019","v":"/year/2019"},{"n":"2018","v":"/year/2018"},{"n":"2017","v":"/year/2017"},{"n":"2016","v":"/year/2016"},{"n":"2015","v":"/year/2015"},{"n":"2014","v":"/year/2014"},{"n":"2013","v":"/year/2013"},{"n":"2012","v":"/year/2012"},{"n":"2011","v":"/year/2011"},{"n":"2010","v":"/year/2010"}]}]
	},
	filter_def: {
		1:{cateId:'1'},
		2:{cateId:'2'},
		3:{cateId:'3'},
		4:{cateId:'4'},
		37:{cateId:'37'}
	},
	searchUrl: '/vodsearch/page/fypage/wd/**.html',
	searchable: 2,//是否启用全局搜索,
	headers: {//网站的请求头,完整支持所有的,常带ua和cookies
		'User-Agent': 'PC_UA',
	},
	class_parse: '.nav-channel a;a&&Text;a&&href;/(\\d+).html',
	play_parse: true,
	lazy: `js:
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
	double: true, // 推荐内容是否双层定位
	推荐: '.vodlist;*;*;*;*;*',
	一级: '.pack-ykpack;a&&title;.eclazy&&data-original;.pack-prb&&Text;a&&href',
	二级: {
		"title": ".fyy&&Text;.s-top-info-detail&&Text",
		"img": ".g-playicon&&img&&src",
		"desc": ".s-top-info-title span&&Text;;;.item-type&&Text;.item-actor:eq(2)&&Text",
		"content": ".ec-palytcji span&&Text",
		"tabs": ".swiper-wrapper:eq(1) .channelname",
		"lists": ".content_playlist:eq(#id) li"
	},
	搜索: '.pack-packcover.returl.list-top-b;*;*;*;*',
}