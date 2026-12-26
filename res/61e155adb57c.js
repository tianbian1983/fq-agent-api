muban.海螺3.二级.title = '.hl-dc-title&&Text;.hl-data-xs&&Text';
muban.海螺3.二级.desc = 'li.hl-col-xs-12:eq(1)&&Text;;;li.hl-col-xs-12--em:eq(2)&&Text;li.hl-col-xs-12--em:eq(3)&&Text';
var rule={
    title:'\u98de\u5154\u5f71\u89c6',
    host:'https://www.feitu.tv',
    模板:'\u6d77\u87ba3',
    // url:'/filter/fyclass/page/fypage/',
	url:'/filter/fyfilter/',
	filterable:1,//是否启用分类筛选,
	filter_url:'{{fl.cateId}}{{fl.area}}{{fl.by}}/page/fypage{{fl.year}}',
    filter: {
        "1":[{"key":"cateId","name":"\u5206\u7c7b","value":[{"n":"\u5168\u90e8","v":"1"},{"n":"\u5192\u9669","v":"20"},{"n":"\u5267\u60c5","v":"11"},{"n":"\u52a8\u4f5c","v":"6"},{"n":"\u79d1\u5e7b","v":"9"},{"n":"\u52a8\u753b\u7535\u5f71","v":"21"},{"n":"\u559c\u5267","v":"7"},{"n":"\u7231\u60c5","v":"8"},{"n":"\u6218\u4e89","v":"12"},{"n":"\u6050\u6016","v":"10"},{"n":"\u72af\u7f6a","v":"28"},{"n":"\u60ca\u609a","v":"25"},{"n":"\u7ecf\u5178","v":"29"},{"n":"\u60ac\u7591","v":"24"},{"n":"\u5947\u5e7b","v":"23"},{"n":"\u540c\u6027","v":"22"},{"n":"\u707e\u96be","v":"27"},{"n":"\u7f51\u7edc\u7535\u5f71","v":"30"},{"n":"\u6b4c\u821e","v":"26"}]},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u5927\u9646","v":"/area/\u5927\u9646"},{"n":"\u6b27\u7f8e","v":"/area/\u6b27\u7f8e"},{"n":"\u65e5\u672c","v":"/area/\u65e5\u672c"},{"n":"\u97e9\u56fd","v":"/area/\u97e9\u56fd"},{"n":"\u9999\u6e2f","v":"/area/\u9999\u6e2f"},{"n":"\u53f0\u6e7e","v":"/area/\u53f0\u6e7e"},{"n":"\u6cf0\u56fd","v":"/area/\u6cf0\u56fd"},{"n":"\u65b0\u9a6c","v":"/area/\u65b0\u9a6c"},{"n":"\u5176\u5b83","v":"/area/\u5176\u5b83"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"/year/2024"},{"n":"2023","v":"/year/2023"},{"n":"2024","v":"/year/2024"},{"n":"2023","v":"/year/2023"},{"n":"2022","v":"/year/2022"},{"n":"2021","v":"/year/2021"},{"n":"2020","v":"/year/2020"},{"n":"2019","v":"/year/2019"},{"n":"2018","v":"/year/2018"},{"n":"2017","v":"/year/2017"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u65f6\u95f4","v":"/by/time"},{"n":"\u4eba\u6c14","v":"/by/hits"},{"n":"\u8bc4\u5206","v":"/by/score"}]}],
        "2":[{"key":"cateId","name":"\u5206\u7c7b","value":[{"n":"\u5168\u90e8","v":"2"},{"n":"\u56fd\u4ea7\u5267","v":"13"},{"n":"\u6b27\u7f8e\u5267","v":"16"},{"n":"\u6e2f\u5267","v":"14"},{"n":"\u65e5\u5267","v":"15"},{"n":"\u97e9\u5267","v":"31"},{"n":"\u53f0\u5267","v":"33"},{"n":"\u6cf0\u5267","v":"32"},{"n":"\u65b0\u9a6c\u5267","v":"34"},{"n":"\u5176\u5b83\u5267","v":"35"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"/year/2024"},{"n":"2023","v":"/year/2023"},{"n":"2024","v":"/year/2024"},{"n":"2023","v":"/year/2023"},{"n":"2022","v":"/year/2022"},{"n":"2021","v":"/year/2021"},{"n":"2020","v":"/year/2020"},{"n":"2019","v":"/year/2019"},{"n":"2018","v":"/year/2018"},{"n":"2017","v":"/year/2017"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u65f6\u95f4","v":"/by/time"},{"n":"\u4eba\u6c14","v":"/by/hits"},{"n":"\u8bc4\u5206","v":"/by/score"}]}],
        "3":[{"key":"cateId","name":"\u5206\u7c7b","value":[{"n":"\u5168\u90e8","v":"3"},{"n":"\u56fd\u4ea7\u7efc\u827a","v":"39"},{"n":"\u97e9\u56fd\u7efc\u827a","v":"38"},{"n":"\u6b27\u7f8e\u7efc\u827a","v":"36"},{"n":"\u65e5\u672c\u7efc\u827a","v":"37"},{"n":"\u6e2f\u53f0\u7efc\u827a","v":"41"},{"n":"\u5176\u5b83\u7efc\u827a","v":"42"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"/year/2024"},{"n":"2023","v":"/year/2023"},{"n":"2024","v":"/year/2024"},{"n":"2023","v":"/year/2023"},{"n":"2022","v":"/year/2022"},{"n":"2021","v":"/year/2021"},{"n":"2020","v":"/year/2020"},{"n":"2019","v":"/year/2019"},{"n":"2018","v":"/year/2018"},{"n":"2017","v":"/year/2017"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u65f6\u95f4","v":"/by/time"},{"n":"\u4eba\u6c14","v":"/by/hits"},{"n":"\u8bc4\u5206","v":"/by/score"}]}],
        "4":[{"key":"cateId","name":"\u5206\u7c7b","value":[{"n":"\u5168\u90e8","v":"4"},{"n":"\u6b27\u7f8e\u52a8\u6f2b","v":"43"},{"n":"\u65e5\u672c\u52a8\u6f2b","v":"44"},{"n":"\u56fd\u4ea7\u52a8\u6f2b","v":"45"},{"n":"\u6e2f\u53f0\u52a8\u6f2b","v":"48"},{"n":"\u97e9\u56fd\u52a8\u6f2b","v":"46"},{"n":"\u5176\u5b83\u52a8\u6f2b","v":"49"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"/year/2024"},{"n":"2023","v":"/year/2023"},{"n":"2024","v":"/year/2024"},{"n":"2023","v":"/year/2023"},{"n":"2022","v":"/year/2022"},{"n":"2021","v":"/year/2021"},{"n":"2020","v":"/year/2020"},{"n":"2019","v":"/year/2019"},{"n":"2018","v":"/year/2018"},{"n":"2017","v":"/year/2017"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u65f6\u95f4","v":"/by/time"},{"n":"\u4eba\u6c14","v":"/by/hits"},{"n":"\u8bc4\u5206","v":"/by/score"}]}],
        "52":[{"key":"cateId","name":"\u5206\u7c7b","value":[{"n":"\u5168\u90e8","v":"52"},{"n":"\u56fd\u4ea7\u60c5\u8272","v":"53"},{"n":"\u5de8\u4e73\u7f8e\u4e73","v":"62"},{"n":"\u5236\u670d\u8bf1\u60d1","v":"63"},{"n":"\u6b27\u7f8e\u6781\u54c1","v":"57"},{"n":"\u81ea\u62cd\u5077\u62cd","v":"66"},{"n":"AI\u6362\u8138","v":"67"},{"n":"\u840c\u59b9\u841d\u8389","v":"70"},{"n":"\u56fd\u4ea7\u4e3b\u64ad","v":"61"},{"n":"\u60c5\u8272\u4e71\u4f26","v":"59"},{"n":"\u53d8\u6001\u53e6\u7c7b","v":"60"},{"n":"\u52a8\u6f2b\u7cbe\u54c1","v":"58"},{"n":"\u4e2d\u6587\u5b57\u5e55","v":"56"},{"n":"\u719f\u5973\u4eba\u59bb","v":"64"},{"n":"\u4e09\u7ea7\u4f26\u7406","v":"65"},{"n":"\u6d77\u5916\u660e\u661f","v":"68"},{"n":"\u65e5\u672c\u65e0\u7801","v":"54"},{"n":"\u798f\u5229\u89c6\u9891","v":"69"},{"n":"\u65e5\u672c\u6709\u7801","v":"55"},{"n":"\u5973\u540c\u6027\u604b","v":"72"},{"n":"\u4eba\u5996\u7cfb\u5217","v":"73"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u65f6\u95f4","v":"/by/time"},{"n":"\u4eba\u6c14","v":"/by/hits"},{"n":"\u8bc4\u5206","v":"/by/score"}]}],
        "51":[{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u5927\u9646","v":"/area/\u5927\u9646"},{"n":"\u6b27\u7f8e","v":"/area/\u6b27\u7f8e"},{"n":"\u65e5\u672c","v":"/area/\u65e5\u672c"},{"n":"\u97e9\u56fd","v":"/area/\u97e9\u56fd"},{"n":"\u9999\u6e2f","v":"/area/\u9999\u6e2f"},{"n":"\u53f0\u6e7e","v":"/area/\u53f0\u6e7e"},{"n":"\u6cf0\u56fd","v":"/area/\u6cf0\u56fd"},{"n":"\u65b0\u9a6c","v":"/area/\u65b0\u9a6c"},{"n":"\u5176\u5b83","v":"/area/\u5176\u5b83"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"/year/2024"},{"n":"2023","v":"/year/2023"},{"n":"2024","v":"/year/2024"},{"n":"2023","v":"/year/2023"},{"n":"2022","v":"/year/2022"},{"n":"2021","v":"/year/2021"},{"n":"2020","v":"/year/2020"},{"n":"2019","v":"/year/2019"},{"n":"2018","v":"/year/2018"},{"n":"2017","v":"/year/2017"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u65f6\u95f4","v":"/by/time"},{"n":"\u4eba\u6c14","v":"/by/hits"},{"n":"\u8bc4\u5206","v":"/by/score"}]}],
        "50":[{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u5927\u9646","v":"/area/\u5927\u9646"},{"n":"\u6b27\u7f8e","v":"/area/\u6b27\u7f8e"},{"n":"\u65e5\u672c","v":"/area/\u65e5\u672c"},{"n":"\u97e9\u56fd","v":"/area/\u97e9\u56fd"},{"n":"\u9999\u6e2f","v":"/area/\u9999\u6e2f"},{"n":"\u53f0\u6e7e","v":"/area/\u53f0\u6e7e"},{"n":"\u6cf0\u56fd","v":"/area/\u6cf0\u56fd"},{"n":"\u65b0\u9a6c","v":"/area/\u65b0\u9a6c"},{"n":"\u5176\u5b83","v":"/area/\u5176\u5b83"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"/year/2024"},{"n":"2023","v":"/year/2023"},{"n":"2024","v":"/year/2024"},{"n":"2023","v":"/year/2023"},{"n":"2022","v":"/year/2022"},{"n":"2021","v":"/year/2021"},{"n":"2020","v":"/year/2020"},{"n":"2019","v":"/year/2019"},{"n":"2018","v":"/year/2018"},{"n":"2017","v":"/year/2017"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u65f6\u95f4","v":"/by/time"},{"n":"\u4eba\u6c14","v":"/by/hits"},{"n":"\u8bc4\u5206","v":"/by/score"}]}]
    },
	filter_def:{
		1:{cateId:'1'},
		2:{cateId:'2'},
		3:{cateId:'3'},
		4:{cateId:'4'},
		52:{cateId:'52'},
		51:{cateId:'51'},
		50:{cateId:'50'}
	},
    searchUrl:'/search/**-fypage/',
	class_parse: 'body&&.hl-nav li:gt(0);a&&Text;a&&href;.*/(\\d+)/',
    cate_exclude:'\u6210\u4eba\u5f71\u9662',
    lazy:`js:
        var html = JSON.parse(request(input).match(/r player_.*?=(.*?)</)[1]);
        var url = html.url;
        if (html.encrypt == '1') {
            url = unescape(url)
        } else if (html.encrypt == '2') {
            url = unescape(base64Decode(url))
        }
        if (/\\.m3u8|\\.mp4/.test(url)) {
            input = {
                jx: 0,
                url: url,
                parse: 0
            }
        } else {
            input
        }
    `,
}
