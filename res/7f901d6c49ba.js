var rule={
    title:'\u79c1\u4eba\u5f71\u9662(\u88ab\u7a9d\u7535\u5f71)',
    // host:'https://www.bei5dy.com',
    host:'https://www.bei5dy.net',
    url:'/show/fyfilter/',
    filterable:1,//是否启用分类筛选,
    filter_url:'{{fl.cateId}}-{{fl.area}}-{{fl.by}}-{{fl.class}}-{{fl.lang}}-{{fl.letter}}---fypage---{{fl.year}}',
    filter:{
        "dianying":[{"key":"cateId","name":"\u7c7b\u578b","value":[{"n":"\u5168\u90e8","v":"dianying"},{"n":"\u52a8\u4f5c\u7247","v":"dongzuopian"},{"n":"\u559c\u5267\u7247","v":"xijupian"},{"n":"\u7231\u60c5\u7247","v":"aiqingpian"},{"n":"\u79d1\u5e7b\u7247","v":"kehuanpian"},{"n":"\u6050\u6016\u7247","v":"kongbupian"},{"n":"\u5267\u60c5\u7247","v":"juqingpian"},{"n":"\u6218\u4e89\u7247","v":"zhanzhengpian"},{"n":"\u7efc\u5408\u7247","v":"lunlipian"}]},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u5927\u9646","v":"\u5927\u9646"},{"n":"\u9999\u6e2f","v":"\u9999\u6e2f"},{"n":"\u53f0\u6e7e","v":"\u53f0\u6e7e"},{"n":"\u7f8e\u56fd","v":"\u7f8e\u56fd"},{"n":"\u6cd5\u56fd","v":"\u6cd5\u56fd"},{"n":"\u82f1\u56fd","v":"\u82f1\u56fd"},{"n":"\u65e5\u672c","v":"\u65e5\u672c"},{"n":"\u97e9\u56fd","v":"\u97e9\u56fd"},{"n":"\u5fb7\u56fd","v":"\u5fb7\u56fd"},{"n":"\u6cf0\u56fd","v":"\u6cf0\u56fd"},{"n":"\u5370\u5ea6","v":"\u5370\u5ea6"},{"n":"\u610f\u5927\u5229","v":"\u610f\u5927\u5229"},{"n":"\u897f\u73ed\u7259","v":"\u897f\u73ed\u7259"},{"n":"\u52a0\u62ff\u5927","v":"\u52a0\u62ff\u5927"},{"n":"\u5176\u4ed6","v":"\u5176\u4ed6"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"2024"},{"n":"2023","v":"2023"},{"n":"2022","v":"2022"},{"n":"2021","v":"2021"},{"n":"2020","v":"2020"},{"n":"2019","v":"2019"},{"n":"2018","v":"2018"},{"n":"2017","v":"2017"},{"n":"2016","v":"2016"},{"n":"2015","v":"2015"},{"n":"2014","v":"2014"},{"n":"2013","v":"2013"},{"n":"2012","v":"2012"},{"n":"2011","v":"2011"},{"n":"2010~2001","v":"2010~2001"},{"n":"2000~1991","v":"2000~1991"},{"n":"1990~1960","v":"1990~1960"}]},{"key":"lang","name":"\u8bed\u8a00","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u56fd\u8bed","v":"\u56fd\u8bed"},{"n":"\u82f1\u8bed","v":"\u82f1\u8bed"},{"n":"\u7ca4\u8bed","v":"\u7ca4\u8bed"},{"n":"\u95fd\u5357\u8bed","v":"\u95fd\u5357\u8bed"},{"n":"\u97e9\u8bed","v":"\u97e9\u8bed"},{"n":"\u65e5\u8bed","v":"\u65e5\u8bed"},{"n":"\u6cd5\u8bed","v":"\u6cd5\u8bed"},{"n":"\u5fb7\u8bed","v":"\u5fb7\u8bed"},{"n":"\u5176\u5b83","v":"\u5176\u5b83"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u65f6\u95f4","v":"time"},{"n":"\u4eba\u6c14","v":"hits"},{"n":"\u8bc4\u5206","v":"score"}]}],
        "dianshiju":[{"key":"cateId","name":"\u7c7b\u578b","value":[{"n":"\u5168\u90e8","v":"dianshiju"},{"n":"\u56fd\u4ea7\u5267","v":"guochanju"},{"n":"\u6e2f\u53f0\u5267","v":"gangtaiju"},{"n":"\u65e5\u97e9\u5267","v":"rihanju"},{"n":"\u6b27\u7f8e\u5267","v":"oumeiju"},{"n":"\u5176\u4ed6\u5267","v":"qitaju"}]},{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u5927\u9646","v":"\u5927\u9646"},{"n":"\u97e9\u56fd","v":"\u97e9\u56fd"},{"n":"\u9999\u6e2f","v":"\u9999\u6e2f"},{"n":"\u53f0\u6e7e","v":"\u53f0\u6e7e"},{"n":"\u65e5\u672c","v":"\u65e5\u672c"},{"n":"\u7f8e\u56fd","v":"\u7f8e\u56fd"},{"n":"\u6cf0\u56fd","v":"\u6cf0\u56fd"},{"n":"\u82f1\u56fd","v":"\u82f1\u56fd"},{"n":"\u65b0\u52a0\u5761","v":"\u65b0\u52a0\u5761"},{"n":"\u5176\u4ed6","v":"\u5176\u4ed6"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"2024"},{"n":"2023","v":"2023"},{"n":"2022","v":"2022"},{"n":"2021","v":"2021"},{"n":"2020","v":"2020"},{"n":"2019","v":"2019"},{"n":"2018","v":"2018"},{"n":"2017","v":"2017"},{"n":"2016","v":"2016"},{"n":"2015","v":"2015"},{"n":"2014","v":"2014"},{"n":"2013","v":"2013"},{"n":"2012","v":"2012"},{"n":"2011","v":"2011"},{"n":"2010~2001","v":"2010~2001"},{"n":"2000~1991","v":"2000~1991"},{"n":"1990~1960","v":"1990~1960"}]},{"key":"lang","name":"\u8bed\u8a00","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u56fd\u8bed","v":"\u56fd\u8bed"},{"n":"\u82f1\u8bed","v":"\u82f1\u8bed"},{"n":"\u7ca4\u8bed","v":"\u7ca4\u8bed"},{"n":"\u95fd\u5357\u8bed","v":"\u95fd\u5357\u8bed"},{"n":"\u97e9\u8bed","v":"\u97e9\u8bed"},{"n":"\u65e5\u8bed","v":"\u65e5\u8bed"},{"n":"\u5176\u5b83","v":"\u5176\u5b83"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u65f6\u95f4","v":"time"},{"n":"\u4eba\u6c14","v":"hits"},{"n":"\u8bc4\u5206","v":"score"}]}],
        "zongyi":[{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u5927\u9646","v":"\u5927\u9646"},{"n":"\u6e2f\u53f0","v":"\u6e2f\u53f0"},{"n":"\u65e5\u97e9","v":"\u65e5\u97e9"},{"n":"\u6b27\u7f8e","v":"\u6b27\u7f8e"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"2024"},{"n":"2023","v":"2023"},{"n":"2022","v":"2022"},{"n":"2021","v":"2021"},{"n":"2020","v":"2020"},{"n":"2019","v":"2019"},{"n":"2018","v":"2018"},{"n":"2017","v":"2017"},{"n":"2016","v":"2016"},{"n":"2015","v":"2015"},{"n":"2014","v":"2014"},{"n":"2013","v":"2013"},{"n":"2012","v":"2012"},{"n":"2011","v":"2011"},{"n":"2010~2001","v":"2010~2001"},{"n":"2000~1991","v":"2000~1991"},{"n":"1990~1960","v":"1990~1960"}]},{"key":"lang","name":"\u8bed\u8a00","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u56fd\u8bed","v":"\u56fd\u8bed"},{"n":"\u82f1\u8bed","v":"\u82f1\u8bed"},{"n":"\u7ca4\u8bed","v":"\u7ca4\u8bed"},{"n":"\u95fd\u5357\u8bed","v":"\u95fd\u5357\u8bed"},{"n":"\u97e9\u8bed","v":"\u97e9\u8bed"},{"n":"\u65e5\u8bed","v":"\u65e5\u8bed"},{"n":"\u5176\u5b83","v":"\u5176\u5b83"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u65f6\u95f4","v":"time"},{"n":"\u4eba\u6c14","v":"hits"},{"n":"\u8bc4\u5206","v":"score"}]}],
        "dongman":[{"key":"area","name":"\u5730\u533a","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u5927\u9646","v":"\u5927\u9646"},{"n":"\u65e5\u672c","v":"\u65e5\u672c"},{"n":"\u6b27\u7f8e","v":"\u6b27\u7f8e"},{"n":"\u5176\u4ed6","v":"\u5176\u4ed6"}]},{"key":"year","name":"\u5e74\u4efd","value":[{"n":"\u5168\u90e8","v":""},{"n":"2024","v":"2024"},{"n":"2023","v":"2023"},{"n":"2022","v":"2022"},{"n":"2021","v":"2021"},{"n":"2020","v":"2020"},{"n":"2019","v":"2019"},{"n":"2018","v":"2018"},{"n":"2017","v":"2017"},{"n":"2016","v":"2016"},{"n":"2015","v":"2015"},{"n":"2014","v":"2014"},{"n":"2013","v":"2013"},{"n":"2012","v":"2012"},{"n":"2011","v":"2011"},{"n":"2010~2001","v":"2010~2001"},{"n":"2000~1991","v":"2000~1991"},{"n":"1990~1960","v":"1990~1960"}]},{"key":"lang","name":"\u8bed\u8a00","value":[{"n":"\u5168\u90e8","v":""},{"n":"\u56fd\u8bed","v":"\u56fd\u8bed"},{"n":"\u82f1\u8bed","v":"\u82f1\u8bed"},{"n":"\u7ca4\u8bed","v":"\u7ca4\u8bed"},{"n":"\u95fd\u5357\u8bed","v":"\u95fd\u5357\u8bed"},{"n":"\u97e9\u8bed","v":"\u97e9\u8bed"},{"n":"\u65e5\u8bed","v":"\u65e5\u8bed"},{"n":"\u5176\u5b83","v":"\u5176\u5b83"}]},{"key":"by","name":"\u6392\u5e8f","value":[{"n":"\u65f6\u95f4","v":"time"},{"n":"\u4eba\u6c14","v":"hits"},{"n":"\u8bc4\u5206","v":"score"}]}]
    },
	filter_def:{
		dianying:{cateId:'dianying'},
		dianshiju:{cateId:'dianshiju'},
		zongyi:{cateId:'zongyi'},
		dongman:{cateId:'dongman'}
	},
    searchUrl:'/search/**----------fypage---/',
    searchable:2,
    quickSearch:0,
    headers:{
        'User-Agent':'MOBILE_UA'
    },
    timeout:5000,//网站的全局请求超时,默认是3000毫秒
    // class_parse: '.stui-header__menu&&li;a&&Text;a&&href;.*/(\\w+)/',
    class_name:'\u7535\u5f71&\u7535\u89c6\u5267&\u52a8\u6f2b&\u7efc\u827a',
    class_url:'dianying&dianshiju&zongyi&dongman',
    play_parse:true,
	lazy:`js:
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
        var phtml = JSON.parse(html.match(/r player_.*?=(.*?)</)[1]);
        var url = phtml.url;
        if (phtml.encrypt == '1') {
            url = unescape(url)
        } else if (phtml.encrypt == '2') {
            url = unescape(base64Decode(url))
        }
        if (/m3u8|mp4/.test(url)) {
            input = url
        } else {
            input
        }
    `,
    \u63a8\u8350:'*',
    \u4e00\u7ea7:`js:
        var d = [];
        pdfh = jsp.pdfh;
        pdfa = jsp.pdfa;
        pd = jsp.pd;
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
        let list = pdfa(html, "ul.stui-vodlist&&li");
        list.forEach(it => {
            d.push({
                title: pdfh(it, "a&&title"),
                desc: pdfh(it, ".pic-text&&Text"),
                pic_url: pd(it, ".lazyload&&data-original"),
                url: pd(it, "a&&href")
            })
        });
        setResult(d)
    `,
    \u4e8c\u7ea7:`js:
        pdfh = jsp.pdfh;
        pdfa = jsp.pdfa;
        pd = jsp.pd;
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
        VOD.vod_name = pdfh(html, ".stui-content__detail&&h1--span&&Text");
        VOD.type_name = pdfh(html, ".data--span:eq(0)&&Text");
        VOD.vod_pic = pd(html, ".stui-content__thumb&&img&&data-original");
        VOD.vod_remarks = pdfh(html, ".stui-content__thumb&&pic-text&&Text");
        VOD.vod_actor = pdfh(html, ".data--span:eq(1)&&Text");
        VOD.vod_director = pdfh(html, ".data--span:eq(2)&&Text");
        VOD.vod_content = pdfh(html, ".desc.hidden-xs--a&&Text");
        let playFrom = [];
        let vod_tab_list = [];
        let tabs = pdfa(html, "body .stui-pannel__head.bottom-line");
        tabs.forEach((it) => {
            playFrom.push(pdfh(it, "h3&&Text"))
        });
        for (let i = 0; i < playFrom.length; i++) {
            let p1 = ".stui-content__playlist:eq(#id)&&li".replaceAll("#id", i);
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
    \u641c\u7d22:`js:
        var d = [];
        pdfh = jsp.pdfh;
        pdfa = jsp.pdfa;
        pd = jsp.pd;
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
        let list = pdfa(html, ".stui-vodlist__media&&li");
        list.forEach(it => {
            d.push({
                title: pdfh(it, "a&&title"),
                desc: pdfh(it, ".pic-text&&Text"),
                pic_url: pd(it, ".lazyload&&data-original"),
                url: pd(it, "a&&href")
            })
        });
        setResult(d)
    `,
}