var rule = {
    title:'KOK\u5f71\u9662',
    // host:'https://www.kokyy.com',
    host:'https://www.pzjzyy.com',
    // url:'/koks/fyclass/page/fypage.html',
    url:'/koks/fyclassfyfilter.html',
    filterable:1,//是否启用分类筛选,
    filter_url:'{{fl.area}}{{fl.by or "/by/time"}}{{fl.class}}/page/fypage{{fl.year}}',
    filter: {
        "kokdy":[{"key":"class","name":"\u7c7b\u578b","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u559c\u5267","v":"/class/\u559c\u5267"},{"n":"\u7231\u60c5","v":"/class/\u7231\u60c5"},{"n":"\u6050\u6016","v":"/class/\u6050\u6016"},{"n":"\u52a8\u4f5c","v":"/class/\u52a8\u4f5c"},{"n":"\u79d1\u5e7b","v":"/class/\u79d1\u5e7b"},{"n":"\u5267\u60c5","v":"/class/\u5267\u60c5"},{"n":"\u6218\u4e89","v":"/class/\u6218\u4e89"},{"n":"\u8b66\u532a","v":"/class/\u8b66\u532a"},{"n":"\u72af\u7f6a","v":"/class/\u72af\u7f6a"},{"n":"\u52a8\u753b","v":"/class/\u52a8\u753b"},{"n":"\u5947\u5e7b","v":"/class/\u5947\u5e7b"},{"n":"\u6b66\u4fa0","v":"/class/\u6b66\u4fa0"},{"n":"\u5192\u9669","v":"/class/\u5192\u9669"},{"n":"\u67aa\u6218","v":"/class/\u67aa\u6218"},{"n":"\u6050\u6016","v":"/class/\u6050\u6016"},{"n":"\u60ac\u7591","v":"/class/\u60ac\u7591"},{"n":"\u60ca\u609a","v":"/class/\u60ca\u609a"},{"n":"\u7ecf\u5178","v":"/class/\u7ecf\u5178"},{"n":"\u9752\u6625","v":"/class/\u9752\u6625"},{"n":"\u6587\u827a","v":"/class/\u6587\u827a"},{"n":"\u5fae\u7535\u5f71","v":"/class/\u5fae\u7535\u5f71"},{"n":"\u53e4\u88c5","v":"/class/\u53e4\u88c5"},{"n":"\u5386\u53f2","v":"/class/\u5386\u53f2"},{"n":"\u8fd0\u52a8","v":"/class/\u8fd0\u52a8"},{"n":"\u519c\u6751","v":"/class/\u519c\u6751"},{"n":"\u513f\u7ae5","v":"/class/\u513f\u7ae5"},{"n":"\u7f51\u7edc\u7535\u5f71","v":"/class/\u7f51\u7edc\u7535\u5f71"}]},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u5927\u9646","v":"/area/\u5927\u9646"},{"n":"\u9999\u6e2f","v":"/area/\u9999\u6e2f"},{"n":"\u53f0\u6e7e","v":"/area/\u53f0\u6e7e"},{"n":"\u7f8e\u56fd","v":"/area/\u7f8e\u56fd"},{"n":"\u6cd5\u56fd","v":"/area/\u6cd5\u56fd"},{"n":"\u82f1\u56fd","v":"/area/\u82f1\u56fd"},{"n":"\u65e5\u672c","v":"/area/\u65e5\u672c"},{"n":"\u97e9\u56fd","v":"/area/\u97e9\u56fd"},{"n":"\u5fb7\u56fd","v":"/area/\u5fb7\u56fd"},{"n":"\u6cf0\u56fd","v":"/area/\u6cf0\u56fd"},{"n":"\u5370\u5ea6","v":"/area/\u5370\u5ea6"},{"n":"\u610f\u5927\u5229","v":"/area/\u610f\u5927\u5229"},{"n":"\u897f\u73ed\u7259","v":"/area/\u897f\u73ed\u7259"},{"n":"\u52a0\u62ff\u5927","v":"/area/\u52a0\u62ff\u5927"},{"n":"\u5176\u4ed6","v":"/area/\u5176\u4ed6"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"/year/2024"},{"n":"2023","v":"/year/2023"},{"n":"2022","v":"/year/2022"},{"n":"2021","v":"/year/2021"},{"n":"2020","v":"/year/2020"},{"n":"2019","v":"/year/2019"},{"n":"2018","v":"/year/2018"},{"n":"2017","v":"/year/2017"},{"n":"2016","v":"/year/2016"},{"n":"2015","v":"/year/2015"},{"n":"2014","v":"/year/2014"},{"n":"2013","v":"/year/2013"},{"n":"2012","v":"/year/2012"},{"n":"2011","v":"/year/2011"},{"n":"2010","v":"/year/2010"},{"n":"2009","v":"/year/2009"},{"n":"2008","v":"/year/2008"},{"n":"2007","v":"/year/2007"},{"n":"2006","v":"/year/2006"},{"n":"2005","v":"/year/2005"},{"n":"2004","v":"/year/2004"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u65f6\u95f4","v":"/by/time"},{"n":"\u4eba\u6c14","v":"/by/hits"},{"n":"\u8bc4\u5206","v":"/by/score"}]}],
        "kokds":[{"key":"class","name":"\u7c7b\u578b","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u53e4\u88c5","v":"/class/\u53e4\u88c5"},{"n":"\u6218\u4e89","v":"/class/\u6218\u4e89"},{"n":"\u9752\u6625","v":"/class/\u9752\u6625"},{"n":"\u559c\u5267","v":"/class/\u559c\u5267"},{"n":"\u5bb6\u5ead","v":"/class/\u5bb6\u5ead"},{"n":"\u72af\u7f6a","v":"/class/\u72af\u7f6a"},{"n":"\u52a8\u4f5c","v":"/class/\u52a8\u4f5c"},{"n":"\u5947\u5e7b","v":"/class/\u5947\u5e7b"},{"n":"\u5267\u60c5","v":"/class/\u5267\u60c5"},{"n":"\u5386\u53f2","v":"/class/\u5386\u53f2"},{"n":"\u7ecf\u5178","v":"/class/\u7ecf\u5178"},{"n":"\u4e61\u6751","v":"/class/\u4e61\u6751"},{"n":"\u60c5\u666f","v":"/class/\u60c5\u666f"},{"n":"\u5546\u6218","v":"/class/\u5546\u6218"},{"n":"\u7f51\u5267","v":"/class/\u7f51\u5267"},{"n":"\u5176\u4ed6","v":"/class/\u5176\u4ed6"}]},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u5927\u9646","v":"/area/\u5927\u9646"},{"n":"\u97e9\u56fd","v":"/area/\u97e9\u56fd"},{"n":"\u9999\u6e2f","v":"/area/\u9999\u6e2f"},{"n":"\u53f0\u6e7e","v":"/area/\u53f0\u6e7e"},{"n":"\u65e5\u672c","v":"/area/\u65e5\u672c"},{"n":"\u7f8e\u56fd","v":"/area/\u7f8e\u56fd"},{"n":"\u6cf0\u56fd","v":"/area/\u6cf0\u56fd"},{"n":"\u82f1\u56fd","v":"/area/\u82f1\u56fd"},{"n":"\u65b0\u52a0\u5761","v":"/area/\u65b0\u52a0\u5761"},{"n":"\u5176\u4ed6","v":"/area/\u5176\u4ed6"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"/year/2024"},{"n":"2023","v":"/year/2023"},{"n":"2022","v":"/year/2022"},{"n":"2021","v":"/year/2021"},{"n":"2020","v":"/year/2020"},{"n":"2019","v":"/year/2019"},{"n":"2018","v":"/year/2018"},{"n":"2017","v":"/year/2017"},{"n":"2016","v":"/year/2016"},{"n":"2015","v":"/year/2015"},{"n":"2014","v":"/year/2014"},{"n":"2013","v":"/year/2013"},{"n":"2012","v":"/year/2012"},{"n":"2011","v":"/year/2011"},{"n":"2010","v":"/year/2010"},{"n":"2009","v":"/year/2009"},{"n":"2008","v":"/year/2008"},{"n":"2007","v":"/year/2007"},{"n":"2006","v":"/year/2006"},{"n":"2005","v":"/year/2005"},{"n":"20042023","v":"/year/20042023"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u65f6\u95f4","v":"/by/time"},{"n":"\u4eba\u6c14","v":"/by/hits"},{"n":"\u8bc4\u5206","v":"/by/score"}]}],
        "kokzy":[{"key":"class","name":"\u7c7b\u578b","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u9009 \u79c0","v":"/class/\u9009\u79c0"},{"n":"\u60c5\u611f","v":"/class/\u60c5\u611f"},{"n":"\u8bbf\u8c08","v":"/class/\u8bbf\u8c08"},{"n":"\u64ad\u62a5","v":"/class/\u64ad\u62a5"},{"n":"\u65c5\u6e38","v":"/class/\u65c5\u6e38"},{"n":"\u97f3\u4e50","v":"/class/\u97f3\u4e50"},{"n":"\u7f8e\u98df","v":"/class/\u7f8e\u98df"},{"n":"\u7eaa\u5b9e","v":"/class/\u7eaa\u5b9e"},{"n":"\u66f2\u827a","v":"/class/\u66f2\u827a"},{"n":"\u751f\u6d3b","v":"/class/\u751f\u6d3b"},{"n":"\u6e38\u620f\u4e92\u52a8","v":"/class/\u6e38\u620f\u4e92\u52a8"},{"n":"\u8d22\u7ecf","v":"/class/\u8d22\u7ecf"},{"n":"\u6c42\u804c","v":"/class/\u6c42\u804c"}]},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u5927\u9646","v":"/area/\u5927\u9646"},{"n":"\u97e9\u56fd","v":"/area/\u97e9\u56fd"},{"n":"\u9999\u6e2f","v":"/area/\u9999\u6e2f"},{"n":"\u65e5\u672c","v":"/area/\u65e5\u672c"},{"n":"\u7f8e\u56fd","v":"/area/\u7f8e\u56fd"},{"n":"\u5176\u4ed6","v":"/area/\u5176\u4ed6"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"/year/2024"},{"n":"2023","v":"/year/2023"},{"n":"2022","v":"/year/2022"},{"n":"2021","v":"/year/2021"},{"n":"2020","v":"/year/2020"},{"n":"2019","v":"/year/2019"},{"n":"2018","v":"/year/2018"},{"n":"2017","v":"/year/2017"},{"n":"2016","v":"/year/2016"},{"n":"2015","v":"/year/2015"},{"n":"2014","v":"/year/2014"},{"n":"2013","v":"/year/2013"},{"n":"2012","v":"/year/2012"},{"n":"2011","v":"/year/2011"},{"n":"2010","v":"/year/2010"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u65f6\u95f4","v":"/by/time"},{"n":"\u4eba\u6c14","v":"/by/hits"},{"n":"\u8bc4\u5206","v":"/by/score"}]}],
        "kokdm":[{"key":"class","name":"\u7c7b\u578b","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u60c5\u611f","v":"/class/\u60c5\u611f"},{"n":"\u79d1\u5e7b","v":"/class/\u79d1\u5e7b"},{"n":"\u70ed\u8840","v":"/class/\u70ed\u8840"},{"n":"\u63a8\u7406","v":"/class/\u63a8\u7406"},{"n":"\u641e\u7b11","v":"/class/\u641e\u7b11"},{"n":"\u5192\u9669","v":"/class/\u5192\u9669"},{"n":"\u841d\u8389","v":"/class/\u841d\u8389"},{"n":"\u6821\u56ed","v":"/class/\u6821\u56ed"},{"n":"\u52a8\u4f5c","v":"/class/\u52a8\u4f5c"},{"n":"\u673a\u6218","v":"/class/\u673a\u6218"},{"n":"\u8fd0\u52a8","v":"/class/\u8fd0\u52a8"},{"n":"\u6218\u4e89","v":"/class/\u6218\u4e89"},{"n":"\u5c11\u5e74","v":"/class/\u5c11\u5e74"},{"n":"\u5c11\u5973","v":"/class/\u5c11\u5973"},{"n":"\u793e\u4f1a","v":"/class/\u793e\u4f1a"},{"n":"\u539f\u521b","v":"/class/\u539f\u521b"},{"n":"\u4eb2\u5b50","v":"/class/\u4eb2\u5b50"},{"n":"\u76ca\u667a","v":"/class/\u76ca\u667a"},{"n":"\u52b1\u5fd7","v":"/class/\u52b1\u5fd7"},{"n":"\u5176\u4ed6","v":"/class/\u5176\u4ed6"}]},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u5927\u9646","v":"/area/\u5927\u9646"},{"n":"\u65e5\u672c","v":"/area/\u65e5\u672c"},{"n":"\u6b27\u7f8e","v":"/area/\u6b27\u7f8e"},{"n":"\u5176\u4ed6","v":"/area/\u5176\u4ed6"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"/year/2024"},{"n":"2023","v":"/year/2023"},{"n":"2022","v":"/year/2022"},{"n":"2021","v":"/year/2021"},{"n":"2020","v":"/year/2020"},{"n":"2019","v":"/year/2019"},{"n":"2018","v":"/year/2018"},{"n":"2017","v":"/year/2017"},{"n":"2016","v":"/year/2016"},{"n":"2015","v":"/year/2015"},{"n":"2014","v":"/year/2014"},{"n":"2013","v":"/year/2013"},{"n":"2012","v":"/year/2012"},{"n":"2011","v":"/year/2011"},{"n":"2010","v":"/year/2010"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u65f6\u95f4","v":"/by/time"},{"n":"\u4eba\u6c14","v":"/by/hits"},{"n":"\u8bc4\u5206","v":"/by/score"}]}],
        "kokjl":[{"key":"class","name":"\u7c7b\u578b","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u793e\u4f1a","v":"/class/\u793e\u4f1a"},{"n":"\u52a8\u7269","v":"/class/\u52a8\u7269"},{"n":"\u6587\u5316","v":"/class/\u6587\u5316"},{"n":"\u81ea\u7136","v":"/class/\u81ea\u7136"},{"n":"\u4eba\u6587","v":"/class/\u4eba\u6587"},{"n":"\u519b\u4e8b","v":"/class/\u519b\u4e8b"},{"n":"\u5386\u53f2","v":"/class/\u5386\u53f2"},{"n":"\u8bb0\u5f55","v":"/class/\u8bb0\u5f55"}]},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u5927\u9646","v":"/area/\u5927\u9646"},{"n":"\u65e5\u672c","v":"/area/\u65e5\u672c"},{"n":"\u7f8e\u56fd","v":"/area/\u7f8e\u56fd"},{"n":"\u56fd\u5916","v":"/area/\u56fd\u5916"},{"n":"\u5176\u4ed6","v":"/area/\u5176\u4ed6"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"/year/2024"},{"n":"2023","v":"/year/2023"},{"n":"2022","v":"/year/2022"},{"n":"2021","v":"/year/2021"},{"n":"2020","v":"/year/2020"},{"n":"2019","v":"/year/2019"},{"n":"2018","v":"/year/2018"},{"n":"2017","v":"/year/2017"},{"n":"2016","v":"/year/2016"},{"n":"2015","v":"/year/2015"},{"n":"2014","v":"/year/2014"},{"n":"2013","v":"/year/2013"},{"n":"2012","v":"/year/2012"},{"n":"2011","v":"/year/2011"},{"n":"2010","v":"/year/2010"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u65f6\u95f4","v":"/by/time"},{"n":"\u4eba\u6c14","v":"/by/hits"},{"n":"\u8bc4\u5206","v":"/by/score"}]}]
    },
    searchable:2,
    quickSearch:0,
    headers:{
        'User-Agent':'MOBILE_UA'
    },
    class_name:'\u7535\u5f71&\u7535\u89c6\u5267&\u7efc\u827a&\u52a8\u6f2b&\u8bb0\u5f55',
    class_url:'kokdy&kokds&kokzy&kokdm&kokjl',
    lazy:`js:
        var html = JSON.parse(request(input).match(/r player_.*?=(.*?)</)[1]);
        var url = html.url;
        if (html.encrypt == '1') {
            url = unescape(url)
        } else if (html.encrypt == '2') {
            url = unescape(base64Decode(url))
        }
        if (/\\.m3u8|\\.mp4/.test(url)) {
            input = {
                jx: 0,
                url: url,
                parse: 0
            }
        } else {
            input
        }
    `,
    play_parse:true,
    limit:6,
    推荐:'*',
    一级:`js:
        var d = [];
        pdfh = jsp.pdfh;pdfa = jsp.pdfa;pd = jsp.pd;
        var html = request(input, {
            withHeaders: true
        });
        let json = JSON.parse(html);
        let setCk = Object.keys(json).find(it => it.toLowerCase() === "set-cookie");
        let cookie = setCk ? json[setCk].split(";")[0] : "";
        fetch_params.headers.Cookie = cookie;
        html = JSON.parse(html).body;
        if (/检测中/.test(html)) {
            html = request(input + "?btwaf" + html.match(/btwaf(.*?)\"/)[1], fetch_params)
        }
        let list = pdfa(html, ".movie-list-body&&.movie-list-item");
        list.forEach(it => {
            d.push({
                title: pdfh(it, ".movie-title&&Text"),
                desc: pdfh(it, ".movie-rating&&Text"),
                pic_url: pd(it, ".movie-post-lazyload&&data-original"),
                url: pd(it, "a&&href")
            })
        });
        setResult(d)
    `,
    \u4e8c\u7ea7:`js:
        pdfh = jsp.pdfh;pdfa = jsp.pdfa;pd = jsp.pd;
        VOD = {};
        var html = request(input, {
            withHeaders: true
        });
        let json = JSON.parse(html);
        let setCk = Object.keys(json).find((it) => it.toLowerCase() === "set-cookie");
        let cookie = setCk ? json[setCk].split(";")[0] : "";
        fetch_params.headers.Cookie = cookie;
        html = JSON.parse(html).body;
        if (/\u68c0\u6d4b\u4e2d/.test(html)) {
            html = request(input + "?btwaf" + html.match(/btwaf(.*?)\"/)[1], fetch_params)
        }
        VOD.vod_name = pdfh(html, "h1&&Text");
        VOD.type_name = pdfh(html, ".scroll-content&&a:eq(1)&&Text");
        VOD.vod_pic = pd(html, ".poster&&img&&src");
        VOD.vod_remarks = pdfh(html, ".cr3:eq(0)&&Text");
        VOD.vod_year = pdfh(html, ".scroll-content&&a:eq(2)&&Text");
        VOD.vod_area = pdfh(html, ".scroll-content&&a:eq(0)&&Text");
        VOD.vod_actor = pdfh(html, ".cr3.starLink&&Text").replace("演员：", "");
        VOD.vod_director = pdfh(html, ".play-select:eq(2)&&p:eq(4)&&Text").replace("导演:", "");
        VOD.vod_content = pdfh(html, ".detailsTxt&&Text");
        let playFrom = [];
        let vod_tab_list = [];
        let tabs = pdfa(html, "body .swiper-wrapper&&a");
        tabs.forEach((it) => {
            playFrom.push(pdfh(it, "a&&Text"))
        });
        for (let i = 0; i < playFrom.length; i++) {
            let p1 = ".content_playlist:eq(#id)&&li".replaceAll("#id", i);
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
    `,
    searchUrl:'/kokso/page/fypage/wd/**.html',
    \u641c\u7d22:`js:
        var d = [];
        pdfh = jsp.pdfh;pdfa = jsp.pdfa;pd = jsp.pd;
        var html = request(input, {
            withHeaders: true
        });
        let json = JSON.parse(html);
        let setCk = Object.keys(json).find(it => it.toLowerCase() === "set-cookie");
        let cookie = setCk ? json[setCk].split(";")[0] : "";
        fetch_params.headers.Cookie = cookie;
        html = JSON.parse(html).body;
        if (/\u68c0\u6d4b\u4e2d/.test(html)) {
            html = request(input + "?btwaf" + html.match(/btwaf(.*?)\"/)[1], fetch_params)
        }
        let list = pdfa(html, ".movie-list-body.flex&&.vod-search-list");
        list.forEach(it => {
            d.push({
                title: pdfh(it, ".movie-title&&title"),
                desc: pdfh(it, ".meta:eq(0)&&Text"),
                pic_url: pd(it, ".movie-post-lazyload&&data-original"),
                url: pd(it, "a&&href")
            })
        });
        setResult(d)
    `,
}