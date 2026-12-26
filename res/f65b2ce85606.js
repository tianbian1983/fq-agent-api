var rule = {
	title:'6V\u65b0\u7248[\u78c1]',
	host:'http://www.xb6v.com',
	// host:'https://www.66s6.net',
	// url: '/fyclass/index_fypage.html[/fyclass/index.html]',
	url: '/fyclassfyfilter/index_fypage.html[/fyclassfyfilter/index.html]',
	filter_url:'{{fl.class}}',
	filter:{
		"dianshiju":[{"key":"class","name":"\u7c7b\u578b","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u56fd\u5267","v":"/guoju"},{"n":"\u65e5\u97e9\u5267","v":"/rihanju"},{"n":"\u6b27\u7f8e\u5267","v":"/oumeiju"}]}]
	},
	searchUrl: '/e/search/index.php#show=title&tempid=1&tbname=article&mid=1&dopost=search&submit=&keyboard=**;post',
	searchable:2,
	quickSearch:0,
	filterable:1,
	headers:{
		'User-Agent': 'MOBILE_UA'
	},
	timeout:5000,
	class_parse:'#menus&&li:gt(1);a&&Text;a&&href;.*/(.*)/',
	cate_exclude:'\u6b27\u7f8e\u5267|\u65e7\u72486v',
	play_parse:true,
	limit:6,
	推荐: '*',
	一级: '#post_container&&li;h2&&Text;img&&src;.info_date&&Text;a&&href',
	二级: {
		"title": "#content&&h1&&Text;.info_category&&Text",
		"img": "#post_content&&img&&src",
		"desc": ";;;#post_content&&p:eq(0)&&Text;#post_content&&p:eq(2)&&Text",
		"content": "#post_content&&p:eq(1)&&Text",
		"tabs": `js:
			TABS = ["\u9053\u957f\u78c1\u529b"];
			let tabs = pdfa(html, '#content&&h3:not(:contains(\u7f51\u76d8))');
			tabs.forEach((it) => {
				TABS.push(pdfh(it, "body&&Text").replace('\u64ad\u653e\u5730\u5740','\u9053\u957f\u5728\u7ebf').replace('\uff08\u65e0\u63d2\u4ef6 \u6781\u901f\u64ad\u653e\uff09','\u4e00').replace('\uff08\u65e0\u9700\u5b89\u88c5\u63d2\u4ef6\uff09','\u4e8c'))
			});
		`,
		"lists": `js:
			log(TABS);
			pdfh=jsp.pdfh;pdfa=jsp.pdfa;pd=jsp.pd;
			LISTS = [];
			let i = 1;
			TABS.forEach(function(tab) {
				if (/道长磁力/.test(tab)) {
					var d = pdfa(html, '.context&&td');
					d = d.map(function(it) {
						var title = pdfh(it, 'a&&Text');
						var burl = pd(it, 'a&&href');
						return title + '$' + burl
					});
					LISTS.push(d)
				} else if (/道长在线/.test(tab) && i <= TABS.length-1) {
					var d = pdfa(html, '.context&&.widget:eq(list_idx)&&a'.replace("list_idx", i));
					d = d.map(function(it) {
						var title = pdfh(it, 'a&&Text');
						var burl = pd(it, 'a&&href');
						return title + '$' + burl
					});
					LISTS.push(d)
					i = i + 1;
				}
			});
		`,
	},
	搜索: '*',
}