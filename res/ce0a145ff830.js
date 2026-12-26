/**
 * 搜索 > 图片加法验证
 * 网址导航 https://auete.site
 */

var rule = {
	title: 'Auete',
	// host:'https://haozhansou.com',
	host: 'https://auete.site',
	hostJs: 'print(HOST);let html=request(HOST,{headers:{"User-Agent":PC_UA}});let src = jsp.pdfh(html,"ul&&li&&a&&href");print(src);HOST=src',//网页域名根动态抓取js代码。通过HOST=赋值
	// url:'/fyclassfyfilter/indexfypage.html[/fyclassfyfilter/index.html]',
	url: '/fyclassfyfilter/indexfypage.html[/fyclassfyfilter/index.html]',
	filterable: 1,
	filter_url: '{{fl.class}}',
	filter: {
		"Movie":[{"key":"class","name":"\u5267\u60c5","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u559c\u5267\u7247","v":"/xjp"},{"n":"\u52a8\u4f5c\u7247","v":"/dzp"},{"n":"\u7231\u60c5\u7247","v":"/aqp"},{"n":"\u79d1\u5e7b\u7247","v":"/khp"},{"n":"\u6050\u6016\u7247","v":"/kbp"},{"n":"\u60ca\u609a\u7247","v":"/jsp"},{"n":"\u6218\u4e89\u7247","v":"/zzp"},{"n":"\u5267\u60c5\u7247","v":"/jqp"}]}],
		"Tv":[{"key":"class","name":"\u5267\u60c5","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u7f8e\u5267","v":"/oumei"},{"n":"\u97e9\u5267","v":"/hanju"},{"n":"\u65e5\u5267","v":"/riju"},{"n":"\u6cf0\u5267","v":"/yataiju"},{"n":"\u7f51\u5267","v":"/wangju"},{"n":"\u53f0\u5267","v":"/taiju"},{"n":"\u56fd\u4ea7","v":"/neidi"},{"n":"\u6e2f\u5267","v":"/tvbgj"},{"n":"\u82f1\u5267","v":"/yingju"}]}],
		"Zy":[{"key":"class","name":"\u5267\u60c5","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u56fd\u7efc","v":"/guozong"},{"n":"\u97e9\u7efc","v":"/hanzong"},{"n":"\u7f8e\u7efc","v":"/meizong"}]}],
		"Dm":[{"key":"class","name":"\u5267\u60c5","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u52a8\u753b","v":"/donghua"},{"n":"\u65e5\u6f2b","v":"/riman"},{"n":"\u56fd\u6f2b","v":"/guoman"},{"n":"\u7f8e\u6f2b","v":"/meiman"}]}],
		"qita":[{"key":"class","name":"\u5267\u60c5","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u8bb0\u5f55\u7247","v":"/Jlp"},{"n":"\u7ecf\u5178\u7247","v":"/Jdp"},{"n":"\u7ecf\u5178\u5267","v":"/Jdj"},{"n":"\u7f51\u5927\u7535\u5f71","v":"/wlp"},{"n":"\u56fd\u4ea7\u8001\u7535\u5f71","v":"/laodianying"}]}]
	},
	searchUrl: '/auete2so.php?page=fypage&searchword=**',
	searchable: 2,
	quickSearch: 1,
	headers: {
		'User-Agent': 'PC_UA',
        'Cookie': 'ssea2_search=ok'
	},
	class_parse: '.mr-auto li:gt(0):lt(6);a&&Text;a&&href;/(\\w+)/index.html',
	play_parse: true,
	lazy:'js:eval(unescape(base64Decode("anM6CgkJcGRmaCA9IGpzcC5wZGZoOyBwZGZhID0ganNwLnBkZmE7IHBkID0ganNwLnBkOwoJCWxldCBkb2N1bWVudCA9IHt9OwoJCWxldCBuYXZpZ2F0b3IgPSB7CgkJCXVzZXJBZ2VudDogTU9CSUxFX1VBLAoJCX07CgkJbGV0IGJhc2U2NGRlY29kZSA9IGJhc2U2NERlY29kZTsKCQlsZXQgcG4gPSAnJywgbm93ID0gJycsIG5leHRQYWdlID0gJycsIHByZVBhZ2UgPSAnJywgbmV4dCA9ICcnLCB2aWQgPSAnJywgdmZyb20gPSAnJywgdnBhcnQgPSAnJywgc3JjVXJsID0gJyc7CgkJZXZhbChyZXF1ZXN0KEhPU1QgKyAiL2pzL3BsYXkuanMiKSk7CgkJbGV0IGh0bWwgPSByZXF1ZXN0KGlucHV0KTsKCQlldmFsKHBkZmgoaHRtbCwgIi5tYi0yJiZzY3JpcHQmJkh0bWwiKS5yZXBsYWNlQWxsKCd2YXIgJywnJykpOwoJCWV2YWwocGRmaChodG1sLCAiLm1iLTImJnNjcmlwdCwxJiZIdG1sIikucmVwbGFjZUFsbCgndmFyICcsJycpLnNwbGl0KCJkb2N1bWVudCIpWzBdKTsKCQlsZXQgcGFyc2VIdG1sID0gcmVxdWVzdChIT1NUICsgIi9qcy9wbGF5ZXIvIiArIHBuICsgIi5odG1sIik7CgkJbGV0IHBhcmVudCA9IHsKCQkJbm93OiBub3csCgkJCW5leHRQYWdlOiBuZXh0UGFnZSwKCQkJbmV4dDogbmV4dCwKCQkJdmlkOiB2aWQsCgkJCXZmcm9tOiB2ZnJvbSwKCQkJdnBhcnQ6IHZwYXJ0LAoJCX07CgkJbGV0IHBhcmpzID0gcGRmaChwYXJzZUh0bWwsICJib2R5JiZzY3JpcHQmJkh0bWwiKTsKCQlldmFsKCJzcmNVcmwgPSAnIiArIHBkZmgocGFyanMsICJpZnJhbWUmJnNyYyIpICsgIiciKTsKCQlpZiAoc3JjVXJsLmluZGV4T2YoIj91cmw9IikgPiAtMSB8fCBzcmNVcmwuaW5kZXhPZigiP3VpZD0iKSA+IC0xKSB7CgkJCWlucHV0ID0ge2p4OjAsIHVybDpzcmNVcmwuc3BsaXQoIj0iKVsxXSwgcGFyc2U6MH0KCQl9IGVsc2UgewoJCQlsZXQgcHVybCA9IHNyY1VybC5zcGxpdCgiPSIpWzFdLnNwbGl0KCIsIilbMV07CgkJCWlucHV0ID0ge2p4OjAsIHVybDpwdXJsLCBwYXJzZTowfQoJCX0=")))',
	limit: 6,
	推荐: '*',
	一级: '.threadlist .trans_3;.title&&Text;.lazy&&src;.hdtag&&Text;a&&href',
	二级: {
		"title":".cover a&&title;.message&&p:eq(2)&&Text",
		"img": ".cover img&&src",
		"desc":".w-100&&Text;;.message&&p:eq(4)&&Text;.message&&p:eq(5)&&Text;.message&&p:eq(6)&&Text",
		"content": ".message p:eq(-1)&&Text",
		"tabs": `js:
			TABS = [];
			let tabs = pdfa(html, 'h2');
			tabs.forEach((it) => {
				TABS.push(pdfh(it, "body&&Text").split('\u300f')[1].split('\uff1a')[0])
			});
		`,
		"lists": "#player_list:eq(#id) li"
	},
	搜索: '.card-body .media;.text-danger&&Text;;.data&&Text;a&&href',
}