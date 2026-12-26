var rule={
    title:'\u5f02\u4e16\u754c\u52a8\u6f2b',
    host:'https://www.lldm.net',
    homeUrl:'/index.php/vod/show/id/22.html',
    // url:'/index.php/vod/show/class/fyclass/id/20/page/fypage.html',
    url:'/index.php/vod/show/fyclassfyfilter.html',
    filterable:1,
    filter_url:'{{fl.type}}/id/20/page/fypage{{fl.year}}',
    filter: {
        "area/\u65e5\u672c":[{"key":"type","name":"\u7c7b\u578b","value":[{"n":"\u5168\u90e8","v":""},{"n":"OVA","v":"/class/OVA"},{"n":"\u5267\u573a\u7248","v":"/class/\u5267\u573a\u7248"},{"n":"\u65e0\u4fee","v":"/class/BD\u65e0\u4fee"},{"n":"\u841d\u8389","v":"/class/\u841d\u8389"},{"n":"\u5b66\u5712","v":"/class/\u5b66\u5712"},{"n":"\u540e\u5bab","v":"/class/\u540e\u5bab"},{"n":"\u604b\u7231","v":"/class/\u604b\u7231"},{"n":"\u70ed\u8840","v":"/class/\u70ed\u8840"},{"n":"\u795e\u9b54","v":"/class/\u795e\u9b54"},{"n":"\u5947\u5e7b","v":"/class/\u5947\u5e7b"},{"n":"\u6cbb\u6108","v":"/class/\u6cbb\u6108"},{"n":"\u641e\u7b11","v":"/class/\u641e\u7b11"},{"n":"\u767e\u5408","v":"/class/\u767e\u5408"},{"n":"\u5192\u9669","v":"/class/\u5192\u9669"},{"n":"\u9b54\u6cd5","v":"/class/\u9b54\u6cd5"},{"n":"\u673a\u6218","v":"/class/\u673a\u6218"},{"n":"\u6218\u4e89","v":"/class/\u6218\u4e89"},{"n":"\u72af\u7f6a","v":"/class/\u72af\u7f6a"},{"n":"\u60ac\u7591","v":"/class/\u60ac\u7591"},{"n":"\u63a8\u7406","v":"/class/\u63a8\u7406"},{"n":"\u79d1\u5e7b","v":"/class/\u79d1\u5e7b"},{"n":"\u7ade\u6280","v":"/class/\u7ade\u6280"},{"n":"\u8fd0\u52a8","v":"/class/\u8fd0\u52a8"},{"n":"\u803d\u7f8e","v":"/class/\u803d\u7f8e"},{"n":"\u5176\u4ed6","v":"/class/\u5176\u4ed6"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"/year/2024"},{"n":"2023","v":"/year/2023"},{"n":"2022","v":"/year/2022"},{"n":"2021","v":"/year/2021"},{"n":"2020","v":"/year/2020"},{"n":"2019","v":"/year/2019"},{"n":"2018","v":"/year/2018"},{"n":"2017","v":"/year/2017"},{"n":"2016","v":"/year/2016"},{"n":"2015","v":"/year/2015"},{"n":"2014","v":"/year/2014"},{"n":"2013","v":"/year/2013"},{"n":"2012","v":"/year/2012"},{"n":"2011","v":"/year/2011"},{"n":"2010","v":"/year/2010"},{"n":"2009","v":"/year/2009"},{"n":"2008","v":"/year/2008"}]}],
        "area/\u4e2d\u570b":[{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"/year/2024"},{"n":"2023","v":"/year/2023"},{"n":"2022","v":"/year/2022"},{"n":"2021","v":"/year/2021"},{"n":"2020","v":"/year/2020"},{"n":"2019","v":"/year/2019"},{"n":"2018","v":"/year/2018"},{"n":"2017","v":"/year/2017"},{"n":"2016","v":"/year/2016"},{"n":"2015","v":"/year/2015"},{"n":"2014","v":"/year/2014"},{"n":"2013","v":"/year/2013"},{"n":"2012","v":"/year/2012"},{"n":"2011","v":"/year/2011"},{"n":"2010","v":"/year/2010"},{"n":"2009","v":"/year/2009"},{"n":"2008","v":"/year/2008"}]}]
    },
    searchUrl:'/index.php/vod/search/page/fypage/wd/**.html',
    searchable:2,
    quickSearch:0,
    headers:{
        'User-Agent':'MOBILE_UA'
    },
    timeout:5000,//网站的全局请求超时,默认是3000毫秒
    class_name:'\u65e5\u6f2b&\u56fd\u6f2b',
    class_url:'area/\u65e5\u672c&area/\u4e2d\u570b',
    play_parse:true,
	lazy:`js:
        var html = JSON.parse(request(input).match(/r player_.*?=(.*?)</)[1]);
        var url = html.url;
        var from = html.from;
        if (html.encrypt == '1') {
            url = unescape(url)
        } else if (html.encrypt == '2') {
            url = unescape(base64Decode(url))
        }
        if (/m3u8|mp4/.test(url)) {
            input = url
        } else {
            var MacPlayerConfig={};
            eval(fetch(HOST + "/static/js/playerconfig.js").replace('var Mac','Mac'));
            var jx = MacPlayerConfig.player_list[from].parse;
            if (jx == '') {
                jx = MacPlayerConfig.parse
            };
            if (jx.startsWith("/")) {
                jx = "https:" + jx;
            }
            input={
                jx:0,
                url:jx+url,
                parse:1,
                header: JSON.stringify({
                    'referer': HOST
                })
            }
        }
    `,
    limit:6,
    // 图片来源:'@Referer=https://api.douban.com/@User-Agent=Mozilla/5.0%20(Windows%20NT%2010.0;%20Win64;%20x64)%20AppleWebKit/537.36%20(KHTML,%20like%20Gecko)%20Chrome/113.0.0.0%20Safari/537.36',
    推荐:'*',
    一级:'.vodlist_wi&&li;.lazyload&&title;.lazyload&&data-original;.pic_text&&Text;a&&href',
    二级:{
        "title": "h2&&Text;li.data--span:eq(0)&&Text",
        "img": ".lazyload&&data-original",
        "desc": "li.data--span:eq(1)&&Text;;;li.data--span:eq(2)&&Text;li.data--span:eq(3)&&Text",
        "content": ".full_text&&span&&Text",
        "tabs": `js:
            TABS = [];
            let tabs = pdfa(html, '#NumTab&&a');
            tabs.forEach((it) => {
                TABS.push(pdfh(it, 'a&&alt'))
            });
        `,
        // "lists": ".content_playlist:not(.list_scroll):eq(#id) a"
        "lists": "div.playlist_full:eq(#id) li"
    },
    搜索:'li.searchlist_item;*;*;*;*',
}