var rule={
    title:'\u5feb\u770b',
    host:'https://www.kuaikanys.net',
    // homeUrl:'/',
    url:'/s/fyfilter/page/fypage.html',
	filterable:1,//是否启用分类筛选,
	filter_url:'{{fl.cateId}}',
	filter: {"dianying":[{"key":"cateId","name":"\u7c7b\u578b","value":[{"n":"\u5168\u90e8","v":"dianying"},{"n":"\u52a8\u4f5c\u7247","v":"dongzuopian"},{"n":"\u559c\u5267\u7247","v":"xijupian"},{"n":"\u7231\u60c5\u7247","v":"aiqingpian"},{"n":"\u79d1\u5e7b\u7247","v":"kehuanpian"},{"n":"\u8a00\u60c5\u7247","v":"yanqingpian"},{"n":"\u6050\u6016\u7247","v":"kongbupian"},{"n":"\u5267\u60c5\u7247","v":"juqingpian"},{"n":"\u6218\u4e89\u7247","v":"zhanzhengpian"}]}],"lianxuju":[{"key":"cateId","name":"\u7c7b\u578b","value":[{"n":"\u5168\u90e8","v":"lianxuju"},{"n":"\u56fd\u4ea7\u5267","v":"guochanju"},{"n":"\u6e2f\u53f0\u5267","v":"gangtaiju"},{"n":"\u65e5\u97e9\u5267","v":"rihanju"},{"n":"\u6b27\u7f8e\u5267","v":"oumeiju"},{"n":"\u5176\u4ed6\u5267","v":"qitaju"}]}]},
	filter_def:{
		dianying:{cateId:'dianying'},
		lianxuju:{cateId:'lianxuju'},
		zongyi:{cateId:'zongyi'},
		dongman:{cateId:'dongman'}
	},
    searchUrl:'/vodsearch/-------------.html?wd=**&submit=',
    searchable:2,//是否启用全局搜索,
    quickSearch:0,//是否启用快速搜索,
    headers:{//网站的请求头,完整支持所有的,常带ua和cookies
        'User-Agent':'MOBILE_UA',
        // "Cookie": "searchneed=ok"
    },
    class_parse:'nav ul li;a&&Text;a&&href;.*/(.*?)\.html',
	cate_exclude:'\u4e13\u9898',
    play_parse:true,
    lazy:'',
    limit:6,
    推荐:'.show:eq(1);ul&&li;*;*;*;*',
    double:true, // 推荐内容是否双层定位
    一级:'.show&&ul&&li;a&&title;img&&src;.score&&Text;a&&href',
    // 二级:{"title":"h1&&Text;.info&&ul&&p&&Text","img":"img&&src","desc":".info&&ul&&p:eq(-2)&&Text;.info&&ul&&p:eq(-1)&&Text;.info&&ul&&p:eq(0)&&Text;.info&&ul&&p:eq(1)&&Text;.info&&ul&&p:eq(2)&&Text;.info&&ul&&p:eq(3)&&Text","content":".text&&Text","tabs":".play&&span","lists":".playlist&&ul:eq(#id) li"},
    二级:{
	    "title":"h1&&Text;.info&&ul&&p&&Text",
	    "img":"img&&src",
	    "desc":";;;.info ul li:eq(0)&&Text;.info ul li:eq(1)&&Text;.info&&ul&&p:eq(3)&&Text",
	    // "content":".text p&&Text",
	    "content":".text&&Text",
	    "tabs":".play&&span",
	    "lists":".playlist&&ul:eq(#id) li"
	},
    搜索:'*',
    // 搜索:'*;*;*;*;*',
}
