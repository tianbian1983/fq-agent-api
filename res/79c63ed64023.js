var 二级=`js:
try {
    VOD={};
	let html1 = request(input);
	pdfh = jsp.pdfh;
	VOD.vod_id = pdfh(html1, "#current_id&&value");
	VOD.vod_name = pdfh(html1, "h2&&Text");
	// VOD.vod_pic = pdfh(html1, ".item-root&&img&&src");
	VOD.vod_pic = pdfh(html1, ".item-root&&img&&data-src");
	// VOD.vod_actor = pdfh(html1, ".celebrity&&Text");
	VOD.vod_actor = pdfh(html1, ".meta:eq(4)&&Text");
	// VOD.vod_area = pdfh(html1, ".country&&Text");
	VOD.vod_area = pdfh(html1, ".meta:eq(3)&&Text");
	// VOD.vod_year = pdfh(html1, ".year&&Text");
	VOD.vod_year = pdfh(html1, ".meta:eq(2)&&Text");
	VOD.vod_remarks = "";
	VOD.vod_director = "";
	VOD.vod_content = "";
	log(VOD);
	var v_tks = '';
	// let script = pdfa(html1,'script').find(it=>it.includes('v_tks+=')).replace(/<script>|<\\/script>/g,'');
    // print(script);
    // eval(script);
	// print('v_tks:'+v_tks);
	input = "https://www.ikanbot.com/api/getResN?videoId=" + input.split("/").pop() + "&mtype=2"+"&token="+v_tks;
	// let html = request(input,{headers: {'User-Agent':'PC_UA','Referer': input}});
	// let html = request(input,{headers: {'User-Agent':'MOBILE_UA','Referer': input}});
	let html = request(input, {
        headers: {
            'User-Agent':'Mozilla/5.0 (iPhone; CPU iPhone OS 13_2_3 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/13.0.3 Mobile/15E148 Safari/604.1',
            'Referer': input,
        }
    });
	print(html);
	html = JSON.parse(html);
	let episodes = html.data.list;
	let playMap = {};
	if (typeof play_url === "undefined") {
		var play_url = ""
	}
	episodes.forEach(function(ep) {
		let playurls = JSON.parse(ep["resData"]);
		playurls.forEach(function(playurl) {
			let source = playurl["flag"];
			if (!playMap.hasOwnProperty(source)) {
				playMap[source] = []
			}
			playMap[source].push(playurl["url"].replaceAll('##','#'))
		})
	});
	let playFrom = [];
	let playList = [];
	Object.keys(playMap).forEach(function(key) {
		playFrom.append(key);
		playList.append(playMap[key])
	});
	let vod_play_from = playFrom.join("$$$");
	let vod_play_url = playList.join("$$$");
	VOD["vod_play_from"] = vod_play_from;
	VOD["vod_play_url"] = vod_play_url;
	log(VOD);
} catch (e) {
	log("\u83b7\u53d6\u4e8c\u7ea7\u8be6\u60c5\u9875\u53d1\u751f\u9519\u8bef:" + e.message)
}
`;

var rule = {
    title:'\u7231\u770b\u673a\u5668\u4eba',
    host:'https://www.ikanbot.com',
    url:'/hot/index-fyclass-fyfilter-p-fypage.html[/hot/index-fyclass-fyfilter.html]',
    //https://www.ikanbot.com/search?q=%E6%96%97%E7%BD%97%E5%A4%A7&p=2
    // searchUrl:'/search?q=**&p=fypage',
	searchUrl:'/search?q=**',
    searchable:2,
    quickSearch:0,
    filterable:1,
    filter_url:'{{fl.tag}}',
    // 图片来源:'@Referer=https://api.douban.com/@User-Agent=Mozilla/5.0%20(Windows%20NT%2010.0;%20Win64;%20x64)%20AppleWebKit/537.36%20(KHTML,%20like%20Gecko)%20Chrome/113.0.0.0%20Safari/537.36',
	图片来源:'@Referer=https://www.ikanbot.com/@User-Agent=Mozilla/5.0%20(Windows%20NT%2010.0;%20Win64;%20x64)%20AppleWebKit/537.36%20(KHTML,%20like%20Gecko)%20Chrome/113.0.0.0%20Safari/537.36',
    filter:{
        "movie":[{"key":"tag","name":"\u6807\u7b7e","value":[{"n":"\u70ed\u95e8","v":"\u70ed\u95e8"},{"n":"\u6700\u65b0","v":"\u6700\u65b0"},{"n":"\u7ecf\u5178","v":"\u7ecf\u5178"},{"n":"\u8c46\u74e3\u9ad8\u5206","v":"\u8c46\u74e3\u9ad8\u5206"},{"n":"\u51b7\u95e8\u4f73\u7247","v":"\u51b7\u95e8\u4f73\u7247"},{"n":"\u534e\u8bed","v":"\u534e\u8bed"},{"n":"\u6b27\u7f8e","v":"\u6b27\u7f8e"},{"n":"\u97e9\u56fd","v":"\u97e9\u56fd"},{"n":"\u65e5\u672c","v":"\u65e5\u672c"},{"n":"\u52a8\u4f5c","v":"\u52a8\u4f5c"},{"n":"\u559c\u5267","v":"\u559c\u5267"},{"n":"\u7231\u60c5","v":"\u7231\u60c5"},{"n":"\u79d1\u5e7b","v":"\u79d1\u5e7b"},{"n":"\u60ac\u7591","v":"\u60ac\u7591"},{"n":"\u6050\u6016","v":"\u6050\u6016"},{"n":"\u6cbb\u6108","v":"\u6cbb\u6108"},{"n":"\u8c46\u74e3top250","v":"\u8c46\u74e3top250"}]}]
        ,"tv":[{"key":"tag","name":"\u6807\u7b7e","value":[{"n":"\u70ed\u95e8","v":"\u70ed\u95e8"},{"n":"\u7f8e\u5267","v":"\u7f8e\u5267"},{"n":"\u82f1\u5267","v":"\u82f1\u5267"},{"n":"\u97e9\u5267","v":"\u97e9\u5267"},{"n":"\u65e5\u5267","v":"\u65e5\u5267"},{"n":"\u56fd\u4ea7\u5267","v":"\u56fd\u4ea7\u5267"},{"n":"\u6e2f\u5267","v":"\u6e2f\u5267"},{"n":"\u65e5\u672c\u52a8\u753b","v":"\u65e5\u672c\u52a8\u753b"},{"n":"\u7efc\u827a","v":"\u7efc\u827a"},{"n":"\u7eaa\u5f55\u7247","v":"\u7eaa\u5f55\u7247"}]}]
    },
    filter_def:{
		movie:{tag:'\u70ed\u95e8'},
		tv:{tag:'\u56fd\u4ea7\u5267'},
	},
    filter获取方法:`
    let value = [];
    $('ul').eq(2).find('li').each(function() {
      // console.log($(this).text());
      let n = $(this).text().trim();
      value.push({
      'n': n, 'v': n
      });
    });
    // 电影执行:
    let data = {'movie': [{'key': 'tag', 'name': '\u6807\u7b7e', 'value': value}]};
    console.log(JSON.stringify(data));
    
    //剧集执行:
    let data = {'tv': [{'key': 'tag', 'name': '\u6807\u7b7e', 'value': value}]};
    console.log(JSON.stringify(data));
    `,
    headers:{'User-Agent':'PC_UA',},
    class_name:'\u7535\u5f71&\u5267\u96c6',
    class_url:'movie&tv',
	play_parse:true,
	double:true,
    推荐:'.v-list;div.item;*;*;*;*', //这里可以为空，这样点播不会有内容
    // 一级:'.v-list&&div.item;p&&Text;img&&src;;a&&href', //一级的内容是推荐或者点播时候的一级匹配
	一级:'.v-list&&div.item;p&&Text;img&&data-src;;a&&href', //一级的内容是推荐或者点播时候的一级匹配
    二级:二级,
    // 搜索:'#search-result&&.media;h5&&a&&Text;a&&img&&data-src;.label&&Text;a&&href',//第三个是描述，一般显示更新或者完结
	搜索:'.col-md-8&&.media;h5&&a&&Text;a&&img&&data-src;.label&&Text;a&&href',//第三个是描述，一般显示更新或者完结
}