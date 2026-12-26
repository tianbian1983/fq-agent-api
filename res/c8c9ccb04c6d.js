// 注入全局方法 (仅支持tvbox的js1以及c#版drpy的js0，暂不支持drpy官方py版的js0)
// 注入全局方法 (仅支持tvbox的js1以及c#版drpy的js0，暂不支持drpy官方py版的js0)
// 注入全局方法 (仅支持tvbox的js1以及c#版drpy的js0，暂不支持drpy官方py版的js0)
globalThis.getHeaders= function(input){
    let t = new Date().getTime().toString();
	let headers = {
        'version_name': '1.0.6',
        'version_code': '6',
        'package_name': 'com.app.nanguatv',
        'sign': md5('c431ea542cee9679#uBFszdEM0oL0JRn@' + t).toUpperCase(),
        'imei': 'c431ea542cee9679',
        'timeMillis': t,
        'User-Agent': 'okhttp/4.6.0'
	};
	return headers
}
	
var rule = {
	title:'\u5357\u74dc\u5f71\u89c6',
	host:'http://ys.changmengyun.com',
	homeUrl:'/api.php/provide/vod_rank?app=ylys&sort_type=month&imei=c431ea542cee9679&id=2&page=1',
    url:'/api.php/provide/vod_list?app=ylys&id=fyclassfyfilter&page=fypage&imei=c431ea542cee9679',
    detailUrl:'/api.php/provide/vod_detail?app=ylys&imei=c431ea542cee9679&id=fyid',
    searchUrl:'/api.php/provide/search_result_more?app=ylys&video_name=**&pageSize=20&tid=0&imei=c431ea542cee9679&page=fypage',
	searchable:2,
	quickSearch:0,
	filterable:1,
	filter_url:'&area={{fl.area}}&year={{fl.year}}&type={{fl.class}}&total={{fl.total or "\u72b6\u6001"}}&order={{fl.by or "\u65b0\u4e0a\u7ebf"}}',
    filter:{
        "2":[{"key":"class","name":"\u7c7b\u578b","value":[{"n":"\u5168\u90e8","v":"\u7c7b\u578b"},{"n":"\u56fd\u4ea7\u5267","v":"\u56fd\u4ea7\u5267"},{"n":"\u6e2f\u53f0\u5267","v":"\u6e2f\u53f0\u5267"}]},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":"\u5730\u533a"},{"n":"\u5185\u5730","v":"\u5185\u5730"},{"n":"\u9999\u6e2f\u5730\u533a","v":"\u9999\u6e2f\u5730\u533a"},{"n":"\u53f0\u6e7e\u5730\u533a","v":"\u53f0\u6e7e\u5730\u533a"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":"\u5e74\u4efd"},{"n":"2024","v":"2024"},{"n":"2023","v":"2023"},{"n":"2022","v":"2022"},{"n":"2021","v":"2021"},{"n":"2020","v":"2020"},{"n":"2019","v":"2019"},{"n":"2018","v":"2018"},{"n":"2017","v":"2017"},{"n":"2016","v":"2016"},{"n":"2015","v":"2015"},{"n":"10\u5e74\u4ee3","v":"10\u5e74\u4ee3"},{"n":"00\u5e74\u4ee3","v":"00\u5e74\u4ee3"},{"n":"90\u5e74\u4ee3","v":"90\u5e74\u4ee3"},{"n":"80\u5e74\u4ee3","v":"80\u5e74\u4ee3"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u70ed\u64ad\u699c","v":"\u70ed\u64ad\u699c"},{"n":"\u597d\u8bc4\u699c","v":"\u597d\u8bc4\u699c"},{"n":"\u65b0\u4e0a\u7ebf","v":"\u65b0\u4e0a\u7ebf"}]}],
        "1":[{"key":"class","name":"\u7c7b\u578b","value":[{"n":"\u5168\u90e8","v":"\u7c7b\u578b"},{"n":"\u52a8\u4f5c\u7247","v":"\u52a8\u4f5c\u7247"},{"n":"\u559c\u5267\u7247","v":"\u559c\u5267\u7247"},{"n":"\u7231\u60c5\u7247","v":"\u7231\u60c5\u7247"},{"n":"\u79d1\u5e7b\u7247","v":"\u79d1\u5e7b\u7247"},{"n":"\u6050\u6016\u7247","v":"\u6050\u6016\u7247"},{"n":"\u5267\u60c5\u7247","v":"\u5267\u60c5\u7247"},{"n":"\u6218\u4e89\u7247","v":"\u6218\u4e89\u7247"},{"n":"\u60ca\u609a\u7247","v":"\u60ca\u609a\u7247"}]},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":"\u5730\u533a"},{"n":"\u534e\u8bed","v":"\u534e\u8bed"},{"n":"\u9999\u6e2f\u5730\u533a","v":"\u9999\u6e2f\u5730\u533a"},{"n":"\u7f8e\u56fd","v":"\u7f8e\u56fd"},{"n":"\u6b27\u6d32","v":"\u6b27\u6d32"},{"n":"\u97e9\u56fd","v":"\u97e9\u56fd"},{"n":"\u65e5\u672c","v":"\u65e5\u672c"},{"n":"\u53f0\u6e7e\u5730\u533a","v":"\u53f0\u6e7e\u5730\u533a"},{"n":"\u6cf0\u56fd","v":"\u6cf0\u56fd"},{"n":"\u53f0\u6e7e\u5730\u533a","v":"\u53f0\u6e7e\u5730\u533a"},{"n":"\u5370\u5ea6","v":"\u5370\u5ea6"},{"n":"\u5176\u5b83","v":"\u5176\u5b83"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":"\u5e74\u4efd"},{"n":"2024","v":"2024"},{"n":"2023","v":"2023"},{"n":"2022","v":"2022"},{"n":"2021","v":"2021"},{"n":"2020","v":"2020"},{"n":"2019","v":"2019"},{"n":"2018","v":"2018"},{"n":"2017","v":"2017"},{"n":"2016","v":"2016"},{"n":"2015","v":"2015"},{"n":"10\u5e74\u4ee3","v":"10\u5e74\u4ee3"},{"n":"00\u5e74\u4ee3","v":"00\u5e74\u4ee3"},{"n":"90\u5e74\u4ee3","v":"90\u5e74\u4ee3"},{"n":"80\u5e74\u4ee3","v":"80\u5e74\u4ee3"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u70ed\u64ad\u699c","v":"\u70ed\u64ad\u699c"},{"n":"\u597d\u8bc4\u699c","v":"\u597d\u8bc4\u699c"},{"n":"\u65b0\u4e0a\u7ebf","v":"\u65b0\u4e0a\u7ebf"}]}],
        "4":[{"key":"class","name":"\u7c7b\u578b","value":[{"n":"\u5168\u90e8","v":"\u7c7b\u578b"},{"n":"\u56fd\u4ea7\u6f2b","v":"\u56fd\u4ea7\u6f2b"},{"n":"\u6b27\u7f8e\u6f2b","v":"\u6b27\u7f8e\u6f2b"},{"n":"\u65e5\u97e9\u6f2b","v":"\u65e5\u97e9\u6f2b"},{"n":"\u6e2f\u53f0\u6f2b","v":"\u6e2f\u53f0\u6f2b"}]},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":"\u5730\u533a"},{"n":"\u4e2d\u56fd\u5927\u9646","v":"\u4e2d\u56fd\u5927\u9646"},{"n":"\u65e5\u672c","v":"\u65e5\u672c"},{"n":"\u97e9\u56fd","v":"\u97e9\u56fd"},{"n":"\u6b27\u7f8e","v":"\u6b27\u7f8e"},{"n":"\u5176\u5b83","v":"\u5176\u5b83"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":"\u5e74\u4efd"},{"n":"2024","v":"2024"},{"n":"2023","v":"2023"},{"n":"2022","v":"2022"},{"n":"2021","v":"2021"},{"n":"2020","v":"2020"},{"n":"2019","v":"2019"},{"n":"2018","v":"2018"},{"n":"2017","v":"2017"},{"n":"2016","v":"2016"},{"n":"2015","v":"2015"},{"n":"10\u5e74\u4ee3","v":"10\u5e74\u4ee3"},{"n":"00\u5e74\u4ee3","v":"00\u5e74\u4ee3"},{"n":"90\u5e74\u4ee3","v":"90\u5e74\u4ee3"},{"n":"80\u5e74\u4ee3","v":"80\u5e74\u4ee3"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u70ed\u64ad\u699c","v":"\u70ed\u64ad\u699c"},{"n":"\u65b0\u4e0a\u7ebf","v":"\u65b0\u4e0a\u7ebf"}]},{"key":"total","name":"\u72b6\u6001","value":[{"n":"\u5168\u90e8","v":"\u72b6\u6001"},{"n":"\u8fde\u8f7d","v":"\u8fde\u8f7d"},{"n":"\u5b8c\u7ed3","v":"\u5b8c\u7ed3"}]}],
        "3":[{"key":"class","name":"\u7c7b\u578b","value":[{"n":"\u5168\u90e8","v":"\u7c7b\u578b"},{"n":"\u5927\u9646","v":"\u5927\u9646"},{"n":"\u6e2f\u53f0","v":"\u6e2f\u53f0"},{"n":"\u65e5\u97e9","v":"\u65e5\u97e9"},{"n":"\u6b27\u7f8e","v":"\u6b27\u7f8e"}]},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":"\u5730\u533a"},{"n":"\u5185\u5730","v":"\u5185\u5730"},{"n":"\u6e2f\u53f0","v":"\u6e2f\u53f0"},{"n":"\u65e5\u97e9","v":"\u65e5\u97e9"},{"n":"\u6b27\u7f8e","v":"\u6b27\u7f8e"},{"n":"\u5176\u5b83","v":"\u5176\u5b83"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":"\u5e74\u4efd"},{"n":"2024","v":"2024"},{"n":"2023","v":"2023"},{"n":"2022","v":"2022"},{"n":"2021","v":"2021"},{"n":"2020","v":"2020"},{"n":"2019","v":"2019"},{"n":"2018","v":"2018"},{"n":"2017","v":"2017"},{"n":"2016","v":"2016"},{"n":"2015","v":"2015"},{"n":"10\u5e74\u4ee3","v":"10\u5e74\u4ee3"},{"n":"00\u5e74\u4ee3","v":"00\u5e74\u4ee3"},{"n":"90\u5e74\u4ee3","v":"90\u5e74\u4ee3"},{"n":"80\u5e74\u4ee3","v":"80\u5e74\u4ee3"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u70ed\u64ad\u699c","v":"\u70ed\u64ad\u699c"},{"n":"\u65b0\u4e0a\u7ebf","v":"\u65b0\u4e0a\u7ebf"}]}],
        "46":[{"key":"class","name":"\u7c7b\u578b","value":[{"n":"\u5168\u90e8","v":"\u7c7b\u578b"},{"n":"\u65e5\u97e9\u5267","v":"\u65e5\u97e9\u5267"},{"n":"\u6b27\u7f8e\u5267","v":"\u6b27\u7f8e\u5267"},{"n":"\u6d77\u5916\u5267","v":"\u6d77\u5916\u5267"}]},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":"\u5730\u533a"},{"n":"\u97e9\u56fd","v":"\u97e9\u56fd"},{"n":"\u7f8e\u5267","v":"\u7f8e\u5267"},{"n":"\u65e5\u672c","v":"\u65e5\u672c"},{"n":"\u6cf0\u56fd","v":"\u6cf0\u56fd"},{"n":"\u82f1\u56fd","v":"\u82f1\u56fd"},{"n":"\u65b0\u52a0\u5761","v":"\u65b0\u52a0\u5761"},{"n":"\u5176\u4ed6","v":"\u5176\u4ed6"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":"\u5e74\u4efd"},{"n":"2024","v":"2024"},{"n":"2023","v":"2023"},{"n":"2022","v":"2022"},{"n":"2021","v":"2021"},{"n":"2020","v":"2020"},{"n":"2019","v":"2019"},{"n":"2018","v":"2018"},{"n":"2017","v":"2017"},{"n":"2016","v":"2016"},{"n":"2015","v":"2015"},{"n":"10\u5e74\u4ee3","v":"10\u5e74\u4ee3"},{"n":"00\u5e74\u4ee3","v":"00\u5e74\u4ee3"},{"n":"90\u5e74\u4ee3","v":"90\u5e74\u4ee3"},{"n":"80\u5e74\u4ee3","v":"80\u5e74\u4ee3"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u70ed\u64ad\u699c","v":"\u70ed\u64ad\u699c"},{"n":"\u597d\u8bc4\u699c","v":"\u597d\u8bc4\u699c"},{"n":"\u65b0\u4e0a\u7ebf","v":"\u65b0\u4e0a\u7ebf"}]}]
    },
	headers:{
		"User-Agent":"okhttp/4.6.0"
	},
	timeout:5000,
	class_name:'\u7535\u89c6\u5267&\u7535\u5f71&\u52a8\u6f2b&\u7efc\u827a&\u6d77\u5916\u7cbe\u9009', // /api.php/provide/home_nav
	class_url:'2&1&4&3&46',
	limit:20,
	play_parse:true,
	lazy:`js:
        try {
            function getvideo(url) {
                let jData = JSON.parse(request(url, {
                    headers: getHeaders(url)
                }));
                if (jData.code == 1) {
                    return jData.data.url
                } else {
                    return 'http://43.154.104.152:1234/jhapi/cs.php?url=' + url.split('=')[1]
                }
            }
            if (/,/.test(input)) {
                let mjurl = input.split(',')[1]
                let videoUrl = getvideo(mjurl);
                input = {
                    jx: 0,
                    url: videoUrl,
                    parse: 0,
                    header: JSON.stringify({
                        'user-agent': 'Lavf/58.12.100'
                    })
                }
            } else {
                let videoUrl = getvideo(input);
                if (/jhapi/.test(videoUrl)) {
                    videoUrl = getvideo(videoUrl);
                    input = {
                        jx: 0,
                        url: videoUrl,
                        parse: 0,
                        header: JSON.stringify({
                            'user-agent': 'Lavf/58.12.100'
                        })
                    }
                } else {
                    input = {
                        jx: 0,
                        url: videoUrl,
                        parse: 0
                    }
                }
            }
        } catch (e) {
            log(e.toString())
        }
	`,
	推荐:`js:
        var d = [];
        let html = request(input, {
            headers: getHeaders(input)
        });
        html = JSON.parse(html);
        html.forEach(function(it) {
            d.push({
                title: it.name,
                img: it.img,
                desc: it.remarks,
                url: it.id
            })
        });
        setResult(d);
    `,
	一级:`js:
		var d = [];
		let html = request(input, {
			headers: getHeaders(input)
		});
		html = JSON.parse(html);
		html.list.forEach(function(it) {
			d.push({
				title: it.name,
				img: it.img,
				desc: it.msg,
				url: it.id
			})
		});
		setResult(d);
	`,
	二级:`js:
        var d = [];
        VOD = {
            vod_id: input.split('id=')[1]
        };
        try {
            let html = request(input, {
                headers: getHeaders(input)
            });
            html = JSON.parse(html);
            let node = html.data;
            VOD = {
                vod_name: node['name'],
                vod_pic: node['img'],
                type_name: node['type'],
                vod_year: node['year'],
                vod_remarks: '\u66f4\u65b0\u81f3: ' + node['msg'] + ' / \u8bc4\u5206: ' + node['score'],
                vod_content: node['info'].strip()
            };
            let episodes = node.player_info;
            let playMap = {};
            if (typeof play_url === 'undefined') {
                var play_url = ''
            }
            episodes.forEach(function(ep) {
                let playurls = ep['video_info'];
                playurls.forEach(function(playurl) {
                    let source = ep['show'];
                    if (!playMap.hasOwnProperty(source)) {
                        playMap[source] = []
                    }
                    playMap[source].append(playurl['name'].strip() + '$' + play_url + urlencode(playurl['url']))
                })
            });
            let playFrom = [];
            let playList = [];
            Object.keys(playMap)
                .forEach(function(key) {
                    playFrom.append(key);
                    playList.append(playMap[key].join('#'))
                });
            let vod_play_from = playFrom.join('$$$');
            let vod_play_url = playList.join('$$$');
            VOD['vod_play_from'] = vod_play_from;
            VOD['vod_play_url'] = vod_play_url
        } catch (e) {
            log('\u83b7\u53d6\u4e8c\u7ea7\u8be6\u60c5\u9875\u53d1\u751f\u9519\u8bef:' + e.message)
        }
	`,
	搜索:`js:
        var d = [];
        let html = request(input, {
            headers: getHeaders(input)
        });
        html = JSON.parse(html);
        html.data.forEach(function(it) {
            d.push({
                title: it.video_name,
                img: it.img,
                desc: it.qingxidu + '/' + it.category,
                url: it.id,
                content: it.blurb
            })
        });
        setResult(d);
    `,
}