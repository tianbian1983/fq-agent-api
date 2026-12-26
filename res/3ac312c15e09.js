/**
 * 影视TV 超連結跳轉支持
 * https://t.me/fongmi_offical/
 * https://github.com/FongMi/Release/tree/main/apk
 */

var rule = {
	title: '\u8350\u7247',
	host: 'http://api2.rinhome.com',
	homeUrl: '/api/tag/hand?code=unknown601193cf375db73d&channel=wandoujia',//网站的首页链接,用于分类获取和推荐获取
	// url:'/api/crumb/list?area=0&category_id=fyclass&page=fypage&type=0&limit=24&fyfilter',
	url: '/api/crumb/list?page=fypage&type=0&limit=24&fyfilter',
	class_name: '\u5168\u90e8&\u7535\u5f71&\u7535\u89c6\u5267&\u52a8\u6f2b&\u7efc\u827a',     // 筛选 /api/term/ad_fenlei?limit=10&page=1
	class_url: '0&1&2&3&4',
	detailUrl: '/api/node/detail?channel=wandoujia&token=&id=fyid',//二级详情拼接链接(json格式用)
	searchUrl: '/api/video/search?key=**&page=fypage',
	searchable: 2,
	quickSearch: 0,
	filterable: 1,
	filter: {
		"0":[{"key":"area","name":"\u5730\u5340","value":[{"n":"\u5168\u90e8","v":"0"},{"n":"\u56fd\u4ea7","v":"1"},{"n":"\u4e2d\u56fd\u9999\u6e2f","v":"3"},{"n":"\u4e2d\u56fd\u53f0\u6e7e","v":"6"},{"n":"\u7f8e\u56fd","v":"5"},{"n":"\u97e9\u56fd","v":"18"},{"n":"\u65e5\u672c","v":"2"}]},{"key":"year","name":"\u5e74\u4ee3","value":[{"n":"\u5168\u90e8","v":"0"},{"n":"2023","v":"153"},{"n":"2022","v":"101"},{"n":"2021","v":"118"},{"n":"2020","v":"16"},{"n":"2019","v":"7"},{"n":"2018","v":"2"},{"n":"2017","v":"3"},{"n":"2016","v":"22"}]},{"key":"sort","name":"\u6392\u5e8f","value":[{"n":"\u70ed\u95e8","v":"hot"},{"n":"\u8bc4\u5206","v":"rating"},{"n":"\u66f4\u65b0","v":"update"}]}],
		"1":[{"key":"cateId","name":"\u5206\u7c7b","value":[{"n":"\u5168\u90e8","v":"1"},{"n":"\u9996\u63a8","v":"5"},{"n":"\u52a8\u4f5c","v":"6"},{"n":"\u559c\u5267","v":"7"},{"n":"\u6218\u4e89","v":"8"},{"n":"\u6050\u6016","v":"9"},{"n":"\u5267\u60c5","v":"10"},{"n":"\u7231\u60c5","v":"11"},{"n":"\u79d1\u5e7b","v":"12"},{"n":"\u52a8\u753b","v":"13"}]},{"key":"area","name":"\u5730\u5340","value":[{"n":"\u5168\u90e8","v":"0"},{"n":"\u56fd\u4ea7","v":"1"},{"n":"\u4e2d\u56fd\u9999\u6e2f","v":"3"},{"n":"\u4e2d\u56fd\u53f0\u6e7e","v":"6"},{"n":"\u7f8e\u56fd","v":"5"},{"n":"\u97e9\u56fd","v":"18"},{"n":"\u65e5\u672c","v":"2"}]},{"key":"year","name":"\u5e74\u4ee3","value":[{"n":"\u5168\u90e8","v":"0"},{"n":"2023","v":"153"},{"n":"2022","v":"101"},{"n":"2021","v":"118"},{"n":"2020","v":"16"},{"n":"2019","v":"7"},{"n":"2018","v":"2"},{"n":"2017","v":"3"},{"n":"2016","v":"22"}]},{"key":"sort","name":"\u6392\u5e8f","value":[{"n":"\u70ed\u95e8","v":"hot"},{"n":"\u8bc4\u5206","v":"rating"},{"n":"\u66f4\u65b0","v":"update"}]}],
		"2":[{"key":"cateId","name":"\u5206\u7c7b","value":[{"n":"\u5168\u90e8","v":"2"},{"n":"\u9996\u63a8","v":"14"},{"n":"\u56fd\u4ea7","v":"15"},{"n":"\u6e2f\u53f0","v":"16"},{"n":"\u65e5\u97e9","v":"17"},{"n":"\u6d77\u5916","v":"18"}]},{"key":"area","name":"\u5730\u5340","value":[{"n":"\u5168\u90e8","v":"0"},{"n":"\u56fd\u4ea7","v":"1"},{"n":"\u4e2d\u56fd\u9999\u6e2f","v":"3"},{"n":"\u4e2d\u56fd\u53f0\u6e7e","v":"6"},{"n":"\u7f8e\u56fd","v":"5"},{"n":"\u97e9\u56fd","v":"18"},{"n":"\u65e5\u672c","v":"2"}]},{"key":"year","name":"\u5e74\u4ee3","value":[{"n":"\u5168\u90e8","v":"0"},{"n":"2023","v":"153"},{"n":"2022","v":"101"},{"n":"2021","v":"118"},{"n":"2020","v":"16"},{"n":"2019","v":"7"},{"n":"2018","v":"2"},{"n":"2017","v":"3"},{"n":"2016","v":"22"}]},{"key":"sort","name":"\u6392\u5e8f","value":[{"n":"\u70ed\u95e8","v":"hot"},{"n":"\u8bc4\u5206","v":"rating"},{"n":"\u66f4\u65b0","v":"update"}]}],
		"3":[{"key":"cateId","name":"\u5206\u7c7b","value":[{"n":"\u5168\u90e8","v":"3"},{"n":"\u9996\u63a8","v":"19"},{"n":"\u6d77\u5916","v":"20"},{"n":"\u65e5\u672c","v":"21"},{"n":"\u56fd\u4ea7","v":"22"}]},{"key":"area","name":"\u5730\u5340","value":[{"n":"\u5168\u90e8","v":"0"},{"n":"\u56fd\u4ea7","v":"1"},{"n":"\u4e2d\u56fd\u9999\u6e2f","v":"3"},{"n":"\u4e2d\u56fd\u53f0\u6e7e","v":"6"},{"n":"\u7f8e\u56fd","v":"5"},{"n":"\u97e9\u56fd","v":"18"},{"n":"\u65e5\u672c","v":"2"}]},{"key":"year","name":"\u5e74\u4ee3","value":[{"n":"\u5168\u90e8","v":"0"},{"n":"2023","v":"153"},{"n":"2022","v":"101"},{"n":"2021","v":"118"},{"n":"2020","v":"16"},{"n":"2019","v":"7"},{"n":"2018","v":"2"},{"n":"2017","v":"3"},{"n":"2016","v":"22"}]},{"key":"sort","name":"\u6392\u5e8f","value":[{"n":"\u70ed\u95e8","v":"hot"},{"n":"\u8bc4\u5206","v":"rating"},{"n":"\u66f4\u65b0","v":"update"}]}],
		"4":[{"key":"cateId","name":"\u5206\u7c7b","value":[{"n":"\u5168\u90e8","v":"4"},{"n":"\u9996\u63a8","v":"23"},{"n":"\u56fd\u4ea7","v":"24"},{"n":"\u6d77\u5916","v":"25"},{"n":"\u6e2f\u53f0","v":"26"}]},{"key":"area","name":"\u5730\u5340","value":[{"n":"\u5168\u90e8","v":"0"},{"n":"\u56fd\u4ea7","v":"1"},{"n":"\u4e2d\u56fd\u9999\u6e2f","v":"3"},{"n":"\u4e2d\u56fd\u53f0\u6e7e","v":"6"},{"n":"\u7f8e\u56fd","v":"5"},{"n":"\u97e9\u56fd","v":"18"},{"n":"\u65e5\u672c","v":"2"}]},{"key":"year","name":"\u5e74\u4ee3","value":[{"n":"\u5168\u90e8","v":"0"},{"n":"2023","v":"153"},{"n":"2022","v":"101"},{"n":"2021","v":"118"},{"n":"2020","v":"16"},{"n":"2019","v":"7"},{"n":"2018","v":"2"},{"n":"2017","v":"3"},{"n":"2016","v":"22"}]},{"key":"sort","name":"\u6392\u5e8f","value":[{"n":"\u70ed\u95e8","v":"hot"},{"n":"\u8bc4\u5206","v":"rating"},{"n":"\u66f4\u65b0","v":"update"}]}]
	},
	filter_url: 'area={{fl.area or "0"}}&sort={{fl.sort or "update"}}&year={{fl.year or "0"}}&category_id={{fl.cateId}}',
	filter_def: {
		0:{cateId:'0'},
		1:{cateId:'1'},
		2:{cateId:'2'},
		3:{cateId:'3'},
		4:{cateId:'4'}
	},
	headers: {
		'User-Agent': 'jianpian-android/350',
		'JPAUTH': 'y261ow7kF2dtzlxh1GS9EB8nbTxNmaK/QQIAjctlKiEv'
	},
	timeout: 5000,
	limit: 8,
	play_parse: true,
	play_json: [{
		re: '*',
		json: {
			parse: 0,
			jx: 0
		}
	}],
	lazy: '',
	图片来源: '@Referer=www.jianpianapp.com@User-Agent=jianpian-version353',
	// 推荐:'json:.video;*;*;*;*',
	推荐: `js:
        var d = [];
        let html = request(input);
        html = JSON.parse(html).data[0].video;
        html.forEach(it => {
            d.push({
                title: it.title,
                img: it.path,
                desc: it.playlist.title + ' \u2b50' + it.score,
                url: it.id
            })
        });
        setResult(d);
    `,
	// 一级:'json:data;title;path;playlist.title;id',
	一级: `js:
		cateObj.tid = cateObj.tid+'';
        if (cateObj.tid.endsWith('_clicklink')) {
            cateObj.tid = cateObj.tid.split('_')[0];
            input = HOST + '/api/video/search?key=' + cateObj.tid + '&page=' + + MY_PAGE;
        }
        var d = [];
        let html = request(input);
        html = JSON.parse(html).data;
        html.forEach(it => {
            d.push({
                title: it.title,
                img: it.thumbnail||it.path,
                desc: (it.mask || it.playlist.title) + ' \u2b50' + it.score,
                url: it.id
            })
        });
        setResult(d);
    `,
	二级: `js:
        function getLink(data) {
            let link = data.map(it => {
                return '[a=cr:' + JSON.stringify({'id':it.name+'_clicklink','name':it.name}) + '/]' + it.name + '[/a]'
            }).join(', ');
            return link
        }
		try {
            let html = request(input);
            html = JSON.parse(html);
            let node = html.data;
            VOD = {
                vod_id: node.id,
                vod_name: node.title,
                vod_pic: node.thumbnail,
                type_name: node.types[0].name,
                vod_year: node.year.title,
                vod_area: node.area.title,
                vod_remarks: node.score,
                vod_actor: getLink(node.actors),
                vod_director: getLink(node.directors),
                vod_content: node.description.strip()
            };
            if (typeof play_url === 'undefined') {
                var play_url = ''
            }
            let playMap = {};
			if (node.have_ftp_ur == 1) {
				playMap["\u8fb9\u4e0b\u8fb9\u64ad\u8d85\u6e05\u7248"] = node.new_ftp_list.map(it => {
					return it.title + "$" + (/m3u8/.test(it.url) ? play_url + it.url : "tvbox-xg:" + it.url)
				}).join('#');
			}
			if (node.have_m3u8_ur == 1) {
				playMap["\u5728\u7ebf\u70b9\u64ad\u666e\u6e05\u7248"] = node.new_m3u8_list.map(it => {
					return it.title + "$" + (/m3u8/.test(it.url) ? play_url + it.url : "tvbox-xg:" + it.url)
				}).join('#');
			}
            let playFrom = [];
            let playList = [];
            Object.keys(playMap).forEach(key => {
                playFrom.append(key);
                playList.append(playMap[key])
            });
            VOD.vod_play_from = playFrom.join('$$$');
            VOD.vod_play_url = playList.join('$$$');
        } catch (e) {
            log("\u83b7\u53d6\u4e8c\u7ea7\u8be6\u60c5\u9875\u53d1\u751f\u9519\u8bef:" + e.message);
        }
	`,
	// 搜索:'json:data;*;thumbnail;mask;*',
	搜索: `js:
        var d = [];
        let html = request(input);
        html = JSON.parse(html).data;
        html.forEach(it => {
            d.push({
                title: it.title,
                img: it.thumbnail,
                desc: it.mask + ' \u2b50' + it.score,
                url: it.id
            })
        });
        setResult(d);
    `,
}