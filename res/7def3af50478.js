var rule = {
	title:'\u597d\u8da3\u7f51',
	编码:'GBK',//不填就默认utf-8
	搜索编码:'GBK',//不填则不编码，默认都是按utf-8.可优先于全局编码属性.比如网页源码编码是gbk,这里可以指定utf-8搜索独立编码。多数情况这个属性不填或者填写gbk应对特殊的网站搜索
	host:'http://tv.haoqu99.com',
	url: '/fyclass',
	searchUrl: '/e/sch/index.php?page=fypage&keyboard=**&sear=1',
	searchable:2,//是否启用全局搜索,
	quickSearch:0,//是否启用快速搜索,
	headers:{
		'User-Agent': 'MOBILE_UA'
	},
	timeout:5000,//网站的全局请求超时,默认是3000毫秒
	class_name:'\u592e\u89c6&\u536b\u89c6\u9891\u9053&\u6e2f\u6fb3\u53f0\u9891\u9053&\u56fd\u5916\u7535\u89c6\u53f0&\u5e7f\u4e1c&\u6e56\u5357&\u6c5f\u82cf&\u5b89\u5fbd&\u6d59\u6c5f&\u5317\u4eac&\u8fbd\u5b81&\u6c5f\u897f&\u5c71\u4e1c&\u9ed1\u9f99\u6c5f&\u4e0a\u6d77&\u4e91\u5357&\u56db\u5ddd&\u6cb3\u5357&\u6e56\u5317&\u798f\u5efa&\u91cd\u5e86&\u6cb3\u5317&\u5409\u6797&\u5e7f\u897f&\u5c71\u897f&\u9655\u897f&\u5b81\u590f&\u6d77\u5357&\u7518\u8083&\u65b0\u7586&\u5185\u8499\u53e4&\u5929\u6d25&\u8d35\u5dde&\u9752\u6d77&\u897f\u85cf',
	class_url:'1&2&4&5&3/guangdong&3/hunan&3/jiangsu&3/anhui&3/zhejiang&3/beijing&3/liaoning&3/jiangxi&3/shandong&3/heilongjiang&3/shanghai&3/yunnan&3/sichuan&3/henan&3/hubei&3/fujian&3/zhongqing&3/hebei&3/jilin&3/guangxi&3/shan-xi&3/shanxi&3/ningxia&3/hainan&3/gansu&3/xinjiang&3/neimenggu&3/tianjin&3/guizhou&3/qinghai&3/xizang',
	play_parse:true,
	// lazy:'js:input=input.replace("tv", "m")',
	lazy:'js:var url=jsp.pdfh(request(input),"body&&script&&Html").split("$")[1];input=url',
	limit:6,
	推荐: '.p-list-sya&&li;.s&&Text;img&&src;;a&&href',
	一级: '.bx-sya&&li;span&&Text;img&&src;;a&&href',
	// 二级: '*',
	二级: {
		"title": "strong.t&&Text;.v-top&&a:eq(1)&&Text",
		"img": ".drop-panel:eq(1)&&img&&src",
		"desc": ";;;;",
		"content": ".drop-panel:eq(1)&&p:eq(2)&&Text",
		"tabs": "js:TABS=['\u64ad\u653e\u6e90']",
		'lists': 'js:log(TABS);let d=[];pd=jsp.pd;pdfh=jsp.pdfh;pdfa=jsp.pdfa;if(typeof play_url==="undefined"){var play_url=""}function getLists(html){let src=pdfa(html,".tab-list-syb&&li");let list=[];src.forEach(function(it){let title=pdfh(it,".s&&Text");let url="http://m.haoqu99.com/e/extend/tv.php?id="+pd(it,".tab-item&&data-player");list.push({title:title,url:url})});return{list:list,}}var data=getLists(html);var list=data.list;list=list.map(function(item){return(item.title+"$"+item.url)});log("list------------->"+list);LISTS=[list];'
	},
	搜索: 'div.list-box.J-medal&&li;a&&Text;;;a&&href',
}