var rule = {
	title:'\u6b66\u4eab\u5427',
	host:'https://www.hula8.net',
	url: '/fyclass/page/fypage',
	searchUrl: '/page/fypage/?s=**',
	searchable:2,
	quickSearch:0,
	headers:{
		'User-Agent': 'PC_UA',
		'Referer': 'https://www.hula8.net/',
		'Cookie':'esc_search_captcha=1;result=12'
	},
	timeout:5000,//网站的全局请求超时,默认是3000毫秒
	class_parse: '#menu-xinjian&&li;a&&Text;a&&href;net/(.*)',
	play_parse:true,
	cate_exclude:'\u9996 \u9875|\u8d5b\u4e8b\u9884\u544a|\u7f8e\u56fd\u683c\u6597\u8d5b|\u4e9a\u6d32\u683c\u6597\u8d5b|\u5176\u4ed6\u683c\u6597\u8d5b|\u65e5\u672c\u640f\u51fb\u8d5b|\u88f8\u62f3\u8d5b',
	limit:6,
	推荐: 'div.apc-grid-item;*;*;.views&&Text;a&&href',
	一级: '.site-main&&article;img&&alt;img&&data-original;.grid-inf-l&&Text;a&&href',
	二级: {
		"title": "h1&&Text;.module-info-tag&&Text",
		"img": ".aligncenter&&data-original",
		"desc": ";;;.views:eq(0)&&Text;",
		"content": "h1&&Text",
		"tabs": "js:TABS=['\u9053\u957f\u5728\u7ebf']",
		"lists": `js:
			var html = JSON.parse(request(input).match(/var bevideo_vids_.*?=({[\\s\\S]*?});/)[1]);
			let list = [];
			list = html.m3u8dplayer.map(function(item) {
				return item.pre + "$" + item.video
			});
			LISTS = [list];
		`
	},
	搜索: '*;*;*;.entry-meta&&Text;*',
}