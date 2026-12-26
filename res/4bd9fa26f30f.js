var rule = {
	title:'\u5947\u5999\u641c[\u5938]',
	host:'https://www.magicalsearch.top',
	homeUrl:'/',
	url: '/search?',
	filter_url:'{{fl.class}}',
	filter:{
	},
	搜索编码: 'utf-8',
	searchUrl: '/api/pshou/getData?type=%E9%98%BF%E9%87%8C%E7%BD%91%E7%9B%98&word=**',
	searchable:2,
	quickSearch:0,
	filterable:0,
	headers:{
		'User-Agent': PC_UA,
		'Accept': '*/*',
		'Referer': 'https://www.magicalsearch.top/'
	},
	timeout:5000,
	class_name:'',
	class_url:'',
	play_parse:true,
	play_json:[{
		re:'*',
		json:{
			parse:0,
			jx:0
		}
	}],
	lazy:'',
	limit:6,
	推荐:'',
	一级:'',
	二级:`js:
VOD.vod_play_from = "\u7db2\u76e4";
VOD.vod_remarks = detailUrl;
VOD.vod_actor = "\u6c92\u6709\u4e8c\u7d1a\uff0c\u53ea\u6709\u4e00\u7d1a\u93c8\u63a5\u76f4\u63a5\u63a8\u9001\u64ad\u653e";
VOD.vod_content = MY_URL;
VOD.vod_play_url = "\u64ad\u653e$" + detailUrl;
`,
	搜索:`js:
let new_html=request(input);
//log("qimiao search result>>>>>>>>>>>>>>>" + new_html);
let json=JSON.parse(JSON.parse(new_html));
json = json.result.items;
let d=[];
for(const it in json){
	if (json.hasOwnProperty(it)){
		log("qimiao search it>>>>>>>>>>>>>>>" + JSON.stringify(json[it]));
		if (json[it].title.includes(KEY)){		
			d.push({
				title:json[it].title,
				img:'',
				content:json[it].content.title,
				desc:json[it].insert_time,
				url:'push://'+json[it].page_url
				});
		}
	}
}
setResult(d);
`,
}
