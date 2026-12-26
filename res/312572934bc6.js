var rule = {
	title: '\u5f71\u63a2[V2]', // csp_AppYsV2
	// host: 'http://ytcms.lyyytv.cn/api.php/app/',
	host: 'http://vipcms.lyyytv.cn/api.php/app/',
	url: 'video?tid=fyclassfyfilter&limit=20&pg=fypage',
	filter_url:'&class={{fl.class}}&area={{fl.area}}&lang={{fl.lang}}&letter={{fl.letter}}&year={{fl.year}}&by={{fl.by}}',
	filter: {
		"32":[{"key":"class","name":"\u5267\u60c5","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u7bee\u7403","v":"\u7bee\u7403"},{"n":"\u8db3\u7403","v":"\u8db3\u7403"},{"n":"\u7f51\u7403","v":"\u7f51\u7403"},{"n":"\u65af\u6d1b\u514b","v":"\u65af\u6d1b\u514b"}]}],
		"20":[{"key":"class","name":"\u5267\u60c5","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u559c\u5267","v":"\u559c\u5267"},{"n":"\u7231\u60c5","v":"\u7231\u60c5"},{"n":"\u6050\u6016","v":"\u6050\u6016"},{"n":"\u52a8\u4f5c","v":"\u52a8\u4f5c"},{"n":"\u79d1\u5e7b","v":"\u79d1\u5e7b"},{"n":"\u5267\u60c5","v":"\u5267\u60c5"},{"n":"\u6218\u4e89","v":"\u6218\u4e89"},{"n":"\u8b66\u532a","v":"\u8b66\u532a"},{"n":"\u72af\u7f6a","v":"\u72af\u7f6a"},{"n":"\u6b66\u4fa0","v":"\u6b66\u4fa0"},{"n":"\u5192\u9669","v":"\u5192\u9669"},{"n":"\u67aa\u6218","v":"\u67aa\u6218"},{"n":"\u6050\u6016","v":"\u6050\u6016"},{"n":"\u60ac\u7591","v":"\u60ac\u7591"},{"n":"\u60ca\u609a","v":"\u60ca\u609a"},{"n":"\u9752\u6625","v":"\u9752\u6625"},{"n":"\u6587\u827a","v":"\u6587\u827a"},{"n":"\u53e4\u88c5","v":"\u53e4\u88c5"},{"n":"\u5386\u53f2","v":"\u5386\u53f2"},{"n":"\u8fd0\u52a8","v":"\u8fd0\u52a8"},{"n":"\u519c\u6751","v":"\u519c\u6751"}]},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u5927\u9646","v":"\u5927\u9646"},{"n":"\u9999\u6e2f","v":"\u9999\u6e2f"},{"n":"\u53f0\u6e7e","v":"\u53f0\u6e7e"},{"n":"\u7f8e\u56fd","v":"\u7f8e\u56fd"},{"n":"\u65e5\u672c","v":"\u65e5\u672c"},{"n":"\u97e9\u56fd","v":"\u97e9\u56fd"},{"n":"\u6cf0\u56fd","v":"\u6cf0\u56fd"},{"n":"\u5370\u5ea6","v":"\u5370\u5ea6"}]},{"key":"lang","name":"\u8bed\u8a00","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u56fd\u8bed","v":"\u56fd\u8bed"},{"n":"\u82f1\u8bed","v":"\u82f1\u8bed"},{"n":"\u7ca4\u8bed","v":"\u7ca4\u8bed"},{"n":"\u95fd\u5357\u8bed","v":"\u95fd\u5357\u8bed"},{"n":"\u97e9\u8bed","v":"\u97e9\u8bed"},{"n":"\u65e5\u8bed","v":"\u65e5\u8bed"},{"n":"\u5176\u5b83","v":"\u5176\u5b83"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2023","v":"2023"},{"n":"2022","v":"2022"},{"n":"2021","v":"2021"},{"n":"2020","v":"2020"},{"n":"2018","v":"2018"},{"n":"2017","v":"2017"},{"n":"2016","v":"2016"},{"n":"2015","v":"2015"},{"n":"2014","v":"2014"},{"n":"2013","v":"2013"},{"n":"2012","v":"2012"},{"n":"2011","v":"2011"},{"n":"2010","v":"2010"}]}],
		"21":[{"key":"class","name":"\u5267\u60c5","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u53e4\u88c5","v":"\u53e4\u88c5"},{"n":"\u6218\u4e89","v":"\u6218\u4e89"},{"n":"\u9752\u6625\u5076\u50cf","v":"\u9752\u6625\u5076\u50cf"},{"n":"\u559c\u5267","v":"\u559c\u5267"},{"n":"\u5bb6\u5ead","v":"\u5bb6\u5ead"},{"n":"\u72af\u7f6a","v":"\u72af\u7f6a"},{"n":"\u52a8\u4f5c","v":"\u52a8\u4f5c"},{"n":"\u5947\u5e7b","v":"\u5947\u5e7b"},{"n":"\u5267\u60c5","v":"\u5267\u60c5"},{"n":"\u5386\u53f2","v":"\u5386\u53f2"},{"n":"\u7ecf\u5178","v":"\u7ecf\u5178"},{"n":"\u4e61\u6751","v":"\u4e61\u6751"},{"n":"\u60c5\u666f","v":"\u60c5\u666f"},{"n":"\u5546\u6218","v":"\u5546\u6218"},{"n":"\u7f51\u5267","v":"\u7f51\u5267"},{"n":"\u5176\u4ed6","v":"\u5176\u4ed6"}]},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u5185\u5730","v":"\u5185\u5730"},{"n":"\u97e9\u56fd","v":"\u97e9\u56fd"},{"n":"\u9999\u6e2f","v":"\u9999\u6e2f"},{"n":"\u53f0\u6e7e","v":"\u53f0\u6e7e"},{"n":"\u65e5\u672c","v":"\u65e5\u672c"},{"n":"\u7f8e\u56fd","v":"\u7f8e\u56fd"},{"n":"\u6cf0\u56fd","v":"\u6cf0\u56fd"},{"n":"\u82f1\u56fd","v":"\u82f1\u56fd"},{"n":"\u65b0\u52a0\u5761","v":"\u65b0\u52a0\u5761"},{"n":"\u5176\u4ed6","v":"\u5176\u4ed6"}]},{"key":"lang","name":"\u8bed\u8a00","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u56fd\u8bed","v":"\u56fd\u8bed"},{"n":"\u82f1\u8bed","v":"\u82f1\u8bed"},{"n":"\u7ca4\u8bed","v":"\u7ca4\u8bed"},{"n":"\u95fd\u5357\u8bed","v":"\u95fd\u5357\u8bed"},{"n":"\u97e9\u8bed","v":"\u97e9\u8bed"},{"n":"\u65e5\u8bed","v":"\u65e5\u8bed"},{"n":"\u5176\u5b83","v":"\u5176\u5b83"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2023","v":"2023"},{"n":"2022","v":"2022"},{"n":"2021","v":"2021"},{"n":"2020","v":"2020"},{"n":"2019","v":"2019"},{"n":"2018","v":"2018"},{"n":"2017","v":"2017"},{"n":"2016","v":"2016"},{"n":"2015","v":"2015"},{"n":"2014","v":"2014"},{"n":"2013","v":"2013"},{"n":"2012","v":"2012"},{"n":"2011","v":"2011"},{"n":"2010","v":"2010"},{"n":"2009","v":"2009"},{"n":"2008","v":"2008"},{"n":"2006","v":"2006"},{"n":"2005","v":"2005"},{"n":"2004","v":"2004"}]}],
		"47":[{"key":"class","name":"\u5267\u60c5","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u559c\u5267","v":"\u559c\u5267"},{"n":"\u7231\u60c5","v":"\u7231\u60c5"},{"n":"\u6050\u6016","v":"\u6050\u6016"},{"n":"\u52a8\u4f5c","v":"\u52a8\u4f5c"},{"n":"\u79d1\u5e7b","v":"\u79d1\u5e7b"},{"n":"\u5267\u60c5","v":"\u5267\u60c5"},{"n":"\u6218\u4e89","v":"\u6218\u4e89"},{"n":"\u8b66\u532a","v":"\u8b66\u532a"},{"n":"\u72af\u7f6a","v":"\u72af\u7f6a"},{"n":"\u6b66\u4fa0","v":"\u6b66\u4fa0"},{"n":"\u5192\u9669","v":"\u5192\u9669"},{"n":"\u67aa\u6218","v":"\u67aa\u6218"},{"n":"\u6050\u6016","v":"\u6050\u6016"},{"n":"\u60ac\u7591","v":"\u60ac\u7591"},{"n":"\u60ca\u609a","v":"\u60ca\u609a"},{"n":"\u9752\u6625","v":"\u9752\u6625"},{"n":"\u6587\u827a","v":"\u6587\u827a"},{"n":"\u53e4\u88c5","v":"\u53e4\u88c5"},{"n":"\u5386\u53f2","v":"\u5386\u53f2"},{"n":"\u8fd0\u52a8","v":"\u8fd0\u52a8"},{"n":"\u519c\u6751","v":"\u519c\u6751"}]},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u5927\u9646","v":"\u5927\u9646"},{"n":"\u9999\u6e2f","v":"\u9999\u6e2f"},{"n":"\u53f0\u6e7e","v":"\u53f0\u6e7e"},{"n":"\u7f8e\u56fd","v":"\u7f8e\u56fd"},{"n":"\u65e5\u672c","v":"\u65e5\u672c"},{"n":"\u97e9\u56fd","v":"\u97e9\u56fd"},{"n":"\u6cf0\u56fd","v":"\u6cf0\u56fd"},{"n":"\u5370\u5ea6","v":"\u5370\u5ea6"}]},{"key":"lang","name":"\u8bed\u8a00","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u56fd\u8bed","v":"\u56fd\u8bed"},{"n":"\u82f1\u8bed","v":"\u82f1\u8bed"},{"n":"\u7ca4\u8bed","v":"\u7ca4\u8bed"},{"n":"\u95fd\u5357\u8bed","v":"\u95fd\u5357\u8bed"},{"n":"\u97e9\u8bed","v":"\u97e9\u8bed"},{"n":"\u65e5\u8bed","v":"\u65e5\u8bed"},{"n":"\u5176\u5b83","v":"\u5176\u5b83"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2023","v":"2023"},{"n":"2022","v":"2022"},{"n":"2021","v":"2021"},{"n":"2020","v":"2020"},{"n":"2019","v":"2019"},{"n":"2018","v":"2018"},{"n":"2017","v":"2017"},{"n":"2016","v":"2016"},{"n":"2015","v":"2015"},{"n":"2014","v":"2014"},{"n":"2013","v":"2013"},{"n":"2012","v":"2012"},{"n":"2011","v":"2011"},{"n":"2010","v":"2010"}]}],
		"48":[{"key":"class","name":"\u5267\u60c5","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u559c\u5267","v":"\u559c\u5267"},{"n":"\u7231\u60c5","v":"\u7231\u60c5"},{"n":"\u6050\u6016","v":"\u6050\u6016"},{"n":"\u52a8\u4f5c","v":"\u52a8\u4f5c"},{"n":"\u79d1\u5e7b","v":"\u79d1\u5e7b"},{"n":"\u5267\u60c5","v":"\u5267\u60c5"},{"n":"\u6218\u4e89","v":"\u6218\u4e89"},{"n":"\u8b66\u532a","v":"\u8b66\u532a"},{"n":"\u72af\u7f6a","v":"\u72af\u7f6a"},{"n":"\u6b66\u4fa0","v":"\u6b66\u4fa0"},{"n":"\u5192\u9669","v":"\u5192\u9669"},{"n":"\u67aa\u6218","v":"\u67aa\u6218"},{"n":"\u6050\u6016","v":"\u6050\u6016"},{"n":"\u60ac\u7591","v":"\u60ac\u7591"},{"n":"\u60ca\u609a","v":"\u60ca\u609a"},{"n":"\u9752\u6625","v":"\u9752\u6625"},{"n":"\u6587\u827a","v":"\u6587\u827a"},{"n":"\u53e4\u88c5","v":"\u53e4\u88c5"},{"n":"\u5386\u53f2","v":"\u5386\u53f2"},{"n":"\u8fd0\u52a8","v":"\u8fd0\u52a8"},{"n":"\u519c\u6751","v":"\u519c\u6751"}]},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u5927\u9646","v":"\u5927\u9646"},{"n":"\u9999\u6e2f","v":"\u9999\u6e2f"},{"n":"\u53f0\u6e7e","v":"\u53f0\u6e7e"},{"n":"\u7f8e\u56fd","v":"\u7f8e\u56fd"},{"n":"\u65e5\u672c","v":"\u65e5\u672c"},{"n":"\u97e9\u56fd","v":"\u97e9\u56fd"},{"n":"\u6cf0\u56fd","v":"\u6cf0\u56fd"},{"n":"\u5370\u5ea6","v":"\u5370\u5ea6"}]},{"key":"lang","name":"\u8bed\u8a00","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u56fd\u8bed","v":"\u56fd\u8bed"},{"n":"\u82f1\u8bed","v":"\u82f1\u8bed"},{"n":"\u7ca4\u8bed","v":"\u7ca4\u8bed"},{"n":"\u95fd\u5357\u8bed","v":"\u95fd\u5357\u8bed"},{"n":"\u97e9\u8bed","v":"\u97e9\u8bed"},{"n":"\u65e5\u8bed","v":"\u65e5\u8bed"},{"n":"\u5176\u5b83","v":"\u5176\u5b83"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2023","v":"2023"},{"n":"2022","v":"2022"},{"n":"2021","v":"2021"},{"n":"2020","v":"2020"},{"n":"2019","v":"2019"},{"n":"2018","v":"2018"},{"n":"2017","v":"2017"},{"n":"2016","v":"2016"},{"n":"2015","v":"2015"},{"n":"2014","v":"2014"},{"n":"2013","v":"2013"},{"n":"2012","v":"2012"},{"n":"2011","v":"2011"},{"n":"2010","v":"2010"}]}],
		"50":[{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2023","v":"2023"},{"n":"2022","v":"2022"},{"n":"2021","v":"2021"},{"n":"2020","v":"2020"},{"n":"2019","v":"2019"},{"n":"2018","v":"2018"},{"n":"2017","v":"2017"},{"n":"2016","v":"2016"},{"n":"2015","v":"2015"},{"n":"2014","v":"2014"},{"n":"2013","v":"2013"},{"n":"2012","v":"2012"},{"n":"2011","v":"2011"},{"n":"2010","v":"2010"}]}],
		"46":[{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2023","v":"2023"},{"n":"2022","v":"2022"},{"n":"2021","v":"2021"},{"n":"2020","v":"2020"},{"n":"2019","v":"2019"},{"n":"2018","v":"2018"},{"n":"2017","v":"2017"},{"n":"2016","v":"2016"},{"n":"2015","v":"2015"},{"n":"2014","v":"2014"},{"n":"2013","v":"2013"},{"n":"2012","v":"2012"},{"n":"2011","v":"2011"},{"n":"2010","v":"2010"}]}],
		"53":[{"key":"class","name":"\u5267\u60c5","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u53e4\u88c5","v":"\u53e4\u88c5"},{"n":"\u6218\u4e89","v":"\u6218\u4e89"},{"n":"\u9752\u6625\u5076\u50cf","v":"\u9752\u6625\u5076\u50cf"},{"n":"\u559c\u5267","v":"\u559c\u5267"},{"n":"\u5bb6\u5ead","v":"\u5bb6\u5ead"},{"n":"\u72af\u7f6a","v":"\u72af\u7f6a"},{"n":"\u52a8\u4f5c","v":"\u52a8\u4f5c"},{"n":"\u5947\u5e7b","v":"\u5947\u5e7b"},{"n":"\u5267\u60c5","v":"\u5267\u60c5"},{"n":"\u5386\u53f2","v":"\u5386\u53f2"},{"n":"\u7ecf\u5178","v":"\u7ecf\u5178"},{"n":"\u4e61\u6751","v":"\u4e61\u6751"},{"n":"\u60c5\u666f","v":"\u60c5\u666f"},{"n":"\u5546\u6218","v":"\u5546\u6218"},{"n":"\u7f51\u5267","v":"\u7f51\u5267"},{"n":"\u5176\u4ed6","v":"\u5176\u4ed6"}]},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u5185\u5730","v":"\u5185\u5730"},{"n":"\u97e9\u56fd","v":"\u97e9\u56fd"},{"n":"\u9999\u6e2f","v":"\u9999\u6e2f"},{"n":"\u53f0\u6e7e","v":"\u53f0\u6e7e"},{"n":"\u65e5\u672c","v":"\u65e5\u672c"},{"n":"\u7f8e\u56fd","v":"\u7f8e\u56fd"},{"n":"\u6cf0\u56fd","v":"\u6cf0\u56fd"},{"n":"\u82f1\u56fd","v":"\u82f1\u56fd"},{"n":"\u65b0\u52a0\u5761","v":"\u65b0\u52a0\u5761"},{"n":"\u5176\u4ed6","v":"\u5176\u4ed6"}]},{"key":"lang","name":"\u8bed\u8a00","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u56fd\u8bed","v":"\u56fd\u8bed"},{"n":"\u82f1\u8bed","v":"\u82f1\u8bed"},{"n":"\u7ca4\u8bed","v":"\u7ca4\u8bed"},{"n":"\u95fd\u5357\u8bed","v":"\u95fd\u5357\u8bed"},{"n":"\u97e9\u8bed","v":"\u97e9\u8bed"},{"n":"\u65e5\u8bed","v":"\u65e5\u8bed"},{"n":"\u5176\u5b83","v":"\u5176\u5b83"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2023","v":"2023"},{"n":"2022","v":"2022"},{"n":"2021","v":"2021"},{"n":"2020","v":"2020"},{"n":"2019","v":"2019"},{"n":"2018","v":"2018"},{"n":"2017","v":"2017"},{"n":"2016","v":"2016"},{"n":"2015","v":"2015"},{"n":"2014","v":"2014"},{"n":"2013","v":"2013"},{"n":"2012","v":"2012"},{"n":"2011","v":"2011"},{"n":"2010","v":"2010"}]}],
		"58":[{"key":"class","name":"\u5267\u60c5","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u60c5\u611f","v":"\u60c5\u611f"},{"n":"\u79d1\u5e7b","v":"\u79d1\u5e7b"},{"n":"\u70ed\u8840","v":"\u70ed\u8840"},{"n":"\u63a8\u7406","v":"\u63a8\u7406"},{"n":"\u641e\u7b11","v":"\u641e\u7b11"},{"n":"\u5192\u9669","v":"\u5192\u9669"},{"n":"\u841d\u8389","v":"\u841d\u8389"},{"n":"\u6821\u56ed","v":"\u6821\u56ed"},{"n":"\u52a8\u4f5c","v":"\u52a8\u4f5c"},{"n":"\u673a\u6218","v":"\u673a\u6218"},{"n":"\u8fd0\u52a8","v":"\u8fd0\u52a8"},{"n":"\u6218\u4e89","v":"\u6218\u4e89"},{"n":"\u5c11\u5e74","v":"\u5c11\u5e74"},{"n":"\u5c11\u5973","v":"\u5c11\u5973"},{"n":"\u793e\u4f1a","v":"\u793e\u4f1a"},{"n":"\u539f\u521b","v":"\u539f\u521b"},{"n":"\u4eb2\u5b50","v":"\u4eb2\u5b50"},{"n":"\u76ca\u667a","v":"\u76ca\u667a"},{"n":"\u52b1\u5fd7","v":"\u52b1\u5fd7"},{"n":"\u5176\u4ed6","v":"\u5176\u4ed6"}]},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u5185\u5730","v":"\u5185\u5730"},{"n":"\u97e9\u56fd","v":"\u97e9\u56fd"},{"n":"\u9999\u6e2f","v":"\u9999\u6e2f"},{"n":"\u53f0\u6e7e","v":"\u53f0\u6e7e"},{"n":"\u65e5\u672c","v":"\u65e5\u672c"},{"n":"\u7f8e\u56fd","v":"\u7f8e\u56fd"},{"n":"\u6cf0\u56fd","v":"\u6cf0\u56fd"},{"n":"\u82f1\u56fd","v":"\u82f1\u56fd"},{"n":"\u65b0\u52a0\u5761","v":"\u65b0\u52a0\u5761"},{"n":"\u5176\u4ed6","v":"\u5176\u4ed6"}]},{"key":"lang","name":"\u8bed\u8a00","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u56fd\u8bed","v":"\u56fd\u8bed"},{"n":"\u82f1\u8bed","v":"\u82f1\u8bed"},{"n":"\u7ca4\u8bed","v":"\u7ca4\u8bed"},{"n":"\u95fd\u5357\u8bed","v":"\u95fd\u5357\u8bed"},{"n":"\u97e9\u8bed","v":"\u97e9\u8bed"},{"n":"\u65e5\u8bed","v":"\u65e5\u8bed"},{"n":"\u5176\u5b83","v":"\u5176\u5b83"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2023","v":"2023"},{"n":"2022","v":"2022"},{"n":"2021","v":"2021"},{"n":"2020","v":"2020"},{"n":"2019","v":"2019"},{"n":"2018","v":"2018"},{"n":"2017","v":"2017"},{"n":"2016","v":"2016"},{"n":"2015","v":"2015"},{"n":"2014","v":"2014"},{"n":"2013","v":"2013"},{"n":"2012","v":"2012"},{"n":"2011","v":"2011"},{"n":"2010","v":"2010"}]}],
		"5":[{"key":"class","name":"\u5267\u60c5","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u559c\u5267","v":"\u559c\u5267"},{"n":"\u7231\u60c5","v":"\u7231\u60c5"},{"n":"\u6050\u6016","v":"\u6050\u6016"},{"n":"\u52a8\u4f5c","v":"\u52a8\u4f5c"},{"n":"\u79d1\u5e7b","v":"\u79d1\u5e7b"},{"n":"\u5267\u60c5","v":"\u5267\u60c5"},{"n":"\u6218\u4e89","v":"\u6218\u4e89"},{"n":"\u8b66\u532a","v":"\u8b66\u532a"},{"n":"\u72af\u7f6a","v":"\u72af\u7f6a"},{"n":"\u6b66\u4fa0","v":"\u6b66\u4fa0"},{"n":"\u5192\u9669","v":"\u5192\u9669"},{"n":"\u67aa\u6218","v":"\u67aa\u6218"},{"n":"\u6050\u6016","v":"\u6050\u6016"},{"n":"\u60ac\u7591","v":"\u60ac\u7591"},{"n":"\u60ca\u609a","v":"\u60ca\u609a"},{"n":"\u9752\u6625","v":"\u9752\u6625"},{"n":"\u6587\u827a","v":"\u6587\u827a"},{"n":"\u53e4\u88c5","v":"\u53e4\u88c5"},{"n":"\u5386\u53f2","v":"\u5386\u53f2"},{"n":"\u8fd0\u52a8","v":"\u8fd0\u52a8"},{"n":"\u519c\u6751","v":"\u519c\u6751"}]},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u5927\u9646","v":"\u5927\u9646"},{"n":"\u9999\u6e2f","v":"\u9999\u6e2f"},{"n":"\u53f0\u6e7e","v":"\u53f0\u6e7e"},{"n":"\u7f8e\u56fd","v":"\u7f8e\u56fd"},{"n":"\u65e5\u672c","v":"\u65e5\u672c"},{"n":"\u97e9\u56fd","v":"\u97e9\u56fd"},{"n":"\u6cf0\u56fd","v":"\u6cf0\u56fd"},{"n":"\u5370\u5ea6","v":"\u5370\u5ea6"}]},{"key":"lang","name":"\u8bed\u8a00","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u56fd\u8bed","v":"\u56fd\u8bed"},{"n":"\u82f1\u8bed","v":"\u82f1\u8bed"},{"n":"\u7ca4\u8bed","v":"\u7ca4\u8bed"},{"n":"\u95fd\u5357\u8bed","v":"\u95fd\u5357\u8bed"},{"n":"\u97e9\u8bed","v":"\u97e9\u8bed"},{"n":"\u65e5\u8bed","v":"\u65e5\u8bed"},{"n":"\u5176\u5b83","v":"\u5176\u5b83"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2023","v":"2023"},{"n":"2022","v":"2022"},{"n":"2021","v":"2021"},{"n":"2020","v":"2020"},{"n":"2019","v":"2019"},{"n":"2018","v":"2018"},{"n":"2017","v":"2017"},{"n":"2016","v":"2016"},{"n":"2015","v":"2015"},{"n":"2014","v":"2014"},{"n":"2013","v":"2013"},{"n":"2012","v":"2012"},{"n":"2011","v":"2011"},{"n":"2010","v":"2010"}]}],
		"44":[{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2023","v":"2023"},{"n":"2022","v":"2022"},{"n":"2021","v":"2021"},{"n":"2020","v":"2020"},{"n":"2019","v":"2019"},{"n":"2018","v":"2018"},{"n":"2017","v":"2017"},{"n":"2016","v":"2016"},{"n":"2015","v":"2015"},{"n":"2014","v":"2014"},{"n":"2013","v":"2013"},{"n":"2012","v":"2012"},{"n":"2011","v":"2011"},{"n":"2010","v":"2010"}]}],
		"51":[{"key":"class","name":"\u5267\u60c5","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u559c\u5267","v":"\u559c\u5267"},{"n":"\u7231\u60c5","v":"\u7231\u60c5"},{"n":"\u6050\u6016","v":"\u6050\u6016"},{"n":"\u52a8\u4f5c","v":"\u52a8\u4f5c"},{"n":"\u79d1\u5e7b","v":"\u79d1\u5e7b"},{"n":"\u5267\u60c5","v":"\u5267\u60c5"},{"n":"\u6218\u4e89","v":"\u6218\u4e89"},{"n":"\u8b66\u532a","v":"\u8b66\u532a"},{"n":"\u72af\u7f6a","v":"\u72af\u7f6a"},{"n":"\u6b66\u4fa0","v":"\u6b66\u4fa0"},{"n":"\u5192\u9669","v":"\u5192\u9669"},{"n":"\u67aa\u6218","v":"\u67aa\u6218"},{"n":"\u6050\u6016","v":"\u6050\u6016"},{"n":"\u60ac\u7591","v":"\u60ac\u7591"},{"n":"\u60ca\u609a","v":"\u60ca\u609a"},{"n":"\u9752\u6625","v":"\u9752\u6625"},{"n":"\u6587\u827a","v":"\u6587\u827a"},{"n":"\u53e4\u88c5","v":"\u53e4\u88c5"},{"n":"\u5386\u53f2","v":"\u5386\u53f2"},{"n":"\u8fd0\u52a8","v":"\u8fd0\u52a8"},{"n":"\u519c\u6751","v":"\u519c\u6751"}]},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u56fd\u6f2b","v":"\u56fd\u6f2b"},{"n":"\u65e5\u672c","v":"\u65e5\u672c"},{"n":"\u6e2f\u53f0","v":"\u6e2f\u53f0"},{"n":"\u6b27\u7f8e","v":"\u6b27\u7f8e"}]},{"key":"lang","name":"\u8bed\u8a00","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u56fd\u8bed","v":"\u56fd\u8bed"},{"n":"\u82f1\u8bed","v":"\u82f1\u8bed"},{"n":"\u7ca4\u8bed","v":"\u7ca4\u8bed"},{"n":"\u95fd\u5357\u8bed","v":"\u95fd\u5357\u8bed"},{"n":"\u97e9\u8bed","v":"\u97e9\u8bed"},{"n":"\u65e5\u8bed","v":"\u65e5\u8bed"},{"n":"\u5176\u5b83","v":"\u5176\u5b83"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2023","v":"2023"},{"n":"2022","v":"2022"},{"n":"2021","v":"2021"},{"n":"2020","v":"2020"},{"n":"2019","v":"2019"},{"n":"2018","v":"2018"},{"n":"2017","v":"2017"},{"n":"2016","v":"2016"},{"n":"2015","v":"2015"},{"n":"2014","v":"2014"},{"n":"2013","v":"2013"},{"n":"2012","v":"2012"},{"n":"2011","v":"2011"},{"n":"2010","v":"2010"}]}],
		"45":[{"key":"class","name":"\u5267\u60c5","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u559c\u5267","v":"\u559c\u5267"},{"n":"\u7231\u60c5","v":"\u7231\u60c5"},{"n":"\u6050\u6016","v":"\u6050\u6016"},{"n":"\u52a8\u4f5c","v":"\u52a8\u4f5c"},{"n":"\u79d1\u5e7b","v":"\u79d1\u5e7b"},{"n":"\u5267\u60c5","v":"\u5267\u60c5"},{"n":"\u6218\u4e89","v":"\u6218\u4e89"},{"n":"\u8b66\u532a","v":"\u8b66\u532a"},{"n":"\u72af\u7f6a","v":"\u72af\u7f6a"},{"n":"\u6b66\u4fa0","v":"\u6b66\u4fa0"},{"n":"\u5192\u9669","v":"\u5192\u9669"},{"n":"\u67aa\u6218","v":"\u67aa\u6218"},{"n":"\u6050\u6016","v":"\u6050\u6016"},{"n":"\u60ac\u7591","v":"\u60ac\u7591"},{"n":"\u60ca\u609a","v":"\u60ca\u609a"},{"n":"\u9752\u6625","v":"\u9752\u6625"},{"n":"\u6587\u827a","v":"\u6587\u827a"},{"n":"\u53e4\u88c5","v":"\u53e4\u88c5"},{"n":"\u5386\u53f2","v":"\u5386\u53f2"},{"n":"\u8fd0\u52a8","v":"\u8fd0\u52a8"},{"n":"\u519c\u6751","v":"\u519c\u6751"}]},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u5927\u9646","v":"\u5927\u9646"},{"n":"\u9999\u6e2f","v":"\u9999\u6e2f"},{"n":"\u53f0\u6e7e","v":"\u53f0\u6e7e"},{"n":"\u7f8e\u56fd","v":"\u7f8e\u56fd"},{"n":"\u65e5\u672c","v":"\u65e5\u672c"},{"n":"\u97e9\u56fd","v":"\u97e9\u56fd"},{"n":"\u6cf0\u56fd","v":"\u6cf0\u56fd"},{"n":"\u5370\u5ea6","v":"\u5370\u5ea6"}]},{"key":"lang","name":"\u8bed\u8a00","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u56fd\u8bed","v":"\u56fd\u8bed"},{"n":"\u82f1\u8bed","v":"\u82f1\u8bed"},{"n":"\u7ca4\u8bed","v":"\u7ca4\u8bed"},{"n":"\u95fd\u5357\u8bed","v":"\u95fd\u5357\u8bed"},{"n":"\u97e9\u8bed","v":"\u97e9\u8bed"},{"n":"\u65e5\u8bed","v":"\u65e5\u8bed"},{"n":"\u5176\u5b83","v":"\u5176\u5b83"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2023","v":"2023"},{"n":"2022","v":"2022"},{"n":"2021","v":"2021"},{"n":"2020","v":"2020"},{"n":"2019","v":"2019"},{"n":"2018","v":"2018"},{"n":"2017","v":"2017"},{"n":"2016","v":"2016"},{"n":"2015","v":"2015"},{"n":"2014","v":"2014"},{"n":"2013","v":"2013"},{"n":"2012","v":"2012"},{"n":"2011","v":"2011"},{"n":"2010","v":"2010"}]}],
		"52":[{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2023","v":"2023"},{"n":"2022","v":"2022"},{"n":"2021","v":"2021"},{"n":"2020","v":"2020"},{"n":"2019","v":"2019"},{"n":"2018","v":"2018"},{"n":"2017","v":"2017"},{"n":"2016","v":"2016"},{"n":"2015","v":"2015"},{"n":"2014","v":"2014"},{"n":"2013","v":"2013"},{"n":"2012","v":"2012"},{"n":"2011","v":"2011"},{"n":"2010","v":"2010"}]}],
		"4":[{"key":"class","name":"\u5267\u60c5","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u60c5\u611f","v":"\u60c5\u611f"},{"n":"\u79d1\u5e7b","v":"\u79d1\u5e7b"},{"n":"\u70ed\u8840","v":"\u70ed\u8840"},{"n":"\u63a8\u7406","v":"\u63a8\u7406"},{"n":"\u641e\u7b11","v":"\u641e\u7b11"},{"n":"\u5192\u9669","v":"\u5192\u9669"},{"n":"\u841d\u8389","v":"\u841d\u8389"},{"n":"\u6821\u56ed","v":"\u6821\u56ed"},{"n":"\u52a8\u4f5c","v":"\u52a8\u4f5c"},{"n":"\u673a\u6218","v":"\u673a\u6218"},{"n":"\u8fd0\u52a8","v":"\u8fd0\u52a8"},{"n":"\u6218\u4e89","v":"\u6218\u4e89"},{"n":"\u5c11\u5e74","v":"\u5c11\u5e74"},{"n":"\u5c11\u5973","v":"\u5c11\u5973"},{"n":"\u793e\u4f1a","v":"\u793e\u4f1a"},{"n":"\u539f\u521b","v":"\u539f\u521b"},{"n":"\u4eb2\u5b50","v":"\u4eb2\u5b50"},{"n":"\u76ca\u667a","v":"\u76ca\u667a"},{"n":"\u52b1\u5fd7","v":"\u52b1\u5fd7"},{"n":"\u5176\u4ed6","v":"\u5176\u4ed6"}]},{"key":"lang","name":"\u8bed\u8a00","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u56fd\u8bed","v":"\u56fd\u8bed"},{"n":"\u82f1\u8bed","v":"\u82f1\u8bed"},{"n":"\u7ca4\u8bed","v":"\u7ca4\u8bed"},{"n":"\u97e9\u8bed","v":"\u97e9\u8bed"},{"n":"\u65e5\u8bed","v":"\u65e5\u8bed"},{"n":"\u5176\u5b83","v":"\u5176\u5b83"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2023","v":"2023"},{"n":"2022","v":"2022"},{"n":"2021","v":"2021"},{"n":"2020","v":"2020"},{"n":"2019","v":"2019"},{"n":"2018","v":"2018"},{"n":"2017","v":"2017"},{"n":"2016","v":"2016"},{"n":"2015","v":"2015"},{"n":"2014","v":"2014"},{"n":"2013","v":"2013"},{"n":"2012","v":"2012"},{"n":"2011","v":"2011"},{"n":"2010","v":"2010"},{"n":"2009","v":"2009"},{"n":"2008","v":"2008"},{"n":"2007","v":"2007"},{"n":"2006","v":"2006"},{"n":"2005","v":"2005"},{"n":"2004","v":"2004"}]}],
		"3":[{"key":"class","name":"\u5267\u60c5","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u9009\u79c0","v":"\u9009\u79c0"},{"n":"\u60c5\u611f","v":"\u60c5\u611f"},{"n":"\u8bbf\u8c08","v":"\u8bbf\u8c08"},{"n":"\u64ad\u62a5","v":"\u64ad\u62a5"},{"n":"\u65c5\u6e38","v":"\u65c5\u6e38"},{"n":"\u97f3\u4e50","v":"\u97f3\u4e50"},{"n":"\u7f8e\u98df","v":"\u7f8e\u98df"},{"n":"\u7eaa\u5b9e","v":"\u7eaa\u5b9e"},{"n":"\u66f2\u827a","v":"\u66f2\u827a"},{"n":"\u751f\u6d3b","v":"\u751f\u6d3b"},{"n":"\u6e38\u620f\u4e92\u52a8","v":"\u6e38\u620f\u4e92\u52a8"},{"n":"\u8d22\u7ecf","v":"\u8d22\u7ecf"},{"n":"\u6c42\u804c","v":"\u6c42\u804c"}]},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u5185\u5730","v":"\u5185\u5730"},{"n":"\u6e2f\u53f0","v":"\u6e2f\u53f0"},{"n":"\u65e5\u97e9","v":"\u65e5\u97e9"},{"n":"\u6b27\u7f8e","v":"\u6b27\u7f8e"}]},{"key":"lang","name":"\u8bed\u8a00","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u56fd\u8bed","v":"\u56fd\u8bed"},{"n":"\u82f1\u8bed","v":"\u82f1\u8bed"},{"n":"\u7ca4\u8bed","v":"\u7ca4\u8bed"},{"n":"\u95fd\u5357\u8bed","v":"\u95fd\u5357\u8bed"},{"n":"\u97e9\u8bed","v":"\u97e9\u8bed"},{"n":"\u65e5\u8bed","v":"\u65e5\u8bed"},{"n":"\u5176\u5b83","v":"\u5176\u5b83"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2023","v":"2023"},{"n":"2022","v":"2022"},{"n":"2021","v":"2021"},{"n":"2020","v":"2020"},{"n":"2019","v":"2019"},{"n":"2018","v":"2018"},{"n":"2017","v":"2017"},{"n":"2016","v":"2016"},{"n":"2015","v":"2015"},{"n":"2014","v":"2014"},{"n":"2013","v":"2013"},{"n":"2012","v":"2012"},{"n":"2011","v":"2011"},{"n":"2010","v":"2010"},{"n":"2009","v":"2009"},{"n":"2008","v":"2008"},{"n":"2007","v":"2007"},{"n":"2006","v":"2006"},{"n":"2005","v":"2005"},{"n":"2004","v":"2004"}]}],
		"1":[{"key":"class","name":"\u5267\u60c5","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u559c\u5267","v":"\u559c\u5267"},{"n":"\u7231\u60c5","v":"\u7231\u60c5"},{"n":"\u6050\u6016","v":"\u6050\u6016"},{"n":"\u52a8\u4f5c","v":"\u52a8\u4f5c"},{"n":"\u79d1\u5e7b","v":"\u79d1\u5e7b"},{"n":"\u5267\u60c5","v":"\u5267\u60c5"},{"n":"\u6218\u4e89","v":"\u6218\u4e89"},{"n":"\u8b66\u532a","v":"\u8b66\u532a"},{"n":"\u72af\u7f6a","v":"\u72af\u7f6a"},{"n":"\u6b66\u4fa0","v":"\u6b66\u4fa0"},{"n":"\u5192\u9669","v":"\u5192\u9669"},{"n":"\u67aa\u6218","v":"\u67aa\u6218"},{"n":"\u6050\u6016","v":"\u6050\u6016"},{"n":"\u60ac\u7591","v":"\u60ac\u7591"},{"n":"\u60ca\u609a","v":"\u60ca\u609a"},{"n":"\u9752\u6625","v":"\u9752\u6625"},{"n":"\u6587\u827a","v":"\u6587\u827a"},{"n":"\u53e4\u88c5","v":"\u53e4\u88c5"},{"n":"\u5386\u53f2","v":"\u5386\u53f2"},{"n":"\u8fd0\u52a8","v":"\u8fd0\u52a8"},{"n":"\u519c\u6751","v":"\u519c\u6751"}]},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u5927\u9646","v":"\u5927\u9646"},{"n":"\u9999\u6e2f","v":"\u9999\u6e2f"},{"n":"\u53f0\u6e7e","v":"\u53f0\u6e7e"},{"n":"\u7f8e\u56fd","v":"\u7f8e\u56fd"},{"n":"\u65e5\u672c","v":"\u65e5\u672c"},{"n":"\u97e9\u56fd","v":"\u97e9\u56fd"},{"n":"\u6cf0\u56fd","v":"\u6cf0\u56fd"},{"n":"\u5370\u5ea6","v":"\u5370\u5ea6"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2023","v":"2023"},{"n":"2022","v":"2022"},{"n":"2021","v":"2021"},{"n":"2020","v":"2020"},{"n":"2019","v":"2019"},{"n":"2018","v":"2018"},{"n":"2017","v":"2017"},{"n":"2016","v":"2016"},{"n":"2015","v":"2015"},{"n":"2014","v":"2014"},{"n":"2013","v":"2013"},{"n":"2012","v":"2012"},{"n":"2011","v":"2011"},{"n":"2010","v":"2010"}]}],
		"2":[{"key":"class","name":"\u5267\u60c5","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u53e4\u88c5","v":"\u53e4\u88c5"},{"n":"\u6218\u4e89","v":"\u6218\u4e89"},{"n":"\u9752\u6625\u5076\u50cf","v":"\u9752\u6625\u5076\u50cf"},{"n":"\u559c\u5267","v":"\u559c\u5267"},{"n":"\u5bb6\u5ead","v":"\u5bb6\u5ead"},{"n":"\u72af\u7f6a","v":"\u72af\u7f6a"},{"n":"\u52a8\u4f5c","v":"\u52a8\u4f5c"},{"n":"\u5947\u5e7b","v":"\u5947\u5e7b"},{"n":"\u5267\u60c5","v":"\u5267\u60c5"},{"n":"\u5386\u53f2","v":"\u5386\u53f2"},{"n":"\u7ecf\u5178","v":"\u7ecf\u5178"},{"n":"\u4e61\u6751","v":"\u4e61\u6751"},{"n":"\u60c5\u666f","v":"\u60c5\u666f"},{"n":"\u5546\u6218","v":"\u5546\u6218"},{"n":"\u7f51\u5267","v":"\u7f51\u5267"},{"n":"\u5176\u4ed6","v":"\u5176\u4ed6"}]},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u5185\u5730","v":"\u5185\u5730"},{"n":"\u97e9\u56fd","v":"\u97e9\u56fd"},{"n":"\u9999\u6e2f","v":"\u9999\u6e2f"},{"n":"\u53f0\u6e7e","v":"\u53f0\u6e7e"},{"n":"\u65e5\u672c","v":"\u65e5\u672c"},{"n":"\u7f8e\u56fd","v":"\u7f8e\u56fd"},{"n":"\u6cf0\u56fd","v":"\u6cf0\u56fd"},{"n":"\u82f1\u56fd","v":"\u82f1\u56fd"},{"n":"\u65b0\u52a0\u5761","v":"\u65b0\u52a0\u5761"},{"n":"\u5176\u4ed6","v":"\u5176\u4ed6"}]},{"key":"lang","name":"\u8bed\u8a00","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u56fd\u8bed","v":"\u56fd\u8bed"},{"n":"\u82f1\u8bed","v":"\u82f1\u8bed"},{"n":"\u7ca4\u8bed","v":"\u7ca4\u8bed"},{"n":"\u95fd\u5357\u8bed","v":"\u95fd\u5357\u8bed"},{"n":"\u97e9\u8bed","v":"\u97e9\u8bed"},{"n":"\u65e5\u8bed","v":"\u65e5\u8bed"},{"n":"\u5176\u5b83","v":"\u5176\u5b83"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2023","v":"2023"},{"n":"2022","v":"2022"},{"n":"2021","v":"2021"},{"n":"2020","v":"2020"},{"n":"2019","v":"2019"},{"n":"2018","v":"2018"},{"n":"2017","v":"2017"},{"n":"2016","v":"2016"},{"n":"2015","v":"2015"},{"n":"2014","v":"2014"},{"n":"2013","v":"2013"},{"n":"2012","v":"2012"},{"n":"2011","v":"2011"},{"n":"2010","v":"2010"},{"n":"2009","v":"2009"},{"n":"2008","v":"2008"},{"n":"2007","v":"2007"},{"n":"2006","v":"2006"},{"n":"2005","v":"2005"},{"n":"2004","v":"2004"}]}]
	},
	detailUrl:'/detail?vod_id=fyid',
	searchUrl: '/search?text=**&pg=fypage',
	searchable: 2,
	quickSearch: 0,
	filterable:1,//是否启用分类筛选,
	headers:{'User-Agent':'okhttp/4.1.0'},
	timeout:5000,
	// 分类筛选 /api.php/app/nav || /xgapp.php/v1/nav || /api.php/v1.vod/types
	class_name:'\u4f53\u80b2\u8d5b\u4e8b&\u65b0\u7535\u5f714K&\u65b0\u52674K&\u597d\u83b1\u575e4K&\u6e2f\u53f0\u7ecf\u51784k&\u5c11\u513f\u52a8\u753b4K&\u56fd\u5267\u76db\u51784K&\u6000\u65e7TVB&\u52a8\u6f2b4K&\u90b5\u6c0f\u8001\u7535\u5f714K&\u56fd\u4ea7\u8001\u7535\u5f714K&\u5408\u62cd\u7ecf\u51784K&\u660e\u661f\u4e13\u8f914K&\u6050\u6016\u7247\u7cbe\u90094K&\u52a8\u6f2b&\u7efc\u827a&\u7535\u5f71\u7efc\u5408&\u7535\u89c6\u5267\u7efc\u5408',
	class_url:'32&20&21&47&48&50&46&53&58&5&44&51&45&52&4&3&1&2',
	play_parse:true,
	lazy:`js:
		let play_Url = '';
        if (/\\.m3u8|\\.mp4/.test(input)) {
            input = {
                jx: 0,
                url: input,
                parse: 0
            }
		} else if (/,/.test(input) && /url=/.test(input)) {
			input = input.split('url=');
			play_Url = input[0].split(',')[0];
            input = {
                jx: 0,
                url: input[1],
				playUrl: play_Url,
                parse: 1
            }
		} else if (/url=|id=/.test(input)) {
            input = {
                jx: 0,
                url: JSON.parse(request(input)).url,
                parse: 0
            }
        } else if (/youku|iqiyi|v\\.qq\\.com|pptv|sohu|le\\.com|1905\\.com|mgtv|bilibili|ixigua/.test(input)) {
			play_Url = /bilibili/.test(input) ? 'https://jx.xmflv.com/?url=' : 'https://jx.777jiexi.com/player/?url='; // type0的parse
			// play_Url = /bilibili/.test(input) ? 'https://jx.xmflv.com/?url=' : 'json:http://pandown.pro/app/kkdy.php?url='; // type1的parse可加'json:'直接解析url (除了蜂蜜的'\u5f71\u89c6TV'，其它的壳皆可用)
			input = {
				jx: 0,
				url: input,
				playUrl: play_Url,
				parse: 1,
				header: JSON.stringify({
					'user-agent': 'Mozilla/5.0',
				}),
			}
        } else {
			input
		}
    `,
	limit:6,
	// 图片来源:'@Referer=https://api.douban.com/@User-Agent=Mozilla/5.0%20(Windows%20NT%2010.0;%20Win64;%20x64)%20AppleWebKit/537.36%20(KHTML,%20like%20Gecko)%20Chrome/113.0.0.0%20Safari/537.36',
	推荐:`js:
		let d = [];
		let jsondata = [];
		let videoList = [];
		if (/v1\\.vod/.test(HOST)) {
			if(HOST.endsWith('/')){
				jsondata = JSON.parse(request(HOST + 'vodPhbAll'));
			} else {
				jsondata = JSON.parse(request(HOST + '/vodPhbAll'));
			}
			videoList = jsondata.data.list;
		} else {
			if(HOST.endsWith('/')){
				jsondata = JSON.parse(request(HOST + 'index_video'));
			} else {
				jsondata = JSON.parse(request(HOST + '/index_video'));
			}
			videoList = /xgapp/.test(HOST) ? jsondata.data : jsondata.list;
		}
		// log('videoList =========> '+stringify(videoList));
		videoList.forEach((it,idex) => {
			let vlist = /v1\\.vod/.test(HOST) ? videoList[idex].vod_list : videoList[idex].vlist ;
			vlist.forEach(it => {
				d.push({
					url:it.vod_id,
					title:it.vod_name,
					img:it.vod_pic.startsWith('http') ? it.vod_pic : it.vod_pic.startsWith('//') ? 'https:' + it.vod_pic : it.vod_pic.startsWith('/') ? getHome(HOST) + it.vod_pic : getHome(HOST) + '/' + it.vod_pic,
					desc:it.vod_remarks,
				});
			});
		});
		setResult(d);
	`,
	一级:`js:
		let d = [];
		let jsondata = [];
		let videoList = [];
		if (/v1\\.vod/.test(HOST)) {
			input = input.replace('video','v1.vod').replace('tid','type').replace('pg=','page=');
			jsondata = JSON.parse(request(input));
			videoList = jsondata.data.list;
		} else {
			input = HOST + '/'+ input.split('/')[4];
			jsondata = JSON.parse(request(input));
			videoList = jsondata.list || jsondata.data;
		}
		// log('videoList =========> '+stringify(videoList));
		videoList.forEach(it => {
			d.push({
				url:it.vod_id,
				title:it.vod_name,
				img:it.vod_pic.startsWith('http') ? it.vod_pic : it.vod_pic.startsWith('//') ? 'https:' + it.vod_pic : it.vod_pic.startsWith('/') ? getHome(HOST) + it.vod_pic : getHome(HOST) + '/' + it.vod_pic,
				desc:it.vod_remarks,
			});
		});
		setResult(d);
	`,
	二级:`js: 
		if (/v1\\.vod/.test(HOST)) {
			input = HOST + '/'+ input.split('/')[3];
		} else {
			input = HOST + '/'+ input.split('/')[3].replace('detail','video_detail').replace('vod_id','id');
		}
		try {
			let html = request(input);
			html = JSON.parse(html);
			let node = /xgapp/.test(HOST) ? html.data.vod_info : html.data;
			VOD = {
				vod_id: node.vod_id,
				vod_name: node.vod_name,
				vod_pic: node.vod_pic,
				type_name: node.vod_class,
				vod_year: node.vod_year,
				vod_area: node.vod_area,
				vod_remarks: node.vod_remarks,
				vod_actor: node.vod_actor,
				vod_director: node.vod_director,
				vod_content: node.vod_content.strip()
			};
			if (typeof play_url === 'undefined') {
				var play_url = ''
			}
            var name = {
                'bfzym3u8': '\u66b4\u98ce',
                '1080zyk': '\u4f18\u8d28',
                'kuaikan': '\u5feb\u770b',
                'lzm3u8': '\u91cf\u5b50',
                'ffm3u8': '\u975e\u51e1',
                'haiwaikan': '\u6d77\u5916\u770b',
                'gsm3u8': '\u5149\u901f',
                'zuidam3u8': '\u6700\u5927',
                'bjm3u8': '\u516b\u6212',
                'snm3u8': '\u7d22\u5c3c',
                'wolong': '\u5367\u9f99',
                'xlm3u8': '\u65b0\u6d6a',
                'yhm3u8': '\u6a31\u82b1',
                'tkm3u8': '\u5929\u7a7a',
                'jsm3u8': '\u6781\u901f',
                'wjm3u8': '\u65e0\u5c3d',
                'sdm3u8': '\u95ea\u7535',
                'kcm3u8': '\u5feb\u8f66',
                'jinyingm3u8': '\u91d1\u9e70',
                'fsm3u8': '\u98de\u901f',
                'tpm3u8': '\u6dd8\u7247',
                'lem3u8': '\u9c7c\u4e50',
                'dbm3u8': '\u767e\u5ea6',
                'tomm3u8': '\u756a\u8304',
                'ukm3u8': 'U\u9177',
                'ikm3u8': '\u7231\u5764',
                'hnzym3u8': '\u7ea2\u725b\u8d44\u6e90',
                'hnm3u8': '\u7ea2\u725b',
                '68zy_m3u8': '68',
                'kdm3u8': '\u9177\u70b9',
                'bdxm3u8': '\u5317\u6597\u661f',
                'qhm3u8': '\u5947\u864e',
                'hhm3u8': '\u8c6a\u534e',
                'kbm3u8': '\u5feb\u64ad'
            };
            let episodes = /v1\\.vod/.test(HOST)?node.vod_play_list:node.vod_url_with_player;
			if (episodes != '') {
				let playMap = {};
				episodes.forEach(ep => {
					let from = [];
					if (/v1\\.vod/.test(HOST)) {
						from = ep.player_info.from||ep.player_info.show||ep.from||ep.show;
					} else {
						from = ep.code||ep.name;
					}
					if (!playMap.hasOwnProperty(from)) {
						playMap[from] = []
					}
					let parse_api = '';
					if (/v1\\.vod/.test(HOST)) {
						parse_api = ep.player_info.parse != null ? ep.player_info.parse : ep.player_info.parse2;
						// parse_api = /,/.test(parse_api) ? parse_api.split(',')[1] : parse_api;
					} else {
						parse_api = ep.parse_api;
					}
					log('parse_api =========> '+parse_api);
					if (parse_api != null && !/\\.m3u8|\\.mp4/.test(ep.url)) {
						parse_api = parse_api.replaceAll('..','.') ;
						ep.url = ep.url.replaceAll('$','$'+parse_api);
					}
					if (from != null) playMap[from].push(ep.url)
				});
				let playFrom = [];
				let playList = [];
				Object.keys(playMap).forEach(key => {
					playFrom.push(name[key] ? name[key] : key);
					playList.push(playMap[key])
				});
				VOD.vod_play_from = playFrom.join('$$$');
				VOD.vod_play_url = playList.join('$$$');
			} else {
				VOD.vod_play_from = node.vod_play_from;
				VOD.vod_play_url = node.vod_play_url;
			}
		} catch (e) {
			log("\u83b7\u53d6\u4e8c\u7ea7\u8be6\u60c5\u9875\u53d1\u751f\u9519\u8bef:" + e.message);
		}
	`,
	搜索:`js:
		let d = [];
		let jsondata = [];
		let videoList = [];
		if (/v1\\.vod/.test(HOST)) {
			input = (HOST + '/'+ input.split('/')[3]).replace('/search','').replace('text=','wd=').replace('pg=','page=');
			jsondata = JSON.parse(request(input));
			videoList = jsondata.data.list;
		} else {
			input = HOST + '/'+ input.split('/')[3]
			jsondata = JSON.parse(request(input));
			videoList = jsondata.list || jsondata.data;
		}
		// log('videoList =========> '+stringify(videoList));
		videoList.forEach(it => {
			d.push({
				url:it.vod_id,
				title:it.vod_name,
				img:it.vod_pic.startsWith('http') ? it.vod_pic : it.vod_pic.startsWith('//') ? 'https:' + it.vod_pic : it.vod_pic.startsWith('/') ? getHome(HOST) + it.vod_pic : getHome(HOST) + '/' + it.vod_pic,
				desc:it.vod_remarks,
			});
		});
		setResult(d);
	`,
}