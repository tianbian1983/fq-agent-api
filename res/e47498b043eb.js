
var rule = {
    title:'\u6709\u58f0\u5c0f\u8bf4\u5427',
    编码:'gb18030',
    host:'http://m.ysxs8.vip',
    url:'/downlist/fyclass_fypage.html',
    searchUrl:'/search.asp?page=fypage&searchword=**&searchtype=-1',
    searchable:2,
    quickSearch:0,
    headers:{
        'User-Agent':'MOBILE_UA'
    },
    timeout:5000,
    // homeUrl:'/fenlei/',
    // class_parse: '.pd-class:eq(0) dd;a&&Text;a&&href;.*/(.*?).html',
    class_name:'\u7f51\u7edc\u7384\u5e7b&\u6050\u6016\u60ac\u7591&\u4f20\u7edf\u6b66\u4fa0&\u90fd\u5e02\u8a00\u60c5&\u5b98\u573a\u5211\u4fa6&\u5386\u53f2\u519b\u4e8b&\u63a2\u9669\u76d7\u5893&\u804c\u573a\u5546\u6218&\u660e\u671d\u90a3\u4e9b\u4e8b\u513f&\u8bc4\u4e66\u4e0b\u8f7d&\u76f8\u58f0\u620f\u66f2&\u4eba\u7269\u4f20\u8bb0&\u5e7f\u64ad\u5267&\u767e\u5bb6\u8bb2\u575b&\u5916\u8bed\u8bfb\u7269&\u6709\u58f0\u6587\u5b66&\u513f\u7ae5\u8bfb\u7269&\u7ba1\u7406\u8425\u9500',
    class_url:'r52&r17&r12&r13&r14&r15&r45&r81&r36&r3&r7&r16&r18&r32&r35&r41&r4&r6',
    play_parse:true,
    lazy:'',
    limit:6,
    // double:true,
    推荐:'.list-ul .list-li;.list-name&&Text;*;.module-slide-author&&Text;*',
    一级:'.book-ol&&li;h4&&Text;img&&data-original;.book-meta&&Text;a&&href',
    二级:{
    	// title:'h2&&Text;.book-cell .book-rand-a:eq(2)&&Text',
        title:'h1&&Text;.book-cell .book-rand-a:eq(0)&&a&&Text',
    	img:'.book img&&src',
    	// desc:';;;;.book-des p&&Text',
        desc:';;;.book-rand-a:eq(2)&&Text;.book-des p&&Text',
    	content:'.book-des--p&&Text',
	    tabs:'.playlist-top&&h2',
    	// lists:'js:pd=jsp.pd;let url=pd(html,".bookbutton&&a&&href");log(url);html=request(url);let v=pd(html,".booksite&&script&&Html");var document={};var VideoListJson;VideoListJson=eval(v.split("VideoListJson=")[1].split(",urlinfo")[0]);log(typeof VideoListJson);let list1=VideoListJson[0][1];LISTS=[list1];log(LISTS);',
   		// 有声小说有防盗链,我服了(上面的列表数据正常拿到了,没法播放)
   		//  lists:'#playlist:eq(#id)&&ul&&li',
    	lists:'#playlist ul li',
    },
    搜索:'*',
}