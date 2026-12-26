var rule = {
	title:'\u56e2\u957f\u8d44\u6e90',
	host:'https://t-rex.tzfile.com',
	homeUrl:'/',
	url: '/fyclass/page/fypage?',
	filter_url:'{{fl.class}}',
	filter:{
	},
	searchUrl: '/?s=**&type=post',
	searchable:2,
	quickSearch:0,
	filterable:0,
	headers:{
		'User-Agent': 'PC_UA',
		'Accept': '*/*',
		'Referer': 'https://t-rex.tzfile.com/'
	},
	图片来源:'@Headers={"Accept":"*/*","Referer":"https://t-rex.tzfile.com/","User-Agent":"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/95.0.4638.54 Safari/537.36"}',
	timeout:5000,
	class_name:'\u7535\u5f71&\u7535\u89c6\u5267&\u52a8\u753b&\u7eaa\u5f55\u7247\u6f14\u5531\u4f1a&\u771f\u4eba\u79c0\u7efc\u827a',
	class_url:'movies&tvshow&animation&faction&show',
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
	推荐:'*',
	一级:`js:
pdfh=jsp.pdfh;pdfa=jsp.pdfa;pd=jsp.pd;
let d = [];
log("tzfiles input>>>>>>>>>>>>>>"+input);
let html = request(input);
//log("tzfiles 1level html>>>>>>>>>>>>>>"+html);
let list = pdfa(html, '#primary-home ul li:has(img)');
list.forEach(function(it) {
	d.push({
		title: pdfh(it, 'img&&alt'),
		desc: pdfh(it, 'div.post-info .post-list-cat&&Text'),
		pic_url: 'http://127.0.0.1:10079/i/0/s/'+pd(it, 'img&&src', HOST),
		url: pd(it, 'a&&href', HOST)
	});
})
setResult(d);
`,
	二级:{
		title:"#primary-home h1&&Text",
		img:"#primary-home article div.entry-content img&&src",
		desc:"#primary-home .post-meta li.single-date&&Text",
		content:"#primary-home article .entry-content&&Text",
		tabs:`js:
pdfh=jsp.pdfh;pdfa=jsp.pdfa;pd=jsp.pd;
TABS=[];
let d = pdfa(html, '#primary-home article div.entry-content p');
let tabsq=[];
d.forEach(function(it) {
	let purl = pd(it, 'a&&href', HOST);
	if (purl.includes("pan.quark.cn")){
		tabsq.push("\u5938\u514b\u7db2\u76e4");
	} else if (burl.startsWith("https://www.aliyundrive.com/s/") || burl.startsWith("https://www.alipan.com/s/")){
		tabsq.push("\u963f\u91cc\u96f2\u76e4");
	}
});
if (tabsq.length==1){
	TABS=tabsq;
}else{
	let tmpIndex=1;
	tabsq.forEach(function(it){
		TABS.push(it+tmpIndex);
		tmpIndex++;
	});
}
log('tzfile TABS >>>>>>>>>>>>>>>>>>' + TABS);
`,
		lists:`js:
log(TABS);
LISTS=[];
pdfh=jsp.pdfh;pdfa=jsp.pdfa;pd=jsp.pd;
let d = pdfa(html, '#primary-home article div.entry-content p');
d.forEach(function(it) {
	let purl = pd(it, 'a&&href', HOST);
	if (/(pan.quark.cn|www.aliyundrive.com|www.alipan.com)/.test(purl)){
		let type="ali";
		if (purl.includes("pan.quark.cn")){
			type="quark";
		} else if (purl.includes("www.aliyundrive.com") || purl.includes("www.alipan.com")){
			type="ali";
	 	}
		let confirm="";
		if (TABS.length==1){
			confirm="&confirm=0";
		}
		LISTS.push([purl+'$'+'http://127.0.0.1:9978/proxy?do='+type+'&type=push'+confirm+'&url='+encodeURIComponent(purl)]);
	}
});
`,

	},
	搜索:`js:
//'#primary-home ul li:has(img);img&&alt;img&&src;div.post-info .post-list-cat&&Text;a&&href',
pdfh=jsp.pdfh;pdfa=jsp.pdfa;pd=jsp.pd;
let html = request(input);
let d=[];
let dlist = pdfa(html, '#primary-home ul li:has(img)');
dlist.forEach(function(it){
	let title=pdfh(it, 'img&&alt');
	if (title.includes(KEY)){
		if (searchObj.quick === true){
			title = KEY;
		}
		let img='http://127.0.0.1:10079/i/0/s/' + pd(it, 'img&&src',HOST);
		let content=pdfh(it, 'div.text_info h2&&Text');
		let url=pd(it, 'a&&href', HOST);
		let desc=pdfh(it, 'p.info&&Text');
		d.push({
			title:title,
			img:img,
			content:content,
			desc:desc,
			url:url
			})
	}
});
setResult(d);
`,
}
