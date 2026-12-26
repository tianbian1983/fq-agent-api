// 注意事项:此源仅支持tvbox的js1以及c#版drpy的js0，暂不支持drpy官方py版的js0

// 注入全局方法,方便
globalThis.getTime = function(){
let ts= Math.round(new Date().getTime()/1000).toString();
log('\u83b7\u53d6\u65f6\u95f4\u6233:'+ts);
return ts
}

globalThis.getHeaders= function(input,ts){
let tkstr=input.split('?')[1].split('&').map(function(it){
    return it.split('=')[1]
}).join('');
tkstr=input.split('?')[0].replace('https://api.tyun77.cn','')+tkstr+ts+'XSpeUFjJ';
log('tk\u52a0\u5bc6\u524d:'+tkstr);
let TK=md5(tkstr);
log('tk\u52a0\u5bc6\u540e:'+TK);
let headers={
    "User-Agent":"okhttp/3.12.0",
    "TK":TK
};
return headers
}

var rule = {
    title:'\u9177\u4e9177',
    host:'https://api.tyun77.cn',
    hostJs:'let html=request(HOST+"/api.php/provide/getDomain");',
    homeUrl:'/api.php/provide/homeBlock?type_id=0',
    searchUrl:'/api.php/provide/searchVideo?searchName=**',
    searchable:2,
    quickSearch:0,
    filterable:1,
    multi:1,
    // 分类链接fypage参数支持1个()表达式
    // url:'/api.php/provide/searchFilter?type_id=fyclass&pagesize=24&pagenum=fypage', // 旧的写法注释掉
    url:'/api.php/provide/searchFilter?devid=453CA5D864457C7DB4D0EAA93DE96E66&package=com.sevenVideo.app.android&pagenum=fypage&pagesize=24&version=&sj=$ts&type_id=fyclass',
    // detailUrl:'/api.php/provide/videoDetail?devid=453CA5D864457C7DB4D0EAA93DE96E66&package=com.sevenVideo.app.android&version=&ids=fyid', //旧的写法注释掉
    detailUrl:'/api.php/provide/videoDetail?devid=453CA5D864457C7DB4D0EAA93DE96E66&ids=fyid&package=com.sevenVideo.app.android&version=',
    filter_url:'year={{fl.y}}&category={{fl.scat}}&area={{fl.a}}',
    filter:{0: [{'key': 'y', 'name': '\u5e74\u4ee3', 'value': [{'n': '\u5168\u90e8', 'v': ''},{'n': '2024', 'v': '2024'},{'n': '2023', 'v': '2023'}, {'n': '2022', 'v': '2022'}, {'n': '2021', 'v': '2021'}, {'n': '2020', 'v': '2020'}, {'n': '2019', 'v': '2019'}, {'n': '2018', 'v': '2018'}, {'n': '2017', 'v': '2017'}, {'n': '2016', 'v': '2016'}, {'n': '2015', 'v': '2015'}, {'n': '2015\u4e4b\u524d', 'v': 'lt|2015'}]}, {'key': 'a', 'name': '\u5730\u533a', 'value': [{'n': '\u5168\u90e8', 'v': ''}, {'n': '\u4e2d\u56fd\u5927\u9646', 'v': '\u4e2d\u56fd\u5927\u9646'}, {'n': '\u7f8e\u56fd', 'v': '\u7f8e\u56fd'}, {'n': '\u65e5\u672c', 'v': '\u65e5\u672c'}, {'n': '\u4e2d\u56fd\u9999\u6e2f', 'v': '\u4e2d\u56fd\u9999\u6e2f'}, {'n': '\u4e2d\u56fd\u53f0\u6e7e', 'v': '\u4e2d\u56fd\u53f0\u6e7e'}, {'n': '\u97e9\u56fd', 'v': '\u97e9\u56fd'}, {'n': '\u6b27\u6d32', 'v': '\u6b27\u6d32'}, {'n': '\u5176\u4ed6', 'v': '\u6cf0\u56fd'}]}, {'key': 'scat', 'name': '\u7c7b\u578b', 'value': [{'n': '\u5168\u90e8', 'v': ''}, {'n': '\u5267\u60c5', 'v': '\u5267\u60c5'}, {'n': '\u52a8\u4f5c', 'v': '\u52a8\u4f5c'}, {'n': '\u79d1\u5e7b', 'v': '\u79d1\u5e7b'}, {'n': '\u559c\u5267', 'v': '\u559c\u5267'}, {'n': '\u6218\u4e89', 'v': '\u6218\u4e89'}, {'n': '\u7231\u60c5', 'v': '\u7231\u60c5'}, {'n': '\u6050\u6016', 'v': '\u6050\u6016'}, {'n': '\u4f26\u7406', 'v': '\u4f26\u7406'}]}], 1: [{'key': 'y', 'name': '\u5e74\u4ee3', 'value': [{'n': '\u5168\u90e8', 'v': ''},{'n': '2024', 'v': '2024'},{'n': '2023', 'v': '2023'}, {'n': '2022', 'v': '2022'}, {'n': '2021', 'v': '2021'}, {'n': '2020', 'v': '2020'}, {'n': '2019', 'v': '2019'}, {'n': '2018', 'v': '2018'}, {'n': '2017', 'v': '2017'}, {'n': '2016', 'v': '2016'}, {'n': '2015', 'v': '2015'}, {'n': '2015\u4e4b\u524d', 'v': 'lt|2015'}]}, {'key': 'a', 'name': '\u5730\u533a', 'value': [{'n': '\u5168\u90e8', 'v': ''}, {'n': '\u4e2d\u56fd\u5927\u9646', 'v': '\u4e2d\u56fd\u5927\u9646'}, {'n': '\u7f8e\u56fd', 'v': '\u7f8e\u56fd'}, {'n': '\u65e5\u672c', 'v': '\u65e5\u672c'}, {'n': '\u4e2d\u56fd\u9999\u6e2f', 'v': '\u4e2d\u56fd\u9999\u6e2f'}, {'n': '\u4e2d\u56fd\u53f0\u6e7e', 'v': '\u4e2d\u56fd\u53f0\u6e7e'}, {'n': '\u97e9\u56fd', 'v': '\u97e9\u56fd'}, {'n': '\u6b27\u6d32', 'v': '\u6b27\u6d32'}, {'n': '\u5176\u4ed6', 'v': '\u6cf0\u56fd'}]}, {'key': 'scat', 'name': '\u7c7b\u578b', 'value': [{'n': '\u5168\u90e8', 'v': ''}, {'n': '\u5267\u60c5', 'v': '\u5267\u60c5'}, {'n': '\u52a8\u4f5c', 'v': '\u52a8\u4f5c'}, {'n': '\u79d1\u5e7b', 'v': '\u79d1\u5e7b'}, {'n': '\u559c\u5267', 'v': '\u559c\u5267'}, {'n': '\u6218\u4e89', 'v': '\u6218\u4e89'}, {'n': '\u7231\u60c5', 'v': '\u7231\u60c5'}, {'n': '\u6050\u6016', 'v': '\u6050\u6016'}, {'n': '\u4f26\u7406', 'v': '\u4f26\u7406'}]}], 2: [{'key': 'y', 'name': '\u5e74\u4ee3', 'value': [{'n': '\u5168\u90e8', 'v': ''},{'n': '2024', 'v': '2024'},{'n': '2023', 'v': '2023'}, {'n': '2022', 'v': '2022'}, {'n': '2021', 'v': '2021'}, {'n': '2020', 'v': '2020'}, {'n': '2019', 'v': '2019'}, {'n': '2018', 'v': '2018'}, {'n': '2017', 'v': '2017'}, {'n': '2016', 'v': '2016'}, {'n': '2015', 'v': '2015'}, {'n': '2015\u4e4b\u524d', 'v': 'lt|2015'}]}, {'key': 'a', 'name': '\u5730\u533a', 'value': [{'n': '\u5168\u90e8', 'v': ''}, {'n': '\u4e2d\u56fd\u5927\u9646', 'v': '\u4e2d\u56fd\u5927\u9646'}, {'n': '\u7f8e\u56fd', 'v': '\u7f8e\u56fd'}, {'n': '\u65e5\u672c', 'v': '\u65e5\u672c'}, {'n': '\u4e2d\u56fd\u9999\u6e2f', 'v': '\u4e2d\u56fd\u9999\u6e2f'}, {'n': '\u4e2d\u56fd\u53f0\u6e7e', 'v': '\u4e2d\u56fd\u53f0\u6e7e'}, {'n': '\u97e9\u56fd', 'v': '\u97e9\u56fd'}, {'n': '\u6b27\u6d32', 'v': '\u6b27\u6d32'}, {'n': '\u5176\u4ed6', 'v': '\u6cf0\u56fd'}]}, {'key': 'scat', 'name': '\u7c7b\u578b', 'value': [{'n': '\u5168\u90e8', 'v': ''}, {'n': '\u5267\u60c5', 'v': '\u5267\u60c5'}, {'n': '\u52a8\u4f5c', 'v': '\u52a8\u4f5c'}, {'n': '\u79d1\u5e7b', 'v': '\u79d1\u5e7b'}, {'n': '\u559c\u5267', 'v': '\u559c\u5267'}, {'n': '\u6218\u4e89', 'v': '\u6218\u4e89'}, {'n': '\u7231\u60c5', 'v': '\u7231\u60c5'}, {'n': '\u6050\u6016', 'v': '\u6050\u6016'}, {'n': '\u4f26\u7406', 'v': '\u4f26\u7406'}]}], 3: [{'key': 'y', 'name': '\u5e74\u4ee3', 'value': [{'n': '\u5168\u90e8', 'v': ''},{'n': '2024', 'v': '2024'},{'n': '2023', 'v': '2023'}, {'n': '2022', 'v': '2022'}, {'n': '2021', 'v': '2021'}, {'n': '2020', 'v': '2020'}, {'n': '2019', 'v': '2019'}, {'n': '2018', 'v': '2018'}, {'n': '2017', 'v': '2017'}, {'n': '2016', 'v': '2016'}, {'n': '2015', 'v': '2015'}, {'n': '2015\u4e4b\u524d', 'v': 'lt|2015'}]}, {'key': 'a', 'name': '\u5730\u533a', 'value': [{'n': '\u5168\u90e8', 'v': ''}, {'n': '\u4e2d\u56fd\u5927\u9646', 'v': '\u4e2d\u56fd\u5927\u9646'}, {'n': '\u7f8e\u56fd', 'v': '\u7f8e\u56fd'}, {'n': '\u65e5\u672c', 'v': '\u65e5\u672c'}, {'n': '\u4e2d\u56fd\u9999\u6e2f', 'v': '\u4e2d\u56fd\u9999\u6e2f'}, {'n': '\u4e2d\u56fd\u53f0\u6e7e', 'v': '\u4e2d\u56fd\u53f0\u6e7e'}, {'n': '\u97e9\u56fd', 'v': '\u97e9\u56fd'}, {'n': '\u6b27\u6d32', 'v': '\u6b27\u6d32'}, {'n': '\u5176\u4ed6', 'v': '\u6cf0\u56fd'}]}, {'key': 'scat', 'name': '\u7c7b\u578b', 'value': [{'n': '\u5168\u90e8', 'v': ''}, {'n': '\u5267\u60c5', 'v': '\u5267\u60c5'}, {'n': '\u52a8\u4f5c', 'v': '\u52a8\u4f5c'}, {'n': '\u79d1\u5e7b', 'v': '\u79d1\u5e7b'}, {'n': '\u559c\u5267', 'v': '\u559c\u5267'}, {'n': '\u6218\u4e89', 'v': '\u6218\u4e89'}, {'n': '\u7231\u60c5', 'v': '\u7231\u60c5'}, {'n': '\u6050\u6016', 'v': '\u6050\u6016'}, {'n': '\u4f26\u7406', 'v': '\u4f26\u7406'}]}], 4: [{'key': 'y', 'name': '\u5e74\u4ee3', 'value': [{'n': '\u5168\u90e8', 'v': ''},{'n': '2024', 'v': '2024'},{'n': '2023', 'v': '2023'}, {'n': '2022', 'v': '2022'}, {'n': '2021', 'v': '2021'}, {'n': '2020', 'v': '2020'}, {'n': '2019', 'v': '2019'}, {'n': '2018', 'v': '2018'}, {'n': '2017', 'v': '2017'}, {'n': '2016', 'v': '2016'}, {'n': '2015', 'v': '2015'}, {'n': '2015\u4e4b\u524d', 'v': 'lt|2015'}]}, {'key': 'a', 'name': '\u5730\u533a', 'value': [{'n': '\u5168\u90e8', 'v': ''}, {'n': '\u4e2d\u56fd\u5927\u9646', 'v': '\u4e2d\u56fd\u5927\u9646'}, {'n': '\u7f8e\u56fd', 'v': '\u7f8e\u56fd'}, {'n': '\u65e5\u672c', 'v': '\u65e5\u672c'}, {'n': '\u4e2d\u56fd\u9999\u6e2f', 'v': '\u4e2d\u56fd\u9999\u6e2f'}, {'n': '\u4e2d\u56fd\u53f0\u6e7e', 'v': '\u4e2d\u56fd\u53f0\u6e7e'}, {'n': '\u97e9\u56fd', 'v': '\u97e9\u56fd'}, {'n': '\u6b27\u6d32', 'v': '\u6b27\u6d32'}, {'n': '\u5176\u4ed6', 'v': '\u6cf0\u56fd'}]}, {'key': 'scat', 'name': '\u7c7b\u578b', 'value': [{'n': '\u5168\u90e8', 'v': ''}, {'n': '\u5267\u60c5', 'v': '\u5267\u60c5'}, {'n': '\u52a8\u4f5c', 'v': '\u52a8\u4f5c'}, {'n': '\u79d1\u5e7b', 'v': '\u79d1\u5e7b'}, {'n': '\u559c\u5267', 'v': '\u559c\u5267'}, {'n': '\u6218\u4e89', 'v': '\u6218\u4e89'}, {'n': '\u7231\u60c5', 'v': '\u7231\u60c5'}, {'n': '\u6050\u6016', 'v': '\u6050\u6016'}, {'n': '\u4f26\u7406', 'v': '\u4f26\u7406'}]}]},
    headers:{
		"User-Agent":"okhttp/3.12.0"
	},
    timeout:5000,
    class_name:'\u5168\u90e8&\u7535\u5f71&\u7535\u89c6\u5267&\u7efc\u827a&\u52a8\u6f2b',
    class_url:'0&1&2&3&4',
    limit:20,
    play_parse:true,
    play_json:0,
    // 手动调用解析请求json的url,此lazy不方便
    // lazy:'js:input={parse:1,url:input};',
    lazy:'',
    lazy:'js:function GetPlayUrl(playUrl){let realPlay={parse:0,url:playUrl};if(/mgtv|sohu/.test(playUrl)){realPlay.headers={"User-Agent":"Mozilla/5.0"}}else if(/bili/.test(playUrl)){realPlay.headers={"User-Agent":"Mozilla/5.0",Referer:"https://www.bilibili.com"}}else if(/ixigua/.test(playUrl)){realPlay.headers={"User-Agent":"Mozilla/5.0",Referer:"https://www.ixigua.com"}}return realPlay}if(/\\.m3u8|\\.mp4/.test(input)){input={parse:0,url:input}}else{try{let jxUrl="http://api.tyun77.cn/api.php/provide/parserUrl?url=";var t=Math.floor((new Date).getTime()/1e3).toString();let jxExt="&retryNum=0&pcode=010110002&version=2.1&devid=f9c9ce5bb5827a266829383718e6131a&package=com.sevenVideo.app.android&sys=android&sysver=12&brand=Xiaomi&model=Mi_10_Pro&sj="+t;let url=jxUrl+input+jxExt;let TK="/api.php/provide/parserUrl"+"Xiaomif9c9ce5bb5827a266829383718e6131aMi_10_Procom.sevenVideo.app.android010110002"+0+t+"android12"+encodeURIComponent(vipUrl)+"2.1"+t+"XSpeUFjJ";let html=request(url,{headers:{Referer:jxUrl,"User-Agent":"okhttp/3.12.0",TK:md5(TK)}});let urll=JSON.parse(html).data.url;let playhtml=request(urll);let playurl=JSON.parse(playhtml).url;input=GetPlayUrl(playurl)}catch(e){input={parse:1,jx:1,url:input}}}',
    推荐:'json:data.blocks;contents;title;videoCover;msg;id',
    double:true,
    // 一级:'json:data.result;title;videoCover;msg;id', 旧的写法注释掉
    一级:`js:
    var d=[];
    let ts= getTime();
    input=input.replace('$ts',ts);
	let html = request(input,{
	headers:getHeaders(input,ts)
	});
	//print(html);
	html = JSON.parse(html);
    html.data.result.forEach(function(it){
    d.push({
    title:it.title,
    img:it.videoCover,
    desc:it.msg,
    url:it.id
    })
    });
    setResult(d);
    `,
    二级:`js: var d = [];
    VOD = {
        vod_id: input
    };
    let ts= getTime();
try {
    input=input+'&sj='+ts;
	let html = request(input,{
	headers:getHeaders(input,ts)
	});
	//print(html);
	html = JSON.parse(html);
	let node = html.data;
	VOD = {
		vod_id: node["id"],
		vod_name: node["videoName"],
		vod_pic: node["videoCover"],
		type_name: node["subCategory"],
		vod_year: node["year"],
		vod_area: node["area"],
		vod_remarks: node["msg"],
		vod_actor: node["actor"],
		vod_director: node["director"],
		vod_content: node["brief"].strip()
	};
	let tid = input.split("ids=")[1].split('&')[0];
	let listUrl='https://api.tyun77.cn/api.php/provide/videoPlaylist?devid=453CA5D864457C7DB4D0EAA93DE96E66&ids='+tid+'&package=com.sevenVideo.app.android&version=&sj='+ts;
	html = request(listUrl,{
	headers:getHeaders(listUrl,ts)
	});
	html = JSON.parse(html);
	let episodes = html.data.episodes;
	let playMap = {};
	if (typeof play_url === "undefined") {
		var play_url = ""
	}
	play_url = play_url.replace("&play_url=", "&type=json&play_url=");
	episodes.forEach(function(ep) {
		let playurls = ep["playurls"];
		playurls.forEach(function(playurl) {
			let source = playurl["playfrom"];
			if (!playMap.hasOwnProperty(source)) {
				playMap[source] = []
			}
			playMap[source].append(playurl["title"].strip() + "$" + play_url + urlencode(playurl["playurl"]))
		})
	});
	let playFrom = [];
	let playList = [];
	Object.keys(playMap)
		.forEach(function(key) {
			playFrom.append(key);
			playList.append(playMap[key].join("#"))
		});
	let vod_play_from = playFrom.join("$$$");
	let vod_play_url = playList.join("$$$");
	VOD["vod_play_from"] = vod_play_from;
	VOD["vod_play_url"] = vod_play_url
} catch (e) {
	log("\u83b7\u53d6\u4e8c\u7ea7\u8be6\u60c5\u9875\u53d1\u751f\u9519\u8bef:" + e.message)
}`,
    搜索:'',
    搜索:'json:data;videoName;videoCover;msg;id',
}