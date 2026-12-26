// 筛选页功能关闭中
muban.mxone5.二级.desc = '.video-info-items:eq(6)&&Text;;;.video-info-actor:eq(1)&&Text;.video-info-actor:eq(0)&&Text';
var rule={
    title:'\u5b50\u5b50\u5f71\u89c6',
    模板:'mxone5',
    host:'https://www.ziziys.com',
    url:'/list/fyclass/page/fypage.html',
    // url:'/list/fyfilter/page/fypage.html',
    // filterable:1,//是否启用分类筛选,
    // filter_url:'{{fl.cateId}}',
    // filter: {"1":[{"key":"cateId","name":"\u7c7b\u578b","value":[{"n":"\u5168\u90e8","v":"1"},{"n":"\u52a8\u6f2b\u7247","v":"23"},{"n":"\u6050\u6016\u7247","v":"24"},{"n":"\u5386\u53f2\u4f20\u8bb0\u7247","v":"25"},{"n":"\u6218\u4e89\u7247","v":"26"},{"n":"\u60c5\u8272\u7247","v":"27"},{"n":"\u6b66\u4fa0\u53e4\u88c5","v":"28"},{"n":"\u8bb0\u5f55\u7247","v":"29"},{"n":"\u707e\u96be\u7247","v":"30"},{"n":"\u97f3\u4e50\u6b4c\u821e","v":"31"},{"n":"\u8fd0\u52a8\u7247","v":"32"},{"n":"\u79d1\u5e7b\u7247","v":"33"},{"n":"\u52a8\u4f5c\u7247","v":"6"},{"n":"\u5267\u60c5\u7247","v":"7"},{"n":"\u559c\u5267","v":"8"},{"n":"\u7231\u60c5\u7247","v":"9"},{"n":"\u60ca\u609a\u7247","v":"10"},{"n":"\u5947\u5e7b\u7247","v":"11"},{"n":"\u60ac\u7591\u7247","v":"12"}]}],"2":[{"key":"cateId","name":"\u7c7b\u578b","value":[{"n":"\u5168\u90e8","v":"2"},{"n":"\u56fd\u4ea7\u5267","v":"13"},{"n":"\u6b27\u7f8e\u5267","v":"14"},{"n":"\u65e5\u97e9\u5267","v":"15"},{"n":"\u6cf0\u5267","v":"16"}]}],"3":[{"key":"cateId","name":"\u7c7b\u578b","value":[{"n":"\u5168\u90e8","v":"3"},{"n":"\u56fd\u6f2b","v":"20"},{"n":"\u65e5\u6f2b","v":"21"},{"n":"\u6b27\u7f8e\u52a8\u6f2b","v":"22"}]}]},
    // filter_def:{
    // 	1:{cateId:'1'},
    // 	2:{cateId:'2'},
    // 	3:{cateId:'3'}
    // },
    class_name:'\u52a8\u6f2b\u7247&\u6050\u6016\u7247&\u5386\u53f2\u4f20\u8bb0\u7247&\u6218\u4e89\u7247&\u6b66\u4fa0\u53e4\u88c5&\u8bb0\u5f55\u7247&\u707e\u96be\u7247&\u97f3\u4e50\u6b4c\u821e&\u56fd\u4ea7\u5267&\u7f8e\u5267&\u65e5\u97e9\u5267&\u6cf0\u5267&\u56fd\u6f2b&\u65e5\u6f2b&\u6b27\u7f8e\u52a8\u6f2b',
    class_url:'23&24&25&26&28&29&30&31&13&14&15&16&20&21&22',
    class_parse:'',
	lazy:`js:
		var html = JSON.parse(request(input).match(/r player_.*?=(.*?)</)[1]);
		var url = html.url;
		if (html.encrypt == "1") {
			url = unescape(url)
		} else if (html.encrypt == "2") {
			url = unescape(base64Decode(url))
		}
		if (/m3u8|mp4/.test(url)) {
			input = url
		} else {
			input
		}
	`,
    // searchUrl:'/vsearch/**--fypage.html',
    searchUrl:'/index.php/ajax/suggest?mid=1&wd=**&limit=50',
    detailUrl:'/vdetail/fyid.html', //非必填,二级详情拼接链接
    搜索:'json:list;name;pic;;id',
}