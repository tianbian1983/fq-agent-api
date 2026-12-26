var rule = {
	title:'\u7f8e\u5267\u8ff7[\u78c1]',
	//host:'https://www.meijumi.net',
	//homeUrl:'/',
	//url: '/fyclass/page/fypage/?',
	host:'http://127.0.0.1:10078',
	homeUrl:'/p/0/s/https://www.meijumi.net/',
	url: '/p/0/s/https://www.meijumi.net/fyclass/page/fypage/?',
	filter_url:'{{fl.class}}',
	filter:{
	},
	searchUrl: '/p/0/s/https://www.meijumi.net/?s=**',
	searchable:2,
	quickSearch:0,
	filterable:0,
	headers:{
		'User-Agent': 'PC_UA',
		'Accept': '*/*',
		'Referer': 'https://www.meijumi.net/'
	},
	timeout:5000,
	class_name:'\u6700\u8fd1\u66f4\u65b0&\u7f8e\u5267&\u7075\u5f02/\u60ca\u609a&\u9b54\u5e7b/\u79d1\u5e7b&\u7f6a\u6848/\u52a8\u4f5c\u8c0d\u6218&\u5267\u60c5/\u5386\u53f2&\u559c\u5267&\u5f8b\u653f/\u533b\u52a1&\u52a8\u6f2b/\u52a8\u753b&\u7eaa\u5f55\u7247&\u7efc\u827a/\u771f\u4eba\u79c0&\u82f1\u5267&\u97e9\u5267',
	class_url:'news&usa&usa/xuanyi&usa/mohuan&usa/zuian&usa/qinggan&usa/xiju&usa/yiwu&usa/katong&usa/jilu&usa/zongyi&en&hanju',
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
	推荐:'',
	推荐:`js:
pdfh=jsp.pdfh;pdfa=jsp.pdfa;pd=jsp.pd;
let d = [];
let html = request(input);
let items;
items = pdfa(html, 'main#main div.hd ul li:has(>a>img)');
items.forEach(it => {
	let burl = rule.homeUrl.replace("https://www.meijumi.net/","") + pd(it, 'a&&href').replace(rule.host, "https://www.meijumi.net");
	d.push({
		title: pdfh(it, 'li&&Text'),
		desc: '',
		pic_url: pd(it, 'img&&src', HOST),
		url: burl
	});
});
items = pdfa(html, 'main#main div.hd div.huandeng span:has(>a>img)');
if (typeof items !== "undefined") {
	items.forEach(it => {
		let burl = rule.homeUrl.replace("https://www.meijumi.net/","") + pd(it, 'a&&href').replace(rule.host, "https://www.meijumi.net");
		d.push({
			title: pdfh(it, 'span&&Text'),
			desc: '',
			pic_url: pd(it, 'img&&src', HOST),
			url: burl
		});
	});
}
items = pdfa(html, 'main#main div#pingbi_gg div:has(>div>a>img)');
if (typeof items !== "undefined") {
	items.forEach(it => {
		let burl = rule.homeUrl.replace("https://www.meijumi.net/","") + pd(it, 'a&&href').replace(rule.host, "https://www.meijumi.net");
		d.push({
			title: pdfh(it, 'a&&title'),
			desc: pdfh(it, 'div&&span b&&Text'),
			pic_url: pd(it, 'img&&src', HOST),
			url: burl
		});
	});
}
items = pdfa(html, 'main#main div#pingbi_gg div:has(>header>div>a)');
if (typeof items !== "undefined") {
	items.forEach(it => {
		let burl = rule.homeUrl.replace("https://www.meijumi.net/","") + pd(it, 'header a&&href').replace(rule.host, "https://www.meijumi.net");
		d.push({
			title: pdfh(it, 'header a&&Text'),
			desc: pdfh(it, 'header&&div span&&Text'),
			pic_url: pd(it, 'figure img&&src', HOST),
			url: burl
		});
	});
}
setResult(d);
`,
	一级:'',
	一级:`js:
pdfh=jsp.pdfh;pdfa=jsp.pdfa;pd=jsp.pd;
let d = [];
if (MY_CATE !== "news" ){
	let html = request(input);
	let list = pdfa(html, 'div#post_list_box article');
	list.forEach(it => {
		let burl = rule.homeUrl.replace("https://www.meijumi.net/","") + pd(it, 'header a&&href').replace(rule.host, "https://www.meijumi.net");
		d.push({
			title: pdfh(it, 'header a&&Text'),
			desc: pdfh(it, 'div.entry-content span:eq(1)&&Text'),
			pic_url: pd(it, 'figure img&&src', HOST),
			url: burl
		});
	})
}else{
	input = rule.homeUrl + MY_CATE + '/';
	let html = request(input);
	let list = pdfa(html, 'article ol&&li');
	list.forEach(it => {
		let burl = rule.homeUrl.replace("https://www.meijumi.net/","") + pd(it, 'a&&href').replace(rule.host, "https://www.meijumi.net");
		d.push({
			title: pdfh(it, 'a&&Text'),
			desc: pdfh(it, 'li&&span:eq(3)&&Text') + ' / \u66f4\u65b0' + pdfh(it, 'li&&span:eq(1)&&Text'),
			pic_url: '',
			url: burl
		});
	})
}
setResult(d);
	`,
	二级:{
		title:"article&&header&&h1&&Text",
		img:"article div.single-content img&&src",
		desc:"article div.single-content blockquote&&Text",
		content:"article div.single-content table&&Text",
		tabs:`js:
pdfh=jsp.pdfh;pdfa=jsp.pdfa;pd=jsp.pd;
TABS=[]
let playGroups = [];
let d = pdfa(html, 'article div.single-content&&p:has(>a)');
d.forEach(function(it) {
	let playObj = {"ali":{},"quark":{},"magnet":{}};
	let playUrls = pdfa(it, 'a');
	let title="";
	playUrls.forEach(function(playUrl) {
		let purl = pdfh(playUrl, 'a&&href');
		if (true || title === ""){
			title = pdfh(playUrl, 'a&&Text');
		}
		if (purl.startsWith("magnet")){
			let magfn = title;
			try {
				magfn = purl.match(/(^|&)dn=([^&]*)(&|$)/)[2];
			}catch(e){
				magfn = title;
			}
			let resolution = "unknown";
			try {
				resolution = magfn.match(/(1080|720|2160|4k|4K)/)[1];
			}catch(e){
				resolution = "unknown";
			}
			magfn = resolution + "." + magfn;
			log("tabs magnet filename>>>>>>>>>>>" + magfn);
			playObj["magnet"][purl]=magfn;
	        }else if (burl.startsWith("https://www.aliyundrive.com/s/") || burl.startsWith("https://www.alipan.com/s/")){
			playObj["ali"][purl]=title;
		}else if (purl.startsWith("https://pan.quark.cn/s/")){
			playObj["quark"][purl]=title;
		}
	});
	playGroups.push(playObj);

});
LISTS.push(playGroups);
let groupIndex = 1;
let haveDelay = false;
playGroups.forEach(function (it) {
	let magCount = Object.keys(it["magnet"]).length;
	let aliCount = Object.keys(it["ali"]).length;
	let quarkCount = Object.keys(it["quark"]).length;
	let haveMag = false;
	if (magCount==0 && aliCount!==1 && quarkCount!==1 ){

	}else{
		if (magCount>0){
			TABS.push("\u78c1\u529b" + groupIndex);
			haveMag = true;
			haveDelay = true;
		}
		if (aliCount === 1){
			if (false && !haveMag && !haveDelay){
				haveDelay = true;
				TABS.push("\u9078\u64c7\u53f3\u5074\u7dab\u8def");
			}
			TABS.push("\u963f\u91cc\u96f2\u76e4" + groupIndex);
		}
		if (quarkCount === 1){
			if (false && !haveMag && !haveDelay){
				haveDelay = true;
				TABS.push("\u9078\u64c7\u53f3\u5074\u7dab\u8def");
			}
			TABS.push("\u5938\u514b\u7db2\u76e4" + groupIndex);
		}
		groupIndex = groupIndex + 1;
	}
});
log('meijumi TABS >>>>>>>>>>>>>>>>>>' + TABS);
`,
		lists:`js:
log(TABS);
pdfh=jsp.pdfh;pdfa=jsp.pdfa;pd=jsp.pd;
let playGroups = [];
if (false && LISTS.length>0 && typeof LISTS[0] === "object"){
	playGroups = LISTS.shift();
}else{
	let d = pdfa(html, 'article div.single-content&&p:has(>a)');
	d.forEach(function(it) {
		let playObj = {"ali":{},"quark":{},"magnet":{}};
		let playUrls = pdfa(it, 'a');
		let title="";
		playUrls.forEach(function(playUrl) {
			let purl = pdfh(playUrl, 'a&&href');
			if (true || title === ""){
				title = pdfh(playUrl, 'a&&Text');
			}
			if (purl.startsWith("magnet")){
				let magfn = title;
				try {
					magfn = purl.match(/(^|&)dn=([^&]*)(&|$)/)[2];
				}catch(e){
					magfn = title;
				}
				let resolution = "unknown";
				try {
					resolution = magfn.match(/(1080|720|2160|4k|4K)/)[1];
				}catch(e){
					resolution = "unknown";
				}
				magfn = resolution + "." + magfn;
				log("tabs magnet filename>>>>>>>>>>>" + magfn);
				playObj["magnet"][purl]=magfn;
			}else if (burl.startsWith("https://www.aliyundrive.com/s/") || burl.startsWith("https://www.alipan.com/s/")){
				playObj["ali"][purl]=title;
			}else if (purl.startsWith("https://pan.quark.cn/s/")){
				playObj["quark"][purl]=title;
			}
		});
		playGroups.push(playObj);

	});
}
LISTS = [];
let haveDelay = false;
playGroups.forEach(function(it){
	let haveMag = false;
	if (Object.keys(it["magnet"]).length>0){
		haveMag = true;
		haveDelay = true;
		let d = [];
		for(const key in it["magnet"]){
			if (it["magnet"].hasOwnProperty(key)){
				let title = it["magnet"][key];
				let burl = key;
				log('meijumi magnet title >>>>>>>>>>>>>>>>>>>>>>>>>>' + title);
				log('meijumi magnet burl >>>>>>>>>>>>>>>>>>>>>>>>>>' + burl);
				d.push(title + '$' + burl);
			}
		}
		d.sort();
		let newd = [];
		d.forEach(it=>{
			newd.push(it.substring(it.indexOf(".")+1));
		});
		LISTS.push(newd);
	}
	if (Object.keys(it["ali"]).length==1){
		let d = [];
		for(const key in it["ali"]){
			if (it["ali"].hasOwnProperty(key)){
				let title = it["ali"][key];
				let burl = "http://127.0.0.1:9978/proxy?do=ali&type=push&url=" + encodeURIComponent(key);
				//let burl = "push://" + key;
				log('meijumi ali title >>>>>>>>>>>>>>>>>>>>>>>>>>' + title);
				log('meijumi ali burl >>>>>>>>>>>>>>>>>>>>>>>>>>' + burl);
				d.push(title + '$' + burl);
				if (false && !haveMag && !haveDelay){
					haveDelay = true;
					LISTS.push(["\u9078\u64c7\u53f3\u5074\u7dab\u8def\uff0c\u62163\u79d2\u5f8c\u81ea\u52d5\u8df3\u904e$http://127.0.0.1:10079/delay/"]);
				}
			}
		}
		LISTS.push(d);
	}
	if (Object.keys(it["quark"]).length==1){
		let d = [];
		for(const key in it["quark"]){
			if (it["quark"].hasOwnProperty(key)){
				let title = it["quark"][key];
				let burl = "http://127.0.0.1:9978/proxy?do=quark&type=push&url=" + encodeURIComponent(key);
				//let burl = "push://" + key;
				log('meijumi quark title >>>>>>>>>>>>>>>>>>>>>>>>>>' + title);
				log('meijumi quark burl >>>>>>>>>>>>>>>>>>>>>>>>>>' + burl);
				d.push(title + '$' + burl);
				if (false && !haveMag && !haveDelay){
					haveDelay = true;
					LISTS.push(["\u9078\u64c7\u53f3\u5074\u7dab\u8def\uff0c\u62163\u79d2\u5f8c\u81ea\u52d5\u8df3\u904e$http://127.0.0.1:10079/delay/"]);
				}
			}
		}
		LISTS.push(d);
	}
});
`,

	},
	搜索:'ul.search-page article;h2&&Text;a img&&src;div.entry-content span:eq(1)&&Text;a&&href;div.entry-content div.archive-content&&Text',
}
