var rule = {
	title:'\u5e7f\u64ad\u8ff7FM',
	host:'http://www.guangbomi.com',
    编码:'gbk',
    搜索编码:'gbk',
	url: '/fyfilter.html?page=fypage',
	filter_url:'{{fl.cateId}}',
	filter:{
		"live":[{"key":"cateId","name":"\u6309\u7c7b\u578b","value":[{"n":"\u65b0\u95fb\u7efc\u5408","v":"fmlist20"},{"n":"\u4ea4\u901a","v":"fmlist58"},{"n":"\u97f3\u4e50","v":"fmlist57"},{"n":"\u7ecf\u6d4e","v":"fmlist56"},{"n":"\u751f\u6d3b","v":"fmlist59"},{"n":"\u6587\u827a","v":"fmlist60"},{"n":"\u90fd\u5e02","v":"fmlist61"},{"n":"\u6545\u4e8b","v":"fmlist62"},{"n":"\u65c5\u6e38","v":"fmlist63"},{"n":"\u4e61\u6751","v":"fmlist64"},{"n":"\u5a31\u4e50","v":"fmlist65"},{"n":"\u620f\u66f2","v":"fmlist66"},{"n":"\u4f53\u80b2","v":"fmlist67"},{"n":"\u8bc4\u4e66\u76f8\u58f0","v":"fmlist69"},{"n":"\u9752\u5c11\u79d1\u6559","v":"fmlist70"},{"n":"\u7f51\u7edc\u53f0","v":"fmlist113"},{"n":"\u6c7d\u8f66","v":"fmlist134"},{"n":"\u5176\u4ed6","v":"fmlist135"}]}],
		"tv":[{"key":"cateId","name":"\u6309\u7c7b\u578b","value":[{"n":"\u536b\u89c6\u53f0","v":"tvlist200"},{"n":"\u7701\u53f0","v":"tvlist220"},{"n":"\u5e02\u53f0","v":"tvlist221"},{"n":"\u533a\u53bf\u53f0","v":"tvlist222"},{"n":"\u65b0\u95fb\u7efc\u5408","v":"tvlist201"},{"n":"\u8d22\u7ecf","v":"tvlist202"},{"n":"\u7efc\u827a","v":"tvlist203"},{"n":"\u4f53\u80b2","v":"tvlist204"},{"n":"\u5f71\u89c6","v":"tvlist205"},{"n":"\u516c\u5171","v":"tvlist206"},{"n":"\u90fd\u5e02","v":"tvlist207"},{"n":"\u5c11\u513f","v":"tvlist208"},{"n":"\u79d1\u6559","v":"tvlist209"},{"n":"\u8bb0\u5f55","v":"tvlist211"},{"n":"\u52a8\u6f2b","v":"tvlist212"},{"n":"\u751f\u6d3b","v":"tvlist213"},{"n":"\u6cd5\u5236","v":"tvlist214"},{"n":"\u519b\u4e8b","v":"tvlist215"},{"n":"\u6587\u65c5","v":"tvlist216"},{"n":"\u519c\u79d1","v":"tvlist217"},{"n":"\u6570\u5b57\u7535\u89c6","v":"tvlist218"}]}]
	},
	filter_def:{
		live:{cateId:'fmlist20'},
		tv:{cateId:'tvlist201'}
	},
	searchUrl: '/index.php?m=search&c=index&a=init&siteid=1&typeid=54&q=**&page=fypage',
	searchable:2,
	quickSearch:0,
	filterable:1,
	headers:{
		'User-Agent': 'MOBILE_UA'
	},
	timeout:5000,
    class_name:'\u542c\u5e7f\u64ad&\u770b\u7535\u89c6',
    class_url:'live&tv',
	play_parse:true,
	lazy:'js:var purl=jsp.pdfh(request(input), ".playcode&&iframe&&src");if(/tingtingfm/.test(purl)){purl="http://www.guangbomi.com"+purl};input= {jx:0,url:purl,parse:1,header:JSON.stringify({"referer":"http://www.guangbomi.com/"})}',
	limit:6,
	推荐: '.ax-split-3;ul&&.ax-grid-block;*;.radio-icon&&src;.radio-icon&&alt;*',
	double: true,
	一级: '.ax-split-2&&li;.radio-title&&Text;;;a&&href',
	二级: {
		"title": "h1&&Text;.ax-breadcrumb:eq(1)&&Text",
		"img": "",
		"desc": ";;;;.ax-des:eq(0)&&Text",
		"content": ".ax-ignore:eq(0)&&Text",
		"\u91cd\u5b9a\u5411": "js:let url = jsp.pd(html,'#play&&iframe&&src');log('\u91cd\u5b9a\u5411\u5230:'+url);html = request(url)",
		"tabs": "js:TABS=['\u4fe1\u53f7\u6e90']",
		"lists": "div:eq(1)&&a"
	},
	搜索: 'body .ax-item-block;.ax-title&&Text;.ax-img&&style;.ax-color-des:eq(1)&&Text;*',
}