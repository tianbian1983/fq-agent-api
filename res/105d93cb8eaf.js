// 发布页 https://acgfans.org/pub.html
var rule={
	title:'\u6021\u8431\u52a8\u6f2b',
	// host:'https://www.yxdmlove.com',
	host:'https://acgfans.org/pub.html',
	hostJs:'print(HOST);let html=request(HOST,{headers:{"User-Agent":PC_UA}});let src = jsp.pdfh(html,"p:eq(0)&&a&&Text");print(src);HOST=src',//网页域名根动态抓取js代码。通过HOST=赋值
	// url:'/category.html?channel=17&zhonglei=fyclass&orderby=pubdate&totalresult=2999&pageno=fypage',
	url:'/category.html?channel=17&zhonglei=fyclassfyfilter&pageno=fypage',
	filterable:1,//是否启用分类筛选,
	filter_url:'&{{fl.by or "orderby=pubdate"}}&{{fl.year}}&{{fl.area}}&{{fl.sta}}&{{fl.class}}',
	filter: {
		"TV":[{"key":"sta","name":"\u8fdb\u5ea6","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u8fde\u8f7d\u4e2d","v":"status=\u8fde\u8f7d\u4e2d"},{"n":"\u5df2\u5b8c\u7ed3","v":"status=\u5df2\u5b8c\u7ed3"},{"n":"\u672a\u64ad\u653e","v":"status=\u672a\u64ad\u653e"}]},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u65e5\u672c","v":"area=\u65e5\u672c"},{"n":"\u4e2d\u56fd","v":"area=\u4e2d\u56fd"},{"n":"\u6b27\u7f8e","v":"area=\u6b27\u7f8e"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"year=2024"},{"n":"2023","v":"year=2023"},{"n":"2022","v":"year=2022"},{"n":"2021","v":"year=2021"},{"n":"2020","v":"year=2020"},{"n":"2019","v":"year=2019"},{"n":"2018","v":"year=2018"},{"n":"2017","v":"year=2017"},{"n":"2016","v":"year=2016"},{"n":"2015","v":"year=2015"},{"n":"2014","v":"year=2014"},{"n":"2013","v":"year=2013"},{"n":"2012","v":"year=2012"},{"n":"2011","v":"year=2011"},{"n":"2010","v":"year=2010"},{"n":"\u66f4\u65e9","v":"year=2010\u524d"}]},{"key":"class","name":"\u5267\u60c5","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u5192\u9669","v":"jqlx=\u5192\u9669"},{"n":"\u70ed\u8840","v":"jqlx=\u70ed\u8840"},{"n":"\u7231\u60c5","v":"jqlx=\u7231\u60c5"},{"n":"\u641e\u7b11","v":"jqlx=\u641e\u7b11"},{"n":"\u540e\u5bab","v":"jqlx=\u540e\u5bab"},{"n":"\u6821\u56ed","v":"jqlx=\u6821\u56ed"},{"n":"\u673a\u6218","v":"jqlx=\u673a\u6218"},{"n":"\u5e7b\u60f3","v":"jqlx=\u5e7b\u60f3"},{"n":"\u79d1\u5e7b","v":"jqlx=\u79d1\u5e7b"},{"n":"\u7ade\u6280","v":"jqlx=\u7ade\u6280"},{"n":"\u767e\u5408","v":"jqlx=\u767e\u5408"},{"n":"\u803d\u7f8e","v":"jqlx=\u803d\u7f8e"},{"n":"\u60ac\u7591","v":"jqlx=\u60ac\u7591"},{"n":"\u5267\u60c5","v":"jqlx=\u5267\u60c5"},{"n":"\u6218\u4e89","v":"jqlx=\u6218\u4e89"},{"n":"\u6050\u6016","v":"jqlx=\u6050\u6016"},{"n":"\u8fd0\u52a8","v":"jqlx=\u8fd0\u52a8"},{"n":"\u52a8\u4f5c","v":"jqlx=\u52a8\u4f5c"},{"n":"\u7ae5\u8bdd","v":"jqlx=\u7ae5\u8bdd"},{"n":"\u5386\u53f2","v":"jqlx=\u5386\u53f2"},{"n":"\u771f\u4eba","v":"jqlx=\u771f\u4eba"},{"n":"\u5973\u6027\u5411","v":"jqlx=\u5973\u6027\u5411"},{"n":"\u6ce1\u9762\u756a","v":"jqlx=\u6ce1\u9762\u756a"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u65f6\u95f4","v":"orderby=pubdate"},{"n":"\u70ed\u5ea6","v":"orderby=click"}]}],
		"\u5267\u573a\u7248":[{"key":"sta","name":"\u8fdb\u5ea6","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u8fde\u8f7d\u4e2d","v":"status=\u8fde\u8f7d\u4e2d"},{"n":"\u5df2\u5b8c\u7ed3","v":"status=\u5df2\u5b8c\u7ed3"},{"n":"\u672a\u64ad\u653e","v":"status=\u672a\u64ad\u653e"}]},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u65e5\u672c","v":"area=\u65e5\u672c"},{"n":"\u4e2d\u56fd","v":"area=\u4e2d\u56fd"},{"n":"\u6b27\u7f8e","v":"area=\u6b27\u7f8e"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"year=2024"},{"n":"2023","v":"year=2023"},{"n":"2022","v":"year=2022"},{"n":"2021","v":"year=2021"},{"n":"2020","v":"year=2020"},{"n":"2019","v":"year=2019"},{"n":"2018","v":"year=2018"},{"n":"2017","v":"year=2017"},{"n":"2016","v":"year=2016"},{"n":"2015","v":"year=2015"},{"n":"2014","v":"year=2014"},{"n":"2013","v":"year=2013"},{"n":"2012","v":"year=2012"},{"n":"2011","v":"year=2011"},{"n":"2010","v":"year=2010"},{"n":"\u66f4\u65e9","v":"year=2010\u524d"}]},{"key":"class","name":"\u5267\u60c5","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u5192\u9669","v":"jqlx=\u5192\u9669"},{"n":"\u70ed\u8840","v":"jqlx=\u70ed\u8840"},{"n":"\u7231\u60c5","v":"jqlx=\u7231\u60c5"},{"n":"\u641e\u7b11","v":"jqlx=\u641e\u7b11"},{"n":"\u540e\u5bab","v":"jqlx=\u540e\u5bab"},{"n":"\u6821\u56ed","v":"jqlx=\u6821\u56ed"},{"n":"\u673a\u6218","v":"jqlx=\u673a\u6218"},{"n":"\u5e7b\u60f3","v":"jqlx=\u5e7b\u60f3"},{"n":"\u79d1\u5e7b","v":"jqlx=\u79d1\u5e7b"},{"n":"\u7ade\u6280","v":"jqlx=\u7ade\u6280"},{"n":"\u767e\u5408","v":"jqlx=\u767e\u5408"},{"n":"\u803d\u7f8e","v":"jqlx=\u803d\u7f8e"},{"n":"\u60ac\u7591","v":"jqlx=\u60ac\u7591"},{"n":"\u5267\u60c5","v":"jqlx=\u5267\u60c5"},{"n":"\u6218\u4e89","v":"jqlx=\u6218\u4e89"},{"n":"\u6050\u6016","v":"jqlx=\u6050\u6016"},{"n":"\u8fd0\u52a8","v":"jqlx=\u8fd0\u52a8"},{"n":"\u52a8\u4f5c","v":"jqlx=\u52a8\u4f5c"},{"n":"\u7ae5\u8bdd","v":"jqlx=\u7ae5\u8bdd"},{"n":"\u5386\u53f2","v":"jqlx=\u5386\u53f2"},{"n":"\u771f\u4eba","v":"jqlx=\u771f\u4eba"},{"n":"\u5973\u6027\u5411","v":"jqlx=\u5973\u6027\u5411"},{"n":"\u6ce1\u9762\u756a","v":"jqlx=\u6ce1\u9762\u756a"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u65f6\u95f4","v":"orderby=pubdate"},{"n":"\u70ed\u5ea6","v":"orderby=click"}]}],
		"OVA":[{"key":"sta","name":"\u8fdb\u5ea6","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u8fde\u8f7d\u4e2d","v":"status=\u8fde\u8f7d\u4e2d"},{"n":"\u5df2\u5b8c\u7ed3","v":"status=\u5df2\u5b8c\u7ed3"},{"n":"\u672a\u64ad\u653e","v":"status=\u672a\u64ad\u653e"}]},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u65e5\u672c","v":"area=\u65e5\u672c"},{"n":"\u4e2d\u56fd","v":"area=\u4e2d\u56fd"},{"n":"\u6b27\u7f8e","v":"area=\u6b27\u7f8e"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"year=2024"},{"n":"2023","v":"year=2023"},{"n":"2022","v":"year=2022"},{"n":"2021","v":"year=2021"},{"n":"2020","v":"year=2020"},{"n":"2019","v":"year=2019"},{"n":"2018","v":"year=2018"},{"n":"2017","v":"year=2017"},{"n":"2016","v":"year=2016"},{"n":"2015","v":"year=2015"},{"n":"2014","v":"year=2014"},{"n":"2013","v":"year=2013"},{"n":"2012","v":"year=2012"},{"n":"2011","v":"year=2011"},{"n":"2010","v":"year=2010"},{"n":"\u66f4\u65e9","v":"year=2010\u524d"}]},{"key":"class","name":"\u5267\u60c5","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u5192\u9669","v":"jqlx=\u5192\u9669"},{"n":"\u70ed\u8840","v":"jqlx=\u70ed\u8840"},{"n":"\u7231\u60c5","v":"jqlx=\u7231\u60c5"},{"n":"\u641e\u7b11","v":"jqlx=\u641e\u7b11"},{"n":"\u540e\u5bab","v":"jqlx=\u540e\u5bab"},{"n":"\u6821\u56ed","v":"jqlx=\u6821\u56ed"},{"n":"\u673a\u6218","v":"jqlx=\u673a\u6218"},{"n":"\u5e7b\u60f3","v":"jqlx=\u5e7b\u60f3"},{"n":"\u79d1\u5e7b","v":"jqlx=\u79d1\u5e7b"},{"n":"\u7ade\u6280","v":"jqlx=\u7ade\u6280"},{"n":"\u767e\u5408","v":"jqlx=\u767e\u5408"},{"n":"\u803d\u7f8e","v":"jqlx=\u803d\u7f8e"},{"n":"\u60ac\u7591","v":"jqlx=\u60ac\u7591"},{"n":"\u5267\u60c5","v":"jqlx=\u5267\u60c5"},{"n":"\u6218\u4e89","v":"jqlx=\u6218\u4e89"},{"n":"\u6050\u6016","v":"jqlx=\u6050\u6016"},{"n":"\u8fd0\u52a8","v":"jqlx=\u8fd0\u52a8"},{"n":"\u52a8\u4f5c","v":"jqlx=\u52a8\u4f5c"},{"n":"\u7ae5\u8bdd","v":"jqlx=\u7ae5\u8bdd"},{"n":"\u5386\u53f2","v":"jqlx=\u5386\u53f2"},{"n":"\u771f\u4eba","v":"jqlx=\u771f\u4eba"},{"n":"\u5973\u6027\u5411","v":"jqlx=\u5973\u6027\u5411"},{"n":"\u6ce1\u9762\u756a","v":"jqlx=\u6ce1\u9762\u756a"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u65f6\u95f4","v":"orderby=pubdate"},{"n":"\u70ed\u5ea6","v":"orderby=click"}]}],
		"\u5176\u4ed6":[{"key":"sta","name":"\u8fdb\u5ea6","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u8fde\u8f7d\u4e2d","v":"status=\u8fde\u8f7d\u4e2d"},{"n":"\u5df2\u5b8c\u7ed3","v":"status=\u5df2\u5b8c\u7ed3"},{"n":"\u672a\u64ad\u653e","v":"status=\u672a\u64ad\u653e"}]},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u65e5\u672c","v":"area=\u65e5\u672c"},{"n":"\u4e2d\u56fd","v":"area=\u4e2d\u56fd"},{"n":"\u6b27\u7f8e","v":"area=\u6b27\u7f8e"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"year=2024"},{"n":"2023","v":"year=2023"},{"n":"2022","v":"year=2022"},{"n":"2021","v":"year=2021"},{"n":"2020","v":"year=2020"},{"n":"2019","v":"year=2019"},{"n":"2018","v":"year=2018"},{"n":"2017","v":"year=2017"},{"n":"2016","v":"year=2016"},{"n":"2015","v":"year=2015"},{"n":"2014","v":"year=2014"},{"n":"2013","v":"year=2013"},{"n":"2012","v":"year=2012"},{"n":"2011","v":"year=2011"},{"n":"2010","v":"year=2010"},{"n":"\u66f4\u65e9","v":"year=2010\u524d"}]},{"key":"class","name":"\u5267\u60c5","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u5192\u9669","v":"jqlx=\u5192\u9669"},{"n":"\u70ed\u8840","v":"jqlx=\u70ed\u8840"},{"n":"\u7231\u60c5","v":"jqlx=\u7231\u60c5"},{"n":"\u641e\u7b11","v":"jqlx=\u641e\u7b11"},{"n":"\u540e\u5bab","v":"jqlx=\u540e\u5bab"},{"n":"\u6821\u56ed","v":"jqlx=\u6821\u56ed"},{"n":"\u673a\u6218","v":"jqlx=\u673a\u6218"},{"n":"\u5e7b\u60f3","v":"jqlx=\u5e7b\u60f3"},{"n":"\u79d1\u5e7b","v":"jqlx=\u79d1\u5e7b"},{"n":"\u7ade\u6280","v":"jqlx=\u7ade\u6280"},{"n":"\u767e\u5408","v":"jqlx=\u767e\u5408"},{"n":"\u803d\u7f8e","v":"jqlx=\u803d\u7f8e"},{"n":"\u60ac\u7591","v":"jqlx=\u60ac\u7591"},{"n":"\u5267\u60c5","v":"jqlx=\u5267\u60c5"},{"n":"\u6218\u4e89","v":"jqlx=\u6218\u4e89"},{"n":"\u6050\u6016","v":"jqlx=\u6050\u6016"},{"n":"\u8fd0\u52a8","v":"jqlx=\u8fd0\u52a8"},{"n":"\u52a8\u4f5c","v":"jqlx=\u52a8\u4f5c"},{"n":"\u7ae5\u8bdd","v":"jqlx=\u7ae5\u8bdd"},{"n":"\u5386\u53f2","v":"jqlx=\u5386\u53f2"},{"n":"\u771f\u4eba","v":"jqlx=\u771f\u4eba"},{"n":"\u5973\u6027\u5411","v":"jqlx=\u5973\u6027\u5411"},{"n":"\u6ce1\u9762\u756a","v":"jqlx=\u6ce1\u9762\u756a"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u65f6\u95f4","v":"orderby=pubdate"},{"n":"\u70ed\u5ea6","v":"orderby=click"}]}]
	},
	// filter_def:{
	// 	TV:{by:'orderby=pubdate'},
	// 	剧场版:{by:'orderby=pubdate'},
	// 	OVA:{by:'orderby=pubdate'},
	// 	其他:{by:'orderby=pubdate'}
	// },
	searchUrl:'/search.html?keyword=**&PageNo=fypage',
	searchable:2,//是否启用全局搜索,
	headers:{//网站的请求头,完整支持所有的,常带ua和cookies
		'User-Agent': 'PC_UA',
	},
	class_name:'TV&\u5267\u573a\u7248&OVA&\u5176\u4ed6',
	class_url:'TV&\u5267\u573a\u7248&OVA&\u5176\u4ed6',
	play_parse: true,
	lazy:'',
	limit:6,
	// 推荐:'.dhnew.adj li;*;*;*;*',
	推荐:'.dhnew.adj li;a&&title;img&&src;p:eq(-1)&&Text;a&&href',
	// 一级:'.dhnew li;a&&title;img&&src;p:eq(-1)&&Text;a&&href',
	一级:`js:
		let d = [];
		pdfh = jsp.pdfh;pdfa = jsp.pdfa;pd = jsp.pd;
		let html = '';
		let totalresult = getItem("totalresult_" + MY_CATE, '')
		if (totalresult == '') {
			html = request(input);
			totalresult = pdfh(html, ".pageinfo&&strong&&Text");
			setItem("totalresult_" + MY_CATE, totalresult)
        }
		input += '&totalresult=' + getItem("totalresult_" + MY_CATE, '');
		html = request(input);
		let list = pdfa(html, ".dhnew&&li");
		list.forEach(it => {
			d.push({
				title: pdfh(it, "a&&title"),
				desc: pdfh(it, "p:eq(-1)&&Text"),
				pic_url: pd(it, "img&&src"),
				url: pd(it, "a&&href")
			})
		});
		setResult(d)
	`,
	二级:{
		"title":"h1&&Text;.dhxx p:eq(4)&&Text",
		"img":".anime-img&&img&&src",
		"desc":".info1-left li:eq(1)&&Text;.dhxx p:eq(3)&&Text;.dhxx p:eq(2)&&Text;.info1-left li:eq(0)&&Text;.info1-left li:eq(2)&&Text",
		"content":".info2--strong&&Text",
		"tabs":".ol-select li",
		"lists":".ol-content:eq(#id) li"
	},
	// 搜索:'*;*;*;p:eq(3)&&Text;*',
	搜索:'.dhnew li;a&&title;img&&src;p:eq(3)&&Text;a&&href',
}