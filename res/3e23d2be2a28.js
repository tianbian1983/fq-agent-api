/**
 * 20240217 筛选页功能关闭中
 * 影视TV 超連結跳轉支持
 * https://t.me/fongmi_offical/
 * https://github.com/FongMi/Release/tree/main/apk
 */

 var rule = {
	title:'\u72ec\u64ad\u5e93[\u98de]',
	// host:'https://www.duboku.tv',
	host:'https://u.duboku.io',
	// host:'https://w.duboku.io',
	url: '/vodtype/fyclass-fypage.html',
	// url: '/vodshow/fyfilter.html',
	// filterable:1,//是否启用分类筛选,
	// filter_url:'{{fl.cateId}}-{{fl.area}}-{{fl.by}}-{{fl.class}}-{{fl.lang}}-{{fl.letter}}---fypage---{{fl.year}}',
	// filter:{
	// 	"2":[{"key":"cateId","name":"\u7c7b\u578b","value":[{"n":"\u5168\u90e8","v":"2"},{"n":"\u9646\u5267","v":"13"},{"n":"\u65e5\u97e9\u5267","v":"15"},{"n":"\u77ed\u5267","v":"21"},{"n":"\u53f0\u6cf0\u5267","v":"14"},{"n":"\u6e2f\u5267","v":"20"}],"init":"2"},{"key":"class","name":"\u5267\u60c5","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u60ac\u7591","v":"\u60ac\u7591"},{"n":"\u6b66\u4fa0","v":"\u6b66\u4fa0"},{"n":"\u79d1\u5e7b","v":"\u79d1\u5e7b"},{"n":"\u90fd\u5e02","v":"\u90fd\u5e02"},{"n":"\u7231\u60c5","v":"\u7231\u60c5"},{"n":"\u53e4\u88c5","v":"\u53e4\u88c5"},{"n":"\u6218\u4e89","v":"\u6218\u4e89"},{"n":"\u9752\u6625","v":"\u9752\u6625"},{"n":"\u5076\u50cf","v":"\u5076\u50cf"},{"n":"\u559c\u5267","v":"\u559c\u5267"},{"n":"\u5bb6\u5ead","v":"\u5bb6\u5ead"},{"n":"\u72af\u7f6a","v":"\u72af\u7f6a"},{"n":"\u5947\u5e7b","v":"\u5947\u5e7b"},{"n":"\u5267\u60c5","v":"\u5267\u60c5"},{"n":"\u4e61\u6751","v":"\u4e61\u6751"},{"n":"\u5e74\u4ee3","v":"\u5e74\u4ee3"},{"n":"\u8b66\u532a","v":"\u8b66\u532a"},{"n":"\u8c0d\u6218","v":"\u8c0d\u6218"},{"n":"\u5192\u9669","v":"\u5192\u9669"},{"n":"\u7f6a\u6848","v":"\u7f6a\u6848"},{"n":"\u5bab\u5ef7","v":"\u5bab\u5ef7"},{"n":"BL","v":"BL"}],"init":""},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u5185\u5730","v":"\u5185\u5730"},{"n":"\u97e9\u56fd","v":"\u97e9\u56fd"},{"n":"\u9999\u6e2f","v":"\u9999\u6e2f"},{"n":"\u53f0\u6e7e","v":"\u53f0\u6e7e"},{"n":"\u7f8e\u56fd","v":"\u7f8e\u56fd"},{"n":"\u82f1\u56fd","v":"\u82f1\u56fd"},{"n":"\u5df4\u897f","v":"\u5df4\u897f"},{"n":"\u6cf0\u56fd","v":"\u6cf0\u56fd"},{"n":"\u6cd5\u56fd","v":"\u6cd5\u56fd"},{"n":"\u65e5\u672c","v":"\u65e5\u672c"},{"n":"\u8377\u5170","v":"\u8377\u5170"}],"init":""},{"key":"lang","name":"\u8bed\u8a00","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u56fd\u8bed","v":"\u56fd\u8bed"},{"n":"\u82f1\u8bed","v":"\u82f1\u8bed"},{"n":"\u7ca4\u8bed","v":"\u7ca4\u8bed"},{"n":"\u97e9\u8bed","v":"\u97e9\u8bed"},{"n":"\u6cf0\u8bed","v":"\u6cf0\u8bed"},{"n":"\u6cd5\u8bed","v":"\u6cd5\u8bed"},{"n":"\u65e5\u8bed","v":"\u65e5\u8bed"}],"init":""},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"2024"},{"n":"2023","v":"2023"},{"n":"2022","v":"2022"},{"n":"2021","v":"2021"},{"n":"2020","v":"2020"},{"n":"2019","v":"2019"},{"n":"2018","v":"2018"},{"n":"2017","v":"2017"}],"init":""},{"key":"letter","name":"\u5b57\u6bcd","value":[{"n":"\u5168\u90e8","v":""},{"n":"A","v":"A"},{"n":"B","v":"B"},{"n":"C","v":"C"},{"n":"D","v":"D"},{"n":"E","v":"E"},{"n":"F","v":"F"},{"n":"G","v":"G"},{"n":"H","v":"H"},{"n":"I","v":"I"},{"n":"J","v":"J"},{"n":"K","v":"K"},{"n":"L","v":"L"},{"n":"M","v":"M"},{"n":"N","v":"N"},{"n":"O","v":"O"},{"n":"P","v":"P"},{"n":"Q","v":"Q"},{"n":"R","v":"R"},{"n":"S","v":"S"},{"n":"T","v":"T"},{"n":"U","v":"U"},{"n":"V","v":"V"},{"n":"W","v":"W"},{"n":"X","v":"X"},{"n":"Y","v":"Y"},{"n":"Z","v":"Z"}],"init":""},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u65f6\u95f4","v":"time"},{"n":"\u4eba\u6c14","v":"hits"},{"n":"\u8bc4\u5206","v":"score"}],"init":"time"}],
	// 	"1":[{"key":"class","name":"\u5267\u60c5","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u559c\u5267","v":"\u559c\u5267"},{"n":"\u7231\u60c5","v":"\u7231\u60c5"},{"n":"\u6050\u6016","v":"\u6050\u6016"},{"n":"\u52a8\u4f5c","v":"\u52a8\u4f5c"},{"n":"\u79d1\u5e7b","v":"\u79d1\u5e7b"},{"n":"\u5267\u60c5","v":"\u5267\u60c5"},{"n":"\u6218\u4e89","v":"\u6218\u4e89"},{"n":"\u8b66\u532a","v":"\u8b66\u532a"},{"n":"\u72af\u7f6a","v":"\u72af\u7f6a"},{"n":"\u52a8\u753b","v":"\u52a8\u753b"},{"n":"\u5947\u5e7b","v":"\u5947\u5e7b"},{"n":"\u6b66\u4fa0","v":"\u6b66\u4fa0"},{"n":"\u5192\u9669","v":"\u5192\u9669"},{"n":"\u67aa\u6218","v":"\u67aa\u6218"},{"n":"\u60ac\u7591","v":"\u60ac\u7591"},{"n":"\u60ca\u609a","v":"\u60ca\u609a"},{"n":"\u9752\u6625","v":"\u9752\u6625"},{"n":"\u6587\u827a","v":"\u6587\u827a"},{"n":"\u53e4\u88c5","v":"\u53e4\u88c5"},{"n":"\u7eaa\u5f55\u7247","v":"\u7eaa\u5f55\u7247"},{"n":"\u6b4c\u821e","v":"\u6b4c\u821e"}],"init":""},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u5927\u9646","v":"\u5927\u9646"},{"n":"\u9999\u6e2f","v":"\u9999\u6e2f"},{"n":"\u53f0\u6e7e","v":"\u53f0\u6e7e"},{"n":"\u7f8e\u56fd","v":"\u7f8e\u56fd"},{"n":"\u82f1\u56fd","v":"\u82f1\u56fd"},{"n":"\u65e5\u672c","v":"\u65e5\u672c"},{"n":"\u97e9\u56fd","v":"\u97e9\u56fd"},{"n":"\u5370\u5ea6","v":"\u5370\u5ea6"},{"n":"\u897f\u73ed\u7259","v":"\u897f\u73ed\u7259"},{"n":"\u52a0\u62ff\u5927","v":"\u52a0\u62ff\u5927"},{"n":"\u6cd5\u56fd","v":"\u6cd5\u56fd"},{"n":"\u610f\u5927\u5229","v":"\u610f\u5927\u5229"},{"n":"\u8377\u5170","v":"\u8377\u5170"},{"n":"\u6fb3\u5927\u5229\u4e9a","v":"\u6fb3\u5927\u5229\u4e9a"},{"n":"\u4fc4\u7f57\u65af","v":"\u4fc4\u7f57\u65af"}],"init":""},{"key":"lang","name":"\u8bed\u8a00","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u56fd\u8bed","v":"\u56fd\u8bed"},{"n":"\u82f1\u8bed","v":"\u82f1\u8bed"},{"n":"\u7ca4\u8bed","v":"\u7ca4\u8bed"},{"n":"\u97e9\u8bed","v":"\u97e9\u8bed"},{"n":"\u65e5\u8bed","v":"\u65e5\u8bed"},{"n":"\u897f\u73ed\u7259\u8bed","v":"\u897f\u73ed\u7259\u8bed"},{"n":"\u5370\u5730\u8bed","v":"\u5370\u5730\u8bed"},{"n":"\u610f\u5927\u5229\u8bed","v":"\u610f\u5927\u5229\u8bed"},{"n":"\u963f\u62c9\u4f2f\u8bed","v":"\u963f\u62c9\u4f2f\u8bed"},{"n":"\u6cd5\u8bed","v":"\u6cd5\u8bed"},{"n":"\u4fc4\u8bed","v":"\u4fc4\u8bed"}],"init":""},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"2024"},{"n":"2023","v":"2023"},{"n":"2022","v":"2022"},{"n":"2021","v":"2021"},{"n":"2020","v":"2020"},{"n":"2019","v":"2019"},{"n":"2018","v":"2018"},{"n":"2017","v":"2017"}],"init":""},{"key":"letter","name":"\u5b57\u6bcd","value":[{"n":"\u5168\u90e8","v":""},{"n":"A","v":"A"},{"n":"B","v":"B"},{"n":"C","v":"C"},{"n":"D","v":"D"},{"n":"E","v":"E"},{"n":"F","v":"F"},{"n":"G","v":"G"},{"n":"H","v":"H"},{"n":"I","v":"I"},{"n":"J","v":"J"},{"n":"K","v":"K"},{"n":"L","v":"L"},{"n":"M","v":"M"},{"n":"N","v":"N"},{"n":"O","v":"O"},{"n":"P","v":"P"},{"n":"Q","v":"Q"},{"n":"R","v":"R"},{"n":"S","v":"S"},{"n":"T","v":"T"},{"n":"U","v":"U"},{"n":"V","v":"V"},{"n":"W","v":"W"},{"n":"X","v":"X"},{"n":"Y","v":"Y"},{"n":"Z","v":"Z"}],"init":""},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u65f6\u95f4","v":"time"},{"n":"\u4eba\u6c14","v":"hits"},{"n":"\u8bc4\u5206","v":"score"}],"init":"time"}],
	// 	"3":[{"key":"class","name":"\u5267\u60c5","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u771f\u4eba\u79c0","v":"\u771f\u4eba\u79c0"},{"n":"\u9009\u79c0","v":"\u9009\u79c0"},{"n":"\u7ade\u6f14","v":"\u7ade\u6f14"},{"n":"\u60c5\u611f","v":"\u60c5\u611f"},{"n":"\u8bbf\u8c08","v":"\u8bbf\u8c08"},{"n":"\u64ad\u62a5","v":"\u64ad\u62a5"},{"n":"\u65c5\u6e38","v":"\u65c5\u6e38"},{"n":"\u97f3\u4e50","v":"\u97f3\u4e50"},{"n":"\u7f8e\u98df","v":"\u7f8e\u98df"},{"n":"\u7eaa\u5b9e","v":"\u7eaa\u5b9e"},{"n":"\u66f2\u827a","v":"\u66f2\u827a"},{"n":"\u751f\u6d3b","v":"\u751f\u6d3b"},{"n":"\u6e38\u620f\u4e92\u52a8","v":"\u6e38\u620f\u4e92\u52a8"}],"init":""},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u5185\u5730","v":"\u5185\u5730"},{"n":"\u9999\u6e2f","v":"\u9999\u6e2f"},{"n":"\u53f0\u6e7e","v":"\u53f0\u6e7e"},{"n":"\u97e9\u56fd","v":"\u97e9\u56fd"},{"n":"\u7f8e\u56fd","v":"\u7f8e\u56fd"}],"init":""},{"key":"lang","name":"\u8bed\u8a00","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u56fd\u8bed","v":"\u56fd\u8bed"},{"n":"\u82f1\u8bed","v":"\u82f1\u8bed"},{"n":"\u7ca4\u8bed","v":"\u7ca4\u8bed"},{"n":"\u95fd\u5357\u8bed","v":"\u95fd\u5357\u8bed"},{"n":"\u97e9\u8bed","v":"\u97e9\u8bed"},{"n":"\u65e5\u8bed","v":"\u65e5\u8bed"},{"n":"\u5176\u5b83","v":"\u5176\u5b83"}],"init":""},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"2024"},{"n":"2023","v":"2023"},{"n":"2022","v":"2022"},{"n":"2021","v":"2021"},{"n":"2020","v":"2020"},{"n":"2019","v":"2019"},{"n":"2018","v":"2018"},{"n":"2017","v":"2017"}],"init":""},{"key":"letter","name":"\u5b57\u6bcd","value":[{"n":"\u5168\u90e8","v":""},{"n":"A","v":"A"},{"n":"B","v":"B"},{"n":"C","v":"C"},{"n":"D","v":"D"},{"n":"E","v":"E"},{"n":"F","v":"F"},{"n":"G","v":"G"},{"n":"H","v":"H"},{"n":"I","v":"I"},{"n":"J","v":"J"},{"n":"K","v":"K"},{"n":"L","v":"L"},{"n":"M","v":"M"},{"n":"N","v":"N"},{"n":"O","v":"O"},{"n":"P","v":"P"},{"n":"Q","v":"Q"},{"n":"R","v":"R"},{"n":"S","v":"S"},{"n":"T","v":"T"},{"n":"U","v":"U"},{"n":"V","v":"V"},{"n":"W","v":"W"},{"n":"X","v":"X"},{"n":"Y","v":"Y"},{"n":"Z","v":"Z"}],"init":""},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u65f6\u95f4","v":"time"},{"n":"\u4eba\u6c14","v":"hits"},{"n":"\u8bc4\u5206","v":"score"}],"init":"time"}],
	// 	"4":[{"key":"class","name":"\u5267\u60c5","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u7384\u5e7b","v":"\u7384\u5e7b"},{"n":"\u6b66\u4fa0","v":"\u6b66\u4fa0"},{"n":"\u60c5\u611f","v":"\u60c5\u611f"},{"n":"\u79d1\u5e7b","v":"\u79d1\u5e7b"},{"n":"\u70ed\u8840","v":"\u70ed\u8840"},{"n":"\u63a8\u7406","v":"\u63a8\u7406"},{"n":"\u641e\u7b11","v":"\u641e\u7b11"},{"n":"\u5192\u9669","v":"\u5192\u9669"},{"n":"\u841d\u8389","v":"\u841d\u8389"},{"n":"\u6821\u56ed","v":"\u6821\u56ed"},{"n":"\u52a8\u4f5c","v":"\u52a8\u4f5c"},{"n":"\u673a\u6218","v":"\u673a\u6218"},{"n":"\u8fd0\u52a8","v":"\u8fd0\u52a8"},{"n":"\u6218\u4e89","v":"\u6218\u4e89"},{"n":"\u5c11\u5e74","v":"\u5c11\u5e74"},{"n":"\u5c11\u5973","v":"\u5c11\u5973"},{"n":"\u793e\u4f1a","v":"\u793e\u4f1a"},{"n":"\u4eb2\u5b50","v":"\u4eb2\u5b50"},{"n":"\u76ca\u667a","v":"\u76ca\u667a"},{"n":"\u52b1\u5fd7","v":"\u52b1\u5fd7"},{"n":"\u5176\u4ed6","v":"\u5176\u4ed6"}],"init":""},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u56fd\u4ea7","v":"\u56fd\u4ea7"},{"n":"\u65e5\u672c","v":"\u65e5\u672c"},{"n":"\u7f8e\u56fd","v":"\u7f8e\u56fd"},{"n":"\u6cd5\u56fd","v":"\u6cd5\u56fd"},{"n":"\u5176\u4ed6","v":"\u5176\u4ed6"}],"init":""},{"key":"lang","name":"\u8bed\u8a00","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u56fd\u8bed","v":"\u56fd\u8bed"},{"n":"\u82f1\u8bed","v":"\u82f1\u8bed"},{"n":"\u7ca4\u8bed","v":"\u7ca4\u8bed"},{"n":"\u95fd\u5357\u8bed","v":"\u95fd\u5357\u8bed"},{"n":"\u97e9\u8bed","v":"\u97e9\u8bed"},{"n":"\u65e5\u8bed","v":"\u65e5\u8bed"},{"n":"\u5176\u5b83","v":"\u5176\u5b83"}],"init":""},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"2024"},{"n":"2023","v":"2023"},{"n":"2022","v":"2022"},{"n":"2021","v":"2021"},{"n":"2020","v":"2020"},{"n":"2019","v":"2019"},{"n":"2018","v":"2018"},{"n":"2017","v":"2017"}],"init":""},{"key":"letter","name":"\u5b57\u6bcd","value":[{"n":"\u5168\u90e8","v":""},{"n":"A","v":"A"},{"n":"B","v":"B"},{"n":"C","v":"C"},{"n":"D","v":"D"},{"n":"E","v":"E"},{"n":"F","v":"F"},{"n":"G","v":"G"},{"n":"H","v":"H"},{"n":"I","v":"I"},{"n":"J","v":"J"},{"n":"K","v":"K"},{"n":"L","v":"L"},{"n":"M","v":"M"},{"n":"N","v":"N"},{"n":"O","v":"O"},{"n":"P","v":"P"},{"n":"Q","v":"Q"},{"n":"R","v":"R"},{"n":"S","v":"S"},{"n":"T","v":"T"},{"n":"U","v":"U"},{"n":"V","v":"V"},{"n":"W","v":"W"},{"n":"X","v":"X"},{"n":"Y","v":"Y"},{"n":"Z","v":"Z"}],"init":""},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u65f6\u95f4","v":"time"},{"n":"\u4eba\u6c14","v":"hits"},{"n":"\u8bc4\u5206","v":"score"}],"init":"time"}],
	// 	"13":[{"key":"class","name":"\u5267\u60c5","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u60ac\u7591","v":"\u60ac\u7591"},{"n":"\u6b66\u4fa0","v":"\u6b66\u4fa0"},{"n":"\u79d1\u5e7b","v":"\u79d1\u5e7b"},{"n":"\u90fd\u5e02","v":"\u90fd\u5e02"},{"n":"\u7231\u60c5","v":"\u7231\u60c5"},{"n":"\u53e4\u88c5","v":"\u53e4\u88c5"},{"n":"\u6218\u4e89","v":"\u6218\u4e89"},{"n":"\u9752\u6625","v":"\u9752\u6625"},{"n":"\u5076\u50cf","v":"\u5076\u50cf"},{"n":"\u559c\u5267","v":"\u559c\u5267"},{"n":"\u5bb6\u5ead","v":"\u5bb6\u5ead"},{"n":"\u72af\u7f6a","v":"\u72af\u7f6a"},{"n":"\u5947\u5e7b","v":"\u5947\u5e7b"},{"n":"\u5267\u60c5","v":"\u5267\u60c5"},{"n":"\u4e61\u6751","v":"\u4e61\u6751"},{"n":"\u5e74\u4ee3","v":"\u5e74\u4ee3"},{"n":"\u8b66\u532a","v":"\u8b66\u532a"},{"n":"\u8c0d\u6218","v":"\u8c0d\u6218"},{"n":"\u5192\u9669","v":"\u5192\u9669"},{"n":"\u7f6a\u6848","v":"\u7f6a\u6848"},{"n":"\u5bab\u5ef7","v":"\u5bab\u5ef7"},{"n":"BL","v":"BL"}],"init":""},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"2024"},{"n":"2023","v":"2023"},{"n":"2022","v":"2022"},{"n":"2021","v":"2021"},{"n":"2020","v":"2020"},{"n":"2019","v":"2019"},{"n":"2018","v":"2018"},{"n":"2017","v":"2017"}],"init":""},{"key":"letter","name":"\u5b57\u6bcd","value":[{"n":"\u5168\u90e8","v":""},{"n":"A","v":"A"},{"n":"B","v":"B"},{"n":"C","v":"C"},{"n":"D","v":"D"},{"n":"E","v":"E"},{"n":"F","v":"F"},{"n":"G","v":"G"},{"n":"H","v":"H"},{"n":"I","v":"I"},{"n":"J","v":"J"},{"n":"K","v":"K"},{"n":"L","v":"L"},{"n":"M","v":"M"},{"n":"N","v":"N"},{"n":"O","v":"O"},{"n":"P","v":"P"},{"n":"Q","v":"Q"},{"n":"R","v":"R"},{"n":"S","v":"S"},{"n":"T","v":"T"},{"n":"U","v":"U"},{"n":"V","v":"V"},{"n":"W","v":"W"},{"n":"X","v":"X"},{"n":"Y","v":"Y"},{"n":"Z","v":"Z"}],"init":""},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u65f6\u95f4","v":"time"},{"n":"\u4eba\u6c14","v":"hits"},{"n":"\u8bc4\u5206","v":"score"}],"init":"time"}],
	// 	"15":[{"key":"class","name":"\u5267\u60c5","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u60ac\u7591","v":"\u60ac\u7591"},{"n":"\u6b66\u4fa0","v":"\u6b66\u4fa0"},{"n":"\u79d1\u5e7b","v":"\u79d1\u5e7b"},{"n":"\u90fd\u5e02","v":"\u90fd\u5e02"},{"n":"\u7231\u60c5","v":"\u7231\u60c5"},{"n":"\u53e4\u88c5","v":"\u53e4\u88c5"},{"n":"\u6218\u4e89","v":"\u6218\u4e89"},{"n":"\u9752\u6625","v":"\u9752\u6625"},{"n":"\u5076\u50cf","v":"\u5076\u50cf"},{"n":"\u559c\u5267","v":"\u559c\u5267"},{"n":"\u5bb6\u5ead","v":"\u5bb6\u5ead"},{"n":"\u72af\u7f6a","v":"\u72af\u7f6a"},{"n":"\u5947\u5e7b","v":"\u5947\u5e7b"},{"n":"\u5267\u60c5","v":"\u5267\u60c5"},{"n":"\u4e61\u6751","v":"\u4e61\u6751"},{"n":"\u5e74\u4ee3","v":"\u5e74\u4ee3"},{"n":"\u8b66\u532a","v":"\u8b66\u532a"},{"n":"\u8c0d\u6218","v":"\u8c0d\u6218"},{"n":"\u5192\u9669","v":"\u5192\u9669"},{"n":"\u7f6a\u6848","v":"\u7f6a\u6848"},{"n":"\u5bab\u5ef7","v":"\u5bab\u5ef7"},{"n":"BL","v":"BL"}],"init":""},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u97e9\u56fd","v":"\u97e9\u56fd"},{"n":"\u65e5\u672c","v":"\u65e5\u672c"}],"init":""},{"key":"lang","name":"\u8bed\u8a00","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u97e9\u8bed","v":"\u97e9\u8bed"},{"n":"\u65e5\u8bed","v":"\u65e5\u8bed"}],"init":""},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"2024"},{"n":"2023","v":"2023"},{"n":"2022","v":"2022"},{"n":"2021","v":"2021"},{"n":"2020","v":"2020"},{"n":"2019","v":"2019"},{"n":"2018","v":"2018"},{"n":"2017","v":"2017"}],"init":""},{"key":"letter","name":"\u5b57\u6bcd","value":[{"n":"\u5168\u90e8","v":""},{"n":"A","v":"A"},{"n":"B","v":"B"},{"n":"C","v":"C"},{"n":"D","v":"D"},{"n":"E","v":"E"},{"n":"F","v":"F"},{"n":"G","v":"G"},{"n":"H","v":"H"},{"n":"I","v":"I"},{"n":"J","v":"J"},{"n":"K","v":"K"},{"n":"L","v":"L"},{"n":"M","v":"M"},{"n":"N","v":"N"},{"n":"O","v":"O"},{"n":"P","v":"P"},{"n":"Q","v":"Q"},{"n":"R","v":"R"},{"n":"S","v":"S"},{"n":"T","v":"T"},{"n":"U","v":"U"},{"n":"V","v":"V"},{"n":"W","v":"W"},{"n":"X","v":"X"},{"n":"Y","v":"Y"},{"n":"Z","v":"Z"}],"init":""},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u65f6\u95f4","v":"time"},{"n":"\u4eba\u6c14","v":"hits"},{"n":"\u8bc4\u5206","v":"score"}],"init":"time"}],
	// 	"21":[{"key":"class","name":"\u5267\u60c5","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u60ac\u7591","v":"\u60ac\u7591"},{"n":"\u6b66\u4fa0","v":"\u6b66\u4fa0"},{"n":"\u79d1\u5e7b","v":"\u79d1\u5e7b"},{"n":"\u90fd\u5e02","v":"\u90fd\u5e02"},{"n":"\u7231\u60c5","v":"\u7231\u60c5"},{"n":"\u53e4\u88c5","v":"\u53e4\u88c5"},{"n":"\u559c\u5267","v":"\u559c\u5267"},{"n":"\u72af\u7f6a","v":"\u72af\u7f6a"},{"n":"\u5947\u5e7b","v":"\u5947\u5e7b"},{"n":"\u5267\u60c5","v":"\u5267\u60c5"}],"init":""},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"2024"},{"n":"2023","v":"2023"},{"n":"2022","v":"2022"},{"n":"2021","v":"2021"},{"n":"2020","v":"2020"},{"n":"2019","v":"2019"},{"n":"2018","v":"2018"},{"n":"2017","v":"2017"}],"init":""},{"key":"letter","name":"\u5b57\u6bcd","value":[{"n":"\u5168\u90e8","v":""},{"n":"A","v":"A"},{"n":"B","v":"B"},{"n":"C","v":"C"},{"n":"D","v":"D"},{"n":"E","v":"E"},{"n":"F","v":"F"},{"n":"G","v":"G"},{"n":"H","v":"H"},{"n":"I","v":"I"},{"n":"J","v":"J"},{"n":"K","v":"K"},{"n":"L","v":"L"},{"n":"M","v":"M"},{"n":"N","v":"N"},{"n":"O","v":"O"},{"n":"P","v":"P"},{"n":"Q","v":"Q"},{"n":"R","v":"R"},{"n":"S","v":"S"},{"n":"T","v":"T"},{"n":"U","v":"U"},{"n":"V","v":"V"},{"n":"W","v":"W"},{"n":"X","v":"X"},{"n":"Y","v":"Y"},{"n":"Z","v":"Z"}],"init":""},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u65f6\u95f4","v":"time"},{"n":"\u4eba\u6c14","v":"hits"},{"n":"\u8bc4\u5206","v":"score"}],"init":"time"}],
	// 	"14":[{"key":"class","name":"\u5267\u60c5","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u60ac\u7591","v":"\u60ac\u7591"},{"n":"\u6b66\u4fa0","v":"\u6b66\u4fa0"},{"n":"\u79d1\u5e7b","v":"\u79d1\u5e7b"},{"n":"\u90fd\u5e02","v":"\u90fd\u5e02"},{"n":"\u7231\u60c5","v":"\u7231\u60c5"},{"n":"\u53e4\u88c5","v":"\u53e4\u88c5"},{"n":"\u6218\u4e89","v":"\u6218\u4e89"},{"n":"\u9752\u6625","v":"\u9752\u6625"},{"n":"\u5076\u50cf","v":"\u5076\u50cf"},{"n":"\u559c\u5267","v":"\u559c\u5267"},{"n":"\u5bb6\u5ead","v":"\u5bb6\u5ead"},{"n":"\u72af\u7f6a","v":"\u72af\u7f6a"},{"n":"\u5947\u5e7b","v":"\u5947\u5e7b"},{"n":"\u5267\u60c5","v":"\u5267\u60c5"},{"n":"\u4e61\u6751","v":"\u4e61\u6751"},{"n":"\u5e74\u4ee3","v":"\u5e74\u4ee3"},{"n":"\u8b66\u532a","v":"\u8b66\u532a"},{"n":"\u8c0d\u6218","v":"\u8c0d\u6218"},{"n":"\u5192\u9669","v":"\u5192\u9669"},{"n":"\u7f6a\u6848","v":"\u7f6a\u6848"},{"n":"\u5bab\u5ef7","v":"\u5bab\u5ef7"},{"n":"BL","v":"BL"}],"init":""},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u53f0\u6e7e","v":"\u53f0\u6e7e"},{"n":"\u6cf0\u56fd","v":"\u6cf0\u56fd"}],"init":""},{"key":"lang","name":"\u8bed\u8a00","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u56fd\u8bed","v":"\u56fd\u8bed"},{"n":"\u6cf0\u8bed","v":"\u6cf0\u8bed"}],"init":""},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"2024"},{"n":"2023","v":"2023"},{"n":"2022","v":"2022"},{"n":"2021","v":"2021"},{"n":"2020","v":"2020"},{"n":"2019","v":"2019"},{"n":"2018","v":"2018"},{"n":"2017","v":"2017"}],"init":""},{"key":"letter","name":"\u5b57\u6bcd","value":[{"n":"\u5168\u90e8","v":""},{"n":"A","v":"A"},{"n":"B","v":"B"},{"n":"C","v":"C"},{"n":"D","v":"D"},{"n":"E","v":"E"},{"n":"F","v":"F"},{"n":"G","v":"G"},{"n":"H","v":"H"},{"n":"I","v":"I"},{"n":"J","v":"J"},{"n":"K","v":"K"},{"n":"L","v":"L"},{"n":"M","v":"M"},{"n":"N","v":"N"},{"n":"O","v":"O"},{"n":"P","v":"P"},{"n":"Q","v":"Q"},{"n":"R","v":"R"},{"n":"S","v":"S"},{"n":"T","v":"T"},{"n":"U","v":"U"},{"n":"V","v":"V"},{"n":"W","v":"W"},{"n":"X","v":"X"},{"n":"Y","v":"Y"},{"n":"Z","v":"Z"}],"init":""},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u65f6\u95f4","v":"time"},{"n":"\u4eba\u6c14","v":"hits"},{"n":"\u8bc4\u5206","v":"score"}],"init":"time"}],
	// 	"20":[{"key":"class","name":"\u5267\u60c5","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u60ac\u7591","v":"\u60ac\u7591"},{"n":"\u6b66\u4fa0","v":"\u6b66\u4fa0"},{"n":"\u79d1\u5e7b","v":"\u79d1\u5e7b"},{"n":"\u4f20\u5947","v":"\u4f20\u5947"},{"n":"\u90fd\u5e02","v":"\u90fd\u5e02"},{"n":"\u7231\u60c5","v":"\u7231\u60c5"},{"n":"\u53e4\u88c5","v":"\u53e4\u88c5"},{"n":"\u6218\u4e89","v":"\u6218\u4e89"},{"n":"\u9752\u6625","v":"\u9752\u6625"},{"n":"\u5076\u50cf","v":"\u5076\u50cf"},{"n":"\u559c\u5267","v":"\u559c\u5267"},{"n":"\u5bb6\u5ead","v":"\u5bb6\u5ead"},{"n":"\u72af\u7f6a","v":"\u72af\u7f6a"},{"n":"\u5947\u5e7b","v":"\u5947\u5e7b"},{"n":"\u5267\u60c5","v":"\u5267\u60c5"},{"n":"\u4e61\u6751","v":"\u4e61\u6751"},{"n":"\u5e74\u4ee3","v":"\u5e74\u4ee3"},{"n":"\u8b66\u532a","v":"\u8b66\u532a"},{"n":"\u8c0d\u6218","v":"\u8c0d\u6218"},{"n":"\u5192\u9669","v":"\u5192\u9669"},{"n":"\u7f6a\u6848","v":"\u7f6a\u6848"},{"n":"\u5bab\u5ef7","v":"\u5bab\u5ef7"},{"n":"\u9b54\u5e7b","v":"\u9b54\u5e7b"}],"init":""},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"2024"},{"n":"2023","v":"2023"},{"n":"2022","v":"2022"},{"n":"2021","v":"2021"},{"n":"2020","v":"2020"},{"n":"2019","v":"2019"},{"n":"2018","v":"2018"},{"n":"2017","v":"2017"}],"init":""},{"key":"letter","name":"\u5b57\u6bcd","value":[{"n":"\u5168\u90e8","v":""},{"n":"A","v":"A"},{"n":"B","v":"B"},{"n":"C","v":"C"},{"n":"D","v":"D"},{"n":"E","v":"E"},{"n":"F","v":"F"},{"n":"G","v":"G"},{"n":"H","v":"H"},{"n":"I","v":"I"},{"n":"J","v":"J"},{"n":"K","v":"K"},{"n":"L","v":"L"},{"n":"M","v":"M"},{"n":"N","v":"N"},{"n":"O","v":"O"},{"n":"P","v":"P"},{"n":"Q","v":"Q"},{"n":"R","v":"R"},{"n":"S","v":"S"},{"n":"T","v":"T"},{"n":"U","v":"U"},{"n":"V","v":"V"},{"n":"W","v":"W"},{"n":"X","v":"X"},{"n":"Y","v":"Y"},{"n":"Z","v":"Z"}],"init":""},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u65f6\u95f4","v":"time"},{"n":"\u4eba\u6c14","v":"hits"},{"n":"\u8bc4\u5206","v":"score"}],"init":"time"}]
	// },
	// filter_def:{
	// 	2:{cateId:'2'},
	// 	1:{cateId:'1'},
	// 	3:{cateId:'3'},
	// 	4:{cateId:'4'},
	// 	13:{cateId:'13'},
	// 	15:{cateId:'15'},
	// 	21:{cateId:'21'},
	// 	14:{cateId:'14'},
	// 	20:{cateId:'20'}
	// },
	searchUrl:'/vodsearch/**----------fypage---.html',
	searchable: 2,
	class_parse:'.nav-list li;a&&Text;a&&href;.*/(.*?).html',
	play_parse: true,
	lazy:`js:
		var html = JSON.parse(request(input).match(/r player_.*?=(.*?)</)[1]);
		var url = html.url;
		var from = html.from;
		var next = html.link_next;
		if (html.encrypt == '1') {
			url = unescape(url)
		} else if (html.encrypt == '2') {
			url = unescape(base64Decode(url))
		} else if (html.encrypt == '3') {
			url = url.substring(8, url.length);
			url = base64Decode(url);
			url = url.substring(8, (url.length) - 8)
		}
		if (/\\.m3u8|\\.mp4/.test(url)) {
			// var sign = request(HOST + '/static/player/' + from + '.php').match(/PlayUrl\\+'(.*?)'/)[1];
			input = {
				jx: 0,
				// url: url+sign,
				url: url,
				parse: 0,
				header: JSON.stringify({
					// "referer": HOST,
					'referer': HOST + "/static/player/vidjs.html",
				}),
			}
		} else {
			input
		}
	`,
	limit: 6,
	推荐:`js:
		pdfh = jsp.pdfh, pdfa = jsp.pdfa, pd = jsp.pd;
		let d = [];
		let html = request(input);
		let list = pdfa(html, "ul.myui-vodlist:eq(0)&&li");
		list.forEach(it => {
			d.push({
				title: pdfh(it, "a&&title"),
				desc: pdfh(it, ".pic-text&&Text") + ' \u2b50' + pdfh(it, ".tag&&Text"),
				pic_url: pd(it, ".lazyload&&data-original"),
				url: pd(it, "a&&href")
			})
		});
		setResult(d)
	`,
	一级:`js:
		pdfh = jsp.pdfh, pdfa = jsp.pdfa, pd = jsp.pd;
		let d = [];
		let html = '';
		let list = {};
		if (cateObj.tid.endsWith('_clicklink')) {
			let tid = cateObj.tid.split('_')[0];
			input = HOST + '/vodsearch/' + tid + '----------' + MY_PAGE + '---.html';
			html = request(input);
			list = pdfa(html, "#searchList&&li");
		} else {
			html = request(input);
			list = pdfa(html, "ul.myui-vodlist&&li");
		}
		list.forEach(it => {
			d.push({
				title: pdfh(it, "a&&title"),
				desc: pdfh(it, ".pic-text&&Text") + ' \u2b50' + pdfh(it, ".tag&&Text"),
				pic_url: pd(it, ".lazyload&&data-original"),
				url: pd(it, "a&&href")
			})
		});
		setResult(d)
	`,
	二级:`js:
		pdfh = jsp.pdfh, pdfa = jsp.pdfa, pd = jsp.pd;
		function getLink(data) {
			let link = data.map(it => {
				return '[a=cr:' + JSON.stringify({'id':it+'_clicklink','name':it}) + '/]' + it + '[/a]'
			}).join(', ');
			return link
		}
		try {
			let html = request(input);
			let vod_actor = pdfh(html, "p.data--span:eq(2)&&Text").split(' ');
				log('vod_actor ===> ' + vod_actor);
			let vod_director = pdfh(html, "p.data--span:eq(3)&&Text").split(' ');
				log('vod_director ===> ' + vod_director);
			VOD = {
				vod_name: pdfh(html, "h1&&Text"),
				type_name: pdfh(html, "p.data--span:eq(0)&&Text"),
				vod_pic: pd(html, ".lazyload&&data-original"),
				vod_remarks: pdfh(html, "p.data:eq(1)&&Text"),
				vod_actor: getLink(vod_actor), // 影视TV click lick
				vod_director: getLink(vod_director), // 影视TV click lick
				vod_content: pdfh(html, ".sketch&&Text")
			};
			let playFrom = [];
			let vod_tab_list = [];
			let tabs = pdfa(html, "body .nav-tabs");
			tabs.forEach((it) => {
				playFrom.push(pdfh(it, "a&&Text"))
			});
			for (let i = 0; i < playFrom.length; i++) {
				let p1 = ".myui-content__list:eq(#id)&&li".replaceAll("#id", i);
				let new_vod_list = [];
				let vodList = [];
				try {
					vodList = pdfa(html, p1)
				} catch (e) {}
				for (let i = 0; i < vodList.length; i++) {
					let it = vodList[i];
					new_vod_list.push(pdfh(it, "body&&Text").trim() + "$" + pd(it, "a&&href"))
				}
				let vlist = new_vod_list.join("#");
				vod_tab_list.push(vlist)
			}
			VOD.vod_play_from = playFrom.join("$$$");
			VOD.vod_play_url = vod_tab_list.join("$$$");
        } catch (e) {
            log("\u83b7\u53d6\u4e8c\u7ea7\u8be6\u60c5\u9875\u53d1\u751f\u9519\u8bef:" + e.message);
        }
	`,
	搜索:`js:
		pdfh = jsp.pdfh, pdfa = jsp.pdfa, pd = jsp.pd;
		let d = [];
		let html = request(input);
		let list = pdfa(html, "#searchList&&li");
		list.forEach(it => {
			d.push({
				title: pdfh(it, "a&&title"),
				desc: pdfh(it, ".pic-text&&Text") + ' \u2b50' + pdfh(it, ".tag&&Text"),
				pic_url: pd(it, ".lazyload&&data-original"),
				url: pd(it, "a&&href")
			})
		});
		setResult(d)
	`,
}