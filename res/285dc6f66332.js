var rule = {
    title:'\u6d77\u6d0b\u542c\u4e66',
    编码:'gb18030',
    host:'http://m.ychy.cc',
    homeUrl:'/best.html',
    url:'/list/fyclass_fypage.html',
    searchUrl:'/search.asp?page=fypage&searchword=**&searchtype=-1',
    searchable:2,
    quickSearch:0,
    headers:{
        'User-Agent':'MOBILE_UA'
    },
    class_name:'\u7f51\u7edc\u7384\u5e7b&\u6050\u6016\u60ac\u7591&\u8bc4\u4e66\u4e0b\u8f7d&\u513f\u7ae5\u8bfb\u7269&\u76f8\u58f0\u620f\u66f2&\u4f20\u7edf\u6b66\u4fa0&\u90fd\u5e02\u8a00\u60c5&\u5386\u53f2\u519b\u4e8b&\u4eba\u7269\u4f20\u8bb0&\u5e7f\u64ad\u5267&\u767e\u5bb6\u8bb2\u575b&\u6709\u58f0\u6587\u5b66&\u63a2\u9669\u76d7\u5893&\u804c\u573a\u5546\u6218',
    class_url:'52&17&3&4&7&12&13&15&16&18&32&41&45&81',
    play_parse:true,
    lazy:'',
    limit:6,
    double:true,
    推荐:'*',
    一级:'.list-ul li;.tit&&Text;img&&src;p span:eq(0)&&Text;a&&href',
    二级:{
        title:'h2&&Text;.info div:eq(4)&&Text',
        img:'.bookimg img&&src',
        desc:'.info div:eq(3)&&Text;;;.info div:eq(2)&&Text;.info div:eq(1)&&Text',
        content:'.book_intro&&Text',
        tabs:'.sub_tit',
        // lists:'#playlist li',
        lists:`js:
            pd = jsp.pd;
            let url = pd(html, ".bookbutton&&a&&href");
            // log(url);
            html = request(url);
            let v = pd(html, ".booksite&&script&&Html");
            var document = {};
            var VideoListJson;
            VideoListJson = eval(v.split("VideoListJson=")[1].split(",urlinfo")[0]);
            // log(typeof VideoListJson);
            let list1 = VideoListJson[0][1];
            LISTS = [list1];
            // log(LISTS);
        `,
    },
    搜索:`js:
        let d = [];
        pdfh = jsp.pdfh;pdfa = jsp.pdfa;pd = jsp.pd;
        // log(input);
        let html = request(input);
        var list = pdfa(html, '.book_slist&&.bookbox');
        list.forEach(function(it) {
            d.push({
                title: pdfh(it, 'h4&&Text'),
                desc: pdfh(it, '.update&&Text'),
                pic_url: pd(it, 'img&&orgsrc'),
                url: 'http://m.ychy.com/book/' + pdfh(it, '.bookbox&&bookid') + '.html'
            })
        });
        setResult(d);
    `,
}