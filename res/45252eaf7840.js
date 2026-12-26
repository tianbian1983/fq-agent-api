// 搜索功能关闭中

var rule = {
	title:'\u6b27\u4e50\u5f71\u9662[\u98de]',
	host:'https://www.olevod.com',
	// url:'/index.php/vod/show/id/fyclass/page/fypage.html',
	url:'/index.php/vod/show/id/fyfilter.html',
	filterable:1,//是否启用分类筛选,
	filter_url:'{{fl.cateId}}{{fl.area}}{{fl.by}}{{fl.lang}}{{fl.letter}}/page/fypage{{fl.year}}',
	filter:{
		"1":[{"key":"cateId","name":"\u5206\u7c7b","value":[{"n":"\u5168\u90e8","v":"1"},{"n":"\u52a8\u4f5c\u7247","v":"101"},{"n":"\u559c\u5267\u7247","v":"102"},{"n":"\u7231\u60c5\u7247","v":"103"},{"n":"\u79d1\u5e7b\u7247","v":"104"},{"n":"\u6050\u6016\u7247","v":"105"},{"n":"\u5267\u60c5\u7247","v":"106"},{"n":"\u6218\u4e89\u7247","v":"107"},{"n":"\u52a8\u753b\u7247","v":"108"},{"n":"\u60ac\u7591\u7247","v":"109"},{"n":"\u60ca\u609a\u7247","v":"110"},{"n":"\u7eaa\u5f55\u7247","v":"111"},{"n":"\u5947\u5e7b\u7247","v":"112"},{"n":"\u72af\u7f6a\u7247","v":"113"}]},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u5927\u9646","v":"/area/\u5927\u9646"},{"n":"\u9999\u6e2f","v":"/area/\u9999\u6e2f"},{"n":"\u53f0\u6e7e","v":"/area/\u53f0\u6e7e"},{"n":"\u7f8e\u56fd","v":"/area/\u7f8e\u56fd"},{"n":"\u97e9\u56fd","v":"/area/\u97e9\u56fd"},{"n":"\u65e5\u672c","v":"/area/\u65e5\u672c"},{"n":"\u5370\u5ea6","v":"/area/\u5370\u5ea6"},{"n":"\u82f1\u56fd","v":"/area/\u82f1\u56fd"},{"n":"\u6cd5\u56fd","v":"/area/\u6cd5\u56fd"},{"n":"\u52a0\u62ff\u5927","v":"/area/\u52a0\u62ff\u5927"},{"n":"\u897f\u73ed\u7259","v":"/area/\u897f\u73ed\u7259"},{"n":"\u5fb7\u56fd","v":"/area/\u5fb7\u56fd"},{"n":"\u4fc4\u7f57\u65af","v":"/area/\u4fc4\u7f57\u65af"},{"n":"\u610f\u5927\u5229","v":"/area/\u610f\u5927\u5229"},{"n":"\u6cf0\u56fd","v":"/area/\u6cf0\u56fd"},{"n":"\u65b0\u52a0\u5761","v":"/area/\u65b0\u52a0\u5761"},{"n":"\u9a6c\u6765\u897f\u4e9a","v":"/area/\u9a6c\u6765\u897f\u4e9a"},{"n":"\u5176\u5b83","v":"/area/\u5176\u5b83"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"/year/2024"},{"n":"2023","v":"/year/2023"},{"n":"2022","v":"/year/2022"},{"n":"2021","v":"/year/2021"},{"n":"2020","v":"/year/2020"},{"n":"2019","v":"/year/2019"},{"n":"2018","v":"/year/2018"},{"n":"2017","v":"/year/2017"},{"n":"2016","v":"/year/2016"},{"n":"2015","v":"/year/2015"},{"n":"2014","v":"/year/2014"},{"n":"2013","v":"/year/2013"},{"n":"2012","v":"/year/2012"},{"n":"2011","v":"/year/2011"},{"n":"2010","v":"/year/2010"},{"n":"2009","v":"/year/2009"},{"n":"2008","v":"/year/2008"},{"n":"2007","v":"/year/2007"},{"n":"2006","v":"/year/2006"},{"n":"2005","v":"/year/2005"},{"n":"2004","v":"/year/2004"},{"n":"2003","v":"/year/2003"},{"n":"2002","v":"/year/2002"},{"n":"2001","v":"/year/2001"},{"n":"2000","v":"/year/2000"}]},{"key":"lang","name":"\u8bed\u8a00","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u56fd\u8bed","v":"/lang/\u56fd\u8bed"},{"n":"\u82f1\u8bed","v":"/lang/\u82f1\u8bed"},{"n":"\u7ca4\u8bed","v":"/lang/\u7ca4\u8bed"},{"n":"\u897f\u8bed","v":"/lang/\u897f\u8bed"},{"n":"\u97e9\u8bed","v":"/lang/\u97e9\u8bed"},{"n":"\u65e5\u8bed","v":"/lang/\u65e5\u8bed"},{"n":"\u6cd5\u8bed","v":"/lang/\u6cd5\u8bed"},{"n":"\u4fc4\u8bed","v":"/lang/\u4fc4\u8bed"},{"n":"\u610f\u5927\u5229\u8bed","v":"/lang/\u610f\u5927\u5229\u8bed"},{"n":"\u5fb7\u8bed","v":"/lang/\u5fb7\u8bed"},{"n":"\u5370\u5730\u8bed","v":"/lang/\u5370\u5730\u8bed"},{"n":"\u5176\u5b83","v":"/lang/\u5176\u5b83"}]},{"key":"letter","name":"\u5b57\u6bcd","value":[{"n":"\u5168\u90e8","v":""},{"n":"A","v":"/letter/A"},{"n":"B","v":"/letter/B"},{"n":"C","v":"/letter/C"},{"n":"D","v":"/letter/D"},{"n":"E","v":"/letter/E"},{"n":"F","v":"/letter/F"},{"n":"G","v":"/letter/G"},{"n":"H","v":"/letter/H"},{"n":"I","v":"/letter/I"},{"n":"J","v":"/letter/J"},{"n":"K","v":"/letter/K"},{"n":"L","v":"/letter/L"},{"n":"M","v":"/letter/M"},{"n":"N","v":"/letter/N"},{"n":"O","v":"/letter/O"},{"n":"P","v":"/letter/P"},{"n":"Q","v":"/letter/Q"},{"n":"R","v":"/letter/R"},{"n":"S","v":"/letter/S"},{"n":"T","v":"/letter/T"},{"n":"U","v":"/letter/U"},{"n":"V","v":"/letter/V"},{"n":"W","v":"/letter/W"},{"n":"X","v":"/letter/X"},{"n":"Y","v":"/letter/Y"},{"n":"Z","v":"/letter/Z"},{"n":"0-9","v":"/letter/0-9"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u6309\u6700\u65b0","v":"/by/time"},{"n":"\u6309\u6dfb\u52a0","v":"/by/time_add"},{"n":"\u6309\u6700\u70ed","v":"/by/hits"},{"n":"\u6309\u8bc4\u5206","v":"/by/score"}]}],
		"2":[{"key":"cateId","name":"\u5206\u7c7b","value":[{"n":"\u5168\u90e8","v":"2"},{"n":"\u56fd\u4ea7\u5267","v":"202"},{"n":"\u6b27\u7f8e\u5267","v":"201"},{"n":"\u6e2f\u53f0\u5267","v":"203"},{"n":"\u65e5\u97e9\u5267","v":"204"}]},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u5927\u9646","v":"/area/\u5927\u9646"},{"n":"\u9999\u6e2f","v":"/area/\u9999\u6e2f"},{"n":"\u53f0\u6e7e","v":"/area/\u53f0\u6e7e"},{"n":"\u7f8e\u56fd","v":"/area/\u7f8e\u56fd"},{"n":"\u97e9\u56fd","v":"/area/\u97e9\u56fd"},{"n":"\u65e5\u672c","v":"/area/\u65e5\u672c"},{"n":"\u5370\u5ea6","v":"/area/\u5370\u5ea6"},{"n":"\u82f1\u56fd","v":"/area/\u82f1\u56fd"},{"n":"\u6cd5\u56fd","v":"/area/\u6cd5\u56fd"},{"n":"\u52a0\u62ff\u5927","v":"/area/\u52a0\u62ff\u5927"},{"n":"\u897f\u73ed\u7259","v":"/area/\u897f\u73ed\u7259"},{"n":"\u4fc4\u7f57\u65af","v":"/area/\u4fc4\u7f57\u65af"},{"n":"\u610f\u5927\u5229","v":"/area/\u610f\u5927\u5229"},{"n":"\u6cf0\u56fd","v":"/area/\u6cf0\u56fd"},{"n":"\u65b0\u52a0\u5761","v":"/area/\u65b0\u52a0\u5761"},{"n":"\u9a6c\u6765\u897f\u4e9a","v":"/area/\u9a6c\u6765\u897f\u4e9a"},{"n":"\u5176\u5b83","v":"/area/\u5176\u5b83"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"/year/2024"},{"n":"2023","v":"/year/2023"},{"n":"2022","v":"/year/2022"},{"n":"2021","v":"/year/2021"},{"n":"2020","v":"/year/2020"},{"n":"2019","v":"/year/2019"},{"n":"2018","v":"/year/2018"},{"n":"2017","v":"/year/2017"},{"n":"2016","v":"/year/2016"},{"n":"2015","v":"/year/2015"},{"n":"2014","v":"/year/2014"},{"n":"2013","v":"/year/2013"},{"n":"2012","v":"/year/2012"},{"n":"2011","v":"/year/2011"},{"n":"2010","v":"/year/2010"},{"n":"2009","v":"/year/2009"},{"n":"2008","v":"/year/2008"},{"n":"2007","v":"/year/2007"},{"n":"2006","v":"/year/2006"},{"n":"2005","v":"/year/2005"},{"n":"2004","v":"/year/2004"},{"n":"2003","v":"/year/2003"},{"n":"2002","v":"/year/2002"},{"n":"2001","v":"/year/2001"},{"n":"2000","v":"/year/2000"}]},{"key":"lang","name":"\u8bed\u8a00","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u56fd\u8bed","v":"/lang/\u56fd\u8bed"},{"n":"\u82f1\u8bed","v":"/lang/\u82f1\u8bed"},{"n":"\u7ca4\u8bed","v":"/lang/\u7ca4\u8bed"},{"n":"\u897f\u8bed","v":"/lang/\u897f\u8bed"},{"n":"\u97e9\u8bed","v":"/lang/\u97e9\u8bed"},{"n":"\u65e5\u8bed","v":"/lang/\u65e5\u8bed"},{"n":"\u6cd5\u8bed","v":"/lang/\u6cd5\u8bed"},{"n":"\u4fc4\u8bed","v":"/lang/\u4fc4\u8bed"},{"n":"\u610f\u5927\u5229\u8bed","v":"/lang/\u610f\u5927\u5229\u8bed"},{"n":"\u5fb7\u8bed","v":"/lang/\u5fb7\u8bed"},{"n":"\u5370\u5730\u8bed","v":"/lang/\u5370\u5730\u8bed"},{"n":"\u5176\u5b83","v":"/lang/\u5176\u5b83"}]},{"key":"letter","name":"\u5b57\u6bcd","value":[{"n":"\u5168\u90e8","v":""},{"n":"A","v":"/letter/A"},{"n":"B","v":"/letter/B"},{"n":"C","v":"/letter/C"},{"n":"D","v":"/letter/D"},{"n":"E","v":"/letter/E"},{"n":"F","v":"/letter/F"},{"n":"G","v":"/letter/G"},{"n":"H","v":"/letter/H"},{"n":"I","v":"/letter/I"},{"n":"J","v":"/letter/J"},{"n":"K","v":"/letter/K"},{"n":"L","v":"/letter/L"},{"n":"M","v":"/letter/M"},{"n":"N","v":"/letter/N"},{"n":"O","v":"/letter/O"},{"n":"P","v":"/letter/P"},{"n":"Q","v":"/letter/Q"},{"n":"R","v":"/letter/R"},{"n":"S","v":"/letter/S"},{"n":"T","v":"/letter/T"},{"n":"U","v":"/letter/U"},{"n":"V","v":"/letter/V"},{"n":"W","v":"/letter/W"},{"n":"X","v":"/letter/X"},{"n":"Y","v":"/letter/Y"},{"n":"Z","v":"/letter/Z"},{"n":"0-9","v":"/letter/0-9"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u6309\u6700\u65b0","v":"/by/time"},{"n":"\u6309\u6dfb\u52a0","v":"/by/time_add"},{"n":"\u6309\u6700\u70ed","v":"/by/hits"},{"n":"\u6309\u8bc4\u5206","v":"/by/score"}]}],
		"3":[{"key":"cateId","name":"\u5206\u7c7b","value":[{"n":"\u5168\u90e8","v":"3"},{"n":"\u771f\u4eba\u79c0","v":"305"},{"n":"\u97f3\u4e50","v":"302"},{"n":"\u641e\u7b11","v":"304"},{"n":"\u5bb6\u5ead","v":"301"},{"n":"\u66f2\u827a","v":"303"}]},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u5927\u9646","v":"/area/\u5927\u9646"},{"n":"\u9999\u6e2f","v":"/area/\u9999\u6e2f"},{"n":"\u53f0\u6e7e","v":"/area/\u53f0\u6e7e"},{"n":"\u7f8e\u56fd","v":"/area/\u7f8e\u56fd"},{"n":"\u97e9\u56fd","v":"/area/\u97e9\u56fd"},{"n":"\u65e5\u672c","v":"/area/\u65e5\u672c"},{"n":"\u5370\u5ea6","v":"/area/\u5370\u5ea6"},{"n":"\u82f1\u56fd","v":"/area/\u82f1\u56fd"},{"n":"\u6cd5\u56fd","v":"/area/\u6cd5\u56fd"},{"n":"\u52a0\u62ff\u5927","v":"/area/\u52a0\u62ff\u5927"},{"n":"\u897f\u73ed\u7259","v":"/area/\u897f\u73ed\u7259"},{"n":"\u4fc4\u7f57\u65af","v":"/area/\u4fc4\u7f57\u65af"},{"n":"\u610f\u5927\u5229","v":"/area/\u610f\u5927\u5229"},{"n":"\u6cf0\u56fd","v":"/area/\u6cf0\u56fd"},{"n":"\u65b0\u52a0\u5761","v":"/area/\u65b0\u52a0\u5761"},{"n":"\u9a6c\u6765\u897f\u4e9a","v":"/area/\u9a6c\u6765\u897f\u4e9a"},{"n":"\u5176\u5b83","v":"/area/\u5176\u5b83"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"/year/2024"},{"n":"2023","v":"/year/2023"},{"n":"2022","v":"/year/2022"},{"n":"2021","v":"/year/2021"},{"n":"2020","v":"/year/2020"},{"n":"2019","v":"/year/2019"},{"n":"2018","v":"/year/2018"},{"n":"2017","v":"/year/2017"},{"n":"2016","v":"/year/2016"},{"n":"2015","v":"/year/2015"},{"n":"2014","v":"/year/2014"},{"n":"2013","v":"/year/2013"},{"n":"2012","v":"/year/2012"},{"n":"2011","v":"/year/2011"},{"n":"2010","v":"/year/2010"},{"n":"2009","v":"/year/2009"},{"n":"2008","v":"/year/2008"},{"n":"2007","v":"/year/2007"},{"n":"2006","v":"/year/2006"},{"n":"2005","v":"/year/2005"},{"n":"2004","v":"/year/2004"},{"n":"2003","v":"/year/2003"},{"n":"2002","v":"/year/2002"},{"n":"2001","v":"/year/2001"},{"n":"2000","v":"/year/2000"}]},{"key":"lang","name":"\u8bed\u8a00","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u56fd\u8bed","v":"/lang/\u56fd\u8bed"},{"n":"\u82f1\u8bed","v":"/lang/\u82f1\u8bed"},{"n":"\u7ca4\u8bed","v":"/lang/\u7ca4\u8bed"},{"n":"\u897f\u8bed","v":"/lang/\u897f\u8bed"},{"n":"\u97e9\u8bed","v":"/lang/\u97e9\u8bed"},{"n":"\u65e5\u8bed","v":"/lang/\u65e5\u8bed"},{"n":"\u6cd5\u8bed","v":"/lang/\u6cd5\u8bed"},{"n":"\u4fc4\u8bed","v":"/lang/\u4fc4\u8bed"},{"n":"\u610f\u5927\u5229\u8bed","v":"/lang/\u610f\u5927\u5229\u8bed"},{"n":"\u5fb7\u8bed","v":"/lang/\u5fb7\u8bed"},{"n":"\u5370\u5730\u8bed","v":"/lang/\u5370\u5730\u8bed"},{"n":"\u5176\u5b83","v":"/lang/\u5176\u5b83"}]},{"key":"letter","name":"\u5b57\u6bcd","value":[{"n":"\u5168\u90e8","v":""},{"n":"A","v":"/letter/A"},{"n":"B","v":"/letter/B"},{"n":"C","v":"/letter/C"},{"n":"D","v":"/letter/D"},{"n":"E","v":"/letter/E"},{"n":"F","v":"/letter/F"},{"n":"G","v":"/letter/G"},{"n":"H","v":"/letter/H"},{"n":"I","v":"/letter/I"},{"n":"J","v":"/letter/J"},{"n":"K","v":"/letter/K"},{"n":"L","v":"/letter/L"},{"n":"M","v":"/letter/M"},{"n":"N","v":"/letter/N"},{"n":"O","v":"/letter/O"},{"n":"P","v":"/letter/P"},{"n":"Q","v":"/letter/Q"},{"n":"R","v":"/letter/R"},{"n":"S","v":"/letter/S"},{"n":"T","v":"/letter/T"},{"n":"U","v":"/letter/U"},{"n":"V","v":"/letter/V"},{"n":"W","v":"/letter/W"},{"n":"X","v":"/letter/X"},{"n":"Y","v":"/letter/Y"},{"n":"Z","v":"/letter/Z"},{"n":"0-9","v":"/letter/0-9"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u6309\u6700\u65b0","v":"/by/time"},{"n":"\u6309\u6dfb\u52a0","v":"/by/time_add"},{"n":"\u6309\u6700\u70ed","v":"/by/hits"},{"n":"\u6309\u8bc4\u5206","v":"/by/score"}]}],
		"4":[{"key":"cateId","name":"\u5206\u7c7b","value":[{"n":"\u5168\u90e8","v":"4"},{"n":"\u65e5\u672c","v":"401"},{"n":"\u56fd\u4ea7","v":"402"},{"n":"\u6b27\u7f8e","v":"403"}]},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u5927\u9646","v":"/area/\u5927\u9646"},{"n":"\u9999\u6e2f","v":"/area/\u9999\u6e2f"},{"n":"\u53f0\u6e7e","v":"/area/\u53f0\u6e7e"},{"n":"\u7f8e\u56fd","v":"/area/\u7f8e\u56fd"},{"n":"\u97e9\u56fd","v":"/area/\u97e9\u56fd"},{"n":"\u65e5\u672c","v":"/area/\u65e5\u672c"},{"n":"\u5370\u5ea6","v":"/area/\u5370\u5ea6"},{"n":"\u82f1\u56fd","v":"/area/\u82f1\u56fd"},{"n":"\u6cd5\u56fd","v":"/area/\u6cd5\u56fd"},{"n":"\u52a0\u62ff\u5927","v":"/area/\u52a0\u62ff\u5927"},{"n":"\u897f\u73ed\u7259","v":"/area/\u897f\u73ed\u7259"},{"n":"\u4fc4\u7f57\u65af","v":"/area/\u4fc4\u7f57\u65af"},{"n":"\u610f\u5927\u5229","v":"/area/\u610f\u5927\u5229"},{"n":"\u6cf0\u56fd","v":"/area/\u6cf0\u56fd"},{"n":"\u65b0\u52a0\u5761","v":"/area/\u65b0\u52a0\u5761"},{"n":"\u9a6c\u6765\u897f\u4e9a","v":"/area/\u9a6c\u6765\u897f\u4e9a"},{"n":"\u5176\u5b83","v":"/area/\u5176\u5b83"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"/year/2024"},{"n":"2023","v":"/year/2023"},{"n":"2022","v":"/year/2022"},{"n":"2021","v":"/year/2021"},{"n":"2020","v":"/year/2020"},{"n":"2019","v":"/year/2019"},{"n":"2018","v":"/year/2018"},{"n":"2017","v":"/year/2017"},{"n":"2016","v":"/year/2016"},{"n":"2015","v":"/year/2015"},{"n":"2014","v":"/year/2014"},{"n":"2013","v":"/year/2013"},{"n":"2012","v":"/year/2012"},{"n":"2011","v":"/year/2011"},{"n":"2010","v":"/year/2010"},{"n":"2009","v":"/year/2009"},{"n":"2008","v":"/year/2008"},{"n":"2007","v":"/year/2007"},{"n":"2006","v":"/year/2006"},{"n":"2005","v":"/year/2005"},{"n":"2004","v":"/year/2004"},{"n":"2003","v":"/year/2003"},{"n":"2002","v":"/year/2002"},{"n":"2001","v":"/year/2001"},{"n":"2000","v":"/year/2000"}]},{"key":"lang","name":"\u8bed\u8a00","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u56fd\u8bed","v":"/lang/\u56fd\u8bed"},{"n":"\u82f1\u8bed","v":"/lang/\u82f1\u8bed"},{"n":"\u7ca4\u8bed","v":"/lang/\u7ca4\u8bed"},{"n":"\u897f\u8bed","v":"/lang/\u897f\u8bed"},{"n":"\u97e9\u8bed","v":"/lang/\u97e9\u8bed"},{"n":"\u65e5\u8bed","v":"/lang/\u65e5\u8bed"},{"n":"\u6cd5\u8bed","v":"/lang/\u6cd5\u8bed"},{"n":"\u4fc4\u8bed","v":"/lang/\u4fc4\u8bed"},{"n":"\u610f\u5927\u5229\u8bed","v":"/lang/\u610f\u5927\u5229\u8bed"},{"n":"\u5fb7\u8bed","v":"/lang/\u5fb7\u8bed"},{"n":"\u5370\u5730\u8bed","v":"/lang/\u5370\u5730\u8bed"},{"n":"\u5176\u5b83","v":"/lang/\u5176\u5b83"}]},{"key":"letter","name":"\u5b57\u6bcd","value":[{"n":"\u5168\u90e8","v":""},{"n":"A","v":"/letter/A"},{"n":"B","v":"/letter/B"},{"n":"C","v":"/letter/C"},{"n":"D","v":"/letter/D"},{"n":"E","v":"/letter/E"},{"n":"F","v":"/letter/F"},{"n":"G","v":"/letter/G"},{"n":"H","v":"/letter/H"},{"n":"I","v":"/letter/I"},{"n":"J","v":"/letter/J"},{"n":"K","v":"/letter/K"},{"n":"L","v":"/letter/L"},{"n":"M","v":"/letter/M"},{"n":"N","v":"/letter/N"},{"n":"O","v":"/letter/O"},{"n":"P","v":"/letter/P"},{"n":"Q","v":"/letter/Q"},{"n":"R","v":"/letter/R"},{"n":"S","v":"/letter/S"},{"n":"T","v":"/letter/T"},{"n":"U","v":"/letter/U"},{"n":"V","v":"/letter/V"},{"n":"W","v":"/letter/W"},{"n":"X","v":"/letter/X"},{"n":"Y","v":"/letter/Y"},{"n":"Z","v":"/letter/Z"},{"n":"0-9","v":"/letter/0-9"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u6309\u6700\u65b0","v":"/by/time"},{"n":"\u6309\u6dfb\u52a0","v":"/by/time_add"},{"n":"\u6309\u6700\u70ed","v":"/by/hits"},{"n":"\u6309\u8bc4\u5206","v":"/by/score"}]}]
	},
	filter_def:{
		1:{cateId:'1'},
		2:{cateId:'2'},
		3:{cateId:'3'},
		4:{cateId:'4'}
	},
	searchUrl:'/index.php/vod/search/page/fypage/wd/**.html',
	// searchable: 2,
	searchable: 0,
	quickSearch: 0,
	headers: {
		'User-Agent': 'MOBILE_UA',
	},
	timeout:5000,//网站的全局请求超时,默认是3000毫秒
	// class_parse:'.nav_list&&li;a--i&&Text;a&&href;.*/(\\d+).html',
	class_parse:'.top_nav&&li;a&&Text;a&&href;/(\\d+).html',
	cate_exclude:'\u5348\u591c\u5f71\u9662|\u7535\u89c6\u76f4\u64ad|VIP\u84dd\u5149\u5f71\u9662',
	play_parse: true,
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
	limit: 6,
	预处理:`
		let html = request(HOST);
		if (html.includes('_guard/auto.js')) {
			var _0x486ax7 = {
				"x": 616,
				"y": 288,
				"a": 904
			};
			let ghtml = request(HOST, {
				withHeaders: true
			});
			let json = JSON.parse(ghtml);
			let setCk = Object.keys(json).find(it => it.toLowerCase() === "set-cookie");
			let cookie = setCk ? json[setCk].split(";")[0] : "";
			var cook = "";
			function setRet(_0x486axd, _0x486ax7) {
				let jsf = request(HOST + "/_guard/encrypt.js");
				eval(jsf);
				var _0x486axe = _0x486axd["substr"](0, 8);
				var _0x486axf = cdn.MD5(_0x486axe);
				var _0x486ax10 = cdn["centos"]["encrypt"](JSON["stringify"](_0x486ax7), _0x486axf, {
					iv: _0x486axf
				});
				cook = "guardret=" + _0x486ax10.toString();
			}
			function t(_0x486ax7) {
				var co = cookie.split("guard=");
				var _0x486axd = co.pop().split(";").shift();
				if (!_0x486axd) {
					log("\u91cd\u8f7d");
				} else {
					setRet(_0x486axd, _0x486ax7)
				}
			}
			t(_0x486ax7);
			rule_fetch_params.headers.Cookie = 'searchneed=ok; ' + cookie + '; ' + cook;
			setItem(RULE_CK, 'searchneed=ok; ' + cookie + '; ' + cook)
		};
	`,
	推荐:'.list_v12;li;*;*;.vodlist_top&&Text;*',
	double:true,//是否双层列表定位,默认false
	一级:'.vodlist li;a&&title;.lazyload&&data-original;.pic_text&&Text;a&&href',
	二级:{
		"title":".hd_tit&&Text;.data--span:eq(0)&&Text",
		"img":".lazyload&&data-original",
		"desc":".fn-left&&Text;;;.data--span:eq(2)&&Text;.data--span:eq(3)&&Text",
		"content":".context span&&Text",
		"tabs":".play_source_tab&&.active",
		"tab_text":"body--i&&Text",
		"lists":".content_playlist:eq(#id)&&li"
	},
	搜索:'*',
}