var rule = {
	title:'\u78c1\u529b\u718a[\u78c1]',
	host:'https://www.cilixiong.com',
	homeUrl:'/top250/index.html',
	// url: '/fyclass/index_(fypage-1).html',
	url: '/fyclassfyfilter-(fypage-1).html',
	filter_url:'-{{fl.class or "0"}}-{{fl.area or "0"}}',
	filter:{
		"1":[{"key":"class","name":"\u7c7b\u578b","value":[{"n":"\u5168\u90e8","v":"0"},{"n":"\u5267\u60c5","v":"1"},{"n":"\u559c\u5267","v":"2"},{"n":"\u60ca\u609a","v":"3"},{"n":"\u52a8\u4f5c","v":"4"},{"n":"\u7231\u60c5","v":"5"},{"n":"\u72af\u7f6a","v":"6"},{"n":"\u6050\u6016","v":"7"},{"n":"\u5192\u9669","v":"8"},{"n":"\u60ac\u7591","v":"9"},{"n":"\u79d1\u5e7b","v":"10"},{"n":"\u5bb6\u5ead","v":"11"},{"n":"\u5947\u5e7b","v":"12"},{"n":"\u52a8\u753b","v":"13"},{"n":"\u6218\u4e89","v":"14"},{"n":"\u5386\u53f2","v":"15"},{"n":"\u4f20\u8bb0","v":"16"},{"n":"\u97f3\u4e50","v":"17"},{"n":"\u6b4c\u821e","v":"18"},{"n":"\u8fd0\u52a8","v":"19"},{"n":"\u897f\u90e8","v":"20"},{"n":"\u707e\u96be","v":"21"},{"n":"\u53e4\u88c5","v":"22"},{"n":"\u60c5\u8272","v":"23"},{"n":"\u540c\u6027","v":"24"},{"n":"\u513f\u7ae5","v":"25"},{"n":"\u7eaa\u5f55\u7247","v":"26"}]},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":"0"},{"n":"\u5927\u9646","v":"1"},{"n":"\u9999\u6e2f","v":"2"},{"n":"\u53f0\u6e7e","v":"3"},{"n":"\u7f8e\u56fd","v":"4"},{"n":"\u65e5\u672c","v":"5"},{"n":"\u97e9\u56fd","v":"6"},{"n":"\u82f1\u56fd","v":"7"},{"n":"\u6cd5\u56fd","v":"8"},{"n":"\u5fb7\u56fd","v":"9"},{"n":"\u5370\u5ea6","v":"10"},{"n":"\u6cf0\u56fd","v":"11"},{"n":"\u4e39\u9ea6","v":"12"},{"n":"\u745e\u5178","v":"13"},{"n":"\u5df4\u897f","v":"14"},{"n":"\u52a0\u62ff\u5927","v":"15"},{"n":"\u4fc4\u7f57\u65af","v":"16"},{"n":"\u610f\u5927\u5229","v":"17"},{"n":"\u6bd4\u5229\u65f6","v":"18"},{"n":"\u7231\u5c14\u5170","v":"19"},{"n":"\u897f\u73ed\u7259","v":"20"},{"n":"\u6fb3\u5927\u5229\u4e9a","v":"21"},{"n":"\u6ce2\u5170","v":"22"},{"n":"\u571f\u8033\u5176","v":"23"},{"n":"\u8d8a\u5357","v":"24"}]}],
		"2":[{"key":"class","name":"\u7c7b\u578b","value":[{"n":"\u5168\u90e8","v":"0"},{"n":"\u5267\u60c5","v":"1"},{"n":"\u559c\u5267","v":"2"},{"n":"\u60ca\u609a","v":"3"},{"n":"\u52a8\u4f5c","v":"4"},{"n":"\u7231\u60c5","v":"5"},{"n":"\u72af\u7f6a","v":"6"},{"n":"\u6050\u6016","v":"7"},{"n":"\u5192\u9669","v":"8"},{"n":"\u60ac\u7591","v":"9"},{"n":"\u79d1\u5e7b","v":"10"},{"n":"\u5bb6\u5ead","v":"11"},{"n":"\u5947\u5e7b","v":"12"},{"n":"\u52a8\u753b","v":"13"},{"n":"\u6218\u4e89","v":"14"},{"n":"\u5386\u53f2","v":"15"},{"n":"\u4f20\u8bb0","v":"16"},{"n":"\u97f3\u4e50","v":"17"},{"n":"\u6b4c\u821e","v":"18"},{"n":"\u8fd0\u52a8","v":"19"},{"n":"\u897f\u90e8","v":"20"},{"n":"\u707e\u96be","v":"21"},{"n":"\u53e4\u88c5","v":"22"},{"n":"\u60c5\u8272","v":"23"},{"n":"\u540c\u6027","v":"24"},{"n":"\u513f\u7ae5","v":"25"},{"n":"\u7eaa\u5f55\u7247","v":"26"}]},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":"0"},{"n":"\u5927\u9646","v":"1"},{"n":"\u9999\u6e2f","v":"2"},{"n":"\u53f0\u6e7e","v":"3"},{"n":"\u7f8e\u56fd","v":"4"},{"n":"\u65e5\u672c","v":"5"},{"n":"\u97e9\u56fd","v":"6"},{"n":"\u82f1\u56fd","v":"7"},{"n":"\u6cd5\u56fd","v":"8"},{"n":"\u5fb7\u56fd","v":"9"},{"n":"\u5370\u5ea6","v":"10"},{"n":"\u6cf0\u56fd","v":"11"},{"n":"\u4e39\u9ea6","v":"12"},{"n":"\u745e\u5178","v":"13"},{"n":"\u5df4\u897f","v":"14"},{"n":"\u52a0\u62ff\u5927","v":"15"},{"n":"\u4fc4\u7f57\u65af","v":"16"},{"n":"\u610f\u5927\u5229","v":"17"},{"n":"\u6bd4\u5229\u65f6","v":"18"},{"n":"\u7231\u5c14\u5170","v":"19"},{"n":"\u897f\u73ed\u7259","v":"20"},{"n":"\u6fb3\u5927\u5229\u4e9a","v":"21"},{"n":"\u6ce2\u5170","v":"22"},{"n":"\u571f\u8033\u5176","v":"23"},{"n":"\u8d8a\u5357","v":"24"}]}]
	},
	searchUrl: '/e/search/index.php#classid=1,2&show=title&tempid=1&keyboard=**;post',
	searchable:2,
	quickSearch:0,
	filterable:1,
	headers:{
		'User-Agent': 'MOBILE_UA'
	},
	timeout:5000,
	class_name:'\u7535\u5f71&\u5267\u96c6&\u8c46\u74e3\u7535\u5f71Top250&IMDB Top250&\u9ad8\u5206\u60ac\u7591\u7247&\u9ad8\u5206\u559c\u5267\u7247&\u9ad8\u5206\u4f20\u8bb0\u7247&\u9ad8\u5206\u7231\u60c5\u7247&\u9ad8\u5206\u72af\u7f6a\u7247&\u9ad8\u5206\u6050\u6016\u7247&\u9ad8\u5206\u5192\u9669\u7247&\u9ad8\u5206\u6b66\u4fa0\u7247&\u9ad8\u5206\u5947\u5e7b\u7247&\u9ad8\u5206\u5386\u53f2\u7247&\u9ad8\u5206\u6218\u4e89\u7247&\u9ad8\u5206\u6b4c\u821e\u7247&\u9ad8\u5206\u707e\u96be\u7247&\u9ad8\u5206\u60c5\u8272\u7247&\u9ad8\u5206\u897f\u90e8\u7247&\u9ad8\u5206\u97f3\u4e50\u7247&\u9ad8\u5206\u79d1\u5e7b\u7247&\u9ad8\u5206\u52a8\u4f5c\u7247&\u9ad8\u5206\u52a8\u753b\u7247&\u9ad8\u5206\u7eaa\u5f55\u7247&\u51b7\u95e8\u4f73\u7247',
	class_url:'1&2&/top250/&/s/imdbtop250/&/s/suspense/&/s/comedy/&/s/biopic/&/s/romance/&/s/crime/&/s/horror/&/s/adventure/&/s/martial/&/s/fantasy/&/s/history/&/s/war/&/s/musical/&/s/disaster/&/s/erotic/&/s/west/&/s/music/&/s/sci-fi/&s/action/&/s/animation/&/s/documentary/&/s/unpopular/',
	play_parse:true,
	lazy:'',
	limit:6,
	推荐: `js:
		pdfh=jsp.pdfh;pdfa=jsp.pdfa;pd=jsp.pd;
		var d = [];
		var html = request(input);
		var list = pdfa(html, 'body&&.col');
		list.forEach(it => {
			d.push({
				title: pdfh(it, 'h2&&Text'),
				desc: pdfh(it, '.me-auto&&Text') + '\u5206 / ' + pdfh(it, '.small&&Text'),
				// pic_url: pd(it, '.card-img&&style'), // 只有 影视TV&爱佬版 有图片
				pic_url: /!'/.test(pd(it, '.card-img&&style'))?pd(it, '.card-img&&style'):pd(it, '.card-img&&style').replaceAll("'",""), // \u517c\u5bb9 \u5f71\u89c6TV&\u7231\u4f6c\u7248 \u4ee5\u5916\u7684\u5176\u5b83\u58f3\u5b50
				url: pd(it, 'a&&href')
			});
		})
		setResult(d);
	`,
	\u4e00\u7ea7: `js:
		pdfh=jsp.pdfh;pdfa=jsp.pdfa;pd=jsp.pd;
		var d = [];
		if (MY_CATE !== '1' && MY_CATE !== '2') {
			let turl = (MY_PAGE === 1)? 'index' : 'index_'+ MY_PAGE;
			input = HOST + MY_CATE + turl + '.html';
		}
		var html = request(input);
		var list = pdfa(html, 'body&&.col');
		list.forEach(it => {
			d.push({
				title: pdfh(it, 'h2&&Text'),
				desc: pdfh(it, '.me-auto&&Text') + '\u5206 / ' + pdfh(it, '.small&&Text'),
				// pic_url: pdfh(it, '.card-img&&style'), // \u53ea\u6709 \u5f71\u89c6TV&\u7231\u4f6c\u7248 \u6709\u56fe\u7247
				pic_url: /!'/.test(pd(it, '.card-img&&style'))?pd(it, '.card-img&&style'):pd(it, '.card-img&&style').replaceAll("'",""), // \u517c\u5bb9 \u5f71\u89c6TV&\u7231\u4f6c\u7248 \u4ee5\u5916\u7684\u5176\u5b83\u58f3\u5b50
				url: pd(it, 'a&&href')
			});
		})
		setResult(d);
	`,
	\u4e8c\u7ea7:{
		title:'h1&&Text;p.mb-2:eq(4)&&Text',
		desc:'p.mb-2:eq(1)&&Text;;;p.mb-2:eq(7)&&Text;p.mb-2:eq(5)&&Text',
		img:'.rounded-2&&src',
		content:'.mv_card_box&&Text',
		// tabs:'js:TABS = ["\u9053\u957f\u78c1\u529b"]',
		// lists:'.mv_down:eq(#id)&&.border-bottom',
		// list_text:'a&&Text',
		// list_url:'a&&href',

		tabs:'js:TABS = ["\u9053\u957f\u78c1\u529b","\u9053\u957f\u5728\u7ebf\u9884\u89c8"]',
		lists:`js:
		log(TABS);
		pdfh=jsp.pdfh;pdfa=jsp.pdfa;pd=jsp.pd;
		LISTS = [];
		var dd=[];
		TABS.forEach(function(tab) {
			if (/\u9053\u957f\u78c1\u529b/.test(tab)) {
				var d = pdfa(html, '.mv_down&&.border-bottom');
				d = d.map(function(it) {
					var title = pdfh(it, 'a&&Text');
					log('title >>>>>>>>>>>>>>>>>>>>>>>>>>' + title);
					var burl = pd(it, 'a&&href');
					log('burl >>>>>>>>>>>>>>>>>>>>>>>>>>' + burl);
					return title + '$' + burl
				});
				LISTS.push(d)
			} else if (/\u9053\u957f\u5728\u7ebf\u9884\u89c8/.test(tab)) {
				var d = pd(html, 'iframe&&src');
				if (d) {
					d=['第一集在线播放预览$' + d]
				} else {
					d=['没有预览不要点$http://www.sharenice.net/douyin/23852']
				}
				LISTS.push(d)
			}
		});
		`,
	},
	\u641c\u7d22:'.col;h2&&Text;.card-img&&style;.me-auto&&Text;a&&href',
}