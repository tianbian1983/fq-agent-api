var rule = {
    title: '\u535a\u770b\u542c\u4e66',
    host: 'https://api.bookan.com.cn',
    homeUrl:'/voice/book/list?instance_id=25304&page=1&category_id=1305&num=24',
    url: '/voice/book/list?instance_id=25304&page=fypage&category_id=fyclass&num=24',
    detailUrl:'/voice/album/units?album_id=fyid&page=1&num=200&order=1',
    searchUrl: 'https://es.bookan.com.cn/api/v3/voice/book?instanceId=25304&keyword=**&pageNum=fypage&limitNum=20',
    searchable: 2,
    quickSearch: 0,
    class_name:'\u5c11\u5e74\u8bfb\u7269&\u513f\u7ae5\u6587\u5b66&\u56fd\u5b66\u7ecf\u5178&\u6587\u827a\u5c11\u5e74&\u80b2\u513f\u5fc3\u7ecf&\u5fc3\u7406\u54f2\u5b66&\u9752\u6625\u52b1\u5fd7&\u5386\u53f2\u5c0f\u8bf4&\u6545\u4e8b\u4f1a&\u97f3\u4e50\u620f\u5267&\u76f8\u58f0\u8bc4\u4e66',
    class_url:'1305&1304&1320&1306&1309&1310&1307&1312&1303&1317&1319',
    headers:{'User-Agent':'MOBILE_UA'},
    推荐:'*',
    一级:'json:data.list;name;cover;extra.author;id',
    二级:`js:
        let d = [];
        VOD = {
            vod_url: input,
            vod_name: "",
            vod_actor: "",
            vod_year: "",
            vod_director: ""
        };
        let playlists = [];
        let data = JSON.parse(request(input)).data;
        VOD.vod_name = data.list[0].id;
        VOD.vod_actor = "\u25b6\ufe0f\u521b\u5efa\u4e8e" + data.list[0].created_at;
        VOD.vod_year = data.list[0].created_at.split("-")[0];
        VOD.vod_director = "\u25b6\ufe0f\u66f4\u65b0\u4e8e" + data.list[0].updated_at;
        let total = data.total;
        playlists = data.list;
        if (total > 200) {
            for (let i = 2; i < total / 200 + 1; i++) {
                let listUrl = input.split("&")[0] + "&page=" + i + "&num=200&order=1";
                let data = JSON.parse(request(listUrl)).data;
                playlists = playlists.concat(data.list)
            }
        }
        playlists.forEach(function(it) {
            d.push({
                title: it.title,
                url: it.file
            })
        });
        VOD.vod_play_from = "bookan";
        VOD.vod_play_url = d.map(function(it) {
            return it.title + "$" + it.url
        }).join("#");
    `,
    搜索:'*',
}