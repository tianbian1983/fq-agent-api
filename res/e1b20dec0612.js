muban.首图2.二级.desc = '.data:eq(0)&&Text;;;.data--span:eq(2)&&Text;.data--span:eq(1)&&Text';
muban.首图2.二级.tabs = '.stui-pannel__head h3';
var rule={
	title:'8\u53f7\u5f71\u9662',
	模板:'\u9996\u56fe2',
	//host:'http://www.8hysw.com',
	host:'http://www.bahaoyy.com',
	// url:'/frim/fyclass-fypage.html',
	url:'/frim/fyfilter.html',
	filterable:1,//是否启用分类筛选,
	filter_url:'{{fl.cateId}}-fypage',
	filter: {
		"1":[{"key":"cateId","name":"\u5206\u7c7b","value":[{"n":"\u5168\u90e8","v":"1"},{"n":"\u52a8\u4f5c","v":"5"},{"n":"\u7231\u60c5","v":"6"},{"n":"\u79d1\u5e7b","v":"7"},{"n":"\u6050\u6016","v":"8"},{"n":"\u559c\u5267","v":"10"},{"n":"\u5267\u60c5","v":"12"},{"n":"\u5728\u7ebf\u76f4\u64ad","v":"28"}]}],
		"2":[{"key":"cateId","name":"\u5206\u7c7b","value":[{"n":"\u5168\u90e8","v":"2"},{"n":"\u56fd\u4ea7\u5267","v":"13"},{"n":"\u6e2f\u53f0\u5267","v":"14"},{"n":"\u6b27\u7f8e\u5267","v":"15"},{"n":"\u65e5\u97e9\u5267","v":"16"}]}]
	},
	filter_def:{
		1:{cateId:'1'},
		2:{cateId:'2'},
		3:{cateId:'3'},
		4:{cateId:'4'}
	},
	searchUrl:'/search.php?page=fypage&searchword=**&searchtype=',
	// class_parse: '.stui-header__menu li:gt(0):lt(5);a&&Text;a&&href;.*/(.*?).html',
	class_parse: '.type-slide li:gt(0):lt(5);a&&Text;a&&href;.*/(.*?).html',
	搜索:muban.首图2.搜索2,
}