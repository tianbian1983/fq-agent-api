// 永久网址：https://libvio.app
muban.首图2.二级.title = 'h1&&Text;.data:eq(0)&&Text'
muban.首图2.二级.desc = '.data.hidden-xs&&Text;;;.data:eq(1)&&Text;.data:eq(4)&&Text'
muban.首图2.二级.content = '.detail-content&&Text'
var rule = {
	title:'LIBVIO',
	模板:'\u9996\u56fe2',
	// host:'https://tv.libvio.cc',
	host:'https://tv.libvio.cc',
	//hostJs:'print(HOST);let html=request(HOST,{headers:{"User-Agent":PC_UA}});let src=jsp.pdfh(html,"li:eq(0)&&a:eq(0)&&href");print(src);HOST=src',
	// url:'/type/fyclass-fypage.html',
	url:'/show/fyclassfyfilter.html',
	// url:'/show_fyclassfyfilter.html',
	filterable:1,//是否启用分类筛选,
	filter_url:'-{{fl.area}}-{{fl.by}}--{{fl.lang}}----fypage---{{fl.year}}',
	filter: {
		"1":[{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u4e2d\u56fd\u5927\u9646","v":"\u4e2d\u56fd\u5927\u9646"},{"n":"\u4e2d\u56fd\u9999\u6e2f","v":"\u4e2d\u56fd\u9999\u6e2f"},{"n":"\u4e2d\u56fd\u53f0\u6e7e","v":"\u4e2d\u56fd\u53f0\u6e7e"},{"n":"\u7f8e\u56fd","v":"\u7f8e\u56fd"},{"n":"\u6cd5\u56fd","v":"\u6cd5\u56fd"},{"n":"\u82f1\u56fd","v":"\u82f1\u56fd"},{"n":"\u65e5\u672c","v":"\u65e5\u672c"},{"n":"\u97e9\u56fd","v":"\u97e9\u56fd"},{"n":"\u5fb7\u56fd","v":"\u5fb7\u56fd"},{"n":"\u6cf0\u56fd","v":"\u6cf0\u56fd"},{"n":"\u5370\u5ea6","v":"\u5370\u5ea6"},{"n":"\u610f\u5927\u5229","v":"\u610f\u5927\u5229"},{"n":"\u897f\u73ed\u7259","v":"\u897f\u73ed\u7259"},{"n":"\u52a0\u62ff\u5927","v":"\u52a0\u62ff\u5927"},{"n":"\u5176\u4ed6","v":"\u5176\u4ed6"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2023","v":"2023"},{"n":"2022","v":"2022"},{"n":"2021","v":"2021"},{"n":"2020","v":"2020"},{"n":"2019","v":"2019"},{"n":"2018","v":"2018"},{"n":"2017","v":"2017"},{"n":"2016","v":"2016"},{"n":"2015","v":"2015"},{"n":"2014","v":"2014"},{"n":"2013","v":"2013"},{"n":"2012","v":"2012"},{"n":"2011","v":"2011"},{"n":"2010","v":"2010"}]},{"key":"lang","name":"\u8bed\u8a00","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u56fd\u8bed","v":"\u56fd\u8bed"},{"n":"\u82f1\u8bed","v":"\u82f1\u8bed"},{"n":"\u7ca4\u8bed","v":"\u7ca4\u8bed"},{"n":"\u95fd\u5357\u8bed","v":"\u95fd\u5357\u8bed"},{"n":"\u97e9\u8bed","v":"\u97e9\u8bed"},{"n":"\u65e5\u8bed","v":"\u65e5\u8bed"},{"n":"\u6cd5\u8bed","v":"\u6cd5\u8bed"},{"n":"\u5fb7\u8bed","v":"\u5fb7\u8bed"},{"n":"\u5176\u5b83","v":"\u5176\u5b83"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u65f6\u95f4","v":"time"},{"n":"\u4eba\u6c14","v":"hits"},{"n":"\u8bc4\u5206","v":"score"}]}],
		"2":[{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u4e2d\u56fd\u5927\u9646","v":"\u4e2d\u56fd\u5927\u9646"},{"n":"\u4e2d\u56fd\u53f0\u6e7e","v":"\u4e2d\u56fd\u53f0\u6e7e"},{"n":"\u4e2d\u56fd\u9999\u6e2f","v":"\u4e2d\u56fd\u9999\u6e2f"},{"n":"\u97e9\u56fd","v":"\u97e9\u56fd"},{"n":"\u65e5\u672c","v":"\u65e5\u672c"},{"n":"\u7f8e\u56fd","v":"\u7f8e\u56fd"},{"n":"\u6cf0\u56fd","v":"\u6cf0\u56fd"},{"n":"\u82f1\u56fd","v":"\u82f1\u56fd"},{"n":"\u65b0\u52a0\u5761","v":"\u65b0\u52a0\u5761"},{"n":"\u5176\u4ed6","v":"\u5176\u4ed6"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2023","v":"2023"},{"n":"2022","v":"2022"},{"n":"2021","v":"2021"},{"n":"2020","v":"2020"},{"n":"2019","v":"2019"},{"n":"2018","v":"2018"},{"n":"2017","v":"2017"},{"n":"2016","v":"2016"},{"n":"2015","v":"2015"},{"n":"2014","v":"2014"},{"n":"2013","v":"2013"},{"n":"2012","v":"2012"},{"n":"2011","v":"2011"},{"n":"2010","v":"2010"}]},{"key":"lang","name":"\u8bed\u8a00","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u56fd\u8bed","v":"\u56fd\u8bed"},{"n":"\u82f1\u8bed","v":"\u82f1\u8bed"},{"n":"\u7ca4\u8bed","v":"\u7ca4\u8bed"},{"n":"\u95fd\u5357\u8bed","v":"\u95fd\u5357\u8bed"},{"n":"\u97e9\u8bed","v":"\u97e9\u8bed"},{"n":"\u65e5\u8bed","v":"\u65e5\u8bed"},{"n":"\u5176\u5b83","v":"\u5176\u5b83"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u65f6\u95f4","v":"time"},{"n":"\u4eba\u6c14","v":"hits"},{"n":"\u8bc4\u5206","v":"score"}]}],
		"4":[{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u4e2d\u56fd","v":"\u4e2d\u56fd"},{"n":"\u65e5\u672c","v":"\u65e5\u672c"},{"n":"\u6b27\u7f8e","v":"\u6b27\u7f8e"},{"n":"\u5176\u4ed6","v":"\u5176\u4ed6"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2023","v":"2023"},{"n":"2022","v":"2022"},{"n":"2021","v":"2021"},{"n":"2020","v":"2020"},{"n":"2019","v":"2019"},{"n":"2018","v":"2018"},{"n":"2017","v":"2017"},{"n":"2016","v":"2016"},{"n":"2015","v":"2015"},{"n":"2014","v":"2014"},{"n":"2013","v":"2013"},{"n":"2012","v":"2012"},{"n":"2011","v":"2011"},{"n":"2010","v":"2010"},{"n":"2009","v":"2009"},{"n":"2008","v":"2008"},{"n":"2007","v":"2007"},{"n":"2006","v":"2006"},{"n":"2005","v":"2005"},{"n":"2004","v":"2004"}]},{"key":"lang","name":"\u8bed\u8a00","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u56fd\u8bed","v":"\u56fd\u8bed"},{"n":"\u82f1\u8bed","v":"\u82f1\u8bed"},{"n":"\u7ca4\u8bed","v":"\u7ca4\u8bed"},{"n":"\u95fd\u5357\u8bed","v":"\u95fd\u5357\u8bed"},{"n":"\u97e9\u8bed","v":"\u97e9\u8bed"},{"n":"\u65e5\u8bed","v":"\u65e5\u8bed"},{"n":"\u5176\u5b83","v":"\u5176\u5b83"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u65f6\u95f4","v":"time"},{"n":"\u4eba\u6c14","v":"hits"},{"n":"\u8bc4\u5206","v":"score"}]}],
		"27":[{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u65f6\u95f4","v":"time"},{"n":"\u4eba\u6c14","v":"hits"},{"n":"\u8bc4\u5206","v":"score"}]}],
		"15":[{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u65e5\u672c","v":"\u65e5\u672c"},{"n":"\u97e9\u56fd","v":"\u97e9\u56fd"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2023","v":"2023"},{"n":"2022","v":"2022"},{"n":"2021","v":"2021"},{"n":"2020","v":"2020"},{"n":"2019","v":"2019"},{"n":"2018","v":"2018"},{"n":"2017","v":"2017"},{"n":"2016","v":"2016"},{"n":"2015","v":"2015"},{"n":"2014","v":"2014"},{"n":"2013","v":"2013"},{"n":"2012","v":"2012"},{"n":"2011","v":"2011"},{"n":"2010","v":"2010"}]},{"key":"lang","name":"\u8bed\u8a00","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u56fd\u8bed","v":"\u56fd\u8bed"},{"n":"\u82f1\u8bed","v":"\u82f1\u8bed"},{"n":"\u7ca4\u8bed","v":"\u7ca4\u8bed"},{"n":"\u95fd\u5357\u8bed","v":"\u95fd\u5357\u8bed"},{"n":"\u97e9\u8bed","v":"\u97e9\u8bed"},{"n":"\u65e5\u8bed","v":"\u65e5\u8bed"},{"n":"\u5176\u5b83","v":"\u5176\u5b83"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u65f6\u95f4","v":"time"},{"n":"\u4eba\u6c14","v":"hits"},{"n":"\u8bc4\u5206","v":"score"}]}],
		"16":[{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u7f8e\u56fd","v":"\u7f8e\u56fd"},{"n":"\u82f1\u56fd","v":"\u82f1\u56fd"},{"n":"\u5fb7\u56fd","v":"\u5fb7\u56fd"},{"n":"\u52a0\u62ff\u5927","v":"\u52a0\u62ff\u5927"},{"n":"\u5176\u4ed6","v":"\u5176\u4ed6"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2023","v":"2023"},{"n":"2022","v":"2022"},{"n":"2021","v":"2021"},{"n":"2020","v":"2020"},{"n":"2019","v":"2019"},{"n":"2018","v":"2018"},{"n":"2017","v":"2017"},{"n":"2016","v":"2016"},{"n":"2015","v":"2015"},{"n":"2014","v":"2014"},{"n":"2013","v":"2013"},{"n":"2012","v":"2012"},{"n":"2011","v":"2011"},{"n":"2010","v":"2010"}]},{"key":"lang","name":"\u8bed\u8a00","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u56fd\u8bed","v":"\u56fd\u8bed"},{"n":"\u82f1\u8bed","v":"\u82f1\u8bed"},{"n":"\u7ca4\u8bed","v":"\u7ca4\u8bed"},{"n":"\u95fd\u5357\u8bed","v":"\u95fd\u5357\u8bed"},{"n":"\u97e9\u8bed","v":"\u97e9\u8bed"},{"n":"\u65e5\u8bed","v":"\u65e5\u8bed"},{"n":"\u5176\u5b83","v":"\u5176\u5b83"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u65f6\u95f4","v":"time"},{"n":"\u4eba\u6c14","v":"hits"},{"n":"\u8bc4\u5206","v":"score"}]}]
	},
	headers:{//网站的请求头,完整支持所有的,常带ua和cookies
		'User-Agent':'MOBILE_UA'
	},
	class_parse:'.stui-header__menu li:gt(0):lt(7);a&&Text;a&&href;/(\\d+).html',
	// class_parse:'.stui-header__menu li;a&&Text;a&&href;/.*_(\\d+).html',
	tab_exclude: '\u767e\u5ea6',
	pagecount:{"27":1},
	二级: {
		"title": ".stui-content__detail .title&&Text;.stui-content__detail p:eq(-2)&&Text",
		"img": ".stui-content__thumb .lazyload&&data-original",
		"desc": ".stui-content__detail p:eq(0)&&Text;.stui-content__detail p:eq(1)&&Text;.stui-content__detail p:eq(2)&&Text",
		"content": ".detail&&Text",
		"tabs": `js:
pdfh=jsp.pdfh;pdfa=jsp.pdfa;pd=jsp.pd;
TABS=[];
let tabsq=[];
let tabsm3u8=[];
let d = pdfa(html, 'div.stui-vodlist__head');
d.forEach(function(it) {
	let name = pdfh(it, 'h3&&Text');
	if (!/(猜你|喜欢|剧情|热播)/.test(name)){
		log("libvio tabs name>>>>>>>>>>>>>>>" + name);
		if (name.includes("\u5938\u514b")){
			tabsq.push("\u5938\u514b\u7db2\u76e4");
		}else if (name.includes("\u963f\u91cc")){
			tabsq.push("\u963f\u91cc\u96f2\u76e4");
		}else{
			tabsm3u8.push(name);
		}
	}
});
if (tabsq.length==1){
	TABS=TABS.concat(tabsq);
}else{
	let tmpIndex=1;
	tabsq.forEach(function(it){
		TABS.push(it+tmpIndex);
		tmpIndex++;
	});
}
TABS=TABS.concat(tabsm3u8);
log('libvio TABS >>>>>>>>>>>>>>>>>>' + TABS);
`,
		"lists":`js:
pdfh=jsp.pdfh;pdfa=jsp.pdfa;pd=jsp.pd;
LISTS = [];
let listq=[];
let listm3u8=[];
let d = pdfa(html, 'div.stui-vodlist__head');
d.forEach(function(it){
	let name = pdfh(it, 'h3&&Text');
	if (!/(猜你|喜欢|剧情|热播)/.test(name)){
		log("libvio tabs name>>>>>>>>>>>>>>>" + name);
		let durl = pdfa(it, 'ul li');
		let dd = [];
		durl.forEach(function(it1){
			let dhref = pd(it1, 'a&&href', HOST);
			let dname = pdfh(it1, 'a&&Text');
			dd.push(dname + "$" + dhref);
		});
		if (/(夸克|阿里)/.test(name)){
			listq.push(dd);
		}else{
			listm3u8.push(dd);
		}
	}
});
LISTS=LISTS.concat(listq);
LISTS=LISTS.concat(listm3u8);
`,
	},
	lazy:`js: 
log("libvio lazy player input>>>>>>>>>>>>"+input);
var html = JSON.parse(request(input).match(/r player_.*?=(.*?)</)[1]);
log("libvio lazy player json>>>>>>>>>>>>"+JSON.stringify(html));
var url = html.url;
var from = html.from;
var next = html.link_next;
var id = html.id;
var nid = html.nid;
if (/(aliyundrive.com|quark.cn|alipan.com)/.test(url)){
	let confirm = "";
	if (TABS.length==1){
		confirm="&confirm=0";
	}
	let type="ali";
	if (url.includes("aliyundrive.com") || url.includes("alipan.com")){
		type = "ali";
	}else if (url.includes("quark.cn")){
		type = "quark";
	}
	input = {
		jx: 0,
		url: 'http://127.0.0.1:9978/proxy?do=' + type +'&type=push' + confirm + '&url=' + encodeURIComponent(url),
		parse: 0
	}
}else{
	var paurl = request("https://libvio.cc/static/player/" + from + ".js").match(/ src="(.*?)'/)[1];
	if (/https/.test(paurl)) {
		var purl = paurl + url + "&next=" + next + "&id=" + id + "&nid=" + nid;
		input = {
			jx: 0,
			url: request(purl).match(/var .* = '(.*?)'/)[1],
			parse: 0
		}
	}
}
`,
	searchUrl:'/index.php/ajax/suggest?mid=1&wd=**&limit=50',
	detailUrl:'/detail/fyid.html', //\u975e\u5fc5\u586b,\u4e8c\u7ea7\u8be6\u60c5\u62fc\u63a5\u94fe\u63a5
	// detailUrl:'/detail_fyid.html', //\u975e\u5fc5\u586b,\u4e8c\u7ea7\u8be6\u60c5\u62fc\u63a5\u94fe\u63a5
	// searchUrl:'/search/**----------fypage---.html',
	\u641c\u7d22:'json:list;name;pic;;id',
}
