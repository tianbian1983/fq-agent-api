var rule = {
	title:'\u6781\u5f71\u7f51[\u78c1]',
	host:'https://www.jiyingw.net',
	homeUrl:'/',
	url: '/fyclass/page/fypage?',
	//host:'http://127.0.0.1:10079',
	//homeUrl:'/p/0/socks5%253A%252F%252F192.168.101.1%253A1080/https://www.jiyingw.net',
	//url: '/p/0/socks5%253A%252F%252F192.168.101.1%253A1080/https://www.jiyingw.net/fyclass/page/fypage?',
	filter_url:'{{fl.class}}',
	filter:{
		"movie":[{"key":"class","name":"\u6807\u7b7e","value":[{"n":"\u5168\u90e8","v":"movie"},{"n":"4k","v":"tag/4k"}, {"n":"\u4eba\u6027","v":"tag/\u4eba\u6027"}, {"n":"\u4f20\u8bb0","v":"tag/chuanji"}, {"n":"\u513f\u7ae5","v":"tag/\u513f\u7ae5"}, {"n":"\u5192\u9669","v":"tag/adventure"}, {"n":"\u5267\u60c5","v":"tag/\u5267\u60c5"}, {"n":"\u52a0\u62ff\u5927","v":"tag/\u52a0\u62ff\u5927"}, {"n":"\u52a8\u4f5c","v":"tag/dongzuo"}, {"n":"\u52a8\u6f2b","v":"tag/\u52a8\u6f2b"}, {"n":"\u52b1\u5fd7","v":"tag/\u52b1\u5fd7"}, {"n":"\u5386\u53f2","v":"tag/history"}, {"n":"\u53e4\u88c5","v":"tag/\u53e4\u88c5"}, {"n":"\u540c\u6027","v":"tag/gay"}, {"n":"\u559c\u5267","v":"tag/comedy"}, {"n":"\u56fd\u5267","v":"tag/\u56fd\u5267"}, {"n":"\u5947\u5e7b","v":"tag/qihuan"}, {"n":"\u5973\u6027","v":"tag/\u5973\u6027"}, {"n":"\u5bb6\u5ead","v":"tag/family"}, {"n":"\u5fb7\u56fd","v":"tag/\u5fb7\u56fd"}, {"n":"\u6050\u6016","v":"tag/kongbu"}, {"n":"\u60ac\u7591","v":"tag/xuanyi"}, {"n":"\u60ca\u609a","v":"tag/jingsong"}, {"n":"\u610f\u5927\u5229","v":"tag/\u610f\u5927\u5229"}, {"n":"\u6218\u4e89","v":"tag/zhanzheng"}, {"n":"\u6218\u6597","v":"tag/\u6218\u6597"}, {"n":"\u641e\u7b11","v":"tag/\u641e\u7b11"}, {"n":"\u6545\u4e8b","v":"tag/\u6545\u4e8b"}, {"n":"\u6587\u827a","v":"tag/\u6587\u827a"}, {"n":"\u65e5\u5e38","v":"tag/\u65e5\u5e38"}, {"n":"\u65e5\u672c","v":"tag/\u65e5\u672c"}, {"n":"\u65e5\u8bed","v":"tag/\u65e5\u8bed"}, {"n":"\u6821\u56ed","v":"tag/\u6821\u56ed"}, {"n":"\u6b66\u4fa0","v":"tag/wuxia"}, {"n":"\u6cd5\u56fd","v":"tag/\u6cd5\u56fd"}, {"n":"\u6e38\u620f","v":"tag/\u6e38\u620f"}, {"n":"\u707e\u96be","v":"tag/zainan"}, {"n":"\u7231\u60c5","v":"tag/\u7231\u60c5"}, {"n":"\u72af\u7f6a","v":"tag/crime"}, {"n":"\u771f\u4eba\u79c0","v":"tag/zhenrenxiu"}, {"n":"\u77ed\u7247","v":"tag/duanpian"}, {"n":"\u79d1\u5e7b","v":"tag/kehuan"}, {"n":"\u7eaa\u5f55","v":"tag/jilu"}, {"n":"\u7f8e\u5267","v":"tag/meiju"}, {"n":"\u821e\u53f0","v":"tag/stage"}, {"n":"\u897f\u90e8","v":"tag/xibu"}, {"n":"\u8fd0\u52a8","v":"tag/yundong"}, {"n":"\u97e9\u5267","v":"tag/\u97e9\u5267"}, {"n":"\u97e9\u56fd","v":"tag/\u97e9\u56fd"}, {"n":"\u97f3\u4e50","v":"tag/yinyue"}, {"n":"\u9ad8\u6e05\u7535\u5f71","v":"tag/\u9ad8\u6e05\u7535\u5f71"}]}]
	},
	searchUrl: '/?s=**',
	searchable:2,
	quickSearch:0,
	filterable:1,
	headers:{
		'User-Agent': 'PC_UA',
         	'Cookie':'http://127.0.0.1:9978/file:///tvbox/JS/lib/jiyingw.txt',
		'Accept':'*/*',
		'Referer': 'https://www.jiyingw.net/'
	},
	timeout:5000,
	class_name:'\u7535\u5f71&\u7535\u89c6\u5267&\u52a8\u6f2b&\u7efc\u827a&\u5f71\u8bc4',
	class_url:'movie&tv&cartoon&movie/variety&yingping',
	play_parse:true,
	play_json:[{
		re:'*',
		json:{
			parse:0,
			jx:0
		}
	}],
	lazy:'',
	limit:6,
	推荐:'ul#post_container li;a&&title;img&&src;.article entry_post&&Text;a&&href',
        一级:'ul#post_container li;a&&title;img&&src;.article entry_post&&Text;a&&href',
	二级:{
		title:"h1&&Text",
		img:"#post_content img&&src",
		desc:"#post_content&&Text",
		content:"#post_content&&Text",
		tabs:`js:
pdfh=jsp.pdfh;pdfa=jsp.pdfa;pd=jsp.pd;
TABS=[]
let tabsa = [];
let tabsq = [];
let tabsm = false;
let tabse = false;
let d = pdfa(html, '#post_content p a');
d.forEach(function(it) {
	let burl = pdfh(it, 'a&&href');
	if (burl.startsWith("https://www.aliyundrive.com/s/") || burl.startsWith("https://www.alipan.com/s/")){
		tabsa.push("\u963f\u91cc\u96f2\u76e4");
	}else if (burl.startsWith("https://pan.quark.cn/s/")){
		tabsq.push("\u5938\u514b\u7db2\u76e4");
	}else if (burl.startsWith("magnet")){
		tabsm = true;
	}else if (burl.startsWith("ed2k")){
		tabse = true;
	}
});
d = pdfa(html, 'div#down p.down-list3 a');
d.forEach(function(it) {
	let burl = pdfh(it, 'a&&href');
	if (burl.startsWith("https://www.aliyundrive.com/s/") || burl.startsWith("https://www.alipan.com/s/")){
		tabsa.push("\u963f\u91cc\u96f2\u76e4");
	}else if (burl.startsWith("https://pan.quark.cn/s/")){
		tabsq.push("\u5938\u514b\u7db2\u76e4");
	}else if (burl.startsWith("magnet")){
		tabsm = true;
	}else if (burl.startsWith("ed2k")){
		tabse = true;
	}
});
if (tabsm === true){
	TABS.push("\u78c1\u529b");
}
if (tabse === true){
	TABS.push("\u96fb\u9a62");
}
if (false && tabsa.length + tabsq.length > 1){
	TABS.push("\u9078\u64c7\u53f3\u5074\u7dab\u8def");
}
let tmpIndex;
tmpIndex=1;
tabsa.forEach(function(it){
	TABS.push(it + tmpIndex);
	tmpIndex = tmpIndex + 1;
});
tmpIndex=1;
tabsq.forEach(function(it){
	TABS.push(it + tmpIndex);
	tmpIndex = tmpIndex + 1;
});
log('jiyingw TABS >>>>>>>>>>>>>>>>>>' + TABS);
`,
		lists:`js:
log(TABS);
pdfh=jsp.pdfh;pdfa=jsp.pdfa;pd=jsp.pd;
LISTS = [];
let lista = [];
let listq = [];
let listm = [];
let liste = [];
let d = pdfa(html, '#post_content p a');
d.forEach(function(it){
	let burl = pdfh(it, 'a&&href');
	let title = pdfh(it, 'a&&Text');
	log('dygang title >>>>>>>>>>>>>>>>>>>>>>>>>>' + title);
	log('dygang burl >>>>>>>>>>>>>>>>>>>>>>>>>>' + burl);
	let loopresult = title + '$' + burl;
	if (burl.startsWith("https://www.aliyundrive.com/s/") || burl.startsWith("https://www.alipan.com/s/")){
		if (true){
		if (TABS.length==1){
			burl = "http://127.0.0.1:9978/proxy?do=ali&type=push&confirm=0&url=" + encodeURIComponent(burl);
		}else{
			burl = "http://127.0.0.1:9978/proxy?do=ali&type=push&url=" + encodeURIComponent(burl);
		}
		}else{
			burl = 'push://' + burl;
		}
		loopresult = title + '$' + burl;
		lista.push(loopresult);
	}else if (burl.startsWith("https://pan.quark.cn/s/")){
		if (true){
		if (TABS.length==1){
			burl = "http://127.0.0.1:9978/proxy?do=quark&type=push&confirm=0&url=" + encodeURIComponent(burl);
		}else{
			burl = "http://127.0.0.1:9978/proxy?do=quark&type=push&url=" + encodeURIComponent(burl);
		}
		}else{
			burl = 'push://' + burl;
		}
		loopresult = title + '$' + burl;
		listq.push(loopresult);
	}else if (burl.startsWith("magnet")){
		listm.push(loopresult);
	}else if (burl.startsWith("ed2k")){
		liste.push(loopresult);
	}
});
d = pdfa(html, 'div#down p.down-list3 a');
d.forEach(function(it){
	let burl = pdfh(it, 'a&&href');
	let title = pdfh(it, 'a&&Text');
	log('dygang title >>>>>>>>>>>>>>>>>>>>>>>>>>' + title);
	log('dygang burl >>>>>>>>>>>>>>>>>>>>>>>>>>' + burl);
	let loopresult = title + '$' + burl;
	if (burl.startsWith("https://www.aliyundrive.com/s/") || burl.startsWith("https://www.alipan.com/s/")){
		if (true){
		if (TABS.length==1){
			burl = "http://127.0.0.1:9978/proxy?do=ali&type=push&confirm=0&url=" + encodeURIComponent(burl);
		}else{
			burl = "http://127.0.0.1:9978/proxy?do=ali&type=push&url=" + encodeURIComponent(burl);
		}
		}else{
			burl = 'push://' + burl;
		}
		loopresult = title + '$' + burl;
		lista.push(loopresult);
	}else if (burl.startsWith("https://pan.quark.cn/s/")){
		if (true){
		if (TABS.length==1){
			burl = "http://127.0.0.1:9978/proxy?do=quark&type=push&confirm=0&url=" + encodeURIComponent(burl);
		}else{
			burl = "http://127.0.0.1:9978/proxy?do=quark&type=push&url=" + encodeURIComponent(burl);
		}
		}else{
			burl = 'push://' + burl;
		}
		loopresult = title + '$' + burl;
		listq.push(loopresult);
	}else if (burl.startsWith("magnet")){
		listm.push(loopresult);
	}else if (burl.startsWith("ed2k")){
		liste.push(loopresult);
	}
});
if (listm.length>0){
	LISTS.push(listm);
}
if (liste.length>0){
	LISTS.push(liste);
}
if (false && lista.length + listq.length > 1){
	LISTS.push(["\u9078\u64c7\u53f3\u5074\u7dab\u8def\uff0c\u62163\u79d2\u5f8c\u81ea\u52d5\u8df3\u904e$http://127.0.0.1:10079/delay/"]);
}
lista.forEach(function(it){
	LISTS.push([it]);
});
listq.forEach(function(it){
	LISTS.push([it]);
});
`,

	},
	搜索:`js:
pdfh=jsp.pdfh;pdfa=jsp.pdfa;pd=jsp.pd;
if (rule_fetch_params.headers.Cookie.startsWith("http")){
	rule_fetch_params.headers.Cookie=fetch(rule_fetch_params.headers.Cookie);
	let cookie = rule_fetch_params.headers.Cookie;
	setItem(RULE_CK, cookie);
};
log('jiyingw search cookie>>>>>>>>>>>>>>>' + rule_fetch_params.headers.Cookie);
let _fetch_params = JSON.parse(JSON.stringify(rule_fetch_params));
let search_html=request(rule.homeUrl + '?s=' + encodeURIComponent(KEY), _fetch_params);
let d=[];
let dlist = pdfa(search_html, 'h2');
log("jiyingw dlist.length>>>>>>>"+dlist.length);
dlist.forEach(function(it){
	let title = pdfh(it, 'a&&title');
	//if (searchObj.quick === true){
	//	title = KEY;
	//}
	let img = '';
	let content = title;
	let desc = title;
	let url = pd(it, 'a&&href', HOST);
	d.push({
		title:title,
		img:img,
		content:content,
		desc:desc,
		url:url
		})
});
setResult(d);
`,
}
