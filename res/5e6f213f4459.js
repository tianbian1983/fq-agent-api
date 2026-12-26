muban.短视2.二级.title = '.slide-info-title&&Text;.slide-info:eq(0)&&Text';
muban.短视2.二级.img = '.lazy&&data-src';
muban.短视2.二级.desc = '.fraction&&Text;;;.slide-info:eq(3)--strong&&Text;.slide-info:eq(2)--strong&&Text';
muban.短视2.二级.tab_text = 'body--i--span&&Text';
var rule={
    title:'7\u559c\u5f71\u9662',
    模板:'\u77ed\u89c62',
    host:'https://7xi.tv',
    detailUrl:'/voddetail/fyid.html',
	class_name:'\u7535\u5f71&\u77ed\u5267&4K\u7535\u5f71&\u7535\u89c6\u5267&\u7efc\u827a&\u52a8\u6f2b&\u7535\u5f71\u89e3\u8bf4&\u77ed\u89c6\u9891',
    class_url:'1&56&57&2&3&4&25&53',
    lazy:`js:
        var html = JSON.parse(request(input).match(/r player_.*?=(.*?)</)[1]);
        var url = html.url;
        if (html.encrypt == '1') {
            url = unescape(url)
        } else if (html.encrypt == '2') {
            url = unescape(base64Decode(url))
        }
        if (/m3u8|mp4/.test(url)) {
            input = url
        } else {
            input
        }
    `,
    推荐:'.public-list-box;a&&title;.lazy&&data-src;.public-list-prb&&Text;a&&href',
}